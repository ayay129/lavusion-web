// 默认兜底下载链接（页面加载后会自动从 /m-api/api/app/releases/latest.js 拉取后台已发布版本）
window.LAVUSION_CONFIG = {
  version: '1.2.6',
  manifestScriptUrl: '/m-api/api/app/releases/latest.js?app_id=imgsearch&channel=stable',
  downloads: {
    macos: 'https://lavusion-pkg-1255642211.cos.ap-guangzhou.myqcloud.com/version1.2.6/%E8%A7%88%E6%82%9F%E6%89%BE%E5%9B%BE-1.2.6-arm64-cn.dmg',
    windows: 'https://lavusion-pkg-1255642211.cos.ap-guangzhou.myqcloud.com/version1.2.6/imgsearch-windows-cn-v1.2.6.zip'
  }
};
