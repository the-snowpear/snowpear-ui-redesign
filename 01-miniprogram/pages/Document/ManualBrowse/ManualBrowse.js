const downloads = require('../../../utils/cache/downloads');
'use strict';

var auth = require('../../../utils/auth');
var avatar = require('../../../utils/avatar');
var manualTreeData = require('./manual-tree-data');

var PAGE_TITLE = '维修手册';
var PAGE_ROUTE = '/pages/Document/ManualBrowse/ManualBrowse';
var USED_LOG_PAGE = PAGE_ROUTE;
var ENTER_DELAY_MS = 80;
var REQUEST_TIMEOUT_MS = 45000;
var SEARCH_TRANSITION_MS = 220;
/** 与 .fs-expand-block height transition 对齐 */
var TREE_SPACER_MS = 300;
/** 子节点淡入/淡出时长 */
var TREE_FADE_MS = 260;
/** 撑开开始后，隔多久接上内容淡入 */
var TREE_ANIM_GAP_MS = 40;
/** 与 .fs-row min-height 对齐，测量失败时的兜底估算 */
var TREE_ROW_HEIGHT_RPX = 64;
var TREE_SPACER_ID = '__tree_spacer__';
var TEXTS = {
  pageTitle: PAGE_TITLE,
  heroTitle: '设备维修手册',
  searchPlaceholder: '搜索型号、分类或文件名',
  searchActionLabel: '搜索',
  clearActionLabel: '清空',
  emptyTitle: '未找到匹配手册',
  emptyHint: '请调整关键字后重试',
  countPrefix: '共 ',
  countSuffix: ' 份文档',
  folderCountSuffix: ' 文件',
  missingApiBaseUrl: '未配置服务地址',
  missingSession: '登录状态已失效，请重新登录',
  fileUnavailable: '文件地址暂不可用',
  downloading: '打开中',
  openFailed: '打开文件失败',
  openFailedCopy: '无法直接打开，已复制链接',
  linkCopied: '链接已复制',
  shareFailed: '文件分享失败，已复制链接',
  expandAll: '展开品牌'
};

function normalizeString(value) {
  return String(value == null ? '' : value).trim();
}

function getNavLayout() {
  var fallback = { statusBarHeight: 20, gap: 6, sideInset: 12, capsuleWidth: 88, capsuleHeight: 32 };
  try {
    var menuBtn = typeof wx.getMenuButtonBoundingClientRect === 'function'
      ? wx.getMenuButtonBoundingClientRect()
      : null;
    var sysInfo = typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : {};
    var screenWidth = Number(sysInfo.screenWidth) || 375;
    var statusBarHeight = Number(sysInfo.statusBarHeight) || fallback.statusBarHeight;
    var capsuleHeight = menuBtn && Number(menuBtn.height) > 0 ? Number(menuBtn.height) : fallback.capsuleHeight;
    var capsuleWidth = menuBtn && Number(menuBtn.width) > 0 ? Number(menuBtn.width) : fallback.capsuleWidth;
    var gap = menuBtn && Number(menuBtn.top) >= statusBarHeight
      ? Math.max(fallback.gap, Number(menuBtn.top) - statusBarHeight)
      : fallback.gap;
    var sideInset = menuBtn && Number(menuBtn.right) > 0
      ? Math.max(fallback.sideInset, screenWidth - Number(menuBtn.right))
      : fallback.sideInset;
    var navBarHeight = statusBarHeight + gap * 2 + capsuleHeight;
    var navRowHeight = gap * 2 + capsuleHeight;
    return {
      topNavShellStyle: 'padding-top:' + statusBarHeight + 'px;height:' + navBarHeight + 'px;',
      topNavRowStyle: 'height:' + navRowHeight + 'px;padding:' + gap + 'px ' + sideInset + 'px;',
      topNavSideStyle: 'width:' + capsuleWidth + 'px;height:' + capsuleHeight + 'px;',
      topNavTitleWrapStyle: 'height:' + capsuleHeight + 'px;',
      topNavPlaceholderStyle: 'height:' + navBarHeight + 'px;'
    };
  } catch (e) {
    var safeHeight = fallback.statusBarHeight + fallback.gap * 2 + fallback.capsuleHeight;
    return {
      topNavShellStyle: 'padding-top:' + fallback.statusBarHeight + 'px;height:' + safeHeight + 'px;',
      topNavRowStyle: 'height:' + (fallback.gap * 2 + fallback.capsuleHeight) + 'px;padding:' + fallback.gap + 'px ' + fallback.sideInset + 'px;',
      topNavSideStyle: 'width:' + fallback.capsuleWidth + 'px;height:' + fallback.capsuleHeight + 'px;',
      topNavTitleWrapStyle: 'height:' + fallback.capsuleHeight + 'px;',
      topNavPlaceholderStyle: 'height:' + safeHeight + 'px;'
    };
  }
}

