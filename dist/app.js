"use strict";
require("./prebundle/vendors-node_modules_taro_weapp_prebundle_react-dom_js.js");
require("./prebundle/vendors-node_modules_taro_weapp_prebundle_chunk-7JXLLZAD_js.js");
require("./prebundle/vendors-node_modules_taro_weapp_prebundle_tailwind-merge_js.js");
require("./prebundle/vendors-node_modules_taro_weapp_prebundle_chunk-ZV43YDL2_js.js");
require("./prebundle/vendors-node_modules_taro_weapp_prebundle_tarojs_plugin-framework-react_dist_runtime_js.js");
require("./prebundle/vendors-node_modules_taro_weapp_prebundle_tarojs_plugin-platform-weapp_dist_runtime_js.js");
require("./prebundle/node_modules_taro_weapp_prebundle_tarojs_runtime_js.js");
require("./prebundle/vendors-node_modules_taro_weapp_prebundle_chunk-EUVADWLQ_js.js");
require("./prebundle/vendors-node_modules_taro_weapp_prebundle_tarojs_taro_js.js");
require("./prebundle/remoteEntry.js");
require("./prebundle/node_modules_taro_weapp_prebundle_react_jsx-runtime_js.js");
require("./prebundle/node_modules_taro_weapp_prebundle_react_js.js");
require("./prebundle/node_modules_taro_weapp_prebundle_clsx_js.js");

require("./common");
require("./vendors");
require("./taro");
require("./runtime");

(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["app"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=app!./src/app.ts":
/*!******************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=app!./src/app.ts ***!
  \******************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./actions/api */ "./src/actions/api.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./data/route */ "./src/data/route.ts");
/* harmony import */ var _utils_scanDetection__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./utils/scanDetection */ "./src/utils/scanDetection.ts");
/* harmony import */ var _actions_qrcode__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./actions/qrcode */ "./src/actions/qrcode.ts");











// 微信登录响应接口

