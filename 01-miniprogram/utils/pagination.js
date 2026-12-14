'use strict';

// 查询只接受可序列化的普通数据，隔离表单编辑与已经提交的分页条件。
function cloneQuery(query) {
  return JSON.parse(JSON.stringify(query || {}));
}

function createPagination({ pageSize, fetchPage, onChange }) {
  let state = {
    list: [],
    pageNo: 1,
    pageSize,
    totalCount: 0,
    hasMore: false,
    hasLoaded: false,
    isLoading: false,
    isLoadingMore: false,
    error: null,
    errorPhase: ''
  };
  let query = {};
  let meta = {};
  let generation = 0;
  let disposed = false;
  let activeRequest = null;

  function run(append) {
    const requestGeneration = ++generation;
    const requestQuery = cloneQuery(query);
    const requestMeta = Object.assign({}, meta);
    const pageNo = append ? state.pageNo + 1 : 1;
    const requestPageSize = state.pageSize;
    const loadedCount = append ? state.list.length : 0;
    const isCurrent = () => !disposed && requestGeneration === generation;
    const emit = (type) => {
      if (!isCurrent()) return;
      onChange(Object.assign({}, state, { list: state.list.slice() }), {
        type,
        append,
        query: cloneQuery(requestQuery),
        meta: Object.assign({}, requestMeta),
        isCurrent
      });
    };

    // 重试开始时保留错误阶段，页面可以继续显示禁用的重试按钮。
    state = Object.assign({}, state, { isLoading: !append, isLoadingMore: append });
    emit('start');
    activeRequest = Promise.resolve().then(() => {
      if (!isCurrent()) return;
      return fetchPage({
        query: cloneQuery(requestQuery),
        pageNo,
        pageSize: requestPageSize,
        append,
        loadedCount,
        meta: Object.assign({}, requestMeta)
      });
    }).then((result) => {
      if (!isCurrent()) return;
      state = {
        list: append ? state.list.concat(result.list) : result.list.slice(),
        pageNo: result.pageNo,
        pageSize: result.pageSize,
        totalCount: result.totalCount,
        hasMore: result.hasMore,
        hasLoaded: true,
        isLoading: false,
        isLoadingMore: false,
        error: null,
        errorPhase: ''
      };
      emit('success');
    }, (error) => {
      if (!isCurrent()) return;
      state = Object.assign({}, state, { isLoading: false, isLoadingMore: false });
      // 公共请求层用 discarded 标记账号/环境切换；只收尾，不显示业务错误。
      if (error && error.discarded) {
        emit('discarded');
        return;
      }
      if (!append) {
        state = Object.assign({}, state, { list: [], pageNo: 1, totalCount: 0, hasMore: false });
      }
      state = Object.assign({}, state, { hasLoaded: true, error, errorPhase: append ? 'more' : 'reload' });
      emit('error');
    }).finally(() => {
      // 旧请求不能释放新请求的锁，也不能结束新一轮刷新提示。
      if (isCurrent()) activeRequest = null;
    });
    return activeRequest;
  }

  function reload(nextQuery, nextMeta) {
    if (disposed) return Promise.resolve();
    query = cloneQuery(nextQuery);
    meta = Object.assign({}, nextMeta);
    return run(false);
  }

  function loadMore() {
    if (disposed) return Promise.resolve();
    if (state.isLoading || state.isLoadingMore) return activeRequest || Promise.resolve();
    if (!state.hasLoaded || !state.hasMore || state.errorPhase === 'reload') return Promise.resolve();
    return run(true);
  }

  function retry() {
    if (disposed) return Promise.resolve();
    if (state.isLoading || state.isLoadingMore) return activeRequest || Promise.resolve();
    if (state.errorPhase === 'reload') return run(false);
    if (state.errorPhase === 'more') return loadMore();
    return Promise.resolve();
  }

  function dispose() {
    disposed = true;
    generation += 1;
    activeRequest = null;
  }

  // 页面先验证账号与缓存时效；这里只接受完整的成功快照，恢复后继续下一页。
  function restore(snapshot, nextQuery, nextMeta) {
    if (disposed || !snapshot || !Array.isArray(snapshot.list)
      || !Number.isInteger(snapshot.pageNo) || snapshot.pageNo < 1
      || !Number.isInteger(snapshot.pageSize) || snapshot.pageSize < 1
      || !Number.isFinite(snapshot.totalCount) || snapshot.totalCount < snapshot.list.length
      || typeof snapshot.hasMore !== 'boolean' || snapshot.error || snapshot.errorPhase
      || snapshot.isLoading || snapshot.isLoadingMore || snapshot.hasLoaded === false) return false;
    const restoredQuery = cloneQuery(nextQuery);
    const restoredGeneration = ++generation;
    activeRequest = null;
    query = restoredQuery;
    meta = Object.assign({}, nextMeta);
    state = {
      list: snapshot.list.slice(), pageNo: snapshot.pageNo, pageSize: snapshot.pageSize,
      totalCount: snapshot.totalCount, hasMore: snapshot.hasMore, hasLoaded: true,
      isLoading: false, isLoadingMore: false, error: null, errorPhase: ''
    };
    onChange(Object.assign({}, state, { list: state.list.slice() }), {
      type: 'restore', append: false, query: cloneQuery(query), meta: Object.assign({}, meta),
      isCurrent: () => !disposed && restoredGeneration === generation
    });
    return true;
  }

  return { reload, loadMore, retry, restore, dispose };
}

module.exports = { createPagination };