function countFiles(nodes) {
  var total = 0;
  (nodes || []).forEach(function (node) {
    if (!node) return;
    if (node.type === 'file' || node.path) {
      total += 1;
      return;
    }
    total += countFiles(node.children);
  });
  return total;
}

function countDirectChildren(node) {
  return Array.isArray(node && node.children) ? node.children.length : 0;
}

function matchKeyword(node, keyword) {
  if (!keyword) return true;
  var title = normalizeString(node.title).toLowerCase();
  var path = normalizeString(node.path).toLowerCase();
  return title.indexOf(keyword) >= 0 || path.indexOf(keyword) >= 0;
}

/**
 * Filter tree by keyword; keep ancestors of matching nodes.
 * Returns { tree, autoExpandIds }.
 */
function filterTree(nodes, keyword) {
  var kw = normalizeString(keyword).toLowerCase();
  if (!kw) {
    return { tree: nodes || [], autoExpandIds: [] };
  }

  var autoExpandIds = [];

  function walk(list) {
    var result = [];
    (list || []).forEach(function (node) {
      if (!node) return;
      var selfMatch = matchKeyword(node, kw);
      var childResult = walk(node.children || []);
      if (selfMatch || childResult.length) {
        var clone = Object.assign({}, node, { children: childResult });
        if (childResult.length) {
          autoExpandIds.push(node.id);
        }
        // 自身匹配的文件保留；自身匹配的文件夹若子项被过滤为空仍显示空壳无意义
        if (node.type === 'file' || node.path || childResult.length || selfMatch) {
          if (node.type === 'file' || node.path) {
            result.push(clone);
          } else if (childResult.length) {
            result.push(clone);
          } else if (selfMatch) {
            // 文件夹标题命中但无匹配子文件：仍展示文件夹（可展开看全部子树需回源）
            // 为便于定位，展示完整原子树
            clone.children = node.children || [];
            autoExpandIds.push(node.id);
            result.push(clone);
          }
        }
      }
    });
    return result;
  }

  return { tree: walk(nodes), autoExpandIds: autoExpandIds };
}

/**
 * 资源管理器风格扁平树：为每一层生成竖线/拐角引导（L / ├）。
 * ancestorContinues[i] = true 表示第 i 层祖先后面还有兄弟，需画竖线。
 */
function flattenTree(nodes, expandedMap, depth, ancestorContinues) {
  var rows = [];
  var d = depth || 0;
  var flags = ancestorContinues || [];
  var list = nodes || [];

  list.forEach(function (node, index) {
    if (!node) return;
    var isFile = node.type === 'file' || !!node.path;
    var childCount = countDirectChildren(node);
    var fileCount = isFile ? 0 : countFiles(node.children);
    var expanded = !isFile && !!expandedMap[node.id];
    var isLast = index === list.length - 1;

    // 祖先列：有后续兄弟则画通竖线，否则留空
    var guides = flags.map(function (continues) {
      return continues ? 'v' : 'e';
    });

    // 文件图标细分：pdf / doc / 其它统一文件
    var iconKind = 'file';
    if (!isFile) {
      iconKind = 'folder';
    } else {
      var ft = normalizeString(node.fileType).toLowerCase();
      if (ft === 'pdf') iconKind = 'pdf';
      else if (ft === 'doc' || ft === 'docx') iconKind = 'doc';
      else if (ft === 'ppt' || ft === 'pptx') iconKind = 'ppt';
      else if (ft === 'xls' || ft === 'xlsx') iconKind = 'xls';
      else iconKind = 'file';
    }

    rows.push({
      id: node.id,
      title: node.title,
      type: isFile ? 'file' : (node.type || 'folder'),
      iconKind: iconKind,
      path: node.path || '',
      fileType: node.fileType || '',
      depth: d,
      guides: guides,
      isLast: isLast,
      showElbow: d > 0,
      hasChildren: !isFile && childCount > 0,
      expanded: expanded,
      childCount: childCount,
      fileCount: fileCount,
      countLabel: !isFile && fileCount > 0 ? String(fileCount) + TEXTS.folderCountSuffix : '',
      isFile: isFile,
      motion: 'stable'
    });

    if (!isFile && expanded && node.children && node.children.length) {
      // 当前节点不是末子时，子层在该列继续画竖线
      var nextFlags = flags.concat([!isLast]);
      rows = rows.concat(flattenTree(node.children, expandedMap, d + 1, nextFlags));
    }
  });

  return rows;
}

function collectDescendantIds(parentId, rows) {
  var ids = [];
  var parentDepth = -1;
  var started = false;
  (rows || []).forEach(function (row) {
    if (!row || row.isSpacer) return;
    if (row.id === parentId) {
      parentDepth = row.depth;
      started = true;
      return;
    }
    if (!started) return;
    if (row.depth <= parentDepth) {
      started = false;
      return;
    }
    ids.push(row.id);
  });
  return ids;
}

