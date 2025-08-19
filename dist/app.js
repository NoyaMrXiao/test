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

/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./actions/api */ "./src/actions/api.ts");
/* harmony import */ var _actions_device__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./actions/device */ "./src/actions/device.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./data/route */ "./src/data/route.ts");













// 微信登录响应接口

function App(_ref) {
  var children = _ref.children;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState, 2),
    isScan = _useState2[0],
    setIsScan = _useState2[1];
  (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.useLoad)(function (options) {
    console.log('current', options);
    if (options.q) {
      var decodedUrl = decodeURIComponent(options.q);
      console.log('二维码链接：', decodedUrl);
      // 进一步解析 decodedUrl 获取所需的参数
      // 参数存在?id=6,那就获取6
      var id = decodedUrl.split('?id=')[1];
      console.log('id', id);
      // 追踪日志，从二维码进入
      (0,_actions_api__WEBPACK_IMPORTED_MODULE_2__.createUserBehaviorEvent)({
        eventType: 'scan_qrcode',
        eventName: '扫码进入',
        eventProperties: {
          id: id
        }
      });
      (0,_actions_device__WEBPACK_IMPORTED_MODULE_3__.setCache)('deviceId', id);
      setIsScan(true);
    }
  });
  (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.useLaunch)(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().m(function _callee() {
    var localUserInfo, _t;
    return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          console.log('App launched.');

          // 加载字体
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().loadFontFace({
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
          localUserInfo = _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().getStorageSync('userInfo');
          console.log('本地用户信息:', localUserInfo);

          // 如果本地没有用户信息或者没有 accessToken，则进行登录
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
          (0,_actions_api__WEBPACK_IMPORTED_MODULE_2__.generateAppSession)();

          // 📊 追踪应用启动事件（等待设备信息获取完成）
          _context.p = 4;
          _context.n = 5;
          return (0,_actions_api__WEBPACK_IMPORTED_MODULE_2__.trackAppLaunch)();
        case 5:
          _context.n = 7;
          break;
        case 6:
          _context.p = 6;
          _t = _context.v;
          console.error('应用启动追踪失败:', _t);
        case 7:
          return _context.a(2);
      }
    }, _callee, null, [[4, 6]]);
  })));
  (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.useDidShow)(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().m(function _callee2() {
    var loginRes, _t2;
    return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          _context2.n = 1;
          return _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().login();
        case 1:
          loginRes = _context2.v;
          console.log('邓丽香', loginRes);
          _context2.p = 2;
          _context2.n = 3;
          return (0,_actions_api__WEBPACK_IMPORTED_MODULE_2__.trackAppShow)();
        case 3:
          _context2.n = 5;
          break;
        case 4:
          _context2.p = 4;
          _t2 = _context2.v;
          console.error('应用显示追踪失败:', _t2);
        case 5:
          return _context2.a(2);
      }
    }, _callee2, null, [[2, 4]]);
  })));
  (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.useDidHide)(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().m(function _callee3() {
    var _t3;
    return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          _context3.p = 0;
          _context3.n = 1;
          return (0,_actions_api__WEBPACK_IMPORTED_MODULE_2__.trackAppHide)();
        case 1:
          _context3.n = 3;
          break;
        case 2:
          _context3.p = 2;
          _t3 = _context3.v;
          console.error('应用显示追踪失败:', _t3);
        case 3:
          return _context3.a(2);
      }
    }, _callee3, null, [[0, 2]]);
  })));

  // 执行登录流程
  function performLogin() {
    return _performLogin.apply(this, arguments);
  } // children 是将要会渲染的页面
  function _performLogin() {
    _performLogin = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().m(function _callee4() {
      var loginRes, response, user, accessToken, refreshToken, expiresIn, expiryTime, _t4;
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            _context4.p = 0;
            _context4.n = 1;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().login();
          case 1:
            loginRes = _context4.v;
            console.log('微信登录凭证:', loginRes);
            if (loginRes.code) {
              _context4.n = 2;
              break;
            }
            console.error('获取微信登录凭证失败');
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
              title: '登录失败，请重试',
              icon: 'none'
            });
            return _context4.a(2);
          case 2:
            _context4.n = 3;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_2__.request)({
              url: _data_route__WEBPACK_IMPORTED_MODULE_4__.routes.launched.userAuth.path,
              isAuthRequired: false,
              options: {
                method: _data_route__WEBPACK_IMPORTED_MODULE_4__.routes.launched.userAuth.method,
                data: {
                  code: loginRes.code
                }
              }
            });
          case 3:
            response = _context4.v;
            console.log('登录响应:', response);

            // 检查响应数据
            if (response) {
              console.log('邓丽香', response);
              user = response.user, accessToken = response.accessToken, refreshToken = response.refreshToken; // 保存用户信息和令牌
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().setStorageSync('userInfo', user);
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().setStorageSync('token', accessToken);
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().setStorageSync('refreshToken', refreshToken);

              // 保存 token 过期时间（用于提前刷新）
              expiresIn = response.expiresIn || 7200; // 默认2小时
              expiryTime = Date.now() + expiresIn * 1000;
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().setStorageSync('tokenExpiry', expiryTime.toString());
              console.log('登录成功，用户信息已保存');
              console.log('用户ID:', user.id);
              console.log('用户邮箱:', user.email);
              console.log('是否新用户:', user.isNewUser);

              // 追踪登录成功事件
              (0,_actions_api__WEBPACK_IMPORTED_MODULE_2__.createUserBehaviorEvent)({
                eventType: 'login',
                eventName: '用户登录成功',
                eventProperties: {
                  isNewUser: user.isNewUser,
                  loginMethod: 'wechat'
                }
              });
            } else {
              console.error('登录响应数据格式错误');
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
                title: '登录失败，请重试',
                icon: 'none'
              });
            }
            _context4.n = 5;
            break;
          case 4:
            _context4.p = 4;
            _t4 = _context4.v;
            console.error('登录请求失败:', _t4);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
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
  return children;
}
/* harmony default export */ __webpack_exports__["default"] = (App);