function App(_ref) {
  var children = _ref.children;
  (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.useLaunch)(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_5__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])().m(function _callee() {
    var localUserInfo;
    return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          // 加载字体
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().loadFontFace({
            global: true,
            family: 'HYQiHei',
            source: "url(\"https://odefonts.oss-cn-shanghai.aliyuncs.com/siyuansong/SourceHanSerifCN-Light.otf\")",
            success: function success() {
              return console.log("Loaded weight HYQiHeiY4");
            },
            fail: function fail(err) {
              return console.error("Failed to load weight HYQiHeiY4", err);
            }
          });

          // 检查本地是否已有用户信息
          localUserInfo = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync('userInfo'); // 如果本地没有用户信息或者没有 accessToken，则进行登录
          if (localUserInfo.accessToken) {
            _context.n = 2;
            break;
          }
          console.log('本地无用户信息，开始登录流程...');
          _context.n = 1;
          return performLogin();
        case 1:
          _context.n = 3;
          break;
        case 2:
          console.log('用户已登录，openId:', localUserInfo.openid);
          // 可以在这里检查 token 是否过期，如果过期则重新登录
          // TODO: 添加 token 过期检查逻辑
        case 3:
          // 🎯 每次启动小程序都生成新的App会话
          (0,_actions_api__WEBPACK_IMPORTED_MODULE_1__.generateAppSession)();
        case 4:
          return _context.a(2);
      }
    }, _callee);
  })));
  (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.useDidShow)(/*#__PURE__*/function () {
    var _ref3 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_5__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])().m(function _callee2(options) {
      var scanResult, jumpPage, _t;
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            console.log('首页展示的options', options);
            if (!options) {
              _context2.n = 4;
              break;
            }
            if (!(options.scene === 1012 || options.scene === 1013)) {
              _context2.n = 2;
              break;
            }
            console.log('🚫 检测到禁止的进入方式，直接重定向，不保存二维码ID');
            _context2.n = 1;
            return handleForbiddenEntry(options.scene);
          case 1:
            return _context2.a(2);
          case 2:
            // 对于允许的进入方式，执行正常的扫码检测和二维码ID保存
            scanResult = checkIsScan(options);
            /**
             * 根据二维码ID获取设备jumpPage信息
             * GET /qrcode/:qrCodeId/jumppage
             * 
             * 路径参数:
             * - qrCodeId: 二维码ID (必需)
             * 
             * 响应:
             * {
             *   "success": true,
             *   "data": {
             *     "qrCode": "QR_1",
             *     "machineId": 1,
             *     "jumpPage": "pages/index/index",
             *     "deviceName": "香水定制机001",
             *     "location": "上海陆家嘴",
             *     "isActive": true
             *   },
             *   "message": "获取设备jumpPage信息成功",
             *   "timestamp": "2024-01-15T14:30:00.000Z"
             * }
             * 
             * 错误响应:
             * {
             *   "success": false,
             *   "error": {
             *     "code": "QR_CODE_NOT_FOUND",
             *     "message": "未找到对应的二维码映射"
             *   },
             *   "timestamp": "2024-01-15T14:30:00.000Z"
             * }
             */
            console.log('扫码检测结果:', scanResult);
            if (!scanResult.qrCodeId) {
              _context2.n = 4;
              break;
            }
            _context2.n = 3;
            return (0,_utils_scanDetection__WEBPACK_IMPORTED_MODULE_3__.getQrcodeJumppage)(scanResult.qrCodeId || '');
          case 3:
            jumpPage = _context2.v;
            console.log('jumpPage', jumpPage);
            if (jumpPage !== null && jumpPage !== void 0 && jumpPage.jumpPage) {
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().reLaunch({
                url: jumpPage.jumpPage
              });
              console.log('jumpPage', jumpPage);
            }
          case 4:
            _context2.p = 4;
            _context2.n = 5;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_1__.trackEvent)('应用显示');
          case 5:
            _context2.n = 7;
            break;
          case 6:
            _context2.p = 6;
            _t = _context2.v;
            console.error('应用显示追踪失败:', _t);
          case 7:
            return _context2.a(2);
        }
      }, _callee2, null, [[4, 6]]);
    }));
    return function (_x) {
      return _ref3.apply(this, arguments);
    };
  }());
  (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.useDidHide)(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_5__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])().m(function _callee3() {
    var _t2;
    return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          _context3.p = 0;
          _context3.n = 1;
          return (0,_actions_api__WEBPACK_IMPORTED_MODULE_1__.trackEvent)('应用隐藏');
        case 1:
          _context3.n = 3;
          break;
        case 2:
          _context3.p = 2;
          _t2 = _context3.v;
          console.error('应用隐藏追踪失败:', _t2);
        case 3:
          return _context3.a(2);
      }
    }, _callee3, null, [[0, 2]]);
  })));

  // 执行登录流程
  function performLogin() {
    return _performLogin.apply(this, arguments);
  } // 检查是否真正是是扫码进入
  function _performLogin() {
    _performLogin = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_5__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])().m(function _callee4() {
      var loginRes, response, user, accessToken, refreshToken, expiresIn, expiryTime, _t3;
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            _context4.p = 0;
            _context4.n = 1;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().login();
          case 1:
            loginRes = _context4.v;
            if (loginRes.code) {
              _context4.n = 2;
              break;
            }
            console.error('获取微信登录凭证失败');
            // Taro.showToast({
            // 	title: '登录失败，请重试',
            // 	icon: 'none'
            // })
            return _context4.a(2);
          case 2:
            _context4.n = 3;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_1__.request)({
              url: _data_route__WEBPACK_IMPORTED_MODULE_2__.routes.launched.userAuth.path,
              isAuthRequired: false,
              showLoading: false,
              options: {
                method: _data_route__WEBPACK_IMPORTED_MODULE_2__.routes.launched.userAuth.method,
                data: {
                  code: loginRes.code,
                  qrCodeId: (0,_actions_qrcode__WEBPACK_IMPORTED_MODULE_4__.getCache)('qrCodeId')
                }
              }
            });
          case 3:
            response = _context4.v;
            // 检查响应数据
            if (response) {
              user = response.user, accessToken = response.accessToken, refreshToken = response.refreshToken; // 保存用户信息和令牌
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().setStorageSync('userInfo', user);
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().setStorageSync('token', accessToken);
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().setStorageSync('refreshToken', refreshToken);

              // 保存 token 过期时间（用于提前刷新）
              expiresIn = response.expiresIn || 7200; // 默认2小时
              expiryTime = Date.now() + expiresIn * 1000;
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().setStorageSync('tokenExpiry', expiryTime.toString());
              // 追踪登录成功事件
              (0,_actions_api__WEBPACK_IMPORTED_MODULE_1__.trackEvent)('用户登录成功', {
                eventProperties: {
                  loginMethod: 'wechat',
                  userInfo: user
                }
              });
            } else {
              console.error('登录响应数据格式错误');
              // Taro.showToast({
              // 	title: '登录失败，请重试',
              // 	icon: 'none'
              // })
            }
            _context4.n = 5;
            break;
          case 4:
            _context4.p = 4;
            _t3 = _context4.v;
            console.error('登录请求失败:', _t3);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
              title: '网络异常，请检查网络连接',
              icon: 'none'
            });
          case 5:
            return _context4.a(2);
        }
      }, _callee4, null, [[0, 4]]);
    }));
    return _performLogin.apply(this, arguments);
  }
  function checkIsScan(options) {
    console.log('🔍 开始检查扫码进入...', options);

    // 使用工具函数检测扫码进入
    var scanResult = (0,_utils_scanDetection__WEBPACK_IMPORTED_MODULE_3__.detectScanEntry)(options);

    // 获取进入方式描述
    var entryMethod = getSceneDescription(options.scene || 0);

    // 追踪用户进入方式事件（事件名包含scene值）
    var eventName = "\u7528\u6237\u8FDB\u5165\u65B9\u5F0F_scene".concat(options.scene || 0);
    (0,_actions_api__WEBPACK_IMPORTED_MODULE_1__.trackEvent)(eventName, {
      eventProperties: {
        scene: options.scene,
        entryMethod: entryMethod,
        isScanEntry: scanResult.isScanEntry,
        scanMethod: scanResult.scanMethod,
        qrCodeId: scanResult.qrCodeId,
        decodedUrl: scanResult.decodedUrl,
        query: options.query,
        referrerInfo: options.referrerInfo,
        timestamp: new Date().toISOString()
      }
    });

    // 如果是扫码进入，保存二维码ID
    if (scanResult.isScanEntry) {
      console.log('🔍 扫码进入检测成功，检查二维码ID...');
      console.log('📊 scanResult.qrCodeId:', scanResult.qrCodeId);
      console.log('📊 options.query:', options.query);
      if (scanResult.qrCodeId) {
        console.log('💾 保存二维码ID到缓存:', scanResult.qrCodeId);
        (0,_utils_scanDetection__WEBPACK_IMPORTED_MODULE_3__.saveQrCodeId)(scanResult.qrCodeId);
      } else {
        console.log('⚠️ 扫码进入但未获取到二维码ID');
      }
    } else {
      console.log('❌ 非扫码进入，不保存二维码ID');
    }
    return scanResult;
  }

  // 处理禁止的进入方式（scene=1012, 1013）
  function handleForbiddenEntry(_x2) {
    return _handleForbiddenEntry.apply(this, arguments);
  } // 获取scene描述
  function _handleForbiddenEntry() {
    _handleForbiddenEntry = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_5__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])().m(function _callee5(scene) {
      var sceneDescription, _t4;
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            sceneDescription = getSceneDescription(scene);
            console.log('🚫 用户通过禁止的方式进入，准备重定向到首页', sceneDescription);
            _context5.p = 1;
            _context5.n = 2;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_1__.trackEvent)("\u7528\u6237\u8FDB\u5165\u65B9\u5F0F_scene".concat(scene), {
              eventProperties: {
                scene: scene,
                entryMethod: sceneDescription,
                isScanEntry: true,
                // 虽然是禁止的，但仍然是扫码进入
                scanMethod: 'qrcode_scan',
                isForbidden: true,
                // 标记为禁止的进入方式
                timestamp: new Date().toISOString()
              }
            });
          case 2:
            _context5.n = 3;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showModal({
              title: '提示',
              content: "\u68C0\u6D4B\u5230\u60A8\u901A\u8FC7".concat(sceneDescription, "\u8FDB\u5165\uFF0C\u8BF7\u901A\u8FC7\u626B\u63CF\u673A\u5668\u4E0A\u7684\u4E8C\u7EF4\u7801\u8FDB\u5165\u5C0F\u7A0B\u5E8F\uFF0C\u5F00\u59CB\u60A8\u7684\u9999\u6C1B\u4F53\u9A8C\uFF01"),
              showCancel: false,
              confirmText: '我知道了',
              confirmColor: '#007AFF'
            });
          case 3:
            _context5.n = 4;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().reLaunch({
              url: '/pages/index/index'
            });
          case 4:
            _context5.n = 5;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_1__.trackEvent)("\u7981\u6B62\u8FDB\u5165\u65B9\u5F0F\u91CD\u5B9A\u5411_scene".concat(scene), {
              eventProperties: {
                scene: scene,
                sceneDescription: sceneDescription,
                redirectTo: '/pages/index/index',
                timestamp: new Date().toISOString()
              }
            });
          case 5:
            _context5.n = 7;
            break;
          case 6:
            _context5.p = 6;
            _t4 = _context5.v;
            console.error('处理禁止进入方式失败:', _t4);
          case 7:
            return _context5.a(2);
        }
      }, _callee5, null, [[1, 6]]);
    }));
    return _handleForbiddenEntry.apply(this, arguments);
  }
  function getSceneDescription(scene) {
    var sceneMap = {
      1011: '扫描二维码',
      1012: '长按图片识别二维码',
      1013: '扫描手机相册中选取的二维码',
      1047: '扫描二维码',
      1048: '长按图片识别二维码',
      1049: '手机相册选取二维码'
    };
    return sceneMap[scene] || "\u672A\u77E5\u65B9\u5F0F(scene: ".concat(scene, ")");
  }

  // children 是将要会渲染的页面
  return children;
}
/* harmony default export */ __webpack_exports__["default"] = (App);