/**
 * 展开块：用 height 过渡推动下方（微信小程序上可靠）。
 * heightRpx 用双行富裕估算，避免落定再撑开。
 */
function makeExpandBlock(childRows, heightRpx, animating) {
  var h = Math.max(0, Number(heightRpx) || 0);
  return {
    id: TREE_SPACER_ID,
    isExpandBlock: true,
    isSpacer: true,
    isFile: false,
    hasChildren: false,
    expanded: false,
    childRows: childRows || [],
    spacerAnimating: !!animating,
    spacerStyle: 'height:' + h + 'rpx;'
  };
}

/**
 * 给行打上内容动效（不改布局高度）。
 * motion: 'enter-prep' | 'enter' | 'leave' | 'stable'
 */
function applyContentMotion(rows, idSet, motion) {
  var set = idSet || {};
  var applyAll = !idSet;
  var indexInBatch = 0;
  return (rows || []).map(function (row) {
    if (!row || row.isSpacer || row.isExpandBlock) {
      return row;
    }
    if (!applyAll && !set[row.id]) {
      return row;
    }
    var delay = 0;
    if (motion === 'enter' || motion === 'leave') {
      delay = Math.min(indexInBatch, 8) * 16;
      indexInBatch += 1;
    } else if (motion === 'enter-prep') {
      indexInBatch += 1;
    }
    return Object.assign({}, row, {
      contentMotion: motion,
      contentMotionStyle: delay
        ? ('animation-delay:' + delay + 'ms;transition-delay:' + delay + 'ms;')
        : ''
    });
  });
}

function buildIdSet(ids) {
  var set = {};
  (ids || []).forEach(function (id) {
    if (id) set[id] = true;
  });
  return set;
}

function extractChildRows(rows, parentId) {
  var out = [];
  var parentDepth = -1;
  var started = false;
  (rows || []).forEach(function (row) {
    if (!row || row.isSpacer || row.isExpandBlock) return;
    if (row.id === parentId) {
      parentDepth = row.depth;
      started = true;
      return;
    }
    if (!started) return;
    if (row.depth <= parentDepth) {
      started = false;
      return;
    }
    out.push(row);
  });
  return out;
}

/**
 * 在 parentId 后插入展开块；可选跳过其子孙行（收起时用）。
 */
function buildRowsWithExpandBlock(rows, parentId, childRows, heightRpx, options) {
  var opts = options || {};
  var skipDescendants = !!opts.skipDescendants;
  var forceParentExpanded = opts.forceParentExpanded;
  var parentDepth = -1;
  var skipping = false;
  var out = [];

  (rows || []).forEach(function (row) {
    if (!row || row.isSpacer || row.isExpandBlock) return;

    if (skipping) {
      if (row.depth <= parentDepth) {
        skipping = false;
      } else {
        return;
      }
    }

    if (row.id === parentId) {
      var parentRow = row;
      if (forceParentExpanded === true || forceParentExpanded === false) {
        parentRow = Object.assign({}, row, { expanded: forceParentExpanded });
      }
      out.push(parentRow);
      out.push(makeExpandBlock(childRows, heightRpx, !!opts.animating));
      if (skipDescendants) {
        parentDepth = row.depth;
        skipping = true;
      }
      return;
    }

    out.push(row);
  });

  return out;
}

/** 更新列表里展开块的高度 / 子行动效 */
function mapExpandBlock(rows, updater) {
  return (rows || []).map(function (row) {
    if (!row || !row.isExpandBlock) return row;
    return updater(row);
  });
}

function buildBrandChips(tree) {
  return (tree || []).map(function (node, index) {
    var key = normalizeString(node.title).toUpperCase();
    var tone = 'default';
    var shortLabel = node.title;
    if (key.indexOf('CANON') >= 0) {
      tone = 'canon';
      shortLabel = 'CANON';
    } else if (key.indexOf('UNITED') >= 0 || key.indexOf('UI') >= 0) {
      tone = 'ui';
      shortLabel = '联影';
    } else if (key.indexOf('HOLOGIC') >= 0) {
      tone = 'hologic';
      shortLabel = 'HOLOGIC';
    }
    return {
      id: node.id,
      title: node.title,
      shortLabel: shortLabel,
      tone: tone,
      fileCount: countFiles(node.children),
      index: index
    };
  });
}

function buildResourceUrl(resourcePath) {
  var normalizedPath = normalizeString(resourcePath);
  if (!normalizedPath) return '';
  // 静态目录存的是原始文件路径；逐段编码，保留目录分隔符并保护文件名中的 &、#。
  var encodedPath = normalizedPath.split('/').map(encodeURIComponent).join('/');
  return avatar.joinApiUrl(encodedPath, avatar.getApiBaseUrl());
}

