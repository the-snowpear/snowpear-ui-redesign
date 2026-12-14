const SOURCE_OPTIONS = [
  { key: 'camera', label: '打开手机摄像头' },
  { key: 'album', label: '打开本地相册' },
  { key: 'localFile', label: '打开本地文件' },
  { key: 'messageFile', label: '从聊天记录选取文件' }
];

function normalizeString(value) {
  return value === undefined || value === null ? '' : String(value).trim();
}

function isCancelError(error) {
  const message = normalizeString(error && error.errMsg);
  return message.indexOf('cancel') >= 0 || message.indexOf('取消') >= 0;
}

function getFileExtension(path) {
  const matched = normalizeString(path).match(/\.([a-z0-9]+)(?:\?|#|$)/i);
  return matched ? matched[1].toLowerCase() : '';
}

function buildDefaultName(source, index, path) {
  const ext = getFileExtension(path) || (source === 'camera' || source === 'album' ? 'jpg' : 'file');
  const prefix = source === 'camera' ? 'camera' : source === 'album' ? 'image' : 'file';
  return `${prefix}-${index + 1}.${ext}`;
}

function normalizeFiles(files, source) {
  return (files || []).map((file, index) => {
    const raw = typeof file === 'string' ? { path: file } : (file || {});
    const path = normalizeString(raw.path || raw.tempFilePath);
    const name = normalizeString(raw.name || raw.fileName) || buildDefaultName(source, index, path);
    return {
      id: `${source}-${Date.now()}-${index}`,
      path,
      tempFilePath: path,
      name,
      size: raw.size || 0,
      type: normalizeString(raw.type) || getFileExtension(name),
      source
    };
  }).filter((file) => file.path);
}

function chooseImageFiles(source, count) {
  if (typeof wx.chooseImage !== 'function') {
    return Promise.reject(new Error('当前微信环境不支持选择图片'));
  }

  return new Promise((resolve, reject) => {
    wx.chooseImage({
      count,
      sizeType: ['compressed'],
      sourceType: [source],
      success: (result) => {
        const tempFiles = result.tempFiles && result.tempFiles.length
          ? result.tempFiles
          : (result.tempFilePaths || []).map((path) => ({ path }));
        resolve(tempFiles);
      },
      fail: reject
    });
  });
}

function chooseMessageFiles(count, extensions) {
  if (typeof wx.chooseMessageFile !== 'function') {
    return Promise.reject(new Error('当前微信环境不支持从聊天记录选取文件'));
  }

  return new Promise((resolve, reject) => {
    wx.chooseMessageFile({
      count,
      type: 'file',
      ...(extensions.length ? { extension: extensions } : {}),
      success: (result) => resolve(result.tempFiles || []),
      fail: reject
    });
  });
}

function chooseLocalFiles(count, extensions) {
  // wx.chooseFile is not available in every WeChat runtime, so keep it guarded.
  if (typeof wx.chooseFile !== 'function') {
    return Promise.reject(new Error('当前微信环境不支持打开本地文件'));
  }

  return new Promise((resolve, reject) => {
    wx.chooseFile({
      count,
      type: 'all',
      ...(extensions.length ? { extension: extensions } : {}),
      success: (result) => resolve(result.tempFiles || []),
      fail: reject
    });
  });
}

Component({
  properties: {
    text: {
      type: String,
      value: '选择文件'
    },
    disabled: {
      type: Boolean,
      value: false
    },
    count: {
      type: Number,
      value: 9
    },
    extensions: {
      type: Array,
      value: []
    },
    variant: {
      type: String,
      value: 'outline'
    }
  },

  methods: {
    openSourceSheet() {
      if (this.data.disabled) {
        return;
      }

      wx.showActionSheet({
        itemList: SOURCE_OPTIONS.map((item) => item.label),
        success: (result) => {
          const option = SOURCE_OPTIONS[result.tapIndex];
          if (option) {
            this.chooseBySource(option.key);
          }
        }
      });
    },

    chooseBySource(source) {
      const count = Math.max(1, Number(this.data.count) || 1);
      const extensions = Array.isArray(this.data.extensions) ? this.data.extensions : [];
      let task;

      if (source === 'camera') {
        task = chooseImageFiles('camera', count);
      } else if (source === 'album') {
        task = chooseImageFiles('album', count);
      } else if (source === 'localFile') {
        task = chooseLocalFiles(count, extensions);
      } else {
        task = chooseMessageFiles(count, extensions);
      }

      task.then((files) => {
        const normalizedFiles = normalizeFiles(files, source);
        if (normalizedFiles.length) {
          this.triggerEvent('select', { source, files: normalizedFiles });
        }
      }).catch((error) => {
        if (isCancelError(error)) {
          return;
        }

        const message = (error && error.message) || '选择文件失败';
        wx.showToast({ title: message, icon: 'none' });
        this.triggerEvent('fail', { source, message, error });
      });
    }
  }
});