/***/ }),

/***/ "./src/app.ts":
/*!********************!*\
  !*** ./src/app.ts ***!
  \********************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_plugin_platform_weapp_dist_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/plugin-platform-weapp/dist/runtime */ "webpack/container/remote/@tarojs/plugin-platform-weapp/dist/runtime");
/* harmony import */ var _tarojs_plugin_platform_weapp_dist_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_plugin_platform_weapp_dist_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _tarojs_plugin_framework_react_dist_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/plugin-framework-react/dist/runtime */ "webpack/container/remote/@tarojs/plugin-framework-react/dist/runtime");
/* harmony import */ var _tarojs_plugin_framework_react_dist_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_tarojs_plugin_framework_react_dist_runtime__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_app_app_ts__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !!../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=app!./app.ts */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=app!./src/app.ts");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react-dom */ "webpack/container/remote/react-dom");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_6__);











var config = {"pages":["pages/index/index","pages/my-formulas/index","pages/dev/index","pages/products/index"],"subPackages":[{"root":"packageA","pages":["test/index","spray/index","spray/spray-success","share/index","formula-detail/index","my-orders/index","my-orders/order-detail","my/index","my/edit","order-confirm/index"]},{"root":"packageB","pages":["buyPerfume/buyPerfume","buyPerfume/paySuccess","address/addressList","address/addAddress","address/editAddress","buyPerfume/confimeOrder","buyPerfume/payFailed","others/privacy-policy","others/user-agreement","others/service-terms","others/test"]}],"window":{"backgroundTextStyle":"light","navigationBarBackgroundColor":"#000000","navigationBarTitleText":"AI定制香水","navigationBarTextStyle":"black","navigationStyle":"custom"},"tabBar":{"custom":true,"color":"#999999","selectedColor":"#00ffff","backgroundColor":"#000000","borderStyle":"black","list":[{"pagePath":"pages/index/index","text":"首页"},{"pagePath":"pages/my-formulas/index","text":"我的配方"}]},"permission":{}};
_tarojs_runtime__WEBPACK_IMPORTED_MODULE_1__.window.__taroAppConfig = config
var inst = App((0,_tarojs_plugin_framework_react_dist_runtime__WEBPACK_IMPORTED_MODULE_2__.createReactApp)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_app_app_ts__WEBPACK_IMPORTED_MODULE_4__["default"], react__WEBPACK_IMPORTED_MODULE_5__, (react_dom__WEBPACK_IMPORTED_MODULE_6___default()), config))

