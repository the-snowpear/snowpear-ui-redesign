'use strict';

const { createPagination } = require('../../utils/pagination');
const auth = require('../../utils/auth');
const { requestQuickApplyApi } = require('../Apply/quickapply/common');

// 每个审批子区各持查询快照；关闭、换单和卸载时统一销毁，迟到响应不能回写其它设备。
function disposeHistoryPagers(page) {
  page._historyGeneration = (page._historyGeneration || 0) + 1;
  Object.values(page._historyPagers || {}).forEach((pager) => pager.dispose());
  page._historyPagers = {};
}

function loadHistory(page, options, query) {
  const key = options.key;
  page._historyPagers = page._historyPagers || {};
  if (page._historyPagers[key]) page._historyPagers[key].dispose();
  const owner = page._historyGeneration || 0;
  const current = () => !page._disposed && page.data.isPopupVisible && !page._popupCloseTimer
    && owner === (page._historyGeneration || 0);
  let lastPayload = null;
  const pager = createPagination({
    pageSize: options.pageSize || 50,
    fetchPage: async (request) => {
      const response = await requestQuickApplyApi(options.endpoint, Object.assign({}, request.query, {
        pageNo: request.pageNo, pageSize: request.pageSize
      }));
      if (!response || response.success === false) {
        const error = new Error(response && response.msg || '加载履历失败');
        error.result = response;
        throw error;
      }
      const payload = response.data || {};
      if (current() && page._historyPagers[key] === pager) lastPayload = payload;
      const rows = payload.list || payload.List || [];
      const items = options.mapItems(rows).map((item, index) => Object.assign({}, item, {
        // 业务 ID 可重复，不去重；渲染 key 使用本次查询中的连续行号。
        _historyKey: key + '-' + (request.loadedCount + index)
      }));
      const total = Number(payload.totalCount == null ? payload.TotalCount : payload.totalCount);
      const hasMore = typeof payload.hasMore === 'boolean' ? payload.hasMore : payload.HasMore;
      return {
        list: items,
        totalCount: Number.isFinite(total) ? total : request.loadedCount + items.length,
        pageNo: Number(payload.pageNo || payload.PageNo) || request.pageNo,
        pageSize: Number(payload.pageSize || payload.PageSize) || request.pageSize,
        hasMore: typeof hasMore === 'boolean' ? hasMore : false
      };
    },
    onChange: (state, event) => {
      if (!current() || !event.isCurrent()) return;
      const loadState = state.isLoading || state.isLoadingMore ? 'loading'
        : state.errorPhase ? 'error' : state.hasLoaded && !state.hasMore ? 'finished' : 'hidden';
      const patch = {
        ['historyPaging.' + key]: { loadState, totalCount: state.totalCount, hasMore: state.hasMore,
          loading: state.isLoading || state.isLoadingMore, failed: !!state.errorPhase }
      };
      if (event.type === 'success' || event.type === 'error') {
        patch[options.listKey] = state.list;
        if (options.badgeKey) patch['detailTabBadges.' + options.badgeKey] = state.totalCount;
      }
      Object.assign(patch, options.onState ? options.onState(state, event, lastPayload) : {});
      page.setData(patch);
      if (event.type === 'error' && state.error && state.error.result && page.handleRequestFailure) {
        // 普通失败已由组件显示；鉴权失败继续使用页面既有清理和跳登录处理。
        const result = state.error.result;
        if (auth.isAuthFailure(result))
          page.handleRequestFailure(result, '加载履历失败');
      }
    }
  });
  page._historyPagers[key] = pager;
  return pager.reload(query);
}

function loadMoreHistory(page, key) {
  const pager = page._historyPagers && page._historyPagers[key];
  if (pager && page.data.isPopupVisible && !page._popupCloseTimer) return pager.loadMore();
  return Promise.resolve();
}

function retryHistory(page, event) {
  const key = event && event.currentTarget && event.currentTarget.dataset.key;
  const pager = page._historyPagers && page._historyPagers[key];
  return pager ? pager.retry() : Promise.resolve();
}

module.exports = { loadHistory, loadMoreHistory, retryHistory, disposeHistoryPagers };
