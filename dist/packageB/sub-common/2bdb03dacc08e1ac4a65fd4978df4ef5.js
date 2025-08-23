"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["sub-common/2bdb03dacc08e1ac4a65fd4978df4ef5"],{

/***/ "./src/usehooks/useDeviceModel.ts":
/*!****************************************!*\
  !*** ./src/usehooks/useDeviceModel.ts ***!
  \****************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export getFingerprint */
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);

function generateShortId() {
  // 生成8位随机ID
  return Math.random().toString(36).substr(2, 8);
}
function getFingerprint() {
  try {
    var _accountInfo$miniProg;
    var sysInfo = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getWindowInfo();
    var deviceInfo = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getDeviceInfo();
    var accountInfo = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getAccountInfoSync();

    // 安全地获取系统信息，提供默认值
    var _ref = deviceInfo || {},
      _ref$brand = _ref.brand,
      brand = _ref$brand === void 0 ? deviceInfo.brand : _ref$brand,
      _ref$model = _ref.model,
      model = _ref$model === void 0 ? deviceInfo.model : _ref$model,
      _ref$system = _ref.system,
      system = _ref$system === void 0 ? deviceInfo.system : _ref$system,
      _ref$platform = _ref.platform,
      platform = _ref$platform === void 0 ? deviceInfo.platform : _ref$platform;
    var appId = (accountInfo === null || accountInfo === void 0 || (_accountInfo$miniProg = accountInfo.miniProgram) === null || _accountInfo$miniProg === void 0 ? void 0 : _accountInfo$miniProg.appId) || 'unknown';

    // 拼接关键信息
    var raw = "".concat(brand, "|").concat(model, "|").concat(system, "|").concat(platform, "|").concat(appId);

    // 优化哈希算法，生成更短的哈希值
    var hash = 0;
    for (var i = 0; i < raw.length; i++) {
      hash = (hash << 5) - hash + raw.charCodeAt(i);
      hash = hash & hash; // 转换为32位整数
    }

    // 转换为16进制并取前8位
    var shortHash = Math.abs(hash).toString(16).slice(0, 8);

    // 获取或生成短ID
    var shortId = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync('deviceShortId');
    if (!shortId) {
      shortId = generateShortId();
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().setStorageSync('deviceShortId', shortId);
    }

    // 生成更短的指纹格式：fp_哈希8位_随机8位
    return "fp_".concat(shortHash, "_").concat(shortId);
  } catch (error) {
    console.error('生成指纹失败:', error);

    // 失败时的备用方案
    var fallbackId = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync('fallbackDeviceId');
    if (!fallbackId) {
      fallbackId = 'fb_' + Date.now().toString(36) + '_' + generateShortId();
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().setStorageSync('fallbackDeviceId', fallbackId);
    }
    return fallbackId;
  }
}

/***/ })

}]);
//# sourceMappingURL=2bdb03dacc08e1ac4a65fd4978df4ef5.js.map