;(0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_3__.initPxTransform)({
  designWidth: 750,
  deviceRatio: {"375":2,"640":1.17,"750":1,"828":0.905},
  baseFontSize: 20,
  unitPrecision: undefined,
  targetUnit: undefined
})


/***/ }),

/***/ "./src/utils/scanDetection.ts":
/*!************************************!*\
  !*** ./src/utils/scanDetection.ts ***!
  \************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "detectScanEntry": function() { return /* binding */ detectScanEntry; },
/* harmony export */   "getQrcodeJumppage": function() { return /* binding */ getQrcodeJumppage; },
/* harmony export */   "saveQrCodeId": function() { return /* binding */ saveQrCodeId; }
/* harmony export */ });
/* unused harmony exports getQrCodeId, clearQrCodeId, hasQrCodeId */
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _actions_qrcode__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/actions/qrcode */ "./src/actions/qrcode.ts");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/actions/api */ "./src/actions/api.ts");


/**
 * 微信小程序扫码检测工具
 * 用于检测用户是否通过扫码进入小程序
 */





/**
 * 检测用户是否通过扫码进入小程序
 * @param options 微信小程序启动参数
 * @returns 扫码检测结果
 */
function detectScanEntry(options) {
  console.log('🔍 检测扫码进入...', options);
  var isScanEntry = false;
  var scanMethod = '';
  var qrCodeId;
  var decodedUrl;

  // 检查 scene 参数
  if (options.scene) {
    console.log('📱 scene 参数:', options.scene);

    // 所有扫码方式都认为是扫码进入
    var scanScenes = [1011, 1012, 1013, 1047, 1048, 1049];
    if (scanScenes.includes(options.scene)) {
      isScanEntry = true;
      scanMethod = 'qrcode_scan';
      console.log('✅ 扫码进入，scene:', options.scene);
    }
  }

  // 提取二维码ID
  if (isScanEntry && options.query && options.query.q) {
    decodedUrl = decodeURIComponent(options.query.q);
    console.log('🔓 二维码链接:', decodedUrl);

    // 提取ID
    var idMatch = decodedUrl.match(/\?id=([^&]+)/);
    if (idMatch) {
      qrCodeId = idMatch[1];
      console.log('🆔 二维码ID:', qrCodeId);
    }
  }
  return {
    isScanEntry: isScanEntry,
    scanMethod: scanMethod,
    qrCodeId: qrCodeId,
    decodedUrl: decodedUrl,
    options: options
  };
}

