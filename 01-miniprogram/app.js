//app.js
const auth = require('./utils/auth');
const profileCache = require('./utils/profile-cache');
const cache = require('./utils/cache/index');
const storage = require('./utils/cache/storage');
const files = require('./utils/cache/files');
const env = require('./utils/env');

App({
  onLaunch: function () {
    var isDebug = false//试状态使用本地服务器，非调试状态使用远程服务器
    this.globalData.isDebug = isDebug;
    if (!isDebug) {
      //远程域名（保留原配置，按需启用）
      this.globalData.apiBaseUrl = 'http://36.112.64.189/WxOpen';
      storage.write('domainName', this.globalData.apiBaseUrl);
      storage.write('wssDomainName', 'wss://sdk.weixin.senparc.com');
    } else {
      //本地测试域名
      // wx.setStorageSync('domainName', 'http://localhost:58936')
      // wx.setStorageSync('wssDomainName', 'ws://localhost:58936')
      var localIP = "localhost"//"192.168.43.19"; // 替换成您电脑的实际IP

      this.globalData.apiBaseUrl = `http://${localIP}:5067`;
      storage.write('domainName', this.globalData.apiBaseUrl);
      storage.write('wssDomainName', `ws://${localIP}:5067`);

      console.log(`测试服务器地址: http://${localIP}:5067`);

      //使用.NET Core 2.2 Sample（Senparc.Weixin.MP.Sample.vs2017.sln）配置：
      // wx.setStorageSync('domainName', 'http://localhost:58936/VirtualPath')
      // wx.setStorageSync('wssDomainName', 'ws://localhost:58936/VirtualPath')

      //使用 .NET Core 3.0 Sample（Senparc.Weixin.Sample.NetCore3.vs2019.sln）配置：
      // wx.setStorageSync('domainName', 'https://localhost:44381')
      // wx.setStorageSync('wssDomainName', 'wss://localhost:44381')

      //使用 .NET 6.0/.NET 10 Sample（当前启用）
      //wx.setStorageSync('domainName', 'https://localhost:7067')
      //wx.setStorageSync('wssDomainName', 'wss://localhost:7067')
    }

    // 发布环境关闭调试，沿用当前环境开关。
     wx.setEnableDebug({
       enableDebug: isDebug
     })

    // 本地凭据仅用于发起恢复；是否过期由服务器判断，不能用设备活动时间清退。
    const sessionId = auth.getSessionId()
    if (sessionId) {
      this.globalData.sessionId = sessionId
    }

    // 配置先保存在运行时；Storage 故障不能让启动或当前服务地址失效。

    cache.initialize({ envKey: env.buildEnvKey(this.globalData.apiBaseUrl), ownerKey: '' });
    const existingLogs = cache.peek('logs', {}).value || { entries: storage.readValue('logs', []) };
    const entries = Array.isArray(existingLogs.entries) ? existingLogs.entries : [];
    const savedLogs = cache.set('logs', {}, { entries: [Date.now()].concat(entries).slice(0, 100) });
    if (savedLogs.persisted) storage.remove('logs');
    cache.consumeLegacyRefreshKeys();
    ['serverUserInfo', 'serverUserProfileCache', 'serverUserProfileMeta', 'serverUserProfile', 'homeLastLocation', 'login', 'Login', 'LoginName'].forEach(key => storage.remove(key));
    const serverUserInfo = profileCache.getServerUserInfo()
    if (serverUserInfo) {
      this.globalData.serverUserInfo = serverUserInfo
    }
  },

  onShow() {
    auth.invalidateSessionCheck({ reuseRecent: true });
  },

  onHide() {
    cache.maintenance();
    files.flush();
  },

  // region 旧登录代码保留（已停用）/
  // 说明：getUserProfile/getUserInfo 方案已过期，当前登录逻辑已迁移到 pages/Login/Login.js。
  // 为满足追溯与兼容诉求，旧实现完整保留在注释区，不做删除。
  /*
  getUserProfileAndLogin: function (options) {
    var that = this
    options = options || {}

    wx.getUserProfile({
      desc: '用于完善会员资料',
      success: function (userInfoRes) {
        that.globalData.userInfo = userInfoRes.userInfo

        wx.login({
          success: function (res) {
            wx.request({
              url: wx.getStorageSync('domainName') + '/api/WeChatLogin/CompleteLogin',
              method: 'POST',
              header: { 'content-type': 'application/x-www-form-urlencoded' },
              data: {
                code: res.code,
                nickName: userInfoRes.userInfo.nickName,
                avatarUrl: userInfoRes.userInfo.avatarUrl,
                gender: userInfoRes.userInfo.gender,
                country: userInfoRes.userInfo.country,
                province: userInfoRes.userInfo.province,
                city: userInfoRes.userInfo.city,
                language: userInfoRes.userInfo.language
              },
              success: function (json) {
                var result = json.data || {}
                if (result.success) {
                  if (result.data && result.data.sessionId) {
                    wx.setStorageSync('sessionId', result.data.sessionId)
                    that.globalData.sessionId = result.data.sessionId
                  }
                  if (result.data && result.data.userInfo) {
                    that.globalData.serverUserInfo = result.data.userInfo
                  }
                  if (result.data && result.data.stats) {
                    that.globalData.loginStats = result.data.stats
                  }

                  // 可选：校验签名（保留旧逻辑示例，按需启用）
                  // wx.request({
                  //   url: wx.getStorageSync('domainName') + '/WxOpen/CheckWxOpenSignature',
                  //   method: 'POST',
                  //   header: { 'content-type': 'application/x-www-form-urlencoded' },
                  //   data: {
                  //     sessionId: result.data.sessionId,
                  //     rawData: userInfoRes.rawData,
                  //     signature: userInfoRes.signature
                  //   }
                  // })

                  // 可选：解密数据（保留旧逻辑示例，按需启用）
                  // wx.request({
                  //   url: wx.getStorageSync('domainName') + '/WxOpen/DecodeEncryptedData',
                  //   method: 'POST',
                  //   header: { 'content-type': 'application/x-www-form-urlencoded' },
                  //   data: {
                  //     type: 'userInfo',
                  //     sessionId: result.data.sessionId,
                  //     encryptedData: userInfoRes.encryptedData,
                  //     iv: userInfoRes.iv
                  //   }
                  // })

                  const successPayload = {
                    userInfo: that.globalData.userInfo,
                    serverUserInfo: that.globalData.serverUserInfo,
                    sessionId: that.globalData.sessionId,
                    isBound: false,
                    redirectUrl: '/pages/Login/EmployeeBind/EmployeeBind'
                  }

                  wx.request({
                    url: wx.getStorageSync('domainName') + '/api/WeChatLogin/CheckBindStatus?sessionId=' + encodeURIComponent(that.globalData.sessionId || ''),
                    method: 'GET',
                    success: function (bindRes) {
                      var bindResult = bindRes.data || {}
                      if (bindResult.success && bindResult.data) {
                        successPayload.isBound = !!bindResult.data.isBound
                        successPayload.redirectUrl = bindResult.data.redirectUrl || successPayload.redirectUrl
                        if (bindResult.data.login) {
                          wx.setStorageSync('employeeLogin', bindResult.data.login)
                        }
                      }
                      typeof options.onSuccess === 'function' && options.onSuccess(successPayload)
                    },
                    fail: function () {
                      typeof options.onSuccess === 'function' && options.onSuccess(successPayload)
                    }
                  })
                } else {
                  typeof options.onFail === 'function' && options.onFail(result.msg || '登录失败')
                }
              },
              fail: function () {
                typeof options.onFail === 'function' && options.onFail('网络请求失败')
              }
            })
          },
          fail: function () {
            typeof options.onFail === 'function' && options.onFail('wx.login失败')
          }
        })
      },
      fail: function () {
        typeof options.onFail === 'function' && options.onFail('获取用户信息失败')
      }
    })
  },
  */
  // endregion

  globalData: {
    isDebug: false,
    apiBaseUrl: '',
    userInfo: null,
    sessionId: null,
    serverUserInfo: null,
    loginStats: null
  }
})
