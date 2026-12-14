const { withPageAuth }=require('../../../utils/page-auth');
const auth=require('../../../utils/auth');
const { createPagination }=require('../../../utils/pagination');
const { requestQuickApplyApi }=require('../../Apply/quickapply/common');
Page(withPageAuth({
  data:{keyword:'',refNo:'',list:[],totalCount:0,loading:false,error:'',listLoadState:'hidden',hasLoaded:false},
  onLoad(){this._disposed=false;return this.search();},
  onUnload(){this._disposed=true;this._pagination?.dispose();},
  onPullDownRefresh(){return this.getPagination().reload(this._query||{});},
  onReachBottom(){return this.getPagination().loadMore();},
  onInput(e){const key=e.currentTarget.dataset.key;if(['keyword','refNo'].includes(key))this.setData({[key]:e.detail.value});},
  search(){this._query={keyword:this.data.keyword.trim(),refNo:this.data.refNo.trim()};return this.getPagination().reload(this._query);},
  retry(){return this.getPagination().retry();},
  getPagination(){
    if(this._pagination)return this._pagination;
    this._pagination=createPagination({pageSize:20,fetchPage:async ({query,pageNo,pageSize})=>{
      const result=await requestQuickApplyApi('/api/PartsDoa/GetList',{...query,pageNo,pageSize});
      if(!result?.success){const error=new Error(result?.msg||'DOA列表加载失败');error.result=result;throw error;}
      const data=result.data||{};return {...data,list:Array.isArray(data.list)?data.list:[]};
    },onChange:(state,event)=>{
      if(this._disposed||!event.isCurrent()||event.type==='discarded')return;
      this.setData({list:state.list,totalCount:state.totalCount,loading:state.isLoading,hasLoaded:state.hasLoaded,
        error:state.errorPhase==='reload'?state.error?.message||'查询失败':'',
        listLoadState:state.isLoading||!state.list.length?'hidden':state.isLoadingMore?'loading':state.errorPhase==='more'?'error':!state.hasMore?'finished':'hidden'});
      if(event.type==='error'&&auth.isAuthFailure(state.error?.result))auth.handleUnauthorized({context:state.error.result.context,route:this.route,isCurrent:event.isCurrent});
      if(['success','error'].includes(event.type))wx.stopPullDownRefresh();
    }});return this._pagination;
  },
  openDetail(e){const data=e.currentTarget.dataset,id=String(data.id||'');if(id)wx.navigateTo({url:'/pages/PartManagement/PartsDoaDetail/PartsDoaDetail?id='+encodeURIComponent(id)+'&deliveryNo='+encodeURIComponent(data.delivery||'')+'&appDetailId='+encodeURIComponent(data.detail||'')});}
}));
