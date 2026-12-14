//index.js
//获取应用实例
var app = getApp()
const auth = require('../../utils/auth');
const identity = require('../../utils/identity');
Page({
  data: {
    motto: 'Senparc.Weixin SDK Demo v2022.1.21',
    userInfo: {},
    hasUserInfo: false,
    canIUse: wx.canIUse('button.open-type.getUserInfo'),
    loginButtonText: '登录并进入',
    entering: false,
    entryError: ''
  },

  onShow: function () {
    this._entryVisible = true;
    const isBound = identity.isConfirmed();
    this.setData({
      loginButtonText: isBound ? '进入工作台' : '登录并进入'
    });
    if (this._entryTask && this._entryForeground !== auth.getForegroundVersion()) return this.enterBusinessPage(this._entryTarget);
  },

  onHide() { this._entryVisible = false; },

  onUnload() {
    this._disposed = true;
    if (this._clockInterval) clearInterval(this._clockInterval);
  },
  //事件处理函数
  bindViewTap: function() {
    wx.navigateTo({
      url: '../logs/logs'
    })
  },

  bindWebsocketTap: function(){
    wx.navigateTo({
      url: '../websocket_signalr/websocket_signalr'// 此页面对应 .net core demo，如果为 .net framework，请使用'../websocket_signalr/websocket'
    })
  },

  //处理wx.request请求
  doRequest:function(){
    var that = this;
    wx.request({
      url: wx.getStorageSync('domainName') + '/WxOpen/RequestData',
      data: { nickName : that.data.userInfo.nickName},
      method: 'POST', // OPTIONS, GET, HEAD, POST, PUT, DELETE, TRACE, CONNECT
      header: { 'content-type':'application/x-www-form-urlencoded'}, 
      success: function(res){
        // success
        var json = res.data;
        //模组对话框
        wx.showModal({
          title: '收到消息',
          content: json.msg,
          showCancel:false,
          success: function(res) {
            if (res.confirm) {
              console.log('用户点击确定')
            }
          }
        });
      },
      fail: function() {
        // fail
      },
      complete: function() {
        // complete
      }
    })
  },
  //测试模板消息提交form
  formTemplateMessageSubmit:function(e)
  {
      wx.showModal({
        title: '模板消息 API 已过期',
        content: '2020年01月10日起，新发布的小程序将不能使用模板消息，请使用“订阅消息”功能。',
        showCancel:false
      })
      return;
      
      /* 以下代码 API 已过期
      var submitData = {
        sessionId:wx.getStorageSync("sessionId"),
        formId:e.detail.formId
      };

      wx.request({
        url: wx.getStorageSync('domainName') + '/WxOpen/TemplateTest',
        data: submitData,
        method: 'POST', 
        header: { 'content-type': 'application/x-www-form-urlencoded' }, 
        success: function(res){
          // success
          var json = res.data;
          console.log(res.data);
          //模组对话框
          wx.showModal({
            title: '已尝试发送模板消息',
            content: json.msg,
            showCancel:false
          });
        }
      })
      */
  },

  openPersonalInfo:function(){
    return this.enterBusinessPage('/pages/Profile/PersonalInfo/PersonalInfo');
  },
  //小程序和公众号统一的服务消息
  uniformSend:function(){
    return this.enterBusinessPage(auth.HOME_PAGE);
  },

  enterBusinessPage(target) {
    const foreground = auth.getForegroundVersion();
    if (this._entryTask && this._entryForeground === foreground) return this._entryTask;
    this._entryForeground = foreground;
    const attempt = this._entryAttempt = (this._entryAttempt || 0) + 1;
    this._entryTarget = target;
    this.setData({ entering: true, entryError: '' });
    const isCurrent = () => !this._disposed && this._entryVisible !== false && attempt === this._entryAttempt;
    const task = auth.enterPage(target, {
      isCurrent,
      onStateChange: state => {
        if (isCurrent()) this.setData({ entryError: state.status === 'unavailable' ? state.msg : '' });
      }
    }).then(opened => {
      if (!opened && isCurrent() && identity.isConfirmed() && !this.data.entryError) {
        this.setData({ entryError: '页面打开失败，请重试' });
      }
      return opened;
    }).finally(() => {
      if (this._entryTask === task) this._entryTask = null;
      if (!this._disposed && attempt === this._entryAttempt) this.setData({ entering: false });
    });
    this._entryTask = task;
    return task;
  },

  retryEntry() {
    return this.enterBusinessPage(this._entryTarget || auth.HOME_PAGE);
  },
  getPhoneNumber: function (e) {
    console.log(e.detail.errMsg)

    //传输到后台解密
    wx.request({
      url: wx.getStorageSync('domainName') + '/WxOpen/DecryptPhoneNumber',
      data: { 
        sessionId: auth.getSessionId(),
        iv: e.detail.iv, 
        encryptedData:e.detail.encryptedData 
        },
      method: 'POST',
      header: { 'content-type': 'application/x-www-form-urlencoded' }, 
       success: function (res) {
        // success
        var json = res.data;
        if(!json.success){

          wx.showModal({
            title: '解密过程发生异常',
            content: json.msg,
            showCancel: false
          });          
          return;
        }

        //模组对话框
        var phoneNumberData = json.phoneNumber;
        var msg = '手机号：' + phoneNumberData.phoneNumber+
          '\r\n手机号（不带区号）：' + phoneNumberData.purePhoneNumber+
          '\r\n区号（国别号）' + phoneNumberData.countryCode+
          '\r\n水印信息：' + JSON.stringify(phoneNumberData.watermark);

        wx.showModal({
          title: '收到解密后的手机号信息',
          content: msg,
          showCancel: false
        });
      }
    })

  } ,
  //使用服务器端获取用户手机号
  getUserPhoneNumber:function(e){
    wx.request({
      url: wx.getStorageSync('domainName') + '/WxOpen/GetUserPhoneNumber?code=' + e.detail.code,
      success: function (res) {
        // success
        var json = res.data;

        if(!json.success){

          wx.showModal({
            title: '解密过程发生异常',
            content: json.msg,
            showCancel: false
          });          
          return;
        }

        //模组对话框
        var phoneNumberData = json.phoneInfo;
        var msg = '手机号：' + phoneNumberData.phoneNumber+
          '\r\n手机号（不带区号）：' + phoneNumberData.purePhoneNumber+
          '\r\n区号（国别号）' + phoneNumberData.countryCode+
          '\r\n水印信息：' + JSON.stringify(phoneNumberData.watermark);

        wx.showModal({
          title: '收到服务器端通过 code 获取的手机号信息',
          content: msg,
          showCancel: false
        });
      }
    })
  },
  wxPay: function(){
    wx.request({
      url: wx.getStorageSync('domainName') + '/WxOpen/GetPrepayid',//注意：必须使用https
      data: {
        sessionId: auth.getSessionId()
      },
      method: 'POST',
      header: { 'content-type': 'application/x-www-form-urlencoded' }, 
       success: function (res) {
        // success
        var json = res.data;

        if (json.success) {
          wx.showModal({
            title: '得到预支付id',
            content: 'package：' + json.package,
            showCancel: false
          });

          //开始发起微信支付
          wx.requestPayment(
            {
              'timeStamp': json.timeStamp,
              'nonceStr': json.nonceStr,
              'package': json.package,
              'signType': 'MD5',
              'paySign': json.paySign,
              'success': function (res) {
                wx.showModal({
                  title: '支付成功！',
                  content: '请在服务器后台的回调地址中进行支付成功确认，不能完全相信UI！',
                  showCancel: false
                });

                wx.request({
                url: wx.getStorageSync('domainName') + '/WxOpen/TemplateTest',
                data: {
                  sessionId: auth.getSessionId(),
                  formId: json.package
                },
                method: 'POST',
                  header: { 'content-type': 'application/x-www-form-urlencoded' }, 
                  success: function (templateMsgRes) {
                  if (templateMsgRes.data.success){
                    wx.showModal({
                      title: '模板消息发送成功！',
                      content: templateMsgRes.data.msg,
                      showCancel: false
                    });
                  }else{
                    wx.showModal({
                      title: '模板消息发送失败！',
                      content: templateMsgRes.data.msg,
                      showCancel: false
                    });
                  }
                }
              });

               },
              'fail': function (res) {
                console.log(res);
                wx.showModal({
                  title: '支付失败！',
                  content: '请检查日志！',
                  showCancel: false
                });
               },
              'complete': function (res) { 
                wx.showModal({
                  title: '支付流程结束！',
                  content: '执行 complete()，成功或失败都会执行！',
                  showCancel: false
                });
              }
            })
         
        }else{
          wx.showModal({
            title: '微信支付发生异常',
            content: json.msg,
            showCancel: false
          });
        }
      }
      });
  },
  getRunData:function(){
    wx.getWeRunData({
      success(res) {
        const encryptedData = res.encryptedData;

        wx.request({
          url: wx.getStorageSync('domainName') + '/WxOpen/DecryptRunData',
          data: {
            sessionId: auth.getSessionId(),
            encryptedData: encryptedData,
            iv: res.iv, 
          },
          method: 'POST',
          header: { 'content-type': 'application/x-www-form-urlencoded' },
          success: function (runDataRes) {
            if (runDataRes.data.success) {
              wx.showModal({
                title: '成功获得步数信息！',
                content: JSON.stringify(runDataRes.data.runData),
                showCancel: false
              });
            } else {
              wx.showModal({
                title: '获取步数信息失败！',
                content: runDataRes.data.msg,
                showCancel: false
              });
            }
          }
        });

      }
    })
  },
  //生成二维码
  openLivePusher:function(){
    wx.navigateTo({
      url: '../LivePusher/LivePusher'
    })
  },
  //生成二维码
  openQrCodePage:function(e){
    var codeType = e.target.dataset.codetype;
    wx.navigateTo({
      url: '../QrCode/QrCode?codeType=' + codeType
    })
  },
  //订阅消息
  subscribeMessage:function(){
    var templateId = 'xWclWkOqDrxEgWF4DExmb9yUe10pfmSSt2KM6pY7ZlU';//根据微信小程序后台[功能]>[订阅消息]中订阅的唯一id进行填写，每一个都不一样
    wx.requestSubscribeMessage({
      tmplIds: [templateId],
      success(res) {
        console.log(res);
        var acceptResult = res[templateId];//'accept'、'reject'、'ban'
        wx.showModal({
          title: '您点击了按钮',
          content: '事件类型' + acceptResult+'\r\n'+'您将在几秒钟之后收到延迟的提示',
          showCancel:false,
          success:function(){
            if (acceptResult == 'accept') {
              wx.request({
                url: wx.getStorageSync('domainName') + '/WxOpen/SubscribeMessage',
                method: 'POST',
                data: {
                  sessionId: auth.getSessionId(),
                  templateId: 'xWclWkOqDrxEgWF4DExmb9yUe10pfmSSt2KM6pY7ZlU'
                },
                header: { 'content-type': 'application/x-www-form-urlencoded' },
                success(msgRes) {
                  if (msgRes.data.success) {
                    wx.showModal({
                      title: '操作成功！',
                      content: msgRes.data.msg,
                    })
                  } else {
                    wx.showModal({
                      title: '操作失败！',
                      content: msgRes.data.msg,
                    })
                  }
                }
              })

            }
          }
        })
       }
    })
  },
  //分享
  onShareAppMessage: function () {
  },
  onLoad: function () {
    console.log('onLoad')
    var that = this

    //判断是否登录
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo,
        hasUserInfo: true
      })
    } else if (this.data.canIUse) {
      // 由于 getUserInfo 是网络请求，可能会在 Page.onLoad 之后才返回
      // 所以此处加入 callback 以防止这种情况
      app.userInfoReadyCallback = res => {
        this.setData({
          userInfo: res.userInfo,
          hasUserInfo: true
        })
      }
    } else {
      // 在没有 open-type=getUserInfo 版本的兼容处理
      wx.getUserInfo({
        success: res => {
          app.globalData.userInfo = res.userInfo
          this.setData({
            userInfo: res.userInfo,
            hasUserInfo: true
          })
        }
      })
    }

    // //调用应用实例的方法获取全局数据
    // app.getUserInfo(function(userInfo){
    //   //更新数据
    //   that.setData({
    //     userInfo:userInfo
    //   })
    //   //console.log(userInfo);
    // })

    this._clockInterval = setInterval(function() {
        that.setData({time:new Date().toLocaleTimeString()});
    },1000);
  },
  getUserInfo() {
    return this.enterBusinessPage(auth.HOME_PAGE);
  },

  request(path, data, method = 'POST') {
    const apiBaseUrl = app?.globalData?.apiBaseUrl || wx.getStorageSync('domainName') || '';
    if (!apiBaseUrl) {
      return Promise.reject(new Error('未配置服务地址'));
    }

    return new Promise((resolve, reject) => {
      wx.request({
        url: `${apiBaseUrl}${path}`,
        method,
        data,
        header: { 'content-type': 'application/json' },
        success: (res) => resolve(res.data || {}),
        fail: reject
      });
    });
  }
})
