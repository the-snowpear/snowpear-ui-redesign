const { withPageAuth }=require('../../../utils/page-auth');
const auth=require('../../../utils/auth');
const env=require('../../../utils/env');
const downloads=require('../../../utils/cache/downloads');
const { requestQuickApplyApi }=require('../../Apply/quickapply/common');
Page(withPageAuth({
  data:{id:'',sections:[],form:{},selectIndexes:{},attachments:[],loading:false,error:'',saving:'',uploading:false,exporting:false,isNew:false},
  onLoad(options){this._disposed=false;this._context=auth.captureSessionContext();this._deliveryNo=String(options?.deliveryNo||'');this._appDetailId=Number(options?.appDetailId)||null;this.setData({id:String(options?.id||'')});return this.load();},
  params(){return {id:this.data.id,deliveryNo:this._deliveryNo,appDetailId:this._appDetailId};},
  onUnload(){this._disposed=true;this._version=(this._version||0)+1;this._uploadTask?.abort?.();this.removeReportFile();},
  onPullDownRefresh(){if(this.data.saving||this.data.uploading||this.data.exporting){wx.stopPullDownRefresh();return;}return this.load();},
  current(){return !this._disposed&&auth.isCurrentSession(this._context);},
  failure(result,fallback){
    if(!this.current())return;
    if(auth.isAuthFailure(result)){auth.handleUnauthorized({context:result.context||this._context,route:this.route,query:this.options,isCurrent:()=>this.current()});return;}
    wx.showToast({title:result?.msg||fallback,icon:'none'});
  },
  async load(){
    const version=this._version=(this._version||0)+1;
    this.setData({loading:true,error:''});
    try{
      const result=await requestQuickApplyApi('/api/PartsDoa/GetDetail',this.params());
      if(!this.current()||version!==this._version)return;
      if(!result?.success){this.setData({error:result?.msg||'报告加载失败'});this.failure(result,'报告加载失败');return;}
      const data=result.data||{};
      const sections=Array.isArray(data.sections)?data.sections:[],form=data.values||{},selectIndexes={};
      sections.forEach(section=>section.fields.filter(field=>field.type==='select').forEach(field=>{selectIndexes[field.key]=Math.max(0,(field.options||[]).indexOf(form[field.key]));}));
      this.setData({sections,form,selectIndexes,attachments:Array.isArray(data.attachments)?data.attachments:[],isNew:!!data.isNew});
    }catch(error){if(this.current()&&!error.discarded&&version===this._version)this.setData({error:'报告加载失败，请重试'});}
    finally{if(this.current()&&version===this._version){this.setData({loading:false});wx.stopPullDownRefresh();}}
  },
  onInput(e){if(this.data.saving||this.data.uploading||this.data.exporting)return;const key=e.currentTarget.dataset.key;
    const field=this.data.sections.flatMap(section=>section.fields).find(item=>item.key===key&&!item.readOnly);if(!field)return;
    const next={form:{...this.data.form,[key]:e.detail.value}};
    if(field.type==='select')next.selectIndexes={...this.data.selectIndexes,[key]:Math.max(0,(field.options||[]).indexOf(e.detail.value))};
    this.setData(next);},
  onSelectChange(e){
    const key=e.currentTarget.dataset.key;
    const field=this.data.sections.flatMap(section=>section.fields).find(item=>item.key===key&&item.type==='select'&&!item.readOnly);
    const value=field?.options?.[Number(e.detail.value)];
    if(typeof value==='string')this.onInput({currentTarget:e.currentTarget,detail:{value}});
  },
  clearDate(e){this.onInput({currentTarget:e.currentTarget,detail:{value:''}});},
  async save(e){
    if(this._confirming||this.data.saving||this.data.uploading||this.data.exporting)return;
    const section=this.data.sections.find(item=>item.key===e.currentTarget.dataset.key);if(!section)return;
    this._confirming=true;
    try{
      const confirmed=await new Promise(resolve=>wx.showModal({title:'保存'+section.title,content:'确认保存此区块的内容？',success:result=>resolve(result.confirm),fail:()=>resolve(false)}));
      if(!confirmed||!this.current())return;
      this.setData({saving:section.key});
      const values={};section.fields.filter(field=>!field.readOnly).forEach(field=>{values[field.key]=String(this.data.form[field.key]??'');});
      const result=await requestQuickApplyApi('/api/PartsDoa/SaveSection',{...this.params(),section:section.key,values});
      if(!this.current())return;
      if(!result?.success){this.failure(result,'保存失败，请重试');return;}
      const form={...this.data.form};section.fields.forEach(field=>{if(result.data?.values&&field.key in result.data.values)form[field.key]=result.data.values[field.key];});
      this.setData({isNew:false,form});wx.showToast({title:'已保存'+section.title,icon:'none'});
    }catch(error){if(this.current()&&!error.discarded)wx.showToast({title:'保存未完成，请稍后重试',icon:'none'});}
    finally{this._confirming=false;if(this.current())this.setData({saving:''});}
  },
  async onFiles(e){
    if(this.data.uploading||this.data.saving||this.data.exporting)return;
    const files=e.detail?.files||[];if(!files.length)return;
    this.setData({uploading:true});
    try{
      for(const file of files){
        if(!this.current())break;
        const result=await new Promise((resolve,reject)=>{
          this._uploadTask=wx.uploadFile({url:env.joinApiUrl('/api/PartsDoa/UploadAttachment'),filePath:file.path||file.tempFilePath,name:'file',
            formData:{sessionId:auth.getSessionId(),...this.params(),appDetailId:this._appDetailId||'',originalName:file.name||file.fileName||''},success:response=>{
              try{const body=typeof response.data==='string'?JSON.parse(response.data):response.data;if(response.statusCode>=400&&!body?.msg)throw Error('上传失败');resolve(body);}
              catch(error){reject(error);}},fail:reject});
        });
        if(!this.current())break;
        if(!result?.success){this.failure(result,'附件上传失败');break;}
        this.setData({attachments:[result.data,...this.data.attachments]});
      }
    }catch(error){if(this.current())wx.showToast({title:'附件上传失败，请重新选择重试',icon:'none'});}
    finally{this._uploadTask=null;if(this.current())this.setData({uploading:false});}
  },
  removeReportFile(){
    const filePath=this._reportFile;this._reportFile='';
    if(filePath)wx.getFileSystemManager().unlink({filePath,fail:()=>{}});
  },
  async exportReport(){
    if(this._confirming||this.data.exporting||this.data.loading||this.data.saving||this.data.uploading||!this.data.sections.length||!this.current())return;
    this.setData({exporting:true});wx.showLoading({title:'正在生成报告'});
    try{
      const values={};this.data.sections.forEach(section=>section.fields.filter(field=>!field.readOnly).forEach(field=>{values[field.key]=String(this.data.form[field.key]??'');}));
      const result=await requestQuickApplyApi('/api/PartsDoa/GetReport',{...this.params(),values});
      if(!this.current())return;
      if(result?.success!==true){this.failure(result,'报告生成失败');return;}
      const file=result.data;
      if(file?.fileType!=='docx'||typeof file.contentBase64!=='string'||!file.contentBase64.startsWith('UEsDB'))throw new Error('报告文件无效');
      this.removeReportFile();
      const filePath=wx.env.USER_DATA_PATH+'/doa-report-'+Date.now()+'.docx';
      this._reportFile=filePath;
      await new Promise((resolve,reject)=>wx.getFileSystemManager().writeFile({filePath,data:file.contentBase64,encoding:'base64',success:resolve,fail:reject}));
      // 写文件也可能迟到：离页或切换账号后不打开，并清掉本次私有临时报告。
      if(!this.current()){wx.getFileSystemManager().unlink({filePath,fail:()=>{}});return;}
      await new Promise((resolve,reject)=>wx.openDocument({filePath,fileType:'docx',showMenu:true,success:resolve,fail:reject}));
    }catch(error){if(this.current()&&!error.discarded)wx.showToast({title:'报告打开失败，请重试',icon:'none'});}
    finally{if(this.current()){wx.hideLoading();this.setData({exporting:false});}}
  },
  async openAttachment(e){
    const item=this.data.attachments[Number(e.currentTarget.dataset.index)];if(!item?.url)return;
    const url=env.joinApiUrl(item.url);if(item.isImage){wx.previewImage({current:url,urls:[url]});return;}
    wx.showLoading({title:'正在打开'});
    try{const result=await downloads.fetch(url,{isCurrent:()=>this.current()});if(!this.current())return;
      const type=item.fileName.split('.').pop().toLowerCase();
      if(['pdf','doc','docx','xls','xlsx','ppt','pptx'].includes(type))wx.openDocument({filePath:result.tempFilePath,fileType:type,showMenu:true});
      else if(wx.shareFileMessage)wx.shareFileMessage({filePath:result.tempFilePath,fileName:item.fileName});
      else wx.setClipboardData({data:url});
    }catch(error){if(this.current()&&!error.discarded)wx.showToast({title:'附件打开失败，请重试',icon:'none'});}
    finally{if(this.current())wx.hideLoading();}
  }
}));