/***/ }),

/***/ "./src/actions/device.ts":
/*!*******************************!*\
  !*** ./src/actions/device.ts ***!
  \*******************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "setCache": function() { return /* binding */ setCache; }
/* harmony export */ });
/* unused harmony exports getCache, clearCorruptedCache */
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/typeof.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/typeof.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);


var EXPIRE_TIME = 30 * 60 * 1000; // 30分钟（毫秒）

// 设置缓存
function setCache(key, data) {
  try {
    var record = {
      value: data,
      expire: Date.now() + EXPIRE_TIME
    };
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().setStorageSync(key, record);
  } catch (error) {
    console.error('设置缓存失败:', error);
  }
}
function getCache(key) {
  try {
    var record = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync(key);

    // 如果没有记录或记录为空
    if (!record) {
      return null;
    }

    // 如果记录不是对象类型或缺少必要属性
    if ((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_1__["default"])(record) !== 'object' || record === null || !record.hasOwnProperty('expire')) {
      console.warn("\u7F13\u5B58\u6570\u636E\u683C\u5F0F\u4E0D\u6B63\u786E\uFF0C\u6E05\u9664key: ".concat(key));
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().removeStorageSync(key);
      return null;
    }

    // 检查是否过期
    if (Date.now() > record.expire) {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().removeStorageSync(key);
      return null;
    }
    return record.value;
  } catch (error) {
    console.error('获取缓存失败:', error);
    // 如果发生错误，尝试清除可能损坏的缓存
    try {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().removeStorageSync(key);
    } catch (removeError) {
      console.error('清除损坏缓存失败:', removeError);
    }
    return null;
  }
}

// 清理所有过期或损坏的缓存
function clearCorruptedCache() {
  try {
    var storageInfo = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageInfoSync();
    var keys = storageInfo.keys;
    keys.forEach(function (key) {
      // 跳过系统关键数据
      if (key === 'token' || key === 'userInfo') {
        return;
      }
      try {
        var data = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync(key);
        // 检查是否是我们的缓存格式
        if (data && (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_1__["default"])(data) === 'object' && data.hasOwnProperty('expire')) {
          if (Date.now() > data.expire) {
            console.log("\u6E05\u7406\u8FC7\u671F\u7F13\u5B58: ".concat(key));
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().removeStorageSync(key);
          }
        }
      } catch (error) {
        console.warn("\u6E05\u7406\u635F\u574F\u7F13\u5B58: ".concat(key), error);
        _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().removeStorageSync(key);
      }
    });
  } catch (error) {
    console.error('清理缓存过程中出错:', error);
  }
}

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











var config = {"pages":["pages/index/index","pages/onboarding/index","pages/login/index","pages/my-formulas/index","pages/others/privacy-policy","pages/others/user-agreement","pages/others/service-terms","pages/others/test"],"subPackages":[{"root":"packageA","pages":["spray/index","recommend/index","spray/spray-success","share/index","formula-detail/index","my-orders/index","my-orders/order-detail","my/index","my/edit","order-confirm/index","test-questions/test"]},{"root":"packageB","pages":["buyPerfume/buyPerfume","buyPerfume/paySuccess","address/addressList","address/addAddress","address/editAddress","dev/index","buyPerfume/confimeOrder","buyPerfume/payFailed"]}],"window":{"backgroundTextStyle":"light","navigationBarBackgroundColor":"#000000","navigationBarTitleText":"AI定制香水","navigationBarTextStyle":"black","navigationStyle":"custom"},"tabBar":{"custom":true,"color":"#999999","selectedColor":"#00ffff","backgroundColor":"#000000","borderStyle":"black","list":[{"pagePath":"pages/index/index","text":"首页"},{"pagePath":"pages/my-formulas/index","text":"我的配方"}]},"permission":{"scope.userLocation":{"desc":"用于获取当前位置以生成地址"}}};
_tarojs_runtime__WEBPACK_IMPORTED_MODULE_1__.window.__taroAppConfig = config
var inst = App((0,_tarojs_plugin_framework_react_dist_runtime__WEBPACK_IMPORTED_MODULE_2__.createReactApp)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_app_app_ts__WEBPACK_IMPORTED_MODULE_4__["default"], react__WEBPACK_IMPORTED_MODULE_5__, (react_dom__WEBPACK_IMPORTED_MODULE_6___default()), config))

;(0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_3__.initPxTransform)({
  designWidth: 750,
  deviceRatio: {"375":2,"640":1.17,"750":1,"828":0.905},
  baseFontSize: 20,
  unitPrecision: undefined,
  targetUnit: undefined
})


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["vendors","common"], function() { return __webpack_exec__("./src/app.ts"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);;;
//# sourceMappingURL=app.js.map