Component({
  properties: {
    state: { type: String, value: 'hidden' },
    loadingText: { type: String, value: '加载中...' },
    errorText: { type: String, value: '加载失败，请上拉或点击重试' },
    finishedText: { type: String, value: '没有更多了' }
  },
  methods: {
    onRetry() {
      // 仅错误态发出事件；请求去重由页面使用的分页实例负责。
      if (this.data.state === 'error') this.triggerEvent('retry');
    }
  }
});