/**
 * 保存二维码ID到缓存
 * @param qrCodeId 二维码ID
 */
function saveQrCodeId(qrCodeId) {
  try {
    (0,_actions_qrcode__WEBPACK_IMPORTED_MODULE_0__.setCache)('qrCodeId', qrCodeId);
    console.log('💾 二维码ID已保存到缓存:', qrCodeId);
  } catch (error) {
    console.error('❌ 保存二维码ID失败:', error);
  }
}

/**
 * 从缓存获取二维码ID
 * @returns 二维码ID或null
 */
function getQrCodeId() {
  try {
    return (0,_actions_qrcode__WEBPACK_IMPORTED_MODULE_0__.getCache)('qrCodeId') || null;
  } catch (error) {
    console.error('❌ 获取二维码ID失败:', error);
    return null;
  }
}

/**
 * 清除二维码ID缓存
 */
function clearQrCodeId() {
  try {
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().removeStorageSync('qrCodeId');
    console.log('🗑️ 二维码ID缓存已清除');
  } catch (error) {
    console.error('❌ 清除二维码ID缓存失败:', error);
  }
}

/**
 * 检查是否已保存二维码ID
 * @returns 是否已保存二维码ID
 */
function hasQrCodeId() {
  return getQrCodeId() !== null;
}
function getQrcodeJumppage(_x) {
  return _getQrcodeJumppage.apply(this, arguments);
}
function _getQrcodeJumppage() {
  _getQrcodeJumppage = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_4__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_5__["default"])().m(function _callee(qrCodeId) {
    var res, _t;
    return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_5__["default"])().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          _context.p = 0;
          _context.n = 1;
          return (0,_actions_api__WEBPACK_IMPORTED_MODULE_3__.request)({
            url: _data_route__WEBPACK_IMPORTED_MODULE_2__.routes.launched.getQrcodeJumppage.path.replace(':id', qrCodeId),
            options: {
              method: _data_route__WEBPACK_IMPORTED_MODULE_2__.routes.launched.getQrcodeJumppage.method
            }
          });
        case 1:
          res = _context.v;
          console.log('res', res);
          return _context.a(2, res);
        case 2:
          _context.p = 2;
          _t = _context.v;
          console.error('error', _t);
          return _context.a(2, null);
      }
    }, _callee, null, [[0, 2]]);
  }));
  return _getQrcodeJumppage.apply(this, arguments);
}

/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["vendors","common"], function() { return __webpack_exec__("./src/app.ts"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);;;
//# sourceMappingURL=app.js.map