function openDocumentFileType(fileType) {
  var ft = normalizeString(fileType).toLowerCase();
  if (ft === 'pdf' || ft === 'doc' || ft === 'docx' || ft === 'xls' || ft === 'xlsx' || ft === 'ppt' || ft === 'pptx') {
    return ft;
  }
  return undefined;
}

function getFileName(resourcePath) {
  var normalized = normalizeString(resourcePath).replace(/\\/g, '/');
  var rawName = normalized.slice(normalized.lastIndexOf('/') + 1) || 'download';
  try {
    return decodeURIComponent(rawName);
  } catch (e) {
    return rawName;
  }
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  data: {
    texts: TEXTS,
    pageTitle: PAGE_TITLE,
    isEntered: false,
    keyword: '',
    isSearchVisible: false,
    isSearchExpanded: false,
    summaryText: '',
    brandChips: [],
    activeBrandId: '',
    visibleRows: [],
    emptyVisible: false,
    activeDownloadId: '',
    scrollIntoView: '',
    authState: 'checking',
    authMessage: '',
    isAuthorized: false,
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: ''
  },

  _sourceTree: [],
  _displayTree: [],
  _expandedMap: {},
  _enterTimer: null,
  _searchTimer: null,
  _treeMotionTimer: null,
  _treeAnimating: false,
  _totalFileCount: 0,
  _appliedKeyword: '',
  _entryTask: null,
  _entryAttempt: 0,
  _initialized: false,
  _pageVisible: false,
  _usedLogSaved: false,

  onLoad: function () {
    this._pageVisible = true;
    this.syncNavLayout();
    return this.ensureReady();
  },

  onShow: function () {
    this._pageVisible = true;
    return this.ensureReady();
  },

  onHide: function () {
    this._pageVisible = false;
  },

  ensureReady: async function (force) {
    var self = this;
    var foreground = auth.getForegroundVersion();
    if (this._entryTask && this._entryForeground === foreground) return this._entryTask;
    this._entryForeground = foreground;
    var attempt = this._entryAttempt = this._entryAttempt + 1;
    var isCurrent = function () {
      return !self._disposed && self._pageVisible && attempt === self._entryAttempt;
    };

    var task = (async function () {
      var allowed = await auth.ensureAuthorizedPage({
        route: PAGE_ROUTE,
        force: !!force,
        isCurrent: isCurrent,
        onStateChange: function (state) {
          if (!isCurrent()) return;
          // 已进入时复查不卸载目录，保持原来的展开状态与滚动位置；异常仍显示通用重试。
          if (state.status === 'checking' && self._initialized) return;
          self.setData({
            authState: state.status,
            authMessage: state.msg || '',
            isAuthorized: state.status === 'authenticated'
          });
        }
      });
      if (!allowed || !isCurrent()) return false;
      if (self._initialized && !auth.isCurrentSession(self._manualSessionContext)) {
        self._usedLogSaved = false;
      }
      self._manualSessionContext = auth.captureSessionContext();
      if (!self._initialized) {
        self._initialized = true;
        self.initTree();
      }
      self.saveUsedLog();
      return true;
    }()).finally(function () {
      if (self._entryTask === task) self._entryTask = null;
    });
    this._entryTask = task;
    return task;
  },

  retryAuth: function () {
    return this.ensureReady(true);
  },

  onUnload: function () {
    this._disposed = true;
    this._pageVisible = false;
    if (this._downloadTask) this._downloadTask.abort();
    if (this.data.activeDownloadId) wx.hideLoading();
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
    if (this._searchTimer) {
      clearTimeout(this._searchTimer);
      this._searchTimer = null;
    }
    if (this._treeMotionTimer) {
      clearTimeout(this._treeMotionTimer);
      this._treeMotionTimer = null;
    }
    this._treeAnimating = false;
  },

  saveUsedLog: function () {
    var self = this;
    if (this._usedLogSaved) return;
    this._usedLogSaved = true;
    var device = {
      platform: 'miniprogram', width: '', height: '', mobile: '', phone: '', os: '', tablet: ''
    };
    try {
      var info = typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : {};
      var brand = normalizeString(info.brand);
      var model = normalizeString(info.model);
      device.platform = normalizeString(info.platform) || 'miniprogram';
      device.width = info.screenWidth == null ? '' : String(info.screenWidth);
      device.height = info.screenHeight == null ? '' : String(info.screenHeight);
      device.mobile = [brand, model].filter(Boolean).join(' ') || model || brand;
      device.phone = model;
      device.os = normalizeString(info.system);
      // 小程序无 MobileDetect.tablet() 的可靠等价值，保留字段为空，不推断设备类型。
    } catch (e) {
      // 设备信息读取失败仍保留页面访问日志。
    }

    // 对齐旧 Uselog 的字段；Name/Login/RecodeDate 由既有后端按 session 写入。
    var context = auth.captureSessionContext();
    wx.request({
      url: avatar.joinApiUrl('/api/Document/SaveUsedlog', avatar.getApiBaseUrl()),
      method: 'POST',
      timeout: 20000,
      header: { 'content-type': 'application/json' },
      data: Object.assign({ sessionId: context.sessionId, page: USED_LOG_PAGE }, device),
      success: function (res) {
        if (self._disposed || !auth.isCurrentSession(context)) return;
        var result = res.data;
        if (res.statusCode < 200 || res.statusCode >= 300 || !result) return;
        if (result.success === false && auth.isAuthFailure(result)) {
          self.setData({ authState: 'unauthenticated', isAuthorized: false });
          auth.handleUnauthorized({ context: context, route: PAGE_ROUTE, message: result.msg });
        } else if (result.success === true) {
          auth.touchActiveTime();
        }
      },
      fail: function () {
        // 使用日志失败不阻断只读手册页面。
      }
    });
  },

  syncNavLayout: function () {
    this.setData(getNavLayout());
  },

  initTree: function () {
    var source = (manualTreeData && manualTreeData.tree) || [];
    this._sourceTree = source;
    this._totalFileCount = countFiles(source);
    this._expandedMap = {};
    // 默认仅展示根品牌折叠态，不自动展开深层
    this._displayTree = source;
    var brandChips = buildBrandChips(source);
    this._appliedKeyword = '';
    this.setData({
      brandChips: brandChips,
      summaryText: TEXTS.countPrefix + this._totalFileCount + TEXTS.countSuffix,
      keyword: '',
      isSearchVisible: false,
      isSearchExpanded: false,
      activeBrandId: '',
      emptyVisible: false
    });
    this.refreshVisibleRows();
    this.triggerContentEnter();
  },

  triggerContentEnter: function () {
    var self = this;
    if (self._enterTimer) clearTimeout(self._enterTimer);
    self.setData({ isEntered: false });
    self._enterTimer = setTimeout(function () {
      self._enterTimer = null;
      self.setData({ isEntered: true });
    }, ENTER_DELAY_MS);
  },

  refreshVisibleRows: function () {
    var rows = flattenTree(this._displayTree, this._expandedMap, 0);
    this.setData({
      visibleRows: rows,
      emptyVisible: !rows.length
    });
  },

  clearTreeMotionTimer: function () {
    if (this._treeMotionTimer) {
      clearTimeout(this._treeMotionTimer);
      this._treeMotionTimer = null;
    }
  },

  pxToRpx: function (px) {
    var value = Number(px) || 0;
    try {
      var sys = typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : {};
      var w = Number(sys.windowWidth) || 375;
      return Math.ceil(value * 750 / w);
    } catch (e) {
      return Math.ceil(value * 2);
    }
  },

  /**
   * 测量展开块内容真实高度（rpx）。
   * 即使外层 height:0 + overflow:hidden，inner 自身 layout 高度通常仍可测到。
   */
  measureExpandInnerHeightRpx: function (fallbackRpx, callback) {
    var self = this;
    var done = typeof callback === 'function' ? callback : function () {};
    var fallback = Math.max(0, Number(fallbackRpx) || 0);
    try {
      var query = wx.createSelectorQuery();
      if (typeof query.in === 'function') {
        query = query.in(self);
      }
      query
        .select('#manual-expand-inner')
        .boundingClientRect(function (rect) {
          var measured = rect && rect.height ? self.pxToRpx(rect.height) : 0;
          if (measured > 0) {
            done(measured + 1);
          } else {
            done(fallback);
          }
        })
        .exec();
    } catch (e) {
      done(fallback);
    }
  },

  // 对齐 VisitPlanAudit：输入只改草稿，点「搜索」/回车才过滤
  onKeywordInput: function (e) {
    this.setData({ keyword: normalizeString(e && e.detail && e.detail.value) });
  },

  onKeywordConfirm: function () {
    this.submitSearch();
  },

  toggleSearchPanel: function () {
    var self = this;
    if (self._searchTimer) {
      clearTimeout(self._searchTimer);
      self._searchTimer = null;
    }
    if (self.data.isSearchExpanded) {
      self.setData({ isSearchExpanded: false });
      self._searchTimer = setTimeout(function () {
        self._searchTimer = null;
        self.setData({ isSearchVisible: false });
      }, SEARCH_TRANSITION_MS);
      return;
    }

    if (self.data.isSearchVisible) {
      self.setData({ isSearchExpanded: true });
      return;
    }

    self.setData({ isSearchVisible: true });
    self._searchTimer = setTimeout(function () {
      self._searchTimer = null;
      self.setData({ isSearchExpanded: true });
    }, 20);
  },

  submitSearch: function () {
    this.applyKeyword(this.data.keyword);
  },

  clearKeyword: function () {
    var self = this;
    if (!self.data.keyword && !self._appliedKeyword) {
      return;
    }

    if (self._searchTimer) {
      clearTimeout(self._searchTimer);
      self._searchTimer = null;
    }

    self.setData({ keyword: '', isSearchExpanded: false });
    self._searchTimer = setTimeout(function () {
      self._searchTimer = null;
      self.setData({ isSearchVisible: false });
    }, SEARCH_TRANSITION_MS);
    self.applyKeyword('');
  },

  applyKeyword: function (keyword) {
    var kw = normalizeString(keyword);
    this._appliedKeyword = kw;
    this.clearTreeMotionTimer();
    this._treeAnimating = false;
    var filtered = filterTree(this._sourceTree, kw);
    this._displayTree = filtered.tree;
    this._expandedMap = {};
    // 搜索时自动展开匹配路径祖先
    (filtered.autoExpandIds || []).forEach(function (id) {
      this._expandedMap[id] = true;
    }.bind(this));
    // 若有关键字，展开所有品牌根方便浏览
    if (kw) {
      (this._displayTree || []).forEach(function (n) {
        if (n && n.id) this._expandedMap[n.id] = true;
      }.bind(this));
    }
    var matchCount = countFiles(this._displayTree);
    this.setData({
      keyword: kw,
      activeBrandId: '',
      summaryText: kw
        ? TEXTS.countPrefix + matchCount + TEXTS.countSuffix
        : TEXTS.countPrefix + this._totalFileCount + TEXTS.countSuffix
    });
    this.refreshVisibleRows();
  },

  onBrandChipTap: function (e) {
    var self = this;
    var id = normalizeString(e && e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.id);
    if (!id) return;
    if (this._treeAnimating) return;

    this._appliedKeyword = '';
    this._displayTree = this._sourceTree;

    // 再次点击同一品牌 → 取消选择，并用收起动画收起该品牌
    if (this.data.activeBrandId === id) {
      this.setData({
        keyword: '',
        activeBrandId: '',
        summaryText: TEXTS.countPrefix + this._totalFileCount + TEXTS.countSuffix
      });
      if (this._expandedMap[id]) {
        this.collapseTreeNode(id);
      } else {
        this.clearTreeMotionTimer();
        this._treeAnimating = false;
        this._expandedMap = {};
        this.refreshVisibleRows();
      }
      return;
    }

    // 选中品牌：其它先收起，目标品牌用展开动画打开
    var alreadyOpen = !!this._expandedMap[id];
    this.clearTreeMotionTimer();
    this._treeAnimating = false;
    this._expandedMap = {};
    this.setData({
      keyword: '',
      activeBrandId: id,
      summaryText: TEXTS.countPrefix + this._totalFileCount + TEXTS.countSuffix
    });

    if (alreadyOpen) {
      // 已是展开态时不再重播，仅保证只展开该品牌
      this._expandedMap[id] = true;
      this.refreshVisibleRows();
      this.scrollToTreeRow(id);
      return;
    }

    // 先渲染为全部收起，再走与点击文件夹相同的 expandTreeNode 动画
    this.refreshVisibleRows();
    setTimeout(function () {
      self.expandTreeNode(id);
      self.scrollToTreeRow(id);
    }, 24);
  },

  scrollToTreeRow: function (id) {
    var self = this;
    var rowId = normalizeString(id);
    if (!rowId) return;
    setTimeout(function () {
      self.setData({ scrollIntoView: 'row-' + rowId });
      setTimeout(function () {
        self.setData({ scrollIntoView: '' });
      }, 400);
    }, 40);
  },

  onRowTap: function (e) {
    var self = this;
    var id = normalizeString(e && e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.id);
    if (!id || id === TREE_SPACER_ID) return;
    var row = (this.data.visibleRows || []).find(function (r) {
      return r.id === id;
    });
    if (!row || row.isSpacer) return;

    if (row.isFile) {
      this.openManualFile(row);
      return;
    }

    if (!row.hasChildren) return;
    if (this._treeAnimating) return;

    if (row.expanded) {
      this.collapseTreeNode(id);
      return;
    }

    this.expandTreeNode(id);
  },

  /**
   * 展开时序（双行问题修复前版本）：
   * 1) 离屏测 inner 真实高度
   * 2) height 0→实测 H 推动下方
   * 3) 撑开开始 40ms 后子行淡入
   * 4) 结束后 height:auto 再扁平化
   */
  expandTreeNode: function (id) {
    var self = this;
    var currentRows = this.data.visibleRows || [];

    var tempMap = Object.assign({}, this._expandedMap);
    tempMap[id] = true;
    var fullRows = flattenTree(this._displayTree, tempMap, 0);
    var childRows = extractChildRows(fullRows, id);
    if (!childRows.length) {
      this._expandedMap[id] = true;
      this.refreshVisibleRows();
      return;
    }

    var enterSet = buildIdSet(childRows.map(function (r) { return r.id; }));
    var fallbackHeight = childRows.length * TREE_ROW_HEIGHT_RPX;
    var prepChildren = applyContentMotion(childRows, enterSet, 'enter-prep');

    this._treeAnimating = true;
    this.clearTreeMotionTimer();

    // Phase 1：离屏 auto 测量（不顶开下方）
    var phase1 = buildRowsWithExpandBlock(currentRows, id, prepChildren, 0, {
      forceParentExpanded: true,
      animating: false
    });
    phase1 = mapExpandBlock(phase1, function (block) {
      return Object.assign({}, block, {
        spacerAnimating: false,
        spacerStyle:
          'position:absolute;left:0;right:0;top:0;height:auto;overflow:visible;' +
          'visibility:hidden;pointer-events:none;z-index:-1;'
      });
    });
    this.setData({ visibleRows: phase1 }, function () {
      self._treeMotionTimer = setTimeout(function () {
        self.measureExpandInnerHeightRpx(fallbackHeight, function (measuredRpx) {
          var targetHeight = Math.max(measuredRpx, fallbackHeight);

          // Phase 2：height:0 + transition
          var phase2 = mapExpandBlock(phase1, function (block) {
            return Object.assign({}, block, {
              childRows: prepChildren,
              spacerAnimating: true,
              spacerStyle: 'height:0;overflow:hidden;'
            });
          });
          self.setData({ visibleRows: phase2 }, function () {
            // Phase 3：撑开到实测高度
            self._treeMotionTimer = setTimeout(function () {
              var phase3 = mapExpandBlock(phase2, function (block) {
                return Object.assign({}, block, {
                  childRows: prepChildren,
                  spacerAnimating: true,
                  spacerStyle: 'height:' + targetHeight + 'rpx;overflow:hidden;'
                });
              });
              self.setData({ visibleRows: phase3 });

              // Phase 4：撑开开始 40ms 后接内容淡入
              self._treeMotionTimer = setTimeout(function () {
                var fadeChildren = applyContentMotion(childRows, enterSet, 'enter');
                var phase4 = mapExpandBlock(phase3, function (block) {
                  return Object.assign({}, block, {
                    childRows: fadeChildren,
                    spacerAnimating: true,
                    spacerStyle: 'height:' + targetHeight + 'rpx;overflow:hidden;'
                  });
                });
                self.setData({ visibleRows: phase4 });

                // Phase 5：auto 消残差，再扁平化
                var settleWait = Math.max(TREE_SPACER_MS - TREE_ANIM_GAP_MS, TREE_FADE_MS) + 20;
                self._treeMotionTimer = setTimeout(function () {
                  var phase5 = mapExpandBlock(phase4, function (block) {
                    return Object.assign({}, block, {
                      childRows: fadeChildren,
                      spacerAnimating: false,
                      spacerStyle: 'height:auto;overflow:visible;'
                    });
                  });
                  self.setData({ visibleRows: phase5 }, function () {
                    self._treeMotionTimer = setTimeout(function () {
                      self._treeMotionTimer = null;
                      self._expandedMap[id] = true;
                      self._treeAnimating = false;
                      self.refreshVisibleRows();
                    }, 24);
                  });
                }, settleWait);
              }, TREE_ANIM_GAP_MS);
            }, 20);
          });
        });
      }, 24);
    });
  },

  /**
   * 收起时序（双行问题修复前版本）：
   * 1) 包进展开块并用实测高度锁定
   * 2) leave 淡出
   * 3) 40ms 后高度收到 0
   */
  collapseTreeNode: function (id) {
    var self = this;
    var currentRows = this.data.visibleRows || [];
    var leaveIds = collectDescendantIds(id, currentRows);
    if (!leaveIds.length) {
      this._expandedMap[id] = false;
      this.refreshVisibleRows();
      return;
    }

    var childRows = extractChildRows(currentRows, id);
    var leaveSet = buildIdSet(leaveIds);
    var fallbackHeight = childRows.length * TREE_ROW_HEIGHT_RPX;
    this._treeAnimating = true;
    this.clearTreeMotionTimer();

    // Phase 1：包进展开块；先用 auto 便于测量
    var stableChildren = applyContentMotion(childRows, leaveSet, 'stable');
    var phase1 = buildRowsWithExpandBlock(currentRows, id, stableChildren, fallbackHeight, {
      skipDescendants: true,
      forceParentExpanded: false,
      animating: false
    });
    phase1 = mapExpandBlock(phase1, function (block) {
      return Object.assign({}, block, {
        spacerAnimating: false,
        spacerStyle: 'height:auto;overflow:visible;'
      });
    });
    this.setData({ visibleRows: phase1 }, function () {
      self._treeMotionTimer = setTimeout(function () {
        self.measureExpandInnerHeightRpx(fallbackHeight, function (measuredRpx) {
          var startHeight = Math.max(measuredRpx, fallbackHeight);

          // Phase 2：锁定实测高度 + leave 淡出
          var leavingChildren = applyContentMotion(childRows, leaveSet, 'leave');
          var phase2 = mapExpandBlock(phase1, function (block) {
            return Object.assign({}, block, {
              childRows: leavingChildren,
              spacerAnimating: true,
              spacerStyle: 'height:' + startHeight + 'rpx;'
            });
          });
          self.setData({ visibleRows: phase2 });

          // Phase 3：淡出开始 40ms 后收高度
          self._treeMotionTimer = setTimeout(function () {
            var phase3 = mapExpandBlock(phase2, function (block) {
              return Object.assign({}, block, {
                childRows: leavingChildren,
                spacerAnimating: true,
                spacerStyle: 'height:0;'
              });
            });
            self.setData({ visibleRows: phase3 });

            self._treeMotionTimer = setTimeout(function () {
              self._treeMotionTimer = null;
              self._expandedMap[id] = false;
              leaveIds.forEach(function (lid) {
                if (self._expandedMap[lid]) {
                  delete self._expandedMap[lid];
                }
              });
              self._treeAnimating = false;
              self.refreshVisibleRows();
            }, TREE_SPACER_MS);
          }, TREE_ANIM_GAP_MS);
        });
      }, 24);
    });
  },

  openManualFile: async function (row) {
    var self = this;
    var path = normalizeString(row && row.path);
    if (!path) {
      wx.showToast({ title: TEXTS.fileUnavailable, icon: 'none' });
      return;
    }

    if (!avatar.getApiBaseUrl()) {
      wx.showToast({ title: TEXTS.missingApiBaseUrl, icon: 'none' });
      return;
    }

    if (self.data.activeDownloadId) return;
    // 下载前复用通用鉴权；服务端失效跳登录，网络异常走组件重试。
    if (!(await this.ensureReady()) || this._disposed || !this._pageVisible) return;
    if (self.data.activeDownloadId) return;
    var context = auth.captureSessionContext();
    var isCurrent = function () { return !self._disposed && auth.isCurrentSession(context); };

    var url = buildResourceUrl(path);
    if (!url) {
      wx.showToast({ title: TEXTS.fileUnavailable, icon: 'none' });
      return;
    }

    self.setData({ activeDownloadId: row.id });
    wx.showLoading({ title: TEXTS.downloading, mask: true });

    this._downloadTask = downloads.downloadFile({
      isCurrent: isCurrent,
      url: url,
      timeout: REQUEST_TIMEOUT_MS,
      success: function (res) {
        // 打开微信文档/分享页之前结束下载遮罩，避免遮罩留在新页面。
        wx.hideLoading();
        if (res.statusCode < 200 || res.statusCode >= 300 || !res.tempFilePath) {
          self.copyLinkFallback(url, TEXTS.openFailed + ' (' + (res.statusCode || '') + ')');
          return;
        }
        var fileType = openDocumentFileType(row.fileType);
        if (fileType) {
          wx.openDocument({
            filePath: res.tempFilePath,
            showMenu: true,
            fileType: fileType,
            fail: function () {
              if (isCurrent()) self.copyLinkFallback(url, TEXTS.openFailedCopy);
            }
          });
          return;
        }

        // 微信仅支持七种 office/PDF 类型；其它旧网页直链文件改用临时文件分享。
        if (typeof wx.shareFileMessage === 'function') {
          wx.shareFileMessage({
            filePath: res.tempFilePath,
            fileName: getFileName(path),
            fail: function (error) {
              // 取消选择联系人是用户操作，不改写剪贴板或提示下载失败。
              if (!isCurrent() || /cancel/i.test(error && error.errMsg || '')) return;
              self.copyLinkFallback(url, TEXTS.shareFailed);
            }
          });
          return;
        }
        self.copyLinkFallback(url, TEXTS.shareFailed);
      },
      fail: function () {
        self.copyLinkFallback(url, TEXTS.openFailedCopy);
      },
      complete: function () {
        wx.hideLoading();
        self.setData({ activeDownloadId: '' });
        self._downloadTask = null;
      }
    });
  },

  copyLinkFallback: function (url, toastTitle) {
    wx.setClipboardData({
      data: url,
      success: function () {
        wx.showToast({ title: toastTitle || TEXTS.linkCopied, icon: 'none' });
      },
      fail: function () {
        wx.showToast({ title: TEXTS.openFailed, icon: 'none' });
      }
    });
  },

  goBack: function () {
    var pages = getCurrentPages();
    if (Array.isArray(pages) && pages.length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }
    wx.reLaunch({ url: '/pages/Home/Home' });
  }
}, {"title":"维修手册","customNavigation":true}));
