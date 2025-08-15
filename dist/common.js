"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["common"],{

/***/ "./src/actions/api.ts":
/*!****************************!*\
  !*** ./src/actions/api.ts ***!
  \****************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "createUserBehaviorEvent": function() { return /* binding */ createUserBehaviorEvent; },
/* harmony export */   "generateAppSession": function() { return /* binding */ generateAppSession; },
/* harmony export */   "request": function() { return /* binding */ request; },
/* harmony export */   "trackAppHide": function() { return /* binding */ trackAppHide; },
/* harmony export */   "trackAppLaunch": function() { return /* binding */ trackAppLaunch; },
/* harmony export */   "trackAppShow": function() { return /* binding */ trackAppShow; },
/* harmony export */   "trackButtonClick": function() { return /* binding */ trackButtonClick; },
/* harmony export */   "trackPageView": function() { return /* binding */ trackPageView; },
/* harmony export */   "trackUserBehavior": function() { return /* binding */ trackUserBehavior; }
/* harmony export */ });
/* unused harmony exports EventType, getCurrentSessionInfo, trackFormSubmit, trackAppClose, clearAuthInfo, checkAuthStatus */
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");






/**
 * 用户行为追踪事件接口
 */

/**
 * 后端支持的事件类型枚举
 */
var EventType = /*#__PURE__*/function (EventType) {
  // 基础交互事件
  EventType["CLICK"] = "click";
  EventType["PAGE_VIEW"] = "page_view";
  EventType["SCROLL"] = "scroll";
  EventType["INPUT"] = "input";
  EventType["SUBMIT"] = "submit";
  EventType["SEARCH"] = "search";
  EventType["SHARE"] = "share";
  EventType["DOWNLOAD"] = "download";
  // 用户行为事件
  EventType["LOGIN"] = "login";
  EventType["LOGOUT"] = "logout";
  EventType["PURCHASE"] = "purchase";
  EventType["ADD_TO_CART"] = "add_to_cart";
  EventType["REMOVE_FROM_CART"] = "remove_from_cart";
  EventType["SCAN_QR"] = "scan_qr";
  // 应用功能事件
  EventType["RECIPE_SELECT"] = "recipe_select";
  EventType["PERFUME_SPRAY"] = "perfume_spray";
  EventType["QUESTIONNAIRE_START"] = "questionnaire_start";
  EventType["QUESTIONNAIRE_COMPLETE"] = "questionnaire_complete";
  // 应用生命周期事件
  EventType["APP_LAUNCH"] = "app_launch";
  EventType["APP_CLOSE"] = "app_close";
  // 自定义事件
  EventType["CUSTOM"] = "custom";
  return EventType;
}({});

/**
 * 事件类型验证数组
 */
var VALID_EVENT_TYPES = Object.values(EventType);

/**
 * 追踪信息接口（保持向后兼容）
 */

/**
 * 请求选项接口
 */

/**
 * 生成唯一事件ID
 */
function generateEventId() {
  return "event_".concat(Date.now(), "_").concat(Math.random().toString(36).substr(2, 9));
}

/**
 * 会话管理系统 - 支持多层会话追踪
 */

/**
 * 设备ID - 永久标识符（用于用户识别）
 */
function getDeviceId() {
  var deviceId = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync('device_id');
  if (!deviceId) {
    deviceId = "device_".concat(Date.now(), "_").concat(Math.random().toString(36).substr(2, 9));
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().setStorageSync('device_id', deviceId);
  }
  return deviceId;
}

/**
 * App会话ID - 每次启动小程序生成（用于行为轨迹追踪）
 */
function generateAppSession() {
  var appSessionId = "app_session_".concat(Date.now(), "_").concat(Math.random().toString(36).substr(2, 9));
  var appSessionData = {
    sessionId: appSessionId,
    startTime: Date.now(),
    lastActivity: Date.now(),
    launchCount: (_tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync('launch_count') || 0) + 1
  };
  _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().setStorageSync('current_app_session', appSessionData);
  _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().setStorageSync('launch_count', appSessionData.launchCount);
  return appSessionId;
}

/**
 * 活动会话ID - 基于用户活动的会话（30分钟无活动自动过期）
 */
function getActivitySession() {
  var stored = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync('activity_session');
  var now = Date.now();
  var ACTIVITY_TIMEOUT = 30 * 60 * 1000; // 30分钟

  if (stored && now - stored.lastActivity < ACTIVITY_TIMEOUT) {
    // 更新最后活动时间
    stored.lastActivity = now;
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().setStorageSync('activity_session', stored);
    return stored.sessionId;
  }

  // 生成新的活动会话
  var newActivitySession = {
    sessionId: "activity_".concat(now, "_").concat(Math.random().toString(36).substr(2, 9)),
    startTime: now,
    lastActivity: now
  };
  _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().setStorageSync('activity_session', newActivitySession);
  return newActivitySession.sessionId;
}

/**
 * 获取当前会话信息
 */
function getCurrentSessionInfo() {
  var _Taro$getStorageSync;
  return {
    deviceId: getDeviceId(),
    appSessionId: ((_Taro$getStorageSync = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync('current_app_session')) === null || _Taro$getStorageSync === void 0 ? void 0 : _Taro$getStorageSync.sessionId) || 'unknown',
    activitySessionId: getActivitySession(),
    launchCount: _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync('launch_count') || 0
  };
}

/**
 * 获取或生成会话ID（保持向后兼容）
 */
function getSessionId() {
  // 现在返回活动会话ID，更适合API请求追踪
  return getActivitySession();
}

/**
 * 获取用户ID
 */
function getUserId() {
  var _userInfo$userId;
  var userInfo = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync('userInfo');
  return (userInfo === null || userInfo === void 0 || (_userInfo$userId = userInfo.userId) === null || _userInfo$userId === void 0 ? void 0 : _userInfo$userId.toString()) || (userInfo === null || userInfo === void 0 ? void 0 : userInfo.openId) || 'anonymous';
}

/**
 * 获取用户属性
 */
function getUserProperties() {
  var userInfo = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync('userInfo');
  if (!userInfo) return {};
  return {
    nickName: userInfo.nickName,
    gender: userInfo.gender,
    homeCity: userInfo.homeCity,
    vip_level: userInfo.vipLevel || 'normal',
    // 如果有会员等级
    registration_date: userInfo.createTime
  };
}

/**
 * 获取设备信息（新版本格式）
 */
function getDeviceInfoNew() {
  return _getDeviceInfoNew.apply(this, arguments);
}
/**
 * 验证设备信息是否完整获取
 */
function _getDeviceInfoNew() {
  _getDeviceInfoNew = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_2__["default"])(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().m(function _callee() {
    var systemInfo, deviceInfo, appInfo, deviceInfoResult, _t;
    return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          _context.p = 0;
          _context.n = 1;
          return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getWindowInfo();
        case 1:
          systemInfo = _context.v;
          _context.n = 2;
          return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getDeviceInfo();
        case 2:
          deviceInfo = _context.v;
          appInfo = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getAppBaseInfo();
          deviceInfoResult = {
            platform: 'miniprogram',
            version: appInfo.version || '1.0.0',
            system: deviceInfo.system,
            model: deviceInfo.model,
            brand: deviceInfo.brand,
            screenWidth: systemInfo.screenWidth,
            screenHeight: systemInfo.screenHeight
          };
          console.log('设备信息获取成功:', deviceInfoResult);
          return _context.a(2, deviceInfoResult);
        case 3:
          _context.p = 3;
          _t = _context.v;
          console.error('获取设备信息失败:', _t);
          return _context.a(2, {
            platform: 'miniprogram',
            version: '1.0.0',
            system: 'unknown',
            model: 'unknown'
          });
      }
    }, _callee, null, [[0, 3]]);
  }));
  return _getDeviceInfoNew.apply(this, arguments);
}
function validateDeviceInfo(deviceInfo) {
  return !!(deviceInfo && deviceInfo.platform && deviceInfo.system && deviceInfo.model && deviceInfo.system !== 'unknown' && deviceInfo.model !== 'unknown');
}

/**
 * 获取当前页面信息
 */
function getCurrentPageInfo() {
  var pages = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getCurrentPages();
  var currentPage = pages[pages.length - 1];
  return {
    page_name: (currentPage === null || currentPage === void 0 ? void 0 : currentPage.route) || 'unknown',
    page_params: (currentPage === null || currentPage === void 0 ? void 0 : currentPage.options) || {}
  };
}

/**
 * 通用请求函数（支持类型推导、默认参数、统一错误处理和用户行为追踪）
 * @param url 接口路径（会自动拼接 BASE_URL）
 * @param options 请求配置参数
 * @returns Promise<T>
 */
function request(_x) {
  return _request.apply(this, arguments);
}

/**
 * 验证事件类型是否有效
 */
function _request() {
  _request = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_2__["default"])(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().m(function _callee2(_ref) {
    var url, _ref$isAuthRequired, isAuthRequired, _ref$dev, dev, _ref$options, options, token, userInfo, refreshResult, requestUrl, headers, res, _res$data$message, _res$data$message2, _refreshResult, _t2;
    return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          url = _ref.url, _ref$isAuthRequired = _ref.isAuthRequired, isAuthRequired = _ref$isAuthRequired === void 0 ? true : _ref$isAuthRequired, _ref$dev = _ref.dev, dev = _ref$dev === void 0 ? true : _ref$dev, _ref$options = _ref.options, options = _ref$options === void 0 ? {} : _ref$options;
          _context2.p = 1;
          // 获取认证 token
          token = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync('token');
          userInfo = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync('userInfo');
          console.log('当前用户信息:', userInfo);
          console.log('当前token:', token);

          // 如果需要认证但没有 token，则提示登录
          if (!(isAuthRequired && !token)) {
            _context2.n = 2;
            break;
          }
          console.warn('需要认证但未找到 token');
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
            title: '请先登录',
            icon: 'none'
          });
          return _context2.a(2, Promise.reject(new Error('请先登录')));
        case 2:
          if (!(token && shouldRefreshToken())) {
            _context2.n = 4;
            break;
          }
          console.log('Token 即将过期，提前刷新...');
          _context2.n = 3;
          return refreshToken();
        case 3:
          refreshResult = _context2.v;
          if (!refreshResult) {
            console.warn('Token 刷新失败，继续使用当前 token');
          }
        case 4:
          requestUrl = dev ? _data_route__WEBPACK_IMPORTED_MODULE_1__.BASE_URL_DEV + url : _data_route__WEBPACK_IMPORTED_MODULE_1__.BASE_URL_PROD + url;
          console.log('请求URL:', requestUrl);
          console.log('请求参数:', options.data);
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showLoading({
            title: '加载中...'
          });

          // 构建请求头
          headers = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({
            'Content-Type': 'application/json'
          }, options.header || {}); // 添加 Bearer token 认证
          if (token) {
            headers['Authorization'] = "Bearer ".concat(token);
            console.log('已添加 Bearer token 到请求头');
          }
          _context2.n = 5;
          return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().request({
            url: requestUrl,
            method: options.method || 'GET',
            data: options.data || {},
            header: headers
          });
        case 5:
          res = _context2.v;
          if (!res.data.success) {
            _context2.n = 6;
            break;
          }
          return _context2.a(2, res.data.data);
        case 6:
          if (!((_res$data$message = res.data.message) !== null && _res$data$message !== void 0 && _res$data$message.includes('token') || (_res$data$message2 = res.data.message) !== null && _res$data$message2 !== void 0 && _res$data$message2.includes('unauthorized') || res.statusCode === 401)) {
            _context2.n = 9;
            break;
          }
          console.warn('Token 可能已过期，尝试刷新...');

          // 尝试刷新 token
          _context2.n = 7;
          return refreshToken();
        case 7:
          _refreshResult = _context2.v;
          if (!_refreshResult) {
            _context2.n = 9;
            break;
          }
          // 重新发起原请求
          console.log('Token 刷新成功，重新发起请求');
          _context2.n = 8;
          return request({
            url: url,
            isAuthRequired: isAuthRequired,
            dev: dev,
            options: options
          });
        case 8:
          return _context2.a(2, _context2.v);
        case 9:
          // 后端接口返回错误
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
            title: "\u8BF7\u6C42\u9519\u8BEF\uFF1A".concat(res.data.message),
            icon: 'none'
          });
          return _context2.a(2, Promise.reject(new Error("HTTP ".concat(res.data.message))));
        case 10:
          _context2.n = 12;
          break;
        case 11:
          _context2.p = 11;
          _t2 = _context2.v;
          // 网络错误、断网、超时等
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
            title: '网络异常',
            icon: 'none'
          });
          return _context2.a(2, Promise.reject(_t2));
        case 12:
          _context2.p = 12;
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().hideToast();
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().hideLoading();
          return _context2.f(12);
        case 13:
          return _context2.a(2);
      }
    }, _callee2, null, [[1, 11, 12, 13]]);
  }));
  return _request.apply(this, arguments);
}
function validateEventType(eventType) {
  return VALID_EVENT_TYPES.includes(eventType);
}

/**
 * 创建完整的用户行为事件对象
 */
function createUserBehaviorEvent(_x2) {
  return _createUserBehaviorEvent.apply(this, arguments);
}

/**
 * 专门的追踪请求函数，用于发送用户行为数据（新版本）
 */
function _createUserBehaviorEvent() {
  _createUserBehaviorEvent = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_2__["default"])(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().m(function _callee3(params) {
    var deviceInfo, pageInfo, sessionInfo, isDeviceInfoComplete, event, location, _t3;
    return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          // 验证事件类型
          if (!validateEventType(params.eventType)) {
            console.warn("\u4E0D\u652F\u6301\u7684\u4E8B\u4EF6\u7C7B\u578B: ".concat(params.eventType, "\uFF0C\u5C06\u4F7F\u7528 'custom' \u7C7B\u578B"));
            params.eventType = EventType.CUSTOM;
          }
          _context3.n = 1;
          return getDeviceInfoNew();
        case 1:
          deviceInfo = _context3.v;
          pageInfo = getCurrentPageInfo();
          sessionInfo = getCurrentSessionInfo(); // 验证设备信息是否完整
          isDeviceInfoComplete = validateDeviceInfo(deviceInfo);
          if (!isDeviceInfoComplete) {
            console.warn('设备信息获取不完整:', deviceInfo);
          }
          event = {
            eventId: generateEventId(),
            userId: getUserId(),
            sessionId: sessionInfo.activitySessionId,
            eventType: params.eventType,
            eventName: params.eventName,
            pagePath: params.pagePath || pageInfo.page_name,
            elementId: params.elementId,
            eventProperties: (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, params.eventProperties), {}, {
              device_info_complete: isDeviceInfoComplete
            }),
            userProperties: getUserProperties(),
            deviceInfo: deviceInfo,
            timestamp: Date.now()
          }; // 可选：获取位置信息
          if (!params.includeLocation) {
            _context3.n = 5;
            break;
          }
          _context3.p = 2;
          _context3.n = 3;
          return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getLocation({
            type: 'gcj02'
          });
        case 3:
          location = _context3.v;
          event.locationInfo = {
            latitude: location.latitude,
            longitude: location.longitude
            // province 和 city 需要通过地理编码获取，这里暂时省略
          };
          _context3.n = 5;
          break;
        case 4:
          _context3.p = 4;
          _t3 = _context3.v;
          console.log('获取位置信息失败:', _t3);
        case 5:
          console.log('创建用户行为事件:', {
            eventType: event.eventType,
            eventName: event.eventName,
            userId: event.userId,
            deviceInfoComplete: isDeviceInfoComplete,
            deviceModel: deviceInfo === null || deviceInfo === void 0 ? void 0 : deviceInfo.model,
            deviceSystem: deviceInfo === null || deviceInfo === void 0 ? void 0 : deviceInfo.system
          });
          return _context3.a(2, event);
      }
    }, _callee3, null, [[2, 4]]);
  }));
  return _createUserBehaviorEvent.apply(this, arguments);
}
function trackUserBehavior(_x3) {
  return _trackUserBehavior.apply(this, arguments);
}

/**
 * 页面访问追踪
 */
function _trackUserBehavior() {
  _trackUserBehavior = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_2__["default"])(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().m(function _callee4(eventData) {
    var _t4;
    return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          _context4.p = 0;
          return _context4.a(2);
        case 1:
          _context4.p = 1;
          _t4 = _context4.v;
          console.error('用户行为追踪失败:', _t4);
          // 追踪失败不应该影响主要功能
        case 2:
          return _context4.a(2);
      }
    }, _callee4, null, [[0, 1]]);
  }));
  return _trackUserBehavior.apply(this, arguments);
}
function trackPageView(_x4, _x5) {
  return _trackPageView.apply(this, arguments);
}

/**
 * 按钮点击追踪
 */
function _trackPageView() {
  _trackPageView = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_2__["default"])(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().m(function _callee5(pageName, pageParams) {
    var sessionInfo;
    return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          sessionInfo = getCurrentSessionInfo();
          _context5.n = 1;
          return trackUserBehavior({
            eventType: EventType.PAGE_VIEW,
            eventName: '页面访问',
            pagePath: pageName,
            eventProperties: (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, pageParams), {}, {
              app_session_id: sessionInfo.appSessionId,
              activity_session_id: sessionInfo.activitySessionId,
              device_id: sessionInfo.deviceId
            })
          });
        case 1:
          return _context5.a(2, _context5.v);
      }
    }, _callee5);
  }));
  return _trackPageView.apply(this, arguments);
}
function trackButtonClick(_x6, _x7, _x8, _x9) {
  return _trackButtonClick.apply(this, arguments);
}

/**
 * 表单提交追踪
 */
function _trackButtonClick() {
  _trackButtonClick = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_2__["default"])(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().m(function _callee6(elementId, buttonText, pageName, customData) {
    var sessionInfo;
    return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          sessionInfo = getCurrentSessionInfo();
          _context6.n = 1;
          return trackUserBehavior({
            eventType: EventType.CLICK,
            eventName: buttonText || '按钮点击',
            pagePath: pageName,
            elementId: elementId,
            eventProperties: (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({
              button_text: buttonText
            }, customData), {}, {
              app_session_id: sessionInfo.appSessionId,
              activity_session_id: sessionInfo.activitySessionId,
              device_id: sessionInfo.deviceId
            })
          });
        case 1:
          return _context6.a(2, _context6.v);
      }
    }, _callee6);
  }));
  return _trackButtonClick.apply(this, arguments);
}
function trackFormSubmit(_x0, _x1, _x10) {
  return _trackFormSubmit.apply(this, arguments);
}

/**
 * 应用启动追踪
 */
function _trackFormSubmit() {
  _trackFormSubmit = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_2__["default"])(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().m(function _callee7(formName, pageName, customData) {
    return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          _context7.n = 1;
          return trackUserBehavior({
            eventType: EventType.SUBMIT,
            eventName: '表单提交',
            pagePath: pageName,
            elementId: formName,
            eventProperties: (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({
              form_name: formName
            }, customData)
          });
        case 1:
          return _context7.a(2, _context7.v);
      }
    }, _callee7);
  }));
  return _trackFormSubmit.apply(this, arguments);
}
function trackAppLaunch() {
  return _trackAppLaunch.apply(this, arguments);
}

/**
 * 应用关闭追踪
 */
function _trackAppLaunch() {
  _trackAppLaunch = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_2__["default"])(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().m(function _callee8() {
    var sessionInfo;
    return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().w(function (_context8) {
      while (1) switch (_context8.n) {
        case 0:
          sessionInfo = getCurrentSessionInfo(); // 等待设备信息获取完成后再发送追踪事件
          _context8.n = 1;
          return trackUserBehavior({
            eventType: EventType.APP_LAUNCH,
            eventName: '应用启动',
            eventProperties: {
              launch_count: sessionInfo.launchCount,
              app_session_id: sessionInfo.appSessionId,
              device_id: sessionInfo.deviceId,
              first_launch: sessionInfo.launchCount === 1
            }
          });
        case 1:
          return _context8.a(2, _context8.v);
      }
    }, _callee8);
  }));
  return _trackAppLaunch.apply(this, arguments);
}
function trackAppClose() {
  return _trackAppClose.apply(this, arguments);
}

/**
 * 应用显示追踪（从后台切回）- 使用 custom 类型
 */
function _trackAppClose() {
  _trackAppClose = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_2__["default"])(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().m(function _callee9() {
    var sessionInfo;
    return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().w(function (_context9) {
      while (1) switch (_context9.n) {
        case 0:
          sessionInfo = getCurrentSessionInfo();
          _context9.n = 1;
          return trackUserBehavior({
            eventType: EventType.APP_CLOSE,
            eventName: '应用关闭',
            eventProperties: {
              app_session_id: sessionInfo.appSessionId,
              activity_session_id: sessionInfo.activitySessionId
            }
          });
        case 1:
          return _context9.a(2, _context9.v);
      }
    }, _callee9);
  }));
  return _trackAppClose.apply(this, arguments);
}
function trackAppShow() {
  return _trackAppShow.apply(this, arguments);
}

/**
 * 应用隐藏追踪 - 使用 custom 类型
 */
function _trackAppShow() {
  _trackAppShow = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_2__["default"])(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().m(function _callee0() {
    var sessionInfo;
    return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().w(function (_context0) {
      while (1) switch (_context0.n) {
        case 0:
          sessionInfo = getCurrentSessionInfo();
          _context0.n = 1;
          return trackUserBehavior({
            eventType: EventType.CUSTOM,
            eventName: '应用显示',
            eventProperties: {
              custom_event_type: 'app_show',
              app_session_id: sessionInfo.appSessionId,
              activity_session_id: sessionInfo.activitySessionId
            }
          });
        case 1:
          return _context0.a(2, _context0.v);
      }
    }, _callee0);
  }));
  return _trackAppShow.apply(this, arguments);
}
function trackAppHide() {
  return _trackAppHide.apply(this, arguments);
}

/**
 * 检查 token 是否需要刷新
 */
function _trackAppHide() {
  _trackAppHide = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_2__["default"])(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().m(function _callee1() {
    var sessionInfo;
    return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().w(function (_context1) {
      while (1) switch (_context1.n) {
        case 0:
          sessionInfo = getCurrentSessionInfo();
          _context1.n = 1;
          return trackUserBehavior({
            eventType: EventType.CUSTOM,
            eventName: '应用隐藏',
            eventProperties: {
              custom_event_type: 'app_hide',
              app_session_id: sessionInfo.appSessionId,
              activity_session_id: sessionInfo.activitySessionId
            }
          });
        case 1:
          return _context1.a(2, _context1.v);
      }
    }, _callee1);
  }));
  return _trackAppHide.apply(this, arguments);
}
function shouldRefreshToken() {
  var tokenExpiry = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync('tokenExpiry');
  if (!tokenExpiry) return false;
  var now = Date.now();
  var expiryTime = parseInt(tokenExpiry);
  var timeUntilExpiry = expiryTime - now;

  // 如果 token 在 5 分钟内过期，则刷新
  return timeUntilExpiry < 5 * 60 * 1000;
}

/**
 * 清理认证信息
 */
function clearAuthInfo() {
  _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().removeStorageSync('token');
  _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().removeStorageSync('refreshToken');
  _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().removeStorageSync('tokenExpiry');
  _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().removeStorageSync('userInfo');
  console.log('认证信息已清理');
}

/**
 * 检查认证状态
 */
function checkAuthStatus() {
  var token = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync('token');
  var userInfo = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync('userInfo');
  var tokenExpiry = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync('tokenExpiry');
  if (!token || !userInfo) {
    return {
      isAuthenticated: false,
      reason: 'no_token_or_user'
    };
  }
  if (tokenExpiry) {
    var now = Date.now();
    var expiryTime = parseInt(tokenExpiry);
    if (now >= expiryTime) {
      return {
        isAuthenticated: false,
        reason: 'token_expired'
      };
    }
  }
  return {
    isAuthenticated: true,
    userInfo: userInfo,
    tokenExpiry: tokenExpiry ? new Date(parseInt(tokenExpiry)).toISOString() : null
  };
}

/**
 * 刷新访问令牌
 */
function refreshToken() {
  return _refreshToken.apply(this, arguments);
}
function _refreshToken() {
  _refreshToken = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_2__["default"])(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().m(function _callee10() {
    var _refreshToken2, response, _response$data$data, accessToken, newRefreshToken, _t5;
    return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])().w(function (_context10) {
      while (1) switch (_context10.n) {
        case 0:
          _context10.p = 0;
          _refreshToken2 = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync('refreshToken');
          if (_refreshToken2) {
            _context10.n = 1;
            break;
          }
          console.warn('没有找到 refresh token');
          return _context10.a(2, false);
        case 1:
          console.log('开始刷新 token...');

          // 调用刷新 token 接口
          _context10.n = 2;
          return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().request({
            url: ( true ? _data_route__WEBPACK_IMPORTED_MODULE_1__.BASE_URL_DEV : 0) + '/auth/refresh',
            method: 'POST',
            data: {
              refreshToken: _refreshToken2
            },
            header: {
              'Content-Type': 'application/json'
            }
          });
        case 2:
          response = _context10.v;
          if (!(response.data.success && response.data.data)) {
            _context10.n = 3;
            break;
          }
          _response$data$data = response.data.data, accessToken = _response$data$data.accessToken, newRefreshToken = _response$data$data.refreshToken; // 更新本地存储的 token
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().setStorageSync('token', accessToken);
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().setStorageSync('refreshToken', newRefreshToken);
          console.log('Token 刷新成功');
          return _context10.a(2, true);
        case 3:
          console.error('Token 刷新失败:', response.data.message);
          // 刷新失败时清理认证信息
          clearAuthInfo();
          return _context10.a(2, false);
        case 4:
          _context10.n = 6;
          break;
        case 5:
          _context10.p = 5;
          _t5 = _context10.v;
          console.error('Token 刷新异常:', _t5);
          // 刷新异常时清理认证信息
          clearAuthInfo();
          return _context10.a(2, false);
        case 6:
          return _context10.a(2);
      }
    }, _callee10, null, [[0, 5]]);
  }));
  return _refreshToken.apply(this, arguments);
}

/***/ }),

/***/ "./src/actions/util.ts":
/*!*****************************!*\
  !*** ./src/actions/util.ts ***!
  \*****************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "cn": function() { return /* binding */ cn; },
/* harmony export */   "getNavBarInfo": function() { return /* binding */ getNavBarInfo; }
/* harmony export */ });
/* unused harmony exports getOrderStatus, cleanData */
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var clsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! clsx */ "webpack/container/remote/clsx");
/* harmony import */ var clsx__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(clsx__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var tailwind_merge__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tailwind-merge */ "webpack/container/remote/tailwind-merge");
/* harmony import */ var tailwind_merge__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(tailwind_merge__WEBPACK_IMPORTED_MODULE_2__);
// utils/cn.ts



function cn() {
  return (0,tailwind_merge__WEBPACK_IMPORTED_MODULE_2__.twMerge)(clsx__WEBPACK_IMPORTED_MODULE_1__.clsx.apply(void 0, arguments));
}

// 获取高度
var getNavBarInfo = function getNavBarInfo() {
  var menuButton = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getMenuButtonBoundingClientRect();
  var systemInfo = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getSystemInfoSync();
  console.log('menuButton', _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getSystemSetting());
  console.log('systemInfo', systemInfo);
  var statusBarHeight = systemInfo.statusBarHeight || 20;
  var navBarHeight = (menuButton.top - statusBarHeight) * 2 + menuButton.height;
  var totalHeight = statusBarHeight + navBarHeight;
  return {
    statusBarHeight: statusBarHeight,
    navBarHeight: navBarHeight,
    menuButtonHeight: menuButton.height,
    menuButtonTop: menuButton.top,
    totalHeight: totalHeight,
    menuButtonBottom: menuButton.bottom
  };
};

// 订单状态,1:待支付 2:待使用 3:已使用 4:已取消
var getOrderStatus = function getOrderStatus(status) {
  switch (status) {
    case 1:
      return '待支付';
    case 2:
      return '待使用';
    case 3:
      return '已使用';
    case 4:
      return '已取消';
  }
};
function cleanData(rawString) {
  console.log('rawString', rawString);
  if (!rawString || typeof rawString !== 'string') {
    console.error('输入数据无效:', rawString);
    return null;
  }

  // 去掉前缀
  var cleaned = rawString.trim().replace(/^data:\s*/, '');
  var result;
  try {
    result = JSON.parse(cleaned);
  } catch (e) {
    console.error('JSON解析失败:', e, cleaned);
    return null;
  }
  return {
    status: result.status,
    message: result.message
  };
}

/***/ }),

/***/ "./src/assets/index.ts":
/*!*****************************!*\
  !*** ./src/assets/index.ts ***!
  \*****************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TopIcon": function() { return /* reexport default export from named module */ _top_svg__WEBPACK_IMPORTED_MODULE_32__; },
/* harmony export */   "about": function() { return /* reexport default export from named module */ _icons_about_svg__WEBPACK_IMPORTED_MODULE_12__; },
/* harmony export */   "bottle": function() { return /* reexport default export from named module */ _bottle_svg__WEBPACK_IMPORTED_MODULE_30__; },
/* harmony export */   "calendar": function() { return /* reexport default export from named module */ _icons_calendar_svg__WEBPACK_IMPORTED_MODULE_22__; },
/* harmony export */   "cart": function() { return /* reexport default export from named module */ _icons_cart_svg__WEBPACK_IMPORTED_MODULE_21__; },
/* harmony export */   "checkRight": function() { return /* reexport default export from named module */ _icons_check_right_svg__WEBPACK_IMPORTED_MODULE_14__; },
/* harmony export */   "chevronLeft": function() { return /* reexport default export from named module */ _icons_chevron_left_svg__WEBPACK_IMPORTED_MODULE_5__; },
/* harmony export */   "codeIcon": function() { return /* reexport default export from named module */ _tabs_sqcode_svg__WEBPACK_IMPORTED_MODULE_0__; },
/* harmony export */   "contact": function() { return /* reexport default export from named module */ _icons_contact_svg__WEBPACK_IMPORTED_MODULE_13__; },
/* harmony export */   "edit": function() { return /* reexport default export from named module */ _icons_edit_svg__WEBPACK_IMPORTED_MODULE_28__; },
/* harmony export */   "empty": function() { return /* reexport default export from named module */ _ip_empty_svg__WEBPACK_IMPORTED_MODULE_31__; },
/* harmony export */   "homeIcon": function() { return /* reexport default export from named module */ _tabs_home_svg__WEBPACK_IMPORTED_MODULE_1__; },
/* harmony export */   "homeIconActive": function() { return /* reexport default export from named module */ _tabs_home_active_svg__WEBPACK_IMPORTED_MODULE_2__; },
/* harmony export */   "ipIcon": function() { return /* reexport default export from named module */ _ip_ip_svg__WEBPACK_IMPORTED_MODULE_6__; },
/* harmony export */   "loginLogo": function() { return /* reexport default export from named module */ _ip_login_logo_svg__WEBPACK_IMPORTED_MODULE_39__; },
/* harmony export */   "loginText": function() { return /* reexport default export from named module */ _ip_login_text_svg__WEBPACK_IMPORTED_MODULE_40__; },
/* harmony export */   "logo": function() { return /* reexport default export from named module */ _logo_svg__WEBPACK_IMPORTED_MODULE_10__; },
/* harmony export */   "navHome": function() { return /* reexport default export from named module */ _icons_icon_home_svg__WEBPACK_IMPORTED_MODULE_17__; },
/* harmony export */   "onboarding": function() { return /* reexport default export from named module */ _onboarding_svg__WEBPACK_IMPORTED_MODULE_33__; },
/* harmony export */   "onboardingBg": function() { return /* reexport default export from named module */ _onboarding_bg_svg__WEBPACK_IMPORTED_MODULE_34__; },
/* harmony export */   "perfumeIcon": function() { return /* reexport default export from named module */ _tabs_perfume_svg__WEBPACK_IMPORTED_MODULE_3__; },
/* harmony export */   "perfumeIconActive": function() { return /* reexport default export from named module */ _tabs_perfume_active_svg__WEBPACK_IMPORTED_MODULE_4__; },
/* harmony export */   "progress": function() { return /* reexport default export from named module */ _progress_svg__WEBPACK_IMPORTED_MODULE_20__; },
/* harmony export */   "search": function() { return /* reexport default export from named module */ _icons_search_svg__WEBPACK_IMPORTED_MODULE_29__; },
/* harmony export */   "send": function() { return /* reexport default export from named module */ _icons_send_svg__WEBPACK_IMPORTED_MODULE_9__; },
/* harmony export */   "serviceItem": function() { return /* reexport default export from named module */ _icons_service_item_svg__WEBPACK_IMPORTED_MODULE_16__; },
/* harmony export */   "star": function() { return /* reexport default export from named module */ _star_svg__WEBPACK_IMPORTED_MODULE_18__; },
/* harmony export */   "starFilled": function() { return /* reexport default export from named module */ _icons_StarFilled_svg__WEBPACK_IMPORTED_MODULE_19__; },
/* harmony export */   "tag": function() { return /* reexport default export from named module */ _icons_tag_svg__WEBPACK_IMPORTED_MODULE_35__; },
/* harmony export */   "triangle": function() { return /* reexport default export from named module */ _triangle_svg__WEBPACK_IMPORTED_MODULE_38__; },
/* harmony export */   "userIcon": function() { return /* reexport default export from named module */ _icons_user_svg__WEBPACK_IMPORTED_MODULE_11__; }
/* harmony export */ });
/* harmony import */ var _tabs_sqcode_svg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./tabs/sqcode.svg */ "./src/assets/tabs/sqcode.svg");
/* harmony import */ var _tabs_home_svg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./tabs/home.svg */ "./src/assets/tabs/home.svg");
/* harmony import */ var _tabs_home_active_svg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./tabs/home-active.svg */ "./src/assets/tabs/home-active.svg");
/* harmony import */ var _tabs_perfume_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./tabs/perfume.svg */ "./src/assets/tabs/perfume.svg");
/* harmony import */ var _tabs_perfume_active_svg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./tabs/perfume-active.svg */ "./src/assets/tabs/perfume-active.svg");
/* harmony import */ var _icons_chevron_left_svg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./icons/chevron-left.svg */ "./src/assets/icons/chevron-left.svg");
/* harmony import */ var _ip_ip_svg__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./ip/ip.svg */ "./src/assets/ip/ip.svg");
/* harmony import */ var _profile_svg__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./profile.svg */ "./src/assets/profile.svg");
/* harmony import */ var _wechat_svg__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./wechat.svg */ "./src/assets/wechat.svg");
/* harmony import */ var _icons_send_svg__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./icons/send.svg */ "./src/assets/icons/send.svg");
/* harmony import */ var _logo_svg__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./logo.svg */ "./src/assets/logo.svg");
/* harmony import */ var _icons_user_svg__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./icons/user.svg */ "./src/assets/icons/user.svg");
/* harmony import */ var _icons_about_svg__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./icons/about.svg */ "./src/assets/icons/about.svg");
/* harmony import */ var _icons_contact_svg__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./icons/contact.svg */ "./src/assets/icons/contact.svg");
/* harmony import */ var _icons_check_right_svg__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./icons/check-right.svg */ "./src/assets/icons/check-right.svg");
/* harmony import */ var _icons_re_svg__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./icons/re.svg */ "./src/assets/icons/re.svg");
/* harmony import */ var _icons_service_item_svg__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./icons/service-item.svg */ "./src/assets/icons/service-item.svg");
/* harmony import */ var _icons_icon_home_svg__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./icons/icon-home.svg */ "./src/assets/icons/icon-home.svg");
/* harmony import */ var _star_svg__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./star.svg */ "./src/assets/star.svg");
/* harmony import */ var _icons_StarFilled_svg__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./icons/StarFilled.svg */ "./src/assets/icons/StarFilled.svg");
/* harmony import */ var _progress_svg__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ./progress.svg */ "./src/assets/progress.svg");
/* harmony import */ var _icons_cart_svg__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./icons/cart.svg */ "./src/assets/icons/cart.svg");
/* harmony import */ var _icons_calendar_svg__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./icons/calendar.svg */ "./src/assets/icons/calendar.svg");
/* harmony import */ var _icons_gift_svg__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./icons/gift.svg */ "./src/assets/icons/gift.svg");
/* harmony import */ var _icons_image_svg__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./icons/image.svg */ "./src/assets/icons/image.svg");
/* harmony import */ var _icons_map_svg__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ./icons/map.svg */ "./src/assets/icons/map.svg");
/* harmony import */ var _icons_order_svg__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./icons/order.svg */ "./src/assets/icons/order.svg");
/* harmony import */ var _icons_share_svg__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ./icons/share.svg */ "./src/assets/icons/share.svg");
/* harmony import */ var _icons_edit_svg__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ./icons/edit.svg */ "./src/assets/icons/edit.svg");
/* harmony import */ var _icons_search_svg__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ./icons/search.svg */ "./src/assets/icons/search.svg");
/* harmony import */ var _bottle_svg__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ./bottle.svg */ "./src/assets/bottle.svg");
/* harmony import */ var _ip_empty_svg__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ./ip/empty.svg */ "./src/assets/ip/empty.svg");
/* harmony import */ var _top_svg__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ./top.svg */ "./src/assets/top.svg");
/* harmony import */ var _onboarding_svg__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ./onboarding.svg */ "./src/assets/onboarding.svg");
/* harmony import */ var _onboarding_bg_svg__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ./onboarding-bg.svg */ "./src/assets/onboarding-bg.svg");
/* harmony import */ var _icons_tag_svg__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ./icons/tag.svg */ "./src/assets/icons/tag.svg");
/* harmony import */ var _icons_bottle_cta_svg__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ./icons/bottle-cta.svg */ "./src/assets/icons/bottle-cta.svg");
/* harmony import */ var _icons_star_purchase_svg__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ./icons/star-purchase.svg */ "./src/assets/icons/star-purchase.svg");
/* harmony import */ var _triangle_svg__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ./triangle.svg */ "./src/assets/triangle.svg");
/* harmony import */ var _ip_login_logo_svg__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ./ip/login-logo.svg */ "./src/assets/ip/login-logo.svg");
/* harmony import */ var _ip_login_text_svg__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ./ip/login-text.svg */ "./src/assets/ip/login-text.svg");
// tabicon






















// 功能性icon



















// ip相关



/***/ }),

/***/ "./src/components/CustomCheckbox.tsx":
/*!*******************************************!*\
  !*** ./src/components/CustomCheckbox.tsx ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ CustomCheckbox; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);




function CustomCheckbox(_ref) {
  var _ref$checked = _ref.checked,
    checked = _ref$checked === void 0 ? false : _ref$checked,
    onChange = _ref.onChange,
    _ref$disabled = _ref.disabled,
    disabled = _ref$disabled === void 0 ? false : _ref$disabled,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'md' : _ref$size,
    _ref$color = _ref.color,
    color = _ref$color === void 0 ? 'primary' : _ref$color,
    customColor = _ref.customColor,
    label = _ref.label,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    _ref$labelClassName = _ref.labelClassName,
    labelClassName = _ref$labelClassName === void 0 ? '' : _ref$labelClassName;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(checked),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState, 2),
    isChecked = _useState2[0],
    setIsChecked = _useState2[1];
  var handleToggle = function handleToggle() {
    if (disabled) return;
    var newChecked = !isChecked;
    setIsChecked(newChecked);
    onChange === null || onChange === void 0 || onChange(newChecked);
  };

  // 尺寸配置
  var sizeConfig = {
    sm: {
      checkbox: 'w-4 h-4',
      icon: 'w-2 h-2',
      label: 'text-sm'
    },
    md: {
      checkbox: 'w-5 h-5',
      icon: 'w-3 h-3',
      label: 'text-base'
    },
    lg: {
      checkbox: 'w-6 h-6',
      icon: 'w-4 h-4',
      label: 'text-lg'
    }
  };

  // 颜色配置
  var colorConfig = {
    primary: {
      border: 'border-accent-blue',
      bg: 'bg-accent-blue',
      hover: 'hover:bg-accent-blue-60',
      disabled: 'border-gray-300 bg-gray-100'
    },
    secondary: {
      border: 'border-gray-400',
      bg: 'bg-gray-500',
      hover: 'hovercbg-gray-600',
      disabled: 'border-gray-300 bg-gray-100'
    },
    success: {
      border: 'border-accent-green',
      bg: 'bg-accent-green',
      hover: 'hover:bg-accent-green-60',
      disabled: 'border-gray-300 bg-gray-100'
    },
    warning: {
      border: 'border-yellow-400',
      bg: 'bg-yellow-500',
      hover: 'hovercbg-yellow-600',
      disabled: 'border-gray-300 bg-gray-100'
    },
    danger: {
      border: 'border-red-400',
      bg: 'bg-red-500',
      hover: 'hovercbg-red-600',
      disabled: 'border-gray-300 bg-gray-100'
    },
    custom: {
      border: 'border-current',
      bg: 'bg-current',
      hover: 'hovercopacity-80',
      disabled: 'border-gray-300 bg-gray-100'
    }
  };
  var currentSize = sizeConfig[size];
  var currentColor = colorConfig[color];

  // 自定义颜色样式
  var customStyle = color === 'custom' && customColor ? {
    '--custom-color': customColor,
    borderColor: customColor,
    backgroundColor: isChecked ? customColor : 'transparent'
  } : {};
  var checkboxClasses = ['flex items-center justify-center rounded border-2 transition-all duration-200', currentSize.checkbox, color === 'custom' ? '' : disabled ? currentColor.disabled : isChecked ? currentColor.bg : currentColor.border, color === 'custom' ? '' : !disabled && !isChecked && currentColor.hover, className].join(' ');
  var labelClasses = ['ml-2 select-none', currentSize.label, disabled ? 'text-gray-400' : 'text-gray-700', labelClassName].join(' ');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    className: "flex items-center",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: checkboxClasses,
      style: customStyle,
      onClick: handleToggle,
      children: isChecked && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "".concat(currentSize.icon, " text-white"),
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "relative w-full h-full",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "absolute top-1s2 left-1s2 w-3s4 h-0d5 bg-white rounded-full transform -translate-x-1s2 -translate-y-1s2 rotate-45"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "absolute top-1s2 left-1s2 w-1s2 h-0d5 bg-white rounded-full transform -translate-x-1s2 -translate-y-1s2 -rotate-45"
          })]
        })
      })
    }), label && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
      className: labelClasses,
      onClick: handleToggle,
      children: label
    })]
  });
}

/***/ }),

/***/ "./src/components/business/ActionButtons.tsx":
/*!***************************************************!*\
  !*** ./src/components/business/ActionButtons.tsx ***!
  \***************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export ActionButtons */
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _ui_Button__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../ui/Button */ "./src/components/ui/Button.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);




function ActionButtons(_ref) {
  var onFavorite = _ref.onFavorite,
    onRestart = _ref.onRestart;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    className: "px-4 mt-6 mb-6",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "flex gap-4",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "flex-1",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_ui_Button__WEBPACK_IMPORTED_MODULE_1__.Button, {
          className: "w-full relative overflow-hidden bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200 rounded-2xl py-4 shadow-sm",
          onClick: onFavorite,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "absolute inset-0 bg-gradient-to-r from-pink-100s50 to-rose-100s50"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "absolute top-2 right-2 w-8 h-8 bg-pink-200s30 rounded-full blur-lg"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "relative z-10 flex items-center justify-center gap-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "text-2xl",
              children: "\uD83D\uDC96"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "text-pink-600 font-bold text-base",
              children: "\u6536\u85CF\u914D\u65B9"
            })]
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "flex-1",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_ui_Button__WEBPACK_IMPORTED_MODULE_1__.Button, {
          className: "w-full relative overflow-hidden bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-2xl py-4 shadow-sm",
          onClick: onRestart,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "absolute inset-0 bg-gradient-to-r from-blue-100s50 to-cyan-100s50"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "absolute top-2 left-2 w-8 h-8 bg-blue-200s30 rounded-full blur-lg"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "relative z-10 flex items-center justify-center gap-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "text-2xl",
              children: "\uD83D\uDD04"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "text-blue-600 font-bold text-base",
              children: "\u91CD\u65B0\u5B9A\u5236"
            })]
          })]
        })
      })]
    })
  });
}

/***/ }),

/***/ "./src/components/business/DeviceCard.tsx":
/*!************************************************!*\
  !*** ./src/components/business/DeviceCard.tsx ***!
  \************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export DeviceCard */
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _ui_Card__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../ui/Card */ "./src/components/ui/Card.tsx");
/* harmony import */ var _ui_Typography__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../ui/Typography */ "./src/components/ui/Typography.tsx");
/* harmony import */ var _ui_Button__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../ui/Button */ "./src/components/ui/Button.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);





function DeviceCard(_ref) {
  var device = _ref.device,
    onNavigation = _ref.onNavigation,
    onExperience = _ref.onExperience;
  var getStatusText = function getStatusText(status) {
    switch (status) {
      case 'online':
        return '可用';
      case 'offline':
        return '离线';
      case 'busy':
        return '使用中';
      default:
        return '未知';
    }
  };
  var getStatusColor = function getStatusColor(status) {
    switch (status) {
      case 'online':
        return 'green';
      case 'offline':
        return 'secondary';
      case 'busy':
        return 'pink';
      default:
        return 'secondary';
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_ui_Card__WEBPACK_IMPORTED_MODULE_0__.Card, {
    variant: "glass",
    padding: "md",
    className: "mb-3 flex items-center gap-4",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "flex-1",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "flex items-center justify-between mb-2",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_ui_Typography__WEBPACK_IMPORTED_MODULE_1__.Typography, {
          variant: "body1",
          color: "primary",
          className: "font-bold",
          children: device.name
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_ui_Typography__WEBPACK_IMPORTED_MODULE_1__.Typography, {
          variant: "caption",
          color: getStatusColor(device.status),
          className: "font-bold",
          children: getStatusText(device.status)
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_ui_Typography__WEBPACK_IMPORTED_MODULE_1__.Typography, {
        variant: "body2",
        color: "secondary",
        className: "mb-1",
        children: device.address
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_ui_Typography__WEBPACK_IMPORTED_MODULE_1__.Typography, {
        variant: "caption",
        color: "neon",
        children: ["\u8DDD\u79BB ", device.distance, "km"]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "flex gap-2",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_ui_Button__WEBPACK_IMPORTED_MODULE_2__.Button, {
        variant: "outline",
        size: "sm",
        onClick: function onClick() {
          return onNavigation === null || onNavigation === void 0 ? void 0 : onNavigation(device);
        },
        children: "\u5BFC\u822A"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_ui_Button__WEBPACK_IMPORTED_MODULE_2__.Button, {
        variant: device.status === 'offline' ? 'outline' : 'primary',
        size: "sm",
        disabled: device.status === 'offline',
        onClick: function onClick() {
          return onExperience === null || onExperience === void 0 ? void 0 : onExperience(device);
        },
        children: "\u4F53\u9A8C"
      })]
    })]
  });
}

/***/ }),

/***/ "./src/components/business/FormulaCard.tsx":
/*!*************************************************!*\
  !*** ./src/components/business/FormulaCard.tsx ***!
  \*************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FormulaCard": function() { return /* binding */ FormulaCard; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _ui_Card__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../ui/Card */ "./src/components/ui/Card.tsx");
/* harmony import */ var _ui_Badge__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../ui/Badge */ "./src/components/ui/Badge.tsx");
/* harmony import */ var _ui_Button__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../ui/Button */ "./src/components/ui/Button.tsx");
/* harmony import */ var _actions_util__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/actions/util */ "./src/actions/util.ts");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__);











// 工具函数：获取默认渐变
var getDefaultGradient = function getDefaultGradient(type) {
  if (type.includes('花香')) return 'from-pink-400 to-rose-500';
  if (type.includes('草本')) return 'from-emerald-400 to-green-500';
  if (type.includes('木质')) return 'from-amber-400 to-orange-500';
  if (type.includes('海洋')) return 'from-cyan-400 to-blue-500';
  return 'from-blue-500 to-purple-500';
};

// 工具函数：获取香调类型文本
var getFragranceTypeText = function getFragranceTypeText(recipe) {
  return recipe.type || '未知香调';
};

// 工具函数：获取香调类型变体
var getFragranceTypeVariant = function getFragranceTypeVariant(recipe) {
  var type = recipe.type || '';
  if (type.includes('花香')) return 'primary';
  if (type.includes('木质')) return 'warning';
  if (type.includes('海洋')) return 'success';
  if (type.includes('果香')) return 'secondary';
  return 'secondary';
};

// 工具函数：获取描述文本
var getDescription = function getDescription(recipe) {
  return "".concat(recipe.nameEn || '', " \xB7 ").concat(recipe.type);
};

// 工具函数：获取特性描述
var getFeatures = function getFeatures(recipe) {
  return "".concat(recipe.type, " \xB7 ").concat(recipe.lastingTime);
};

// 格式化时间，只显示到分钟
var formatTime = function formatTime(timeString) {
  try {
    var date = new Date(timeString);
    var year = date.getFullYear();
    var month = String(date.getMonth() + 1).padStart(2, '0');
    var day = String(date.getDate()).padStart(2, '0');
    var hours = String(date.getHours()).padStart(2, '0');
    var minutes = String(date.getMinutes()).padStart(2, '0');
    return "".concat(year, "-").concat(month, "-").concat(day, " ").concat(hours, ":").concat(minutes);
  } catch (error) {
    return timeString;
  }
};
var FormulaCard = function FormulaCard(_ref) {
  var _recipeSummary$userPe;
  var recipeSummary = _ref.formula,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    _ref$showExperienceBu = _ref.showExperienceButton,
    showExperienceButton = _ref$showExperienceBu === void 0 ? true : _ref$showExperienceBu,
    propExperienceButtonText = _ref.experienceButtonText;
  var handleCardClick = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    // 先触发事件传递数据，再跳转页面
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().eventCenter.trigger('formulaSelected', recipeSummary);
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().navigateTo({
      url: "/packageA/formula-detail/index?recipeId=".concat(recipeSummary.id)
    });
  }, [recipeSummary.id, recipeSummary]);
  var handleExperience = /*#__PURE__*/function () {
    var _ref2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_8__["default"])(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])().m(function _callee(e) {
      var formula;
      return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            e.stopPropagation();
            formula = recipeSummary;
            if (formula) {
              _context.n = 1;
              break;
            }
            return _context.a(2);
          case 1:
            if (formula.usageCount > 0 && (!formula.remainingUses || formula.remainingUses === 0)) {
              // 跳转购买页面
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().navigateTo({
                url: "/packageB/buyPerfume/buyPerfume?recipeId=".concat(formula.id)
              });
            } else if (formula.remainingUses && formula.remainingUses > 0) {
              // 跳转喷香页面
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().navigateTo({
                url: "/packageA/spray/index?recipeId=".concat(formula.id)
              });
            }
          case 2:
            return _context.a(2);
        }
      }, _callee);
    }));
    return function handleExperience(_x) {
      return _ref2.apply(this, arguments);
    };
  }();

  // 判断是否显示体验按钮及按钮文本
  var getExperienceButton = function getExperienceButton() {
    if (recipeSummary.usageCount > 0) {
      return '再体验一次';
    }
    return null;
  };
  var experienceButtonText = propExperienceButtonText || getExperienceButton();
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_ui_Card__WEBPACK_IMPORTED_MODULE_2__.Card, {
    variant: "default",
    padding: "sm",
    className: (0,_actions_util__WEBPACK_IMPORTED_MODULE_5__.cn)("bg-bg-secondary border-0 rounded-2xl overflow-hidden shadow-lg hovercshadow-xl transition-shadow cursor-pointer ".concat(className)),
    onClick: handleCardClick,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
      className: "relative",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
        className: "flex flex-row",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
          className: "relative w-24 h-24 rounded-xl overflow-hidden mr-3 flex-shrink-0",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
            className: "w-full h-full bg-gradient-to-br ".concat(getDefaultGradient(recipeSummary.type))
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
            className: "absolute inset-0 bg-gradient-to-b from-blacks10 to-blacks40"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
            className: "absolute top-1 left-1",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_ui_Badge__WEBPACK_IMPORTED_MODULE_3__.Badge, {
              variant: getFragranceTypeVariant(recipeSummary),
              size: "sm",
              children: getFragranceTypeText(recipeSummary)
            })
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
          className: "flex-1 flex flex-col justify-between min-w-0",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
            className: "mb-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
              className: "text-base font-bold block text-gray-900 mb-1 truncate",
              children: recipeSummary.name
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
              className: "text-xs text-gray-500 mb-1",
              children: getDescription(recipeSummary)
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
              className: "flex flex-col",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
                className: "flex flex-row items-center",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Image, {
                  src: _assets__WEBPACK_IMPORTED_MODULE_6__.calendar,
                  className: "w-3 h-3 mr-1",
                  mode: "scaleToFill"
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                  className: "text-xs text-gray-600",
                  children: formatTime(recipeSummary.createdAt)
                })]
              })
            })]
          }), showExperienceButton && experienceButtonText && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_ui_Button__WEBPACK_IMPORTED_MODULE_4__.Button, {
            variant: experienceButtonText === '整瓶购买' ? 'premium' : 'fragrance',
            size: "sm",
            onClick: handleExperience,
            className: "self-start w-full ".concat(experienceButtonText === '整瓶购买' ? 'bg-amber-500 activecbg-amber-600' : ''),
            children: experienceButtonText
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
        className: "mt-3 pt-3 border-t border-gray-100",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
          className: "text-xs text-gray-500 leading-4",
          style: {
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          },
          children: (_recipeSummary$userPe = recipeSummary.userPersona) === null || _recipeSummary$userPe === void 0 ? void 0 : _recipeSummary$userPe.description
        })
      })]
    })
  });
};
/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (FormulaCard);

/***/ }),

/***/ "./src/components/business/FormulaComposition.tsx":
/*!********************************************************!*\
  !*** ./src/components/business/FormulaComposition.tsx ***!
  \********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FormulaComposition": function() { return /* binding */ FormulaComposition; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);



function FormulaComposition(_ref) {
  var notes = _ref.notes;
  // 香调阶段配置 - 与购买模块形成色彩连贯
  var noteStages = [{
    title: '初印象',
    subtitle: 'Top Notes',
    description: '如初见时的心动瞬间，轻盈而明亮的气息唤醒您内心深处的活力，为这段嗅觉旅程开启充满期待的序幕。',
    headerBg: 'bg-gradient-to-r from-blue-400s80 to-cyan-400s80',
    // 蓝青色渐变
    contentBg: 'bg-gradient-to-br from-blue-50 to-cyan-50' // 浅蓝青色渐变
  }, {
    title: '中调',
    subtitle: 'Middle Notes',
    description: '香氛的核心层次，丰富而深邃的香气在肌肤上绽放，如同故事中最精彩的章节，让人沉醉其中。',
    headerBg: 'bg-gradient-to-r from-purple-400s80 to-indigo-400s80',
    // 紫靛色渐变
    contentBg: 'bg-gradient-to-br from-purple-50 to-indigo-50' // 浅紫靛色渐变
  }, {
    title: '后调',
    subtitle: 'Base Notes',
    description: '香氛的余韵悠长，深沉而持久的香气如同记忆中的温暖拥抱，在时光中留下永恒的印记。',
    headerBg: 'bg-gradient-to-r from-indigo-400s80 to-blue-500s80',
    // 靛蓝色渐变
    contentBg: 'bg-gradient-to-br from-indigo-50 to-blue-50' // 浅靛蓝色渐变
  }];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
    className: "mx-6 p-4 rounded-3xl relative",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "absolute inset-0 bg-gradient-to-br from-blue-50s30 via-purple-50s20 to-indigo-50s40 rounded-3xl"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "mb-4 relative z-10",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        className: "flex items-end justify-start mb-2",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
          className: "text-2xl text-text-primary font-bold",
          children: "\u914D\u65B9\u5370\u8C61"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
          className: "text-sm text-text-tertiary ml-2",
          children: "formulation"
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "relative z-10",
      children: noteStages.map(function (stage, stageIndex) {
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
          className: "relative",
          style: {
            marginTop: stageIndex === 0 ? '0' : '-40px',
            zIndex: stageIndex + 1
          },
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
            className: "flex px-3 pt-3 pb-6 w-2s3 rounded-2xl ".concat(stage.headerBg, " items-center shadow-md border border-whites20"),
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Image, {
              src: _assets__WEBPACK_IMPORTED_MODULE_0__.tag,
              className: "w-4 h-4"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
              className: "ml-2",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
                className: "text-sm font-bold text-white drop-shadow-sm",
                children: stage.title
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
                className: "text-xs text-whites80",
                children: stage.subtitle
              })]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
            className: "p-4 -translate-y-6 rounded-2xl ".concat(stage.contentBg, " shadow-sm border border-whites50"),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
              className: "text-sm text-gray-700 leading-relaxed",
              children: stage.description
            })
          })]
        }, stageIndex);
      })
    })]
  });
}

/***/ }),

/***/ "./src/components/business/FormulaHeader.tsx":
/*!***************************************************!*\
  !*** ./src/components/business/FormulaHeader.tsx ***!
  \***************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FormulaHeader": function() { return /* binding */ FormulaHeader; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);


function FormulaHeader(_ref) {
  var name = _ref.name,
    code = _ref.code,
    description = _ref.description,
    imageUrl = _ref.imageUrl,
    _ref$textGradient = _ref.textGradient,
    textGradient = _ref$textGradient === void 0 ? 'blue-green' : _ref$textGradient;
  var gradientClasses = {
    'blue': 'text-gradient-blue',
    'blue-green': 'text-gradient-blue-green',
    'premium': 'text-gradient-premium',
    'rainbow': 'text-gradient-rainbow',
    'sunset': 'text-gradient-sunset'
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
    className: "relative",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
      className: "relative overflow-hidden h-72",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Image, {
        src: imageUrl,
        className: "w-full h-full object-cover",
        mode: "aspectFill"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
        className: "absolute inset-0 bg-gradient-to-t from-blacks50 via-blacks20 to-blacks10"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
        className: "absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-blacks60 to-transparent"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
        className: "absolute bottom-0 left-0 right-0 p-5",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
          className: "flex flex-wrap items-center justify-center gap-2 mb-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
            className: "bg-whites20 backdrop-blur-sm px-3 py-1d5 rounded-full border border-whites30",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
              className: "text-xs text-white font-mono",
              children: code
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
            className: "bg-blue-500s20 backdrop-blur-sm px-3 py-1d5 rounded-full border border-blue-300s30",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
              className: "text-xs text-white font-medium",
              children: description.split('·')[0].trim()
            })
          }), description.includes('限定') && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
            className: "bg-gradient-to-r from-orange-400 to-red-400 px-3 py-1d5 rounded-full shadow-lg",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
              className: "text-xs text-white font-bold",
              children: "\u6625\u65E5\u9650\u5B9A"
            })
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
          className: "text-3xl w-full flex justify-center font-bold mb-10 drop-shadow-lg ".concat(gradientClasses[textGradient]),
          children: name
        })]
      })]
    })
  });
}

/***/ }),

/***/ "./src/components/business/FragranceFeature.tsx":
/*!******************************************************!*\
  !*** ./src/components/business/FragranceFeature.tsx ***!
  \******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export FragranceFeature */
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);



function FragranceFeature(_ref) {
  var formulaName = _ref.formulaName,
    userPreferences = _ref.userPreferences;
  var getElegantDescription = function getElegantDescription() {
    return "\u4E13\u4E3A".concat(userPreferences.personality, "\u7684\u60A8\u91CF\u8EAB\u5B9A\u5236\uFF0C\u878D\u5408").concat(userPreferences.flowerType, "\u4E0E").concat(userPreferences.season, "\u7684\u7F8E\u597D\uFF0C\u8BE0\u91CA").concat(userPreferences.style, "\u7684\u72EC\u7279\u9B45\u529B\u3002");
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
    className: "mx-3 my-4",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-2xl border border-blue-100s50",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        className: "text-center mb-3",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
          className: "text-base font-semibold text-gray-800",
          children: "\u9999\u6C1B\u7279\u70B9"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
          className: "w-12 h-0d5 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mt-2 rounded-full"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        className: "bg-whites60 p-3 rounded-lg border border-whites50",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
          className: "text-sm text-gray-700 leading-relaxed text-center",
          children: getElegantDescription()
        })
      })]
    })
  });
}

/***/ }),

/***/ "./src/components/business/OrderEmptyState.tsx":
/*!*****************************************************!*\
  !*** ./src/components/business/OrderEmptyState.tsx ***!
  \*****************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrderEmptyState": function() { return /* binding */ OrderEmptyState; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);



function OrderEmptyState(_ref) {
  var activeTab = _ref.activeTab,
    setActiveTab = _ref.setActiveTab,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className;
  var getEmptyStateConfig = function getEmptyStateConfig() {
    switch (activeTab) {
      case 'experience':
        return {
          icon: '🌸',
          title: '暂无喷香体验',
          description: '还没有喷香体验记录，快来体验专属香氛吧',
          actionText: '开始喷香体验',
          actionUrl: '/pages/ai-chat/index'
        };
      case 'purchase':
        return {
          icon: '🛍️',
          title: '暂无购买记录',
          description: '还没有香水购买记录，发现你的专属香氛',
          actionText: '去选购香水',
          actionUrl: '/pages/ai-chat/index'
        };
      case 'completed':
        return {
          icon: '✅',
          title: '暂无已完成订单',
          description: '还没有已完成的订单记录',
          actionText: '查看全部订单',
          actionUrl: '/packageA/my-orders/index'
        };
      case 'cancelled':
        return {
          icon: '❌',
          title: '暂无已取消订单',
          description: '还没有已取消的订单记录',
          actionText: '查看全部订单',
          actionUrl: '/packageA/my-orders/index'
        };
      default:
        return {
          icon: '📦',
          title: '暂无订单',
          description: '你还没有任何订单记录，开始你的香氛之旅吧',
          actionText: '去定制香水',
          actionUrl: '/pages/ai-chat/index'
        };
    }
  };
  var config = getEmptyStateConfig();
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
    className: "text-center py-12 ".concat(className),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "relative mb-6",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Image, {
        src: _assets__WEBPACK_IMPORTED_MODULE_0__.empty,
        className: "w-1s2 object-contain",
        mode: "widthFix"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
      className: "text-black block text-lg font-bold mb-2",
      children: config.title
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold rounded-lg cursor-pointer hovercfrom-blue-700 hovercto-indigo-700 transition-all duration-200 text-center activecscale-95 shadow-md mx-4"
      // 查看所有订单
      ,
      onClick: function onClick() {
        setActiveTab('all');
      },
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
        className: "text-white text-sm font-bold",
        children: config.actionText
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "mt-6 flex justify-center gap-2",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        className: "w-2 h-2 bg-blue-400 rounded-full opacity-60"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        className: "w-2 h-2 bg-purple-400 rounded-full opacity-60"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        className: "w-2 h-2 bg-indigo-400 rounded-full opacity-60"
      })]
    })]
  });
}

/***/ }),

/***/ "./src/components/business/OrderItem.tsx":
/*!***********************************************!*\
  !*** ./src/components/business/OrderItem.tsx ***!
  \***********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrderItem": function() { return /* binding */ OrderItem; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);



function OrderItem(_ref) {
  var order = _ref.order,
    onOrderDetail = _ref.onOrderDetail;
  var getStatusColor = function getStatusColor(status) {
    switch (status) {
      case 'completed':
        return 'text-green-600';
      case 'shipped':
        return 'text-blue-600';
      case 'pending':
        return 'text-orange-600';
      case 'cancelled':
        return 'text-gray-500';
      default:
        return 'text-gray-600';
    }
  };
  var getTypeColor = function getTypeColor(type) {
    switch (type) {
      case 'experience':
        return 'text-purple-600';
      case 'purchase':
        return 'text-blue-600';
      default:
        return 'text-gray-600';
    }
  };
  var getStatusBgColor = function getStatusBgColor(status) {
    switch (status) {
      case 'completed':
        return 'bg-green-100';
      case 'shipped':
        return 'bg-blue-100';
      case 'pending':
        return 'bg-orange-100';
      case 'cancelled':
        return 'bg-gray-100';
      default:
        return 'bg-gray-100';
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
    className: "mb-4",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "bg-bg-secondary rounded-2xl p-4 border border-gray-100 shadow-sm relative cursor-pointer hovercshadow-md active:scale-98 transition-all duration-200",
      onClick: function onClick() {
        _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().navigateTo({
          url: "/packageA/my-orders/order-detail?id=".concat(order.id, "&type=").concat(order.type)
        });
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        className: "absolute top-3 right-3 z-10",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
          className: "px-3 py-1d5 rounded-full ".concat(getStatusBgColor(order.status), " shadow-sm"),
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
            className: "text-xs font-semibold ".concat(getStatusColor(order.status)),
            children: order.statusText
          })
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        className: "flex items-start gap-3",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
          className: "w-20 h-20 bg-white bg-center bg-no-repeat bg-cover rounded-2xl flex-shrink-0 shadow-sm",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Image, {
            src: order.imageUrl || '',
            className: "w-full h-full object-cover rounded-2xl",
            mode: "aspectFill",
            onError: function onError() {
              console.log('订单图片加载失败');
            }
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
          className: "flex-1 flex flex-col gap-1",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
            className: "text-sm font-normal ".concat(getTypeColor(order.type)),
            children: order.typeText
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
            className: "text-black text-base font-bold mb-1",
            children: order.perfumeName
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
            className: "flex items-center gap-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
              className: "text-gray-500 text-xs font-medium flex-shrink-0",
              children: "\u8BA2\u5355\u53F7\uFF1A"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
              className: "text-gray-700 text-xs font-mono truncate",
              children: order.orderNumber
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
            className: "flex items-center gap-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
              className: "text-gray-500 text-xs font-medium flex-shrink-0",
              children: "\u4E0B\u5355\u65F6\u95F4\uFF1A"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
              className: "text-gray-700 text-xs font-mono truncate",
              children: order.createTime
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
            className: "flex items-center gap-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
              className: "text-gray-500 text-xs font-medium flex-shrink-0",
              children: "\u8BA2\u5355\u91D1\u989D\uFF1A"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
              className: "text-orange-600 text-base font-bold",
              children: ["\xA5", order.price]
            })]
          })]
        })]
      })]
    })
  });
}

/***/ }),

/***/ "./src/components/business/OrderSummaryCard.tsx":
/*!******************************************************!*\
  !*** ./src/components/business/OrderSummaryCard.tsx ***!
  \******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrderSummaryCard": function() { return /* binding */ OrderSummaryCard; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);




function OrderSummaryCard(_ref) {
  var orderStats = _ref.orderStats,
    onViewAll = _ref.onViewAll,
    onOrderClick = _ref.onOrderClick,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className;
  var handleViewAllClick = function handleViewAllClick() {
    if (onViewAll) {
      onViewAll();
    } else {
      (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.navigateTo)({
        url: '/packageA/my-orders/index'
      });
    }
  };
  var handleOrderItemClick = function handleOrderItemClick(status) {
    if (onOrderClick) {
      onOrderClick(status);
    } else {
      (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.navigateTo)({
        url: '/packageA/my-orders/index'
      });
    }
  };
  var orderItems = [{
    status: 'pending',
    count: orderStats.totalExperienceOrders,
    label: '待使用',
    color: 'text-orange-500'
  }, {
    status: 'experience',
    count: orderStats.totalExperienceOrders,
    label: '喷香体验',
    color: 'text-blue-500'
  }, {
    status: 'purchase',
    count: orderStats.totalPurchaseOrders,
    label: '香水购买',
    color: 'text-purple-500'
  }, {
    status: 'completed',
    count: orderStats.totalExperienceOrders,
    label: '已完成',
    color: 'text-green-500'
  }];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    className: "bg-bg-secondary rounded-xl border border-gray-200 overflow-hidden ".concat(className),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "flex items-center justify-between px-4 py-3 border-b border-gray-100",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "flex items-center gap-2",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Image, {
          src: _assets__WEBPACK_IMPORTED_MODULE_1__.cart,
          className: "w-6 h-6",
          mode: "scaleToFill"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "text-base font-medium text-black",
          children: "\u6211\u7684\u8BA2\u5355"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "flex items-center gap-1 activecbg-gray-100 px-2 py-1 rounded-md",
        onClick: handleViewAllClick,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "text-sm text-gray-600",
          children: "\u67E5\u770B\u5168\u90E8"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Image, {
          src: _assets__WEBPACK_IMPORTED_MODULE_1__.checkRight,
          className: "w-4 h-4",
          mode: "scaleToFill"
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "grid grid-cols-4 divide-x divide-gray-100",
      children: orderItems.map(function (item) {
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "text-center py-4 activecbg-gray-50",
          onClick: function onClick() {
            return handleOrderItemClick(item.status);
          },
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "text-lg  block font-medium ".concat(item.color, " mb-1"),
            children: item.count
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "text-xs text-gray-600",
            children: item.label
          })]
        }, item.status);
      })
    })]
  });
}

/***/ }),

/***/ "./src/components/business/PerfumeCard.tsx":
/*!*************************************************!*\
  !*** ./src/components/business/PerfumeCard.tsx ***!
  \*************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export PerfumeCard */
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _ui_Card__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../ui/Card */ "./src/components/ui/Card.tsx");
/* harmony import */ var _ui_Badge__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../ui/Badge */ "./src/components/ui/Badge.tsx");
/* harmony import */ var _ui_Typography__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../ui/Typography */ "./src/components/ui/Typography.tsx");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);






function PerfumeCard(_ref) {
  var perfume = _ref.perfume,
    onExperience = _ref.onExperience,
    onChangePerfume = _ref.onChangePerfume,
    _ref$showActions = _ref.showActions,
    showActions = _ref$showActions === void 0 ? true : _ref$showActions;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_ui_Card__WEBPACK_IMPORTED_MODULE_0__.Card, {
    variant: "neon",
    padding: "md",
    className: "relative mb-5 bg-bg-secondary",
    children: [perfume.tag && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "absolute top-4 right-4 z-10",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_ui_Badge__WEBPACK_IMPORTED_MODULE_1__.Badge, {
        variant: "primary",
        size: "sm",
        children: perfume.tag
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "text-center mb-5",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Image, {
        src: perfume.image,
        className: "w-30 h-30 rounded-2xl border-2 border-glass-border bg-glass-bg-dark mx-auto",
        mode: "aspectFit"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "text-center",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_ui_Typography__WEBPACK_IMPORTED_MODULE_2__.Typography, {
        variant: "h4",
        color: "neon",
        glow: true,
        className: "mb-2",
        children: perfume.name
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_ui_Typography__WEBPACK_IMPORTED_MODULE_2__.Typography, {
        variant: "body2",
        color: "secondary",
        className: "mb-5 opacity-90",
        children: perfume.description
      }), showActions && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "flex gap-3 justify-center items-center",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
          variant: "primary",
          size: "md",
          className: "flex-1 max-w-45",
          onClick: function onClick() {
            return onExperience === null || onExperience === void 0 ? void 0 : onExperience(perfume);
          },
          children: ["\u7ACB\u5373\u4F53\u9A8C \xA5", perfume.price]
        }), onChangePerfume && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
          variant: "secondary",
          size: "md",
          className: "w-20",
          onClick: onChangePerfume,
          children: "\u6362\u4E00\u6B3E"
        })]
      })]
    })]
  });
}

/***/ }),

/***/ "./src/components/business/PurchaseModal.tsx":
/*!***************************************************!*\
  !*** ./src/components/business/PurchaseModal.tsx ***!
  \***************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PurchaseModal": function() { return /* binding */ PurchaseModal; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _ui_BottomSheet__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../ui/BottomSheet */ "./src/components/ui/BottomSheet.tsx");
/* harmony import */ var _ui_Button__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../ui/Button */ "./src/components/ui/Button.tsx");
/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/data */ "./src/data/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);





function PurchaseModal(_ref) {
  var visible = _ref.visible,
    sprayInfo = _ref.sprayInfo,
    onClose = _ref.onClose,
    onConfirmPurchase = _ref.onConfirmPurchase;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_ui_BottomSheet__WEBPACK_IMPORTED_MODULE_0__.CommonBottomSheet, {
    visible: visible,
    title: "\u8D2D\u4E70\u540C\u6B3E\u9999\u6C34",
    onClose: onClose,
    maskClosable: true,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "bg-blue-50 rounded-2xl w-auto px-4 py-3 mb-6",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
        className: "text-blue-600 font-bold text-lg text-center",
        children: sprayInfo.recipeName
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "flex items-start gap-4 mb-6",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "flex-shrink-0",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "w-24 h-24 rounded-2xl shadow-sm flex items-center justify-center",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Image, {
            src: _data__WEBPACK_IMPORTED_MODULE_2__.imgUrl.buy,
            className: "w-24 h-24 object-contain",
            mode: "aspectFit"
          })
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "flex-1",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "space-y-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
            className: "flex items-center gap-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
              className: "text-blue-500",
              children: "\u2728"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
              className: "text-sm text-gray-700",
              children: "\u4E13\u5C5E\u5B9A\u5236\u914D\u65B9\uFF0C\u72EC\u4E00\u65E0\u4E8C"
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
            className: "flex items-center gap-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
              className: "text-pink-500",
              children: "\uD83C\uDF38"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
              className: "text-sm text-gray-700",
              children: "\u6301\u4E45\u7559\u99998-12\u5C0F\u65F6"
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
            className: "flex items-center gap-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
              className: "text-amber-500",
              children: "\uD83D\uDCE6"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
              className: "text-sm text-gray-700",
              children: "50ml \u7CBE\u88C5\u74F6\uFF0C\u968F\u8EAB\u643A\u5E26"
            })]
          })]
        })
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "pb-4",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_ui_Button__WEBPACK_IMPORTED_MODULE_1__.Button, {
        onClick: onConfirmPurchase,
        variant: "primary",
        size: "md",
        className: "w-full mb-1",
        children: "\u53BB\u8D2D\u4E70"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_ui_Button__WEBPACK_IMPORTED_MODULE_1__.Button, {
        onClick: onClose,
        variant: "secondary",
        size: "md",
        className: "w-full",
        children: "\u7A0D\u540E\u518D\u8BF4"
      })]
    })]
  });
}

/***/ }),

/***/ "./src/components/business/PurchaseSection.tsx":
/*!*****************************************************!*\
  !*** ./src/components/business/PurchaseSection.tsx ***!
  \*****************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "BuyBottleCard": function() { return /* binding */ BuyBottleCard; },
/* harmony export */   "PurchaseSection": function() { return /* binding */ PurchaseSection; }
/* harmony export */ });
/* unused harmony exports PurchaseSectionCTA, StartPurchaseTag */
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _ui_Button__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../ui/Button */ "./src/components/ui/Button.tsx");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/data */ "./src/data/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);





// 整瓶购买卡片组件
function BuyBottleCard(_ref) {
  var onBuyBottle = _ref.onBuyBottle;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
    className: "relative",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "bg-gradient-to-br from-primary-10 via-accent-10 to-primary-20 rounded-3xl p-5 border border-primary-20 shadow-md",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "flex items-center justify-between mb-4",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "flex items-center gap-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
            className: "w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-md",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Image, {
              src: _data__WEBPACK_IMPORTED_MODULE_2__.imgUrl.buy,
              className: "w-full h-full",
              mode: "widthFix"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
              className: "text-base font-bold block text-gray-800",
              children: "\u6574\u74F6\u8D2D\u4E70"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
              className: "text-sm text-gray-600",
              children: "30ml \u4E13\u5C5E\u5B9A\u5236"
            })]
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "text-right",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-sm block text-gray-600 font-medium",
            children: "\u4E13\u5C5E\u5B9A\u5236"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-xs block text-gray-500",
            children: "\u514D\u8D39\u914D\u9001"
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_ui_Button__WEBPACK_IMPORTED_MODULE_0__.Button, {
        onClick: onBuyBottle,
        variant: "secondary",
        className: "w-full bg-gradient-to-r from-accent to-accent-dark hovercfrom-accent-dark hovercto-accent shadow-lg",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "relative z-10 flex items-center justify-center gap-2",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-base font-bold text-white",
            children: "\u6574\u74F6\u8D2D\u4E70"
          })
        })
      })]
    })
  });
}
function PurchaseSection(_ref2) {
  var price = _ref2.price,
    _ref2$totalDuration = _ref2.totalDuration,
    totalDuration = _ref2$totalDuration === void 0 ? '6-8小时' : _ref2$totalDuration,
    _ref2$remainingUses = _ref2.remainingUses,
    remainingUses = _ref2$remainingUses === void 0 ? 0 : _ref2$remainingUses,
    _ref2$usageCount = _ref2.usageCount,
    usageCount = _ref2$usageCount === void 0 ? 0 : _ref2$usageCount,
    onPurchase = _ref2.onPurchase,
    onUse = _ref2.onUse,
    onBuyBottle = _ref2.onBuyBottle;
  // 判断按钮显示逻辑
  var shouldShowUseButton = Boolean(remainingUses && remainingUses > 0);
  var shouldShowBuyBottleButton = Boolean(usageCount && usageCount > 0);
  var shouldShowPurchaseButton = Boolean((!remainingUses || remainingUses === 0) && (!usageCount || usageCount === 0));
  var shouldShowRepurchaseButton = Boolean(usageCount && usageCount > 0 && (!remainingUses || remainingUses === 0));
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
    className: "px-3 pt-3 mx-9 pb-10",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "flex flex-col gap-4",
      children: [shouldShowBuyBottleButton && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(BuyBottleCard, {
        onBuyBottle: onBuyBottle
      }), shouldShowPurchaseButton && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(PurchaseSectionCTA, {
        price: price,
        onPurchase: onPurchase,
        totalDuration: totalDuration
      }), shouldShowUseButton && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "relative",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_ui_Button__WEBPACK_IMPORTED_MODULE_0__.Button, {
          onClick: onUse,
          variant: "primary",
          className: "w-full bg-gradient-to-r from-emerald-500 to-teal-600 hovercfrom-emerald-600 hovercto-teal-700 shadow-lg",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
            className: "relative z-10 flex items-center justify-center gap-3",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
              className: "text-base font-bold text-white",
              children: "\u53BB\u55B7\u9999"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
              className: "flex items-center gap-1 bg-whites20 px-2 py-1 rounded-full",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
                className: "text-sm font-semibold text-white",
                children: ["\u5269\u4F59 ", remainingUses, " \u6B21"]
              })
            })]
          })
        })
      }), shouldShowRepurchaseButton && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "relative",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_ui_Button__WEBPACK_IMPORTED_MODULE_0__.Button, {
          onClick: onPurchase,
          variant: "primary",
          className: "w-full bg-gradient-to-r from-primary to-primary-dark hovercfrom-primary-dark hovercto-primary shadow-md",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
            className: "relative z-10 flex items-center justify-center gap-3",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
              className: "text-base font-semibold text-white",
              children: "\u518D\u6B21\u8D2D\u4E70\u55B7\u9999"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
              className: "flex items-center gap-1 bg-whites20 px-2 py-1 rounded-full",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
                className: "text-sm font-medium text-white",
                children: ["\xA5", price]
              })
            })]
          })
        })
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "text-center mt-6",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
        className: "text-xs text-gray-400",
        children: ["\u70B9\u51FB\u8D2D\u4E70\u5373\u8868\u793A\u540C\u610F", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
          className: "text-xs text-blue-500 underline",
          onClick: function onClick() {
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().navigateTo({
              url: '/pages/others/service-terms'
            });
          },
          children: "\u670D\u52A1\u6761\u6B3E"
        })]
      })
    })]
  });
}
function PurchaseSectionCTA(_ref3) {
  var price = _ref3.price,
    onPurchase = _ref3.onPurchase,
    totalDuration = _ref3.totalDuration;
  // 验证价格是否有效
  var isValidPrice = price && price > 0;
  var displayPrice = isValidPrice ? price : '--';
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
    className: "relative",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "bg-gradient-to-br from-blue-50 via-purple-50s30 to-indigo-50s40 rounded-3xl p-5 border border-gray-200s30 shadow-sm",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "absolute top-0 right-0 z-10 -translate-y-1s2 translate-x-1s2",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(StartPurchaseTag, {
          totalDuration: totalDuration
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "flex items-center justify-between mb-4",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "flex items-center gap-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
            className: "w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center shadow-sm",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
              className: "text-white text-base",
              children: "\u2728"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
              className: "text-base font-semibold block text-gray-800",
              children: "\u4E13\u5C5E\u5B9A\u5236\u9999\u6C1B"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
              className: "text-sm text-gray-600",
              children: "\u4E3A\u60A8\u91CF\u8EAB\u5B9A\u5236\uFF0C\u72EC\u4E00\u65E0\u4E8C"
            })]
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_ui_Button__WEBPACK_IMPORTED_MODULE_0__.Button, {
        variant: "primary",
        onClick: onPurchase,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "relative z-10 flex items-center justify-center gap-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-lg font-bold text-white drop-shadow-lg",
            children: "\u8D2D\u4E70\u55B7\u9999"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
            className: "flex items-center gap-1 bg-whites30 px-3 py-1d5 rounded-full border border-whites20",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
              className: "text-sm font-bold text-white",
              children: ["\xA5", displayPrice]
            })
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "flex items-center justify-center gap-2 mt-3",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "w-1d5 h-1d5 bg-blue-400 rounded-full"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
          className: "text-xs text-gray-500",
          children: "\u5B89\u5168\u652F\u4ED8 \xB7 \u6B63\u54C1\u4FDD\u8BC1"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "w-1d5 h-1d5 bg-indigo-400 rounded-full"
        })]
      })]
    })
  });
}
function StartPurchaseTag(_ref4) {
  var totalDuration = _ref4.totalDuration;
  // 解析时长字符串，提取数字部分
  var extractDuration = function extractDuration(duration) {
    var match = duration.match(/(\d+)/);
    return match ? match[1] : '6';
  };
  var durationNumber = extractDuration(totalDuration);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
    className: "w-16 h-16 relative",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl shadow-md"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "absolute inset-0 bg-gradient-to-br from-blue-300s20 to-indigo-400s20 rounded-2xl"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "absolute inset-0 flex flex-col items-center justify-center",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
        className: "text-white text-xl font-bold drop-shadow-sm",
        children: [durationNumber, "h"]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
        className: "text-white text-xs opacity-90",
        children: "\u603B\u7559\u9999\u65F6\u957F"
      })]
    })]
  });
}

/***/ }),

/***/ "./src/components/business/RecommendedFormulas.tsx":
/*!*********************************************************!*\
  !*** ./src/components/business/RecommendedFormulas.tsx ***!
  \*********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RecommendedFormulas": function() { return /* binding */ RecommendedFormulas; }
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../actions/api */ "./src/actions/api.ts");
/* harmony import */ var _FormulaCard__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./FormulaCard */ "./src/components/business/FormulaCard.tsx");
/* harmony import */ var _actions_util__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/actions/util */ "./src/actions/util.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__);







var RecommendedFormulas = function RecommendedFormulas(_ref) {
  var _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    data = _ref.data,
    _ref$title = _ref.title,
    title = _ref$title === void 0 ? '推荐配方' : _ref$title,
    _ref$moreText = _ref.moreText,
    moreText = _ref$moreText === void 0 ? '更多' : _ref$moreText,
    _ref$showMoreButton = _ref.showMoreButton,
    showMoreButton = _ref$showMoreButton === void 0 ? true : _ref$showMoreButton,
    onFormulaExperience = _ref.onFormulaExperience,
    onMoreClick = _ref.onMoreClick,
    _ref$trackingContext = _ref.trackingContext,
    trackingContext = _ref$trackingContext === void 0 ? 'index' : _ref$trackingContext,
    _ref$useApiData = _ref.useApiData,
    useApiData = _ref$useApiData === void 0 ? true : _ref$useApiData,
    _ref$apiParams = _ref.apiParams,
    apiParams = _ref$apiParams === void 0 ? {} : _ref$apiParams;
  // 默认配方体验处理
  var handleFormulaExperience = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (formulaId) {
    var formula = data === null || data === void 0 ? void 0 : data.find(function (f) {
      return f.id === formulaId.toString();
    });
    if (formula) {
      // 📊 追踪配方体验按钮点击
      (0,_actions_api__WEBPACK_IMPORTED_MODULE_2__.trackButtonClick)('recipe_experience', trackingContext);
      if (onFormulaExperience) {
        onFormulaExperience(formula);
      } else {
        // 默认跳转行为
        (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.navigateTo)({
          url: "/packageA/formula-detail/index?id=".concat(formula.id)
        });
      }
    }
  }, [data, onFormulaExperience, trackingContext]);

  // 默认更多按钮处理
  var handleMoreClick = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    // 📊 追踪更多配方按钮点击
    (0,_actions_api__WEBPACK_IMPORTED_MODULE_2__.trackButtonClick)('more_recipes', trackingContext);
    if (onMoreClick) {
      onMoreClick();
    } else {
      // 默认跳转行为
      (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.navigateTo)({
        url: '/packageA/recommend/index'
      });
    }
  }, [onMoreClick, trackingContext]);

  // 处理刷新
  var handleRefresh = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    // if (useApiData) {
    //   refresh()
    // }
  }, [useApiData]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
    className: (0,_actions_util__WEBPACK_IMPORTED_MODULE_4__.cn)('mb-6', className),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
      className: "flex items-center justify-between mb-1d5 px-4",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
        className: "text-lg font-semibold text-slate-800",
        children: title
      })
    }), data && data.length > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.ScrollView, {
      scrollX: true,
      className: "pl-4",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
        className: "flex flex-row gap-3 pr-4",
        children: data.map(function (formula) {
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_FormulaCard__WEBPACK_IMPORTED_MODULE_3__.FormulaCard, {
            formula: formula,
            onExperience: handleFormulaExperience,
            isRecommended: true,
            className: "flex-shrink-0 w-64 border border-gray-200 rounded-2xl"
          }, formula.id);
        })
      })
    }), data && data.length === 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
      className: "px-4 py-8",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
        className: "flex items-center justify-center",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
          className: "text-gray-500 text-sm",
          children: "\u6682\u65E0\u63A8\u8350\u914D\u65B9"
        })
      })
    })]
  });
};
/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (RecommendedFormulas);

/***/ }),

/***/ "./src/components/business/ShareModal.tsx":
/*!************************************************!*\
  !*** ./src/components/business/ShareModal.tsx ***!
  \************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ShareModal": function() { return /* binding */ ShareModal; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _ui_BottomSheet__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../ui/BottomSheet */ "./src/components/ui/BottomSheet.tsx");
/* harmony import */ var _ui_Button__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../ui/Button */ "./src/components/ui/Button.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);




function ShareModal(_ref) {
  var visible = _ref.visible,
    onClose = _ref.onClose,
    onGenerateImage = _ref.onGenerateImage,
    onSaveToAlbum = _ref.onSaveToAlbum,
    onShareToWechat = _ref.onShareToWechat,
    shareImageUrl = _ref.shareImageUrl,
    _ref$isGeneratingImag = _ref.isGeneratingImage,
    isGeneratingImage = _ref$isGeneratingImag === void 0 ? false : _ref$isGeneratingImag;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_ui_BottomSheet__WEBPACK_IMPORTED_MODULE_0__.CommonBottomSheet, {
    visible: visible,
    title: "\uD83D\uDCE4 \u5206\u4EAB\u7ED9\u597D\u53CB",
    onClose: onClose,
    maskClosable: true,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
      className: "text-sm text-gray-500 mb-6 text-center",
      children: "\u751F\u6210\u7CBE\u7F8E\u5206\u4EAB\u56FE\u7247"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "bg-orange-50 rounded-2xl p-4 mb-6 border border-orange-100",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
        className: "text-base font-medium text-orange-900 mb-2 text-center",
        children: "\uD83C\uDF81 \u5206\u4EAB\u5956\u52B1"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "space-y-1",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "text-sm text-orange-800",
          children: "\u2022 \u597D\u53CB\u83B7\u5F97\u514D\u8D39\u55B7\u9999\u4F53\u9A8C\u4E00\u6B21"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "text-sm text-orange-800",
          children: "\u2022 \u4F60\u83B7\u5F97\u4E0B\u6B21\u4F53\u9A8C5\u6298\u4F18\u60E0\u5238"
        })]
      })]
    }), shareImageUrl && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "mb-6",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
        className: "text-sm text-gray-600 mb-3 text-center",
        children: "\u5206\u4EAB\u56FE\u7247\u9884\u89C8"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "flex justify-center",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "w-48 h-64 bg-gray-100 rounded-2xl overflow-hidden shadow-lg",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Image, {
            src: shareImageUrl,
            className: "w-full h-full object-cover",
            mode: "aspectFill"
          })
        })
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "space-y-3 pb-4",
      children: [!shareImageUrl ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_ui_Button__WEBPACK_IMPORTED_MODULE_1__.Button, {
        onClick: onGenerateImage,
        variant: "primary",
        className: "w-full",
        disabled: isGeneratingImage,
        children: isGeneratingImage ? '正在生成图片...' : '🎨 生成分享图片'
      }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "space-y-3",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "grid grid-cols-2 gap-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_ui_Button__WEBPACK_IMPORTED_MODULE_1__.Button, {
            onClick: onSaveToAlbum,
            variant: "outline",
            size: "md",
            children: "\uD83D\uDCF1 \u4FDD\u5B58\u76F8\u518C"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_ui_Button__WEBPACK_IMPORTED_MODULE_1__.Button, {
            onClick: onShareToWechat,
            variant: "primary",
            size: "md",
            children: "\uD83D\uDCAC \u5FAE\u4FE1\u5206\u4EAB"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_ui_Button__WEBPACK_IMPORTED_MODULE_1__.Button, {
          onClick: onGenerateImage,
          variant: "secondary",
          size: "md",
          className: "w-full",
          disabled: isGeneratingImage,
          children: "\uD83D\uDD04 \u91CD\u65B0\u751F\u6210"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_ui_Button__WEBPACK_IMPORTED_MODULE_1__.Button, {
        onClick: onClose,
        variant: "outline",
        size: "md",
        className: "w-full",
        children: "\u53D6\u6D88"
      })]
    })]
  });
}

/***/ }),

/***/ "./src/components/business/UserProfileCard.tsx":
/*!*****************************************************!*\
  !*** ./src/components/business/UserProfileCard.tsx ***!
  \*****************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserProfileCard": function() { return /* binding */ UserProfileCard; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);




function UserProfileCard(_ref) {
  var userInfo = _ref.userInfo,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className;
  var handleSettingsClick = function handleSettingsClick() {
    (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.navigateTo)({
      url: '/packageA/my/edit'
    });
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    className: "bg-bg-secondary rounded-xl p-6 border border-gray-200 shadow-sm ".concat(className),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "flex items-center gap-4",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "relative",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center",
          children: userInfo.avatarUrl ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Image, {
            src: userInfo.avatarUrl,
            className: "w-full h-full rounded-full object-cover"
          }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "text-white text-lg font-medium",
            children: userInfo.name.charAt(0)
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "absolute -bottom-1 -right-1 bg-amber-400 rounded-full px-2 py-0d5 min-w-6 h-6 flex items-center justify-center",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "text-white text-xs font-bold",
            children: ["L", userInfo.level]
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "flex-1",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "flex items-center gap-2 mb-1",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "text-xl font-semibold text-gray-900",
            children: userInfo.name
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "text-gray-600 text-sm mb-2",
          children: userInfo.status
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "flex gap-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "px-2 py-1 bg-gray-100 rounded-full",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "text-gray-600 text-xs",
              children: "\u9999\u6C1B\u8FBE\u4EBA"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "px-2 py-1 bg-gray-100 rounded-full",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "text-gray-600 text-xs",
              children: "\u54C1\u5473\u4E13\u5BB6"
            })
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center activecbg-gray-200",
        onClick: handleSettingsClick,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Image, {
          src: _assets__WEBPACK_IMPORTED_MODULE_1__.edit,
          className: "w-4 h-4",
          mode: "scaleToFill"
        })
      })]
    })
  });
}

/***/ }),

/***/ "./src/components/buyPerfume/AddressSelector.tsx":
/*!*******************************************************!*\
  !*** ./src/components/buyPerfume/AddressSelector.tsx ***!
  \*******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export default */
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);


function AddressSelector(_ref) {
  var selectedAddress = _ref.selectedAddress,
    onSelect = _ref.onSelect,
    onManage = _ref.onManage,
    onAdd = _ref.onAdd,
    _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'default' : _ref$variant;
  var isCompact = variant === 'compact';
  if (isCompact) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
      className: "w-full",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
        className: "rounded-2xl p-4 bg-white border border-gray-200 activecbg-gray-50",
        onClick: selectedAddress ? onSelect : onAdd || onSelect,
        children: selectedAddress ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
          className: "flex items-start justify-between",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
            className: "flex-1",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
              className: "flex items-center gap-2 mb-1",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
                className: "font-semibold text-gray-900 text-base",
                children: selectedAddress.receiverName
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
                className: "text-gray-700 text-sm",
                children: selectedAddress.receiverPhone
              }), selectedAddress.isDefault && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
                className: "px-2 py-0d5 bg-red-50 rounded-full border border-red-200",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
                  className: "text-xs text-red-600",
                  children: "\u9ED8\u8BA4"
                })
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
              className: "text-gray-600 text-sm leading-relaxed",
              children: [selectedAddress.province, " ", selectedAddress.city, " ", selectedAddress.district, " ", selectedAddress.detailAddress]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
            className: "text-gray-400 text-xl",
            children: "\u203A"
          })]
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
          className: "flex items-center justify-between",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
              className: "block text-gray-400 text-sm",
              children: "\u6682\u672A\u83B7\u53D6\u5230\u6536\u8D27\u5730\u5740"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
              className: "block text-gray-900 font-semibold mt-1",
              children: "\u8BF7\u65B0\u5EFA\u6536\u8D27\u5730\u5740"
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
            className: "text-gray-400 text-xl",
            children: "\u203A"
          })]
        })
      })
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
    className: "w-full",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
      className: "flex items-center justify-between mb-3",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
        className: "text-base font-semibold text-gray-900",
        children: "\u6536\u8D27\u5730\u5740"
      }), onManage && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
        className: "text-red-500 text-sm font-medium activecopacity-70",
        onClick: onManage,
        children: "\u7BA1\u7406\u5730\u5740"
      })]
    }), selectedAddress ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
      className: "relative border-2 border-gray-200 rounded-xl p-4 bg-white hovercborder-red-300 activecbg-gray-50 transition-all duration-200",
      onClick: onSelect,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
        className: "absolute top-3 right-3 w-5 h-5 border-2 border-gray-300 rounded-full flex items-center justify-center",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
          className: "w-2d5 h-2d5 bg-red-500 rounded-full"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
        className: "flex flex-col gap-2 pr-8",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
          className: "flex items-center gap-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
            className: "flex items-center gap-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
              className: "font-semibold text-gray-900 text-base",
              children: selectedAddress.receiverName
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
              className: "text-gray-600 text-sm",
              children: selectedAddress.receiverPhone
            })]
          }), selectedAddress.isDefault && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
            className: "px-2 py-1 bg-red-50 rounded-full border border-red-200",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
              className: "text-xs text-red-600 font-medium",
              children: "\u9ED8\u8BA4"
            })
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
          className: "flex items-start gap-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
            className: "w-1 h-1 bg-gray-400 rounded-full mt-2 flex-shrink-0"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
            className: "text-gray-600 text-sm leading-relaxed flex-1",
            children: [selectedAddress.province, " ", selectedAddress.city, " ", selectedAddress.district, " ", selectedAddress.detailAddress]
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
          className: "flex items-center gap-2 mt-2 pt-2 border-t border-gray-100",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
            className: "w-1 h-1 bg-red-400 rounded-full"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
            className: "text-red-500 text-xs font-medium",
            children: "\u70B9\u51FB\u66F4\u6362\u5730\u5740"
          })]
        })]
      })]
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
      className: "w-full",
      children: onAdd && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
        className: "border-2 border-dashed border-gray-300 rounded-xl p-4 bg-gray-50 hovercbg-gray-100 activecbg-gray-200 transition-all duration-200",
        onClick: onAdd,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
          className: "flex flex-col items-center gap-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
            className: "w-12 h-12 bg-red-100 rounded-full flex items-center justify-center",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
              className: "text-red-500 text-xl font-bold",
              children: "+"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
            className: "flex flex-col items-center gap-1",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
              className: "text-red-600 font-semibold text-base",
              children: "\u6DFB\u52A0\u6536\u8D27\u5730\u5740"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
              className: "text-gray-500 text-xs text-center",
              children: "\u70B9\u51FB\u6DFB\u52A0\u65B0\u7684\u6536\u8D27\u5730\u5740"
            })]
          })]
        })
      })
    })]
  });
}

/***/ }),

/***/ "./src/components/buyPerfume/paySuccess.tsx":
/*!**************************************************!*\
  !*** ./src/components/buyPerfume/paySuccess.tsx ***!
  \**************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export default */
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);





function PaySuccess(_ref) {
  var status = _ref.status;
  var wechat = 'https://odefonts.oss-cn-shanghai.aliyuncs.com/wechat.jpg';

  // 长按识别二维码
  var handleLongPress = function handleLongPress() {
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().previewImage({
      urls: [wechat],
      current: wechat,
      success: function success() {
        _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
          title: '长按图片识别二维码',
          icon: 'none',
          duration: 2000
        });
      }
    });
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_components_layout__WEBPACK_IMPORTED_MODULE_2__.AppContainer, {
    showNavigation: true,
    showTabBar: false,
    navigationConfig: {
      title: "购买香水",
      showBack: true
    },
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "flex flex-col items-center justify-start  py-8",
      children: [status === 1 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "flex flex-col items-center justify-center px-8 py-6",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
          className: "text-2xl font-bold text-blacks80 mb-2",
          children: "\u652F\u4ED8\u6210\u529F"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
          className: "text-sm text-blacks60 mb-6",
          children: "\u60A8\u7684\u9999\u6C34\u8BA2\u5355\u5DF2\u6210\u529F\u652F\u4ED8"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "bg-blue-50 rounded-lg p-4 w-full mb-6",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-sm text-blue-600 font-medium mb-2",
            children: "\u6E29\u99A8\u63D0\u793A"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-xs text-blue-500 leading-relaxed",
            children: ["\u2022 \u60A8\u7684\u4E13\u5C5E\u9999\u6C34\u6B63\u5728\u7CBE\u5FC3\u8C03\u914D\u4E2D", '\n', "\u2022 \u6211\u4EEC\u5C06\u901A\u8FC7\u77ED\u4FE1\u901A\u77E5\u60A8\u53D1\u8D27\u8FDB\u5EA6", '\n', "\u2022 \u5982\u6709\u7591\u95EE\uFF0C\u8BF7\u8054\u7CFB\u5BA2\u670D", '\n', "\u2022 \u60A8\u53EF\u4EE5\u6DFB\u52A0\u5FAE\u4FE1\u8054\u7CFB\u5BA2\u670D\uFF0C\u4E86\u89E3\u9999\u6C34\u8C03\u914D\u8FDB\u5EA6\uFF1A"]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
            className: "flex justify-center items-center w-full mt-4",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Image, {
              src: wechat,
              className: "w-32 h-40",
              mode: "scaleToFill",
              onLongPress: handleLongPress
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-xs text-blue-400 text-center mt-2",
            children: "\u957F\u6309\u8BC6\u522B\u4E8C\u7EF4\u7801"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "flex flex-col w-full space-y-3",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
            variant: "secondary",
            className: "w-full py-3",
            onClick: function onClick() {
              return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().switchTab({
                url: '/pages/index/index'
              });
            },
            children: "\u8FD4\u56DE\u9996\u9875"
          })
        })]
      }), status === 2 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "flex flex-col items-center justify-center px-8 py-6",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "w-16 h-16 mb-4 bg-red-100 rounded-full flex items-center justify-center",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-red-500 text-2xl",
            children: "\u2715"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
          className: "text-2xl font-bold text-blacks80 mb-2",
          children: "\u652F\u4ED8\u5931\u8D25"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
          className: "text-sm text-blacks60 mb-6",
          children: "\u5F88\u62B1\u6B49\uFF0C\u60A8\u7684\u652F\u4ED8\u672A\u80FD\u6210\u529F\u5B8C\u6210"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "bg-red-50 rounded-lg p-4 w-full mb-6",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-sm text-red-600 font-medium mb-2",
            children: "\u53EF\u80FD\u7684\u539F\u56E0"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-xs text-red-500 leading-relaxed",
            children: ["\u2022 \u94F6\u884C\u5361\u4F59\u989D\u4E0D\u8DB3", '\n', "\u2022 \u7F51\u7EDC\u8FDE\u63A5\u5F02\u5E38", '\n', "\u2022 \u652F\u4ED8\u5BC6\u7801\u9519\u8BEF", '\n', "\u2022 \u94F6\u884C\u7CFB\u7EDF\u7EF4\u62A4\u4E2D"]
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "bg-yellow-50 rounded-lg p-4 w-full mb-6",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-sm text-yellow-600 font-medium mb-2",
            children: "\u5EFA\u8BAE\u60A8"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-xs text-yellow-600 leading-relaxed",
            children: ["\u2022 \u68C0\u67E5\u94F6\u884C\u5361\u4F59\u989D\u662F\u5426\u5145\u8DB3", '\n', "\u2022 \u786E\u8BA4\u7F51\u7EDC\u8FDE\u63A5\u6B63\u5E38", '\n', "\u2022 \u7A0D\u540E\u91CD\u8BD5\u652F\u4ED8"]
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "flex flex-col w-full space-y-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
            variant: "primary",
            className: "w-full py-3",
            onClick: function onClick() {
              return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().navigateBack();
            },
            children: "\u91CD\u65B0\u652F\u4ED8"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
            variant: "secondary",
            className: "w-full py-3",
            onClick: function onClick() {
              return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().switchTab({
                url: '/pages/index/index'
              });
            },
            children: "\u8FD4\u56DE\u9996\u9875"
          })]
        })]
      })]
    })
  });
}

/***/ }),

/***/ "./src/components/index.ts":
/*!*********************************!*\
  !*** ./src/components/index.ts ***!
  \*********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "BackButton": function() { return /* reexport safe */ _ui_BackButton__WEBPACK_IMPORTED_MODULE_19__.BackButton; },
/* harmony export */   "Badge": function() { return /* reexport safe */ _ui_Badge__WEBPACK_IMPORTED_MODULE_3__.Badge; },
/* harmony export */   "Button": function() { return /* reexport safe */ _ui_Button__WEBPACK_IMPORTED_MODULE_0__.Button; },
/* harmony export */   "ChatInput": function() { return /* reexport safe */ _ui_ChatInput__WEBPACK_IMPORTED_MODULE_18__.ChatInput; },
/* harmony export */   "DropdownModal": function() { return /* reexport safe */ _ui_DropdownModal__WEBPACK_IMPORTED_MODULE_21__.DropdownModal; },
/* harmony export */   "EmptyState": function() { return /* reexport safe */ _ui_EmptyState__WEBPACK_IMPORTED_MODULE_22__.EmptyState; },
/* harmony export */   "FormulaComposition": function() { return /* reexport safe */ _business_FormulaComposition__WEBPACK_IMPORTED_MODULE_34__.FormulaComposition; },
/* harmony export */   "FormulaHeader": function() { return /* reexport safe */ _business_FormulaHeader__WEBPACK_IMPORTED_MODULE_32__.FormulaHeader; },
/* harmony export */   "Input": function() { return /* reexport safe */ _ui_Input__WEBPACK_IMPORTED_MODULE_5__.Input; },
/* harmony export */   "MessageItem": function() { return /* reexport safe */ _ui_MessageItem__WEBPACK_IMPORTED_MODULE_17__.MessageItem; },
/* harmony export */   "MessageOptions": function() { return /* reexport safe */ _ui_MessageItem__WEBPACK_IMPORTED_MODULE_17__.MessageOptions; },
/* harmony export */   "OnboardingOverlay": function() { return /* reexport safe */ _ui_OnboardingOverlay__WEBPACK_IMPORTED_MODULE_23__["default"]; },
/* harmony export */   "OrderEmptyState": function() { return /* reexport safe */ _business_OrderEmptyState__WEBPACK_IMPORTED_MODULE_37__.OrderEmptyState; },
/* harmony export */   "OrderItem": function() { return /* reexport safe */ _business_OrderItem__WEBPACK_IMPORTED_MODULE_36__.OrderItem; },
/* harmony export */   "OrderSummaryCard": function() { return /* reexport safe */ _business_OrderSummaryCard__WEBPACK_IMPORTED_MODULE_39__.OrderSummaryCard; },
/* harmony export */   "PerfumeLoadingOverlay": function() { return /* reexport safe */ _ui_PerfumeLoadingOverlay__WEBPACK_IMPORTED_MODULE_24__["default"]; },
/* harmony export */   "PurchaseModal": function() { return /* reexport safe */ _business_PurchaseModal__WEBPACK_IMPORTED_MODULE_40__.PurchaseModal; },
/* harmony export */   "PurchaseSection": function() { return /* reexport safe */ _business_PurchaseSection__WEBPACK_IMPORTED_MODULE_35__.PurchaseSection; },
/* harmony export */   "RecommendedFormulas": function() { return /* reexport safe */ _business_RecommendedFormulas__WEBPACK_IMPORTED_MODULE_29__.RecommendedFormulas; },
/* harmony export */   "SearchBox": function() { return /* reexport safe */ _ui_SearchBox__WEBPACK_IMPORTED_MODULE_15__.SearchBox; },
/* harmony export */   "ShareModal": function() { return /* reexport safe */ _business_ShareModal__WEBPACK_IMPORTED_MODULE_41__.ShareModal; },
/* harmony export */   "UserProfileCard": function() { return /* reexport safe */ _business_UserProfileCard__WEBPACK_IMPORTED_MODULE_38__.UserProfileCard; }
/* harmony export */ });
/* harmony import */ var _ui_Button__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ui/Button */ "./src/components/ui/Button.tsx");
/* harmony import */ var _ui_Card__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ui/Card */ "./src/components/ui/Card.tsx");
/* harmony import */ var _ui_Typography__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./ui/Typography */ "./src/components/ui/Typography.tsx");
/* harmony import */ var _ui_Badge__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./ui/Badge */ "./src/components/ui/Badge.tsx");
/* harmony import */ var _ui_Indicator__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./ui/Indicator */ "./src/components/ui/Indicator.tsx");
/* harmony import */ var _ui_Input__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./ui/Input */ "./src/components/ui/Input.tsx");
/* harmony import */ var _ui_Modal__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./ui/Modal */ "./src/components/ui/Modal.tsx");
/* harmony import */ var _ui_Progress__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./ui/Progress */ "./src/components/ui/Progress.tsx");
/* harmony import */ var _ui_StepProgress__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./ui/StepProgress */ "./src/components/ui/StepProgress.tsx");
/* harmony import */ var _ui_Loading__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./ui/Loading */ "./src/components/ui/Loading.tsx");
/* harmony import */ var _ui_Avatar__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./ui/Avatar */ "./src/components/ui/Avatar.tsx");
/* harmony import */ var _ui_Divider__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./ui/Divider */ "./src/components/ui/Divider.tsx");
/* harmony import */ var _ui_Switch__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./ui/Switch */ "./src/components/ui/Switch.tsx");
/* harmony import */ var _ui_NavigationBar__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./ui/NavigationBar */ "./src/components/ui/NavigationBar.tsx");
/* harmony import */ var _ui_TabBar__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./ui/TabBar */ "./src/components/ui/TabBar.tsx");
/* harmony import */ var _ui_SearchBox__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./ui/SearchBox */ "./src/components/ui/SearchBox.tsx");
/* harmony import */ var _ui_BottomSheet__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./ui/BottomSheet */ "./src/components/ui/BottomSheet.tsx");
/* harmony import */ var _ui_MessageItem__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./ui/MessageItem */ "./src/components/ui/MessageItem.tsx");
/* harmony import */ var _ui_ChatInput__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./ui/ChatInput */ "./src/components/ui/ChatInput.tsx");
/* harmony import */ var _ui_BackButton__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./ui/BackButton */ "./src/components/ui/BackButton.tsx");
/* harmony import */ var _ui_Dropdown__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ./ui/Dropdown */ "./src/components/ui/Dropdown.tsx");
/* harmony import */ var _ui_DropdownModal__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./ui/DropdownModal */ "./src/components/ui/DropdownModal.tsx");
/* harmony import */ var _ui_EmptyState__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./ui/EmptyState */ "./src/components/ui/EmptyState.tsx");
/* harmony import */ var _ui_OnboardingOverlay__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./ui/OnboardingOverlay */ "./src/components/ui/OnboardingOverlay.tsx");
/* harmony import */ var _ui_PerfumeLoadingOverlay__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./ui/PerfumeLoadingOverlay */ "./src/components/ui/PerfumeLoadingOverlay.tsx");
/* harmony import */ var _CustomCheckbox__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ./CustomCheckbox */ "./src/components/CustomCheckbox.tsx");
/* harmony import */ var _layout_Container__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./layout/Container */ "./src/components/layout/Container.tsx");
/* harmony import */ var _business_PerfumeCard__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ./business/PerfumeCard */ "./src/components/business/PerfumeCard.tsx");
/* harmony import */ var _business_DeviceCard__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ./business/DeviceCard */ "./src/components/business/DeviceCard.tsx");
/* harmony import */ var _business_RecommendedFormulas__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ./business/RecommendedFormulas */ "./src/components/business/RecommendedFormulas.tsx");
/* harmony import */ var _business_FormulaCard__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ./business/FormulaCard */ "./src/components/business/FormulaCard.tsx");
/* harmony import */ var _business_FragranceFeature__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ./business/FragranceFeature */ "./src/components/business/FragranceFeature.tsx");
/* harmony import */ var _business_FormulaHeader__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ./business/FormulaHeader */ "./src/components/business/FormulaHeader.tsx");
/* harmony import */ var _business_ActionButtons__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ./business/ActionButtons */ "./src/components/business/ActionButtons.tsx");
/* harmony import */ var _business_FormulaComposition__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ./business/FormulaComposition */ "./src/components/business/FormulaComposition.tsx");
/* harmony import */ var _business_PurchaseSection__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ./business/PurchaseSection */ "./src/components/business/PurchaseSection.tsx");
/* harmony import */ var _business_OrderItem__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ./business/OrderItem */ "./src/components/business/OrderItem.tsx");
/* harmony import */ var _business_OrderEmptyState__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ./business/OrderEmptyState */ "./src/components/business/OrderEmptyState.tsx");
/* harmony import */ var _business_UserProfileCard__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ./business/UserProfileCard */ "./src/components/business/UserProfileCard.tsx");
/* harmony import */ var _business_OrderSummaryCard__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ./business/OrderSummaryCard */ "./src/components/business/OrderSummaryCard.tsx");
/* harmony import */ var _business_PurchaseModal__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ./business/PurchaseModal */ "./src/components/business/PurchaseModal.tsx");
/* harmony import */ var _business_ShareModal__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! ./business/ShareModal */ "./src/components/business/ShareModal.tsx");
/* harmony import */ var _buyPerfume_AddressSelector__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! ./buyPerfume/AddressSelector */ "./src/components/buyPerfume/AddressSelector.tsx");
/* harmony import */ var _buyPerfume_paySuccess__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! ./buyPerfume/paySuccess */ "./src/components/buyPerfume/paySuccess.tsx");
// UI基础组件



























// 导出TabBar相关类型

// 导出SearchBox相关类型

// 导出StepProgress相关类型

// 布局组件


// 业务组件
















// 导出业务组件相关类型




/***/ }),

/***/ "./src/components/layout/AppContainer.tsx":
/*!************************************************!*\
  !*** ./src/components/layout/AppContainer.tsx ***!
  \************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _CustomNavigationBar__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./CustomNavigationBar */ "./src/components/layout/CustomNavigationBar.tsx");
/* harmony import */ var _CustomTabBar__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./CustomTabBar */ "./src/components/layout/CustomTabBar.tsx");
/* harmony import */ var _actions_util__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/actions/util */ "./src/actions/util.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__);








var AppContainer = function AppContainer(_ref) {
  var children = _ref.children,
    _ref$showNavigation = _ref.showNavigation,
    showNavigation = _ref$showNavigation === void 0 ? false : _ref$showNavigation,
    _ref$showTabBar = _ref.showTabBar,
    showTabBar = _ref$showTabBar === void 0 ? false : _ref$showTabBar,
    navigationConfig = _ref.navigationConfig,
    _ref$backgroundColor = _ref.backgroundColor,
    backgroundColor = _ref$backgroundColor === void 0 ? '#ffffff' : _ref$backgroundColor,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className;
  var defaultNavigationConfig = {
    title: '页面标题',
    showBack: false,
    backgroundColor: backgroundColor,
    textColor: 'text-black',
    onBack: function onBack() {
      return _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().navigateBack();
    }
  };
  var finalNavigationConfig = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_6__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_6__["default"])({}, defaultNavigationConfig), navigationConfig);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
    className: (0,_actions_util__WEBPACK_IMPORTED_MODULE_4__.cn)('min-h-screen bg-gray-100', className),
    children: [showNavigation && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_CustomNavigationBar__WEBPACK_IMPORTED_MODULE_2__["default"], {
      title: finalNavigationConfig.title,
      showBack: finalNavigationConfig.showBack,
      backgroundColor: finalNavigationConfig.backgroundColor,
      textColor: finalNavigationConfig.textColor,
      onBack: finalNavigationConfig.onBack,
      showHome: finalNavigationConfig.showHome,
      showHomeAndBack: finalNavigationConfig.showHomeAndBack
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
      className: "".concat(showTabBar ? 'pb-20' : '', " flex-1"),
      children: children
    }), showTabBar && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_CustomTabBar__WEBPACK_IMPORTED_MODULE_3__["default"], {})]
  });
};
/* harmony default export */ __webpack_exports__["default"] = (AppContainer);

/***/ }),

/***/ "./src/components/layout/Container.tsx":
/*!*********************************************!*\
  !*** ./src/components/layout/Container.tsx ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export Container */
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);


var _excluded = ["children", "padding", "className"];


function Container(_ref) {
  var children = _ref.children,
    _ref$padding = _ref.padding,
    padding = _ref$padding === void 0 ? true : _ref$padding,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    props = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_1__["default"])(_ref, _excluded);
  var baseClasses = 'min-h-screen bg-gradient-dark relative overflow-hidden';
  var paddingClasses = padding ? 'p-5' : '';
  var finalClasses = [baseClasses, paddingClasses, className].filter(Boolean).join(' ');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__["default"])({
    className: finalClasses
  }, props), {}, {
    children: children
  }));
}

/***/ }),

/***/ "./src/components/layout/CustomNavigationBar.tsx":
/*!*******************************************************!*\
  !*** ./src/components/layout/CustomNavigationBar.tsx ***!
  \*******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _hooks_useSystemInfo__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../hooks/useSystemInfo */ "./src/hooks/useSystemInfo.ts");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../assets */ "./src/assets/index.ts");
/* harmony import */ var _actions_util__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/actions/util */ "./src/actions/util.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__);







var CustomNavigationBar = function CustomNavigationBar(_ref) {
  var title = _ref.title,
    _ref$showBack = _ref.showBack,
    showBack = _ref$showBack === void 0 ? false : _ref$showBack,
    _ref$backgroundColor = _ref.backgroundColor,
    backgroundColor = _ref$backgroundColor === void 0 ? 'bg-bg-secondary' : _ref$backgroundColor,
    _ref$textColor = _ref.textColor,
    textColor = _ref$textColor === void 0 ? 'text-black' : _ref$textColor,
    rightButton = _ref.rightButton,
    onBack = _ref.onBack,
    _ref$showHome = _ref.showHome,
    showHome = _ref$showHome === void 0 ? false : _ref$showHome,
    _ref$showHomeAndBack = _ref.showHomeAndBack,
    showHomeAndBack = _ref$showHomeAndBack === void 0 ? false : _ref$showHomeAndBack;
  var _useNavBarInfo = (0,_hooks_useSystemInfo__WEBPACK_IMPORTED_MODULE_2__.useNavBarInfo)(),
    statusBarHeight = _useNavBarInfo.statusBarHeight,
    navBarHeight = _useNavBarInfo.navBarHeight,
    menuButtonTop = _useNavBarInfo.menuButtonTop,
    totalHeight = _useNavBarInfo.totalHeight,
    menuButtonBottom = _useNavBarInfo.menuButtonBottom;
  var handleBack = function handleBack() {
    if (onBack) {
      onBack();
    } else {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().navigateBack();
    }
  };

  // 在系统信息加载完成前显示默认高度，避免闪烁
  if (statusBarHeight === 0) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
      className: "fixed top-0 left-0 right-0 z-50 ".concat(backgroundColor),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
        className: "h-11"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
        className: "relative flex items-center h-11 px-4",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
          className: "absolute left-1s2 top-1s2 transform -translate-x-1s2 -translate-y-1s2",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
            className: "text-lg font-medium ".concat(textColor, " text-center"),
            children: title
          })
        })
      })]
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
      className: (0,_actions_util__WEBPACK_IMPORTED_MODULE_4__.cn)('fixed bg-bg-secondary top-0 left-0 right-0 z-50', backgroundColor),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
        style: {
          height: "".concat(statusBarHeight, "px")
        }
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
        className: "relative flex items-center px-4",
        style: {
          height: "".concat(navBarHeight, "px")
        },
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
          className: "absolute left-4 z-10",
          children: showBack && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
            className: "flex items-center justify-center w-6 h-6 rounded-full activecbg-whites10 transition-colors",
            onClick: handleBack,
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Image, {
              src: _assets__WEBPACK_IMPORTED_MODULE_3__.chevronLeft,
              className: "w-5 h-5"
            })
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
          className: "absolute left-4 z-10",
          children: showHome && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
            className: "flex items-center justify-center w-8 h-8 rounded-full activecbg-whites10 transition-colors",
            onClick: function onClick() {
              return _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().switchTab({
                url: '/pages/index/index'
              });
            },
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Image, {
              src: _assets__WEBPACK_IMPORTED_MODULE_3__.navHome,
              className: "w-5 h-5"
            })
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
          className: "absolute left-4 z-10 flex items-center",
          children: showHomeAndBack && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.Fragment, {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Image, {
              onClick: handleBack,
              src: _assets__WEBPACK_IMPORTED_MODULE_3__.chevronLeft,
              className: "w-5 h-5 mr-2"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Image, {
              onClick: function onClick() {
                return _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().switchTab({
                  url: '/pages/index/index'
                });
              },
              src: _assets__WEBPACK_IMPORTED_MODULE_3__.navHome,
              className: "w-5 h-5"
            })]
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
          className: "absolute left-1s2 top-1s2 transform -translate-x-1s2 -translate-y-1s2",
          style: {
            maxWidth: "".concat(menuButtonTop - 80, "px") // 留出左侧按钮空间
          },
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
            className: "text-base ".concat(textColor, " text-center truncate"),
            children: title
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
          className: "absolute z-10",
          style: {
            right: "".concat(menuButtonBottom + 10, "px"),
            // 胶囊按钮右侧留出空间
            top: '50%',
            transform: 'translateY(-50%)'
          },
          children: rightButton && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
            className: "flex items-center justify-center px-2 py-1 activecbg-whites10 transition-colors rounded",
            onClick: rightButton.onClick,
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
              className: "text-sm ".concat(textColor, " font-medium"),
              children: rightButton.text
            })
          })
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
      style: {
        height: "".concat(totalHeight, "px")
      },
      className: ""
    })]
  });
};
/* harmony default export */ __webpack_exports__["default"] = (CustomNavigationBar);

/***/ }),

/***/ "./src/components/layout/CustomTabBar.tsx":
/*!************************************************!*\
  !*** ./src/components/layout/CustomTabBar.tsx ***!
  \************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ BottomTabBar; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var _usehooks_useTabHeight__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/usehooks/useTabHeight */ "./src/usehooks/useTabHeight.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);
// components/BottomTabBar.tsx





var tabs = [{
  id: 'home',
  label: '首页',
  path: '/pages/index/index',
  icon: _assets__WEBPACK_IMPORTED_MODULE_1__.homeIcon,
  activeIcon: _assets__WEBPACK_IMPORTED_MODULE_1__.homeIconActive
}, {
  id: 'my-formula',
  label: '我的配方',
  path: '/pages/my-formulas/index',
  icon: _assets__WEBPACK_IMPORTED_MODULE_1__.perfumeIcon,
  activeIcon: _assets__WEBPACK_IMPORTED_MODULE_1__.perfumeIconActive
}];
function BottomTabBar() {
  // 使用封装好的 hook 获取底部安全距离
  var tabHeight = (0,_usehooks_useTabHeight__WEBPACK_IMPORTED_MODULE_2__.useTabHeight)();
  var router = (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.useRouter)();
  var currentPath = router.path;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
    id: "bottomTabBar",
    className: "fixed rounded-t-3xl px-3 bottom-0 left-0 w-full bg-bg-secondary",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "grid grid-cols-3",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Navigator, {
        onClick: function onClick() {
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().vibrateShort();
        },
        hoverClass: "none",
        url: tabs[0].path,
        openType: "switchTab",
        className: "flex hovercscale-105 activecscale-110 transform transition-all duration-200 flex-col items-center rounded-lg py-1d5",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Image, {
          src: currentPath === tabs[0].path ? tabs[0].activeIcon : tabs[0].icon,
          className: "w-8 h-8"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
          className: "".concat(currentPath === tabs[0].path ? 'text-_h3E3936_ font-semibold' : 'text-_h202020_', " text-xs"),
          children: tabs[0].label
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "flex flex-col items-center justify-center",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          onClick: function onClick() {
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().vibrateShort();

            // 显示扫码引导提示
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showModal({
              title: '扫码体验',
              content: '请将镜头对准机器上的二维码进行扫码，开始您的香氛体验！',
              confirmText: '开始扫码',
              cancelText: '取消',
              success: function success(res) {
                if (res.confirm) {
                  _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().scanCode({
                    onlyFromCamera: true,
                    scanType: ['qrCode'],
                    success: function success(result) {
                      console.log('扫码结果:', result);
                      // 处理扫码成功后的逻辑
                      _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
                        title: '扫码成功！',
                        icon: 'success'
                      });
                      // 可以根据扫码结果跳转到相应页面
                      // navigateTo({
                      //   url: `/pages/spray/index?code=${result.result}`
                      // })
                    },
                    fail: function fail(error) {
                      console.log('扫码失败:', error);
                      if (error.errMsg.includes('cancel')) {
                        // 用户取消扫码，不显示错误提示
                        return;
                      }
                      _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
                        title: '扫码失败，请重试',
                        icon: 'none'
                      });
                    }
                  });
                }
              }
            });
          },
          className: "h-12 w-12 -translate-y-1d5 bg-black rounded-2xl flex items-center justify-center hovercscale-105 activecscale-110 transform transition-all duration-200 activecbg-blue-600",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Image, {
            src: _assets__WEBPACK_IMPORTED_MODULE_1__.codeIcon,
            className: "w-8 h-8"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
          className: "text-xs text-_h202020_ mt-0d5 -translate-y-0d5",
          children: "\u626B\u7801\u4F53\u9A8C"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Navigator, {
        onClick: function onClick() {
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().vibrateShort();
        },
        hoverClass: "none",
        url: tabs[1].path,
        openType: "switchTab",
        className: "flex hovercscale-105 activecscale-110 transform transition-all duration-200 flex-col items-center rounded-lg py-1d5",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Image, {
          src: currentPath === tabs[1].path ? tabs[1].activeIcon : tabs[1].icon,
          className: "w-8 h-8"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
          className: "".concat(currentPath === tabs[1].path ? 'text-_h3E3936_ font-semibold' : 'text-_h202020_', " text-xs"),
          children: tabs[1].label
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      style: {
        height: "".concat(tabHeight, "px")
      }
    })]
  });
}

/***/ }),

/***/ "./src/components/layout/CustomTitleBar.tsx":
/*!**************************************************!*\
  !*** ./src/components/layout/CustomTitleBar.tsx ***!
  \**************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CustomTitleBar": function() { return /* binding */ CustomTitleBar; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _hooks_useSystemInfo__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/hooks/useSystemInfo */ "./src/hooks/useSystemInfo.ts");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);




function CustomTitleBar(_ref) {
  var _ref$backgroundColor = _ref.backgroundColor,
    backgroundColor = _ref$backgroundColor === void 0 ? '' : _ref$backgroundColor,
    _ref$showBack = _ref.showBack,
    showBack = _ref$showBack === void 0 ? false : _ref$showBack,
    rightContent = _ref.rightContent,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className;
  var _useNavBarInfo = (0,_hooks_useSystemInfo__WEBPACK_IMPORTED_MODULE_0__.useNavBarInfo)(),
    statusBarHeight = _useNavBarInfo.statusBarHeight,
    navBarHeight = _useNavBarInfo.navBarHeight;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    className: "fixed top-0 left-0 bg-bg-secondary right-0 z-50 ".concat(backgroundColor, " ").concat(className),
    style: {
      paddingTop: statusBarHeight + 'px',
      height: statusBarHeight + navBarHeight + 'px'
    },
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "flex w-full justify-center px-3",
      style: {
        height: "".concat(navBarHeight, "px")
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "absolute left-3 flex items-center gap-2",
        children: [showBack && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Image, {
          src: _assets__WEBPACK_IMPORTED_MODULE_1__.bottle,
          className: "w-8 h-8"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "text-gray-600 text-sm leading-tight",
          children: "\u6B63\u5728\u4E86\u89E3\u60A8\u7684\u9999\u6C34\u504F\u597D......"
        })]
      }), rightContent && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "absolute right-3 flex flex-col items-center",
        children: rightContent
      })]
    })
  });
}

/***/ }),

/***/ "./src/components/layout/index.ts":
/*!****************************************!*\
  !*** ./src/components/layout/index.ts ***!
  \****************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AppContainer": function() { return /* reexport safe */ _AppContainer__WEBPACK_IMPORTED_MODULE_0__["default"]; },
/* harmony export */   "CustomTitleBar": function() { return /* reexport safe */ _CustomTitleBar__WEBPACK_IMPORTED_MODULE_4__.CustomTitleBar; }
/* harmony export */ });
/* harmony import */ var _AppContainer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AppContainer */ "./src/components/layout/AppContainer.tsx");
/* harmony import */ var _Container__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Container */ "./src/components/layout/Container.tsx");
/* harmony import */ var _CustomNavigationBar__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./CustomNavigationBar */ "./src/components/layout/CustomNavigationBar.tsx");
/* harmony import */ var _CustomTabBar__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./CustomTabBar */ "./src/components/layout/CustomTabBar.tsx");
/* harmony import */ var _CustomTitleBar__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./CustomTitleBar */ "./src/components/layout/CustomTitleBar.tsx");






/***/ }),

/***/ "./src/components/ui/AddressSelectModal.tsx":
/*!**************************************************!*\
  !*** ./src/components/ui/AddressSelectModal.tsx ***!
  \**************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AddressSelectModal": function() { return /* binding */ AddressSelectModal; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _BottomSheet__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BottomSheet */ "./src/components/ui/BottomSheet.tsx");
/* harmony import */ var _Button__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Button */ "./src/components/ui/Button.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);




function AddressSelectModal(_ref) {
  var visible = _ref.visible,
    addresses = _ref.addresses,
    selectedAddressId = _ref.selectedAddressId,
    onSelect = _ref.onSelect,
    onClose = _ref.onClose,
    onAddAddress = _ref.onAddAddress,
    onEditAddress = _ref.onEditAddress,
    onGetWechatAddress = _ref.onGetWechatAddress;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_BottomSheet__WEBPACK_IMPORTED_MODULE_0__.CommonBottomSheet, {
    visible: visible,
    onClose: onClose,
    maskClosable: true,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      onClick: function onClick(e) {
        return e.stopPropagation();
      },
      onTouchMove: function onTouchMove(e) {
        return e.stopPropagation();
      },
      onTouchStart: function onTouchStart(e) {
        return e.stopPropagation();
      },
      onTouchEnd: function onTouchEnd(e) {
        return e.stopPropagation();
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "flex items-center justify-between mb-6 px-4",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "text-xl font-bold text-gray-900",
          children: "\u9009\u62E9\u6536\u8D27\u5730\u5740"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 activecbg-gray-200",
          onClick: function onClick(e) {
            e.stopPropagation();
            onClose();
          },
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "text-gray-600 text-lg",
            children: "\xD7"
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "mb-4 px-4",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl activecbg-gray-50",
          onClick: function onClick(e) {
            e.stopPropagation();
            onGetWechatAddress();
          },
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "flex items-center gap-3",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
              className: "w-6 h-6 bg-green-500 rounded-full flex items-center justify-center",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                className: "text-white text-sm",
                children: "\u5FAE"
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "text-base font-medium text-gray-900",
              children: "\u83B7\u53D6\u5FAE\u4FE1\u6536\u8D27\u5730\u5740"
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "text-gray-400 text-xl",
            children: "\u203A"
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "mb-6 px-4",
        children: addresses.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "space-y-3",
          children: addresses.map(function (address) {
            var isSelected = selectedAddressId === address.id;
            return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
              className: "p-4 border rounded-xl transition-all duration-200 ".concat(isSelected ? 'border-green-500 bg-green-50' : 'border-gray-200 bg-white'),
              onClick: function onClick(e) {
                e.stopPropagation();
                onSelect(address);
              },
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                className: "flex items-start justify-between",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                  className: "flex items-start gap-3 flex-1",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                    className: "w-5 h-5 rounded-full border-2 flex items-center justify-center mt-1 ".concat(isSelected ? 'border-green-500 bg-green-500' : 'border-gray-300'),
                    children: isSelected && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                      className: "text-white text-xs",
                      children: "\u2713"
                    })
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                    className: "flex-1",
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                      className: "text-base font-medium text-gray-900 mb-1",
                      children: [address.province, " ", address.city, " ", address.district, " ", address.detailAddress]
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                      className: "flex items-center gap-2",
                      children: [address.isDefault && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                        className: "px-2 py-0d5 bg-green-100 rounded-full",
                        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                          className: "text-xs text-green-600",
                          children: "\u9ED8\u8BA4"
                        })
                      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                        className: "text-sm text-gray-600",
                        children: [address.receiverName, " ", address.receiverPhone]
                      })]
                    })]
                  })]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                  className: "w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 activecbg-gray-200",
                  onClick: function onClick(e) {
                    e.stopPropagation();
                    onEditAddress(address);
                  },
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                    className: "text-gray-600 text-sm",
                    children: "\u270F"
                  })
                })]
              })
            }, address.id);
          })
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "text-center py-8",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "text-gray-500",
            children: "\u6682\u65E0\u6536\u8D27\u5730\u5740"
          })
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "pb-4 px-4",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Button__WEBPACK_IMPORTED_MODULE_1__.Button, {
          onClick: function onClick(e) {
            e.stopPropagation();
            onAddAddress();
          },
          variant: "primary",
          size: "lg",
          className: "w-full bg-green-500 hovercbg-green-600 text-white font-semibold text-base py-3 rounded-xl",
          children: "\u65B0\u589E\u5730\u5740"
        })
      })]
    })
  });
}

/***/ }),

/***/ "./src/components/ui/Avatar.tsx":
/*!**************************************!*\
  !*** ./src/components/ui/Avatar.tsx ***!
  \**************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export Avatar */
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _Typography__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Typography */ "./src/components/ui/Typography.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);


var _excluded = ["src", "alt", "size", "shape", "variant", "placeholder", "icon", "bordered", "onClick", "className"];



function Avatar(_ref) {
  var src = _ref.src,
    alt = _ref.alt,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'md' : _ref$size,
    _ref$shape = _ref.shape,
    shape = _ref$shape === void 0 ? 'circle' : _ref$shape,
    _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'default' : _ref$variant,
    placeholder = _ref.placeholder,
    icon = _ref.icon,
    _ref$bordered = _ref.bordered,
    bordered = _ref$bordered === void 0 ? false : _ref$bordered,
    onClick = _ref.onClick,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    props = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_ref, _excluded);
  var sizeClasses = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-12 h-12 text-base',
    lg: 'w-16 h-16 text-lg',
    xl: 'w-20 h-20 text-xl'
  };
  var shapeClasses = {
    circle: 'rounded-full',
    square: 'rounded-xl'
  };
  var borderClasses = {
    default: 'border-2 border-glass-border',
    neon: 'border-2 border-accent-neon shadow-neon',
    pink: 'border-2 border-accent-pink shadow-pink',
    green: 'border-2 border-accent-green shadow-green'
  };
  var backgroundClasses = {
    default: 'bg-glass-bg',
    neon: 'bg-gradient-to-br from-accent-neon/20 to-accent-neon/10',
    pink: 'bg-gradient-to-br from-accent-pink/20 to-accent-pink/10',
    green: 'bg-gradient-to-br from-accent-green/20 to-accent-green/10'
  };
  var baseClasses = ['relative flex items-center justify-center overflow-hidden transition-all duration-300', sizeClasses[size], shapeClasses[shape], bordered ? borderClasses[variant] : '', backgroundClasses[variant], onClick ? 'cursor-pointer hovercscale-105' : '', className].filter(Boolean).join(' ');
  var getInitials = function getInitials(name) {
    if (!name) return '';
    var parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name[0].toUpperCase();
  };
  var renderContent = function renderContent() {
    // 如果有图片，显示图片
    if (src) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Image, {
        src: src,
        className: "w-full h-full object-cover",
        mode: "aspectFill"
      });
    }

    // 如果有图标，显示图标
    if (icon) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "flex items-center justify-center w-full h-full",
        children: icon
      });
    }

    // 如果有占位符文字，显示首字母
    if (placeholder) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Typography__WEBPACK_IMPORTED_MODULE_0__.Typography, {
        variant: "body1",
        color: variant === 'default' ? 'secondary' : variant,
        glow: variant !== 'default',
        className: "font-bold",
        children: getInitials(placeholder)
      });
    }

    // 默认显示用户图标
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Typography__WEBPACK_IMPORTED_MODULE_0__.Typography, {
      variant: "body1",
      color: variant === 'default' ? 'secondary' : variant,
      glow: variant !== 'default',
      className: "font-bold",
      children: "\uD83D\uDC64"
    });
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({
    className: baseClasses,
    onClick: onClick
  }, props), {}, {
    children: [renderContent(), variant !== 'default' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "absolute inset-0 ".concat(shapeClasses[shape], " pointer-events-none opacity-0 hovercopacity-20 transition-opacity duration-300 ").concat(variant === 'neon' ? 'bg-accent-neon' : variant === 'pink' ? 'bg-accent-pink' : variant === 'green' ? 'bg-accent-green' : '')
    })]
  }));
}

/***/ }),

/***/ "./src/components/ui/BackButton.tsx":
/*!******************************************!*\
  !*** ./src/components/ui/BackButton.tsx ***!
  \******************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "BackButton": function() { return /* binding */ BackButton; }
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var _actions_util__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/actions/util */ "./src/actions/util.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);






/**
 * 返回按钮组件
 * 
 * 提供多种现代化的视觉效果，包括液态玻璃、霓虹发光等特效
 * 支持自定义尺寸、样式变体和点击事件
 * 
 * @example
 * // 基础用法
 * <BackButton />
 * 
 * // 液态玻璃效果
 * <BackButton variant="glass" />
 * 
 * // 动态液态效果
 * <BackButton variant="liquid" size="lg" />
 * 
 * // 霓虹发光效果
 * <BackButton variant="neon" />
 * 
 * // 自定义点击事件
 * <BackButton onClick={() => console.log('自定义返回')} />
 */

function BackButton(_ref) {
  var _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    iconSize = _ref.iconSize,
    onClick = _ref.onClick,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'md' : _ref$size,
    _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'default' : _ref$variant;
  var sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10'
  };
  var iconSizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };
  var variantClasses = {
    default: 'bg-white shadow-sm border border-gray-100',
    ghost: 'bg-whites80 backdrop-blur-sm',
    outline: 'bg-transparent border-2 border-whites30',
    glass: 'bg-whites20 backdrop-blur-md border border-whites30 shadow-lg hovercbg-whites30 hovercborder-whites40 transition-all duration-300',
    'glass-dark': 'bg-blacks20 backdrop-blur-md border border-whites20 shadow-xl hovercbg-blacks30 hovercborder-whites30 transition-all duration-300',
    'glass-colorful': 'bg-gradient-to-br from-purple-500s20 via-pink-500s20 to-blue-500s20 backdrop-blur-md border border-whites30 shadow-lg hovercfrom-purple-500s30 hovercvia-pink-500s30 hovercto-blue-500s30 transition-all duration-300',
    liquid: 'bg-gradient-to-br from-cyan-400s30 via-blue-500s20 to-purple-600s30 backdrop-blur-xl border border-whites20 shadow-2xl hovercfrom-cyan-400s40 hovercvia-blue-500s30 hovercto-purple-600s40 hovercshadow-cyan-200s25 transition-all duration-500 animate-pulse',
    neon: 'bg-blacks40 backdrop-blur-lg border border-cyan-400s50 shadow-lg shadow-cyan-400s25 hovercborder-cyan-300 hovercshadow-cyan-300s40 hovercbg-blacks50 transition-all duration-300'
  };
  var iconColorClasses = {
    default: 'brightness-0 opacity-70',
    ghost: 'brightness-0 opacity-70',
    outline: 'brightness-0 invert opacity-90',
    glass: 'brightness-0 invert opacity-90',
    'glass-dark': 'brightness-0 invert opacity-90',
    'glass-colorful': 'brightness-0 invert opacity-90',
    liquid: 'brightness-0 invert opacity-90 drop-shadow-sm',
    neon: 'brightness-0 invert opacity-90 filter drop-shadow-_0_0_2px_h00ffff_'
  };
  var handleClick = function handleClick() {
    if (onClick) {
      onClick();
    } else {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().navigateBack();
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
    className: (0,_actions_util__WEBPACK_IMPORTED_MODULE_3__.cn)('rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 activecscale-95 hovercshadow-md', sizeClasses[size], variantClasses[variant], className),
    onClick: handleClick,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Image, {
      src: _assets__WEBPACK_IMPORTED_MODULE_2__.chevronLeft,
      className: (0,_actions_util__WEBPACK_IMPORTED_MODULE_3__.cn)(iconSize || iconSizeClasses[size], iconColorClasses[variant])
    })
  });
}

/***/ }),

/***/ "./src/components/ui/Badge.tsx":
/*!*************************************!*\
  !*** ./src/components/ui/Badge.tsx ***!
  \*************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Badge": function() { return /* binding */ Badge; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);


var _excluded = ["variant", "size", "className", "children"];


function Badge(_ref) {
  var _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'primary' : _ref$variant,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'md' : _ref$size,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    children = _ref.children,
    props = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_1__["default"])(_ref, _excluded);
  var baseClasses = 'inline-flex items-center justify-center font-bold rounded-full';
  var variantClasses = {
    primary: 'bg-_h2A61FC_ text-white',
    // 品牌蓝色
    secondary: 'bg-_h374658_ text-white',
    // 深灰色  
    success: 'bg-_h02DF8B_ text-white',
    // 成功绿色
    warning: 'bg-_hFF9F43_ text-white',
    // 警告橙色
    error: 'bg-_hEA5455_ text-white' // 错误红色
  };
  var sizeClasses = {
    sm: 'px-2 py-0d5 text-xs min-h-5',
    md: 'px-3 py-1 text-sm min-h-6',
    lg: 'px-4 py-1d5 text-base min-h-8'
  };
  var finalClasses = [baseClasses, variantClasses[variant], sizeClasses[size], className].filter(Boolean).join(' ');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__["default"])({
    className: finalClasses
  }, props), {}, {
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
      className: "font-bold",
      children: children
    })
  }));
}

/***/ }),

/***/ "./src/components/ui/BottomSheet.tsx":
/*!*******************************************!*\
  !*** ./src/components/ui/BottomSheet.tsx ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CommonBottomSheet": function() { return /* binding */ CommonBottomSheet; }
/* harmony export */ });
/* unused harmony export BottomSheet */
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _Button__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Button */ "./src/components/ui/Button.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);




function BottomSheet(_ref) {
  var visible = _ref.visible,
    _ref$title = _ref.title,
    title = _ref$title === void 0 ? '用户信息授权' : _ref$title,
    onClose = _ref.onClose,
    onGetUserInfo = _ref.onGetUserInfo,
    onCancel = _ref.onCancel,
    _ref$maskClosable = _ref.maskClosable,
    maskClosable = _ref$maskClosable === void 0 ? true : _ref$maskClosable;
  if (!visible) return null;
  var handleMaskClick = function handleMaskClick() {
    if (maskClosable && onClose) {
      onClose();
    }
  };
  var handleGetUserInfo = function handleGetUserInfo(e) {
    if (e.detail.userInfo) {
      onGetUserInfo === null || onGetUserInfo === void 0 || onGetUserInfo(e.detail);
    }
  };
  var handleCancel = function handleCancel() {
    onCancel === null || onCancel === void 0 || onCancel();
    onClose === null || onClose === void 0 || onClose();
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    className: "fixed inset-0 z-50 flex items-end justify-center",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "absolute inset-0 bg-blacks50 backdrop-blur-sm",
      onClick: handleMaskClick
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "relative w-full bg-white rounded-t-3xl shadow-2xl animate-slide-up",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "flex justify-center pt-4 pb-2",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "w-12 h-1d5 bg-gray-300 rounded-full"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "px-6 pb-8",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "text-center mb-6",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "text-xl font-bold text-gray-800 mb-2",
            children: title
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "w-16 h-0d5 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "bg-gradient-to-br from-blue-50 to-purple-50 p-5 rounded-2xl mb-6",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "flex items-center mb-3",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "text-2xl mr-2",
              children: "\uD83D\uDD10"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "text-lg font-semibold text-gray-700",
              children: "\u4E2A\u4EBA\u4FE1\u606F\u6388\u6743\u8BF4\u660E"
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "text-sm text-gray-600 leading-relaxed mb-4",
            children: "\u4E3A\u4E86\u4E3A\u60A8\u63D0\u4F9B\u66F4\u597D\u7684\u4E2A\u6027\u5316\u670D\u52A1\u4F53\u9A8C\uFF0C\u6211\u4EEC\u9700\u8981\u83B7\u53D6\u60A8\u7684\u57FA\u672C\u4FE1\u606F\uFF1A"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "space-y-2 mb-4",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
              className: "flex items-center",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                className: "w-1d5 h-1d5 bg-blue-400 rounded-full mr-3"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                className: "text-sm text-gray-600",
                children: "\u6635\u79F0\uFF1A\u7528\u4E8E\u4E2A\u6027\u5316\u79F0\u547C"
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
              className: "flex items-center",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                className: "w-1d5 h-1d5 bg-purple-400 rounded-full mr-3"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                className: "text-sm text-gray-600",
                children: "\u5934\u50CF\uFF1A\u7528\u4E8E\u4E2A\u4EBA\u8D44\u6599\u5C55\u793A"
              })]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "text-xs text-gray-500",
            children: "\u6211\u4EEC\u627F\u8BFA\u4E25\u683C\u4FDD\u62A4\u60A8\u7684\u4E2A\u4EBA\u9690\u79C1\uFF0C\u4E0D\u4F1A\u5411\u7B2C\u4E09\u65B9\u6CC4\u9732\u60A8\u7684\u4FE1\u606F\u3002"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "bg-gray-50 p-4 rounded-xl mb-6",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "text-sm text-gray-600 leading-relaxed",
            children: ["\u70B9\u51FB\"\u540C\u610F\u5E76\u6388\u6743\"\u5373\u8868\u793A\u60A8\u5DF2\u9605\u8BFB\u5E76\u540C\u610F", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "text-blue-500 underline",
              children: "\u300A\u7528\u6237\u670D\u52A1\u534F\u8BAE\u300B"
            }), "\u548C", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "text-blue-500 underline",
              children: "\u300A\u9690\u79C1\u653F\u7B56\u300B"
            }), "\u3002\u6211\u4EEC\u5C06\u4F9D\u6CD5\u4F9D\u89C4\u6536\u96C6\u3001\u4F7F\u7528\u60A8\u7684\u4E2A\u4EBA\u4FE1\u606F\uFF0C\u4E3A\u60A8\u63D0\u4F9B\u66F4\u4F18\u8D28\u7684\u670D\u52A1\u3002"]
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "space-y-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
            openType: "getUserInfo",
            onGetUserInfo: handleGetUserInfo,
            className: "w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-4 rounded-xl shadow-lg transition-all duration-300 hovercshadow-xl hoverc-translate-y-0d5",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "text-white font-bold",
              children: "\u540C\u610F\u5E76\u6388\u6743"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Button__WEBPACK_IMPORTED_MODULE_1__.Button, {
            variant: "ghost",
            size: "lg",
            fullWidth: true,
            onClick: handleCancel,
            className: "text-gray-500 hoverctext-gray-700",
            children: "\u6682\u65F6\u4E0D\u6388\u6743"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "text-center mt-4",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "text-xs text-gray-400",
            children: "\u6388\u6743\u540E\u53EF\u5728\u4E2A\u4EBA\u8BBE\u7F6E\u4E2D\u7BA1\u7406\u60A8\u7684\u9690\u79C1\u9009\u9879"
          })
        })]
      })]
    })]
  });
}

// 通用底部弹窗组件

function CommonBottomSheet(_ref2) {
  var visible = _ref2.visible,
    title = _ref2.title,
    onClose = _ref2.onClose,
    _ref2$maskClosable = _ref2.maskClosable,
    maskClosable = _ref2$maskClosable === void 0 ? true : _ref2$maskClosable,
    children = _ref2.children,
    _ref2$className = _ref2.className,
    className = _ref2$className === void 0 ? '' : _ref2$className;
  if (!visible) return null;
  var handleMaskClick = function handleMaskClick() {
    if (maskClosable && onClose) {
      onClose();
    }
  };
  var handleContentClick = function handleContentClick(e) {
    e.stopPropagation();
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    className: "fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center z-50",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "absolute inset-0",
      onClick: handleMaskClick
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "bg-white rounded-t-3xl w-full max-w-lg mx-auto shadow-2xl animate-slide-up ".concat(className),
      onClick: handleContentClick,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "flex justify-center pt-3 pb-2",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "w-12 h-1 bg-gray-300 rounded-full"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "px-6 pb-6",
        children: [title && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "text-center mb-6",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "text-2xl font-bold text-gray-800 block mb-2",
            children: title
          })
        }), children]
      })]
    })]
  });
}

/*
使用示例：

import { BottomSheet } from '@/components'
import { useState } from 'react'

function MyComponent() {
	const [showAuthSheet, setShowAuthSheet] = useState(false)

	const handleGetUserInfo = (userInfo) => {
		console.log('获取到用户信息:', userInfo)
		// 处理用户信息
		setShowAuthSheet(false)
	}

	const handleCancel = () => {
		console.log('用户取消授权')
	}

	return (
		<>
			<Button onClick={() => setShowAuthSheet(true)}>
				获取用户信息
			</Button>
			
			<BottomSheet
				visible={showAuthSheet}
				title="用户信息授权"
				onClose={() => setShowAuthSheet(false)}
				onGetUserInfo={handleGetUserInfo}
				onCancel={handleCancel}
				maskClosable={true}
			/>
		</>
	)
}

通用底部弹窗使用示例：

import { CommonBottomSheet } from '@/components'

function MyComponent() {
	const [showSheet, setShowSheet] = useState(false)

	return (
		<>
			<Button onClick={() => setShowSheet(true)}>
				显示弹窗
			</Button>
			
			<CommonBottomSheet
				visible={showSheet}
				title="标题"
				onClose={() => setShowSheet(false)}
				maskClosable={true}
			>
				<View>自定义内容</View>
			</CommonBottomSheet>
		</>
	)
}
*/

/***/ }),

/***/ "./src/components/ui/Button.tsx":
/*!**************************************!*\
  !*** ./src/components/ui/Button.tsx ***!
  \**************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Button": function() { return /* binding */ Button; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _actions_util__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/actions/util */ "./src/actions/util.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);


var _excluded = ["variant", "size", "loading", "icon", "fullWidth", "disabled", "className", "children"];



function Button(_ref) {
  var _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'primary' : _ref$variant,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'md' : _ref$size,
    _ref$loading = _ref.loading,
    loading = _ref$loading === void 0 ? false : _ref$loading,
    icon = _ref.icon,
    _ref$fullWidth = _ref.fullWidth,
    fullWidth = _ref$fullWidth === void 0 ? false : _ref$fullWidth,
    disabled = _ref.disabled,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    children = _ref.children,
    props = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_ref, _excluded);
  var baseClasses = 'font-semibold flex items-center justify-center transition-all duration-300 border-none outline-none cursor-pointer activecscale-95 focuscoutline-none focuscring-2 focuscring-offset-2';
  var variantClasses = {
    primary: 'bg-blue-600 text-white hovercbg-blue-700 focuscring-blue-500 shadow-md hovercshadow-lg',
    secondary: 'bg-gray-600 text-white hovercbg-gray-700 focuscring-gray-500 shadow-md hovercshadow-lg',
    outline: 'bg-transparent border-2 border-blue-600 text-blue-600 hovercbg-blue-50 hovercborder-blue-700 hoverctext-blue-700 focuscring-blue-500 transition-all duration-200',
    ghost: 'bg-transparent text-gray-700 hovercbg-gray-100 hoverctext-gray-900 focuscring-gray-500 transition-all duration-200',
    premium: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white hovercfrom-amber-600 hover:to-orange-600 focuscring-amber-500 shadow-lg hovercshadow-xl',
    success: 'bg-emerald-600 text-white hovercbg-emerald-700 focuscring-emerald-500 shadow-md hovercshadow-lg',
    warning: 'bg-orange-500 text-white hover:bg-orange-600 focus:ring-orange-500 shadow-md hovercshadow-lg',
    fragrance: 'bg-purple-600 text-white hovercbg-purple-700 focuscring-purple-500 shadow-lg hovercshadow-xl',
    glass: 'bg-whites20 backdrop-blur-md border border-whites30 text-gray-800 hovercbg-whites30 hovercborder-whites40 focuscring-whites50 shadow-lg hovercshadow-xl'
  };
  var sizeClasses = {
    sm: 'px-4 py-2 text-xs h-8 rounded-lg',
    md: 'px-6 py-2d5 text-sm h-10 rounded-lg',
    lg: 'px-8 py-3 text-base h-12 rounded-lg'
  };
  var disabledClasses = 'opacity-50 cursor-not-allowed bg-gray-300 text-gray-500 hovercbg-gray-300 activecscale-100 shadow-none';
  var finalClasses = [baseClasses, variantClasses[variant], sizeClasses[size], fullWidth ? 'w-full' : '', disabled ? disabledClasses : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Button, (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({
    className: (0,_actions_util__WEBPACK_IMPORTED_MODULE_0__.cn)(finalClasses, className),
    disabled: disabled || loading
  }, props), {}, {
    children: [loading && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("span", {
      className: "inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2"
    }), icon && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("span", {
      className: "mr-2",
      children: icon
    }), children]
  }));
}

/***/ }),

/***/ "./src/components/ui/Card.tsx":
/*!************************************!*\
  !*** ./src/components/ui/Card.tsx ***!
  \************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Card": function() { return /* binding */ Card; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);


var _excluded = ["variant", "padding", "className", "children"];


function Card(_ref) {
  var _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'glass' : _ref$variant,
    _ref$padding = _ref.padding,
    padding = _ref$padding === void 0 ? 'md' : _ref$padding,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    children = _ref.children,
    props = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_1__["default"])(_ref, _excluded);
  var baseClasses = 'rounded-3xl relative overflow-hidden transition-all duration-300';
  var variantClasses = {
    default: 'bg-bg-secondary border border-glass-border',
    glass: 'bg-glass-bg backdrop-blur-glass-strong border border-glass-border',
    premium: 'bg-gradient-premium backdrop-blur-glass-heavy border border-accent-pink/20 shadow-glass-premium',
    neon: 'bg-glass-bg backdrop-blur-glass-strong border border-accent-neon/20 shadow-glass'
  };
  var paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  };
  var finalClasses = [baseClasses, variantClasses[variant], paddingClasses[padding], className].filter(Boolean).join(' ');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__["default"])({
    className: finalClasses
  }, props), {}, {
    children: children
  }));
}

/***/ }),

/***/ "./src/components/ui/ChatInput.tsx":
/*!*****************************************!*\
  !*** ./src/components/ui/ChatInput.tsx ***!
  \*****************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ChatInput": function() { return /* binding */ ChatInput; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../assets */ "./src/assets/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);



function ChatInput(_ref) {
  var value = _ref.value,
    placeholder = _ref.placeholder,
    onInput = _ref.onInput,
    onSend = _ref.onSend;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
    className: "bg-bg-secondary backdrop-blur-glass rounded-t-3xl  shadow-glass transition-all duration-300",
    style: {
      zIndex: 200
    },
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "flex px-3 items-center gap-2",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Input, {
        value: value,
        onInput: onInput,
        placeholder: placeholder,
        className: "w-full m-4 mb-6 p-3 border bg-white border-gray-light/50 rounded-full text-sm text-black focuscborder-primary transition-colors",
        placeholderClass: "text-black",
        adjustPosition: true
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        className: "w-10 h-10 bg-black rounded-full flex-shrink-0 flex items-center justify-center transition-all duration-200 activecscale-95 activecbg-blacks80",
        onClick: onSend,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Image, {
          src: _assets__WEBPACK_IMPORTED_MODULE_0__.send,
          className: "w-8 h-8",
          style: {
            filter: 'brightness(0) invert(1)'
          }
        })
      })]
    })
  });
}

/***/ }),

/***/ "./src/components/ui/Divider.tsx":
/*!***************************************!*\
  !*** ./src/components/ui/Divider.tsx ***!
  \***************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export Divider */
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _Typography__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Typography */ "./src/components/ui/Typography.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);


var _excluded = ["orientation", "variant", "size", "textAlign", "children", "dashed", "glow", "className"];



function Divider(_ref) {
  var _ref$orientation = _ref.orientation,
    orientation = _ref$orientation === void 0 ? 'horizontal' : _ref$orientation,
    _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'default' : _ref$variant,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'md' : _ref$size,
    _ref$textAlign = _ref.textAlign,
    textAlign = _ref$textAlign === void 0 ? 'center' : _ref$textAlign,
    children = _ref.children,
    _ref$dashed = _ref.dashed,
    dashed = _ref$dashed === void 0 ? false : _ref$dashed,
    _ref$glow = _ref.glow,
    glow = _ref$glow === void 0 ? false : _ref$glow,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    props = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_ref, _excluded);
  var baseClasses = 'flex items-center';
  var sizeClasses = {
    sm: orientation === 'horizontal' ? 'h-px' : 'w-px h-4',
    md: orientation === 'horizontal' ? 'h-0d5' : 'w-0d5 h-6',
    lg: orientation === 'horizontal' ? 'h-1' : 'w-1 h-8'
  };
  var variantClasses = {
    default: 'bg-glass-border',
    neon: 'bg-accent-neon',
    pink: 'bg-accent-pink',
    green: 'bg-accent-green'
  };
  var glowClasses = {
    default: '',
    neon: 'shadow-neon',
    pink: 'shadow-pink',
    green: 'shadow-green'
  };
  var lineClasses = [sizeClasses[size], variantClasses[variant], glow ? glowClasses[variant] : '', dashed ? 'border-dashed' : '', orientation === 'horizontal' ? 'flex-1' : ''].filter(Boolean).join(' ');

  // 垂直分割线
  if (orientation === 'vertical') {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({
      className: "".concat(baseClasses, " ").concat(lineClasses, " ").concat(className)
    }, props));
  }

  // 水平分割线
  if (!children) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({
      className: "".concat(baseClasses, " ").concat(className)
    }, props), {}, {
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: lineClasses
      })
    }));
  }

  // 带文字的水平分割线
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({
    className: "".concat(baseClasses, " gap-4 ").concat(className)
  }, props), {}, {
    children: [textAlign !== 'left' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: lineClasses
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "flex-shrink-0",
      children: typeof children === 'string' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Typography__WEBPACK_IMPORTED_MODULE_0__.Typography, {
        variant: "body2",
        color: variant === 'default' ? 'secondary' : variant,
        glow: glow && variant !== 'default',
        className: "px-2 font-medium",
        children: children
      }) : children
    }), textAlign !== 'right' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: lineClasses
    })]
  }));
}

/***/ }),

/***/ "./src/components/ui/Dropdown.tsx":
/*!****************************************!*\
  !*** ./src/components/ui/Dropdown.tsx ***!
  \****************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export Dropdown */
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);




function Dropdown(_ref) {
  var options = _ref.options,
    selectedId = _ref.selectedId,
    onSelect = _ref.onSelect,
    _ref$placeholder = _ref.placeholder,
    placeholder = _ref$placeholder === void 0 ? '请选择' : _ref$placeholder,
    title = _ref.title,
    subtitle = _ref.subtitle,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    _ref$disabled = _ref.disabled,
    disabled = _ref$disabled === void 0 ? false : _ref$disabled,
    _ref$showPrice = _ref.showPrice,
    showPrice = _ref$showPrice === void 0 ? false : _ref$showPrice,
    _ref$formatPrice = _ref.formatPrice,
    formatPrice = _ref$formatPrice === void 0 ? function (price) {
      return "\xA5".concat(price);
    } : _ref$formatPrice;
  var selectedOption = options.find(function (option) {
    return option.id === selectedId;
  });
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState, 2),
    isOpen = _useState2[0],
    setIsOpen = _useState2[1];
  var handleToggle = function handleToggle() {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };
  var handleSelect = function handleSelect(option) {
    if (!option.disabled) {
      onSelect(option);
      setIsOpen(false);
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    className: "relative ".concat(className),
    children: [(title || subtitle) && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "flex items-center justify-between mb-3",
      children: [title && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
        className: "text-base font-semibold text-gray-900",
        children: title
      }), subtitle && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
        className: "text-xs text-gray-500",
        children: subtitle
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-white transition-colors ".concat(disabled ? 'bg-gray-50 cursor-not-allowed' : 'cursor-pointer hovercborder-gray-300 activecbg-gray-50'),
      onClick: handleToggle,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "flex items-center gap-3",
        children: selectedOption ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.Fragment, {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "text-base font-semibold text-gray-900",
            children: selectedOption.label
          }), showPrice && selectedOption.price && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "text-sm text-gray-500",
            children: formatPrice(selectedOption.price)
          }), selectedOption.recommended && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "px-2 py-1 bg-blue-50 rounded-full",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "text-blue-600 text-xs font-medium",
              children: "\u63A8\u8350"
            })
          })]
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "text-gray-500",
          children: placeholder
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "w-5 h-5 border-r-2 border-b-2 border-gray-400 transform transition-transform ".concat(isOpen ? 'rotate-45' : '-rotate-45')
      })]
    }), isOpen && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto",
      children: options.map(function (option) {
        var isSelected = selectedId === option.id;
        var isDisabled = option.disabled || disabled;
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "flex items-center justify-between p-4 border-b border-gray-100 lastcborder-b-0 transition-colors ".concat(isDisabled ? 'bg-gray-50 cursor-not-allowed' : 'cursor-pointer hovercbg-gray-50 activecbg-gray-100', " ").concat(isSelected ? 'bg-red-50 border-r-4 border-r-red-500' : ''),
          onClick: function onClick() {
            return handleSelect(option);
          },
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "flex items-center gap-3",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "font-semibold ".concat(isSelected ? 'text-red-700' : isDisabled ? 'text-gray-400' : 'text-gray-900'),
              children: option.label
            }), option.recommended && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
              className: "px-2 py-1 bg-blue-50 rounded-full",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                className: "text-blue-600 text-xs font-medium",
                children: "\u63A8\u8350"
              })
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "flex items-center gap-2",
            children: [showPrice && option.price && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "font-semibold ".concat(isSelected ? 'text-red-600' : isDisabled ? 'text-gray-400' : 'text-gray-600'),
              children: formatPrice(option.price)
            }), isSelected && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
              className: "w-5 h-5 bg-red-500 rounded-full flex items-center justify-center",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                className: "text-white text-xs",
                children: "\u2713"
              })
            })]
          })]
        }, option.id);
      })
    })]
  });
}

/***/ }),

/***/ "./src/components/ui/DropdownModal.tsx":
/*!*********************************************!*\
  !*** ./src/components/ui/DropdownModal.tsx ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DropdownModal": function() { return /* binding */ DropdownModal; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _BottomSheet__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BottomSheet */ "./src/components/ui/BottomSheet.tsx");
/* harmony import */ var _Button__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Button */ "./src/components/ui/Button.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);






function DropdownModal(_ref) {
  var visible = _ref.visible,
    _ref$title = _ref.title,
    title = _ref$title === void 0 ? '选择' : _ref$title,
    subtitle = _ref.subtitle,
    options = _ref.options,
    selectedId = _ref.selectedId,
    onSelect = _ref.onSelect,
    onClose = _ref.onClose,
    _ref$showQuantity = _ref.showQuantity,
    showQuantity = _ref$showQuantity === void 0 ? false : _ref$showQuantity,
    _ref$showBlessing = _ref.showBlessing,
    showBlessing = _ref$showBlessing === void 0 ? false : _ref$showBlessing,
    _ref$placeholder = _ref.placeholder,
    placeholder = _ref$placeholder === void 0 ? '请选择' : _ref$placeholder,
    _ref$formatPrice = _ref.formatPrice,
    formatPrice = _ref$formatPrice === void 0 ? function (price) {
      return "\xA5".concat(price);
    } : _ref$formatPrice,
    productImage = _ref.productImage;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(1),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState, 2),
    quantity = _useState2[0],
    setQuantity = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(''),
    _useState4 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState3, 2),
    blessing = _useState4[0],
    setBlessing = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState6 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState5, 2),
    selectedOption = _useState6[0],
    setSelectedOption = _useState6[1];
  var selectedOptionData = options.find(function (option) {
    return option.id === selectedId;
  });
  var handleOptionSelect = function handleOptionSelect(option) {
    setSelectedOption(option);
    // 更新selectedId以便正确显示选中状态
    // 不立即调用onSelect，让用户确认后再调用
  };
  var handleConfirm = function handleConfirm() {
    if (selectedOption) {
      onSelect(selectedOption, quantity, blessing);
    }
    onClose();
  };

  // 自定义关闭处理，只在点击遮罩层时关闭
  var handleCustomClose = function handleCustomClose() {
    // 只在点击遮罩层时关闭，不处理内部元素的点击
    onClose();
  };
  var increaseQuantity = function increaseQuantity() {
    if (quantity < 50) {
      setQuantity(function (prev) {
        return prev + 1;
      });
    }
  };
  var decreaseQuantity = function decreaseQuantity() {
    if (quantity > 1) {
      setQuantity(function (prev) {
        return prev - 1;
      });
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_BottomSheet__WEBPACK_IMPORTED_MODULE_1__.CommonBottomSheet, {
    visible: visible,
    onClose: handleCustomClose,
    maskClosable: true,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      onClick: function onClick(e) {
        return e.stopPropagation();
      },
      onTouchMove: function onTouchMove(e) {
        return e.stopPropagation();
      },
      onTouchStart: function onTouchStart(e) {
        return e.stopPropagation();
      },
      onTouchEnd: function onTouchEnd(e) {
        return e.stopPropagation();
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "flex items-center justify-between mb-6 px-4",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex items-center gap-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
            className: "relative",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
              className: "w-12 h-12 rounded-xl overflow-hidden shadow-md border border-gray-100",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Image, {
                src: productImage || (selectedOptionData === null || selectedOptionData === void 0 ? void 0 : selectedOptionData.imageUrl) || 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/perfume-bottle.jpg',
                className: "w-full h-full object-cover",
                mode: "aspectFill"
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
              className: "absolute -top-0d5 -right-0d5 w-4 h-4 bg-gray-800 rounded-full flex items-center justify-center",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                className: "text-white text-xs",
                children: "\u2922"
              })
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
            className: "flex flex-col",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
              className: "text-2xl font-bold text-green-600",
              children: selectedOptionData !== null && selectedOptionData !== void 0 && selectedOptionData.price ? formatPrice(selectedOptionData.price) : '¥498'
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
              className: "text-xs text-gray-500",
              children: subtitle || '请选择规格'
            })]
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 activecbg-gray-200",
          onClick: function onClick(e) {
            e.stopPropagation();
            onClose();
          },
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
            className: "text-gray-600 text-lg",
            children: "\xD7"
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "mb-6 px-4",
        onClick: function onClick(e) {
          return e.stopPropagation();
        },
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
          className: "text-base font-semibold text-gray-900 mb-3",
          children: "\u9999\u578B"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex flex-wrap gap-2",
          children: options.map(function (option) {
            var isSelected = selectedId === option.id;
            return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
              className: "px-4 py-2 rounded-lg transition-all duration-200 ".concat(isSelected ? 'bg-green-50' : 'bg-gray-50 activecbg-gray-100'),
              onClick: function onClick(e) {
                e.stopPropagation();
                handleOptionSelect(option);
              },
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                className: "font-semibold text-sm ".concat(isSelected ? 'text-green-700' : 'text-gray-900'),
                children: option.label
              })
            }, option.id);
          })
        })]
      }), showQuantity && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "mb-6 px-4",
        onClick: function onClick(e) {
          return e.stopPropagation();
        },
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex items-center justify-between mb-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
            className: "text-base font-semibold text-gray-900",
            children: "\u6570\u91CF"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
            className: "flex items-center justify-center",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
              className: "flex items-center bg-gray-50 rounded-lg overflow-hidden border border-gray-200",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                className: "w-8 h-8 flex items-center justify-center transition-colors ".concat(quantity > 1 ? 'bg-white text-gray-700 activecbg-gray-100' : 'bg-gray-100 text-gray-400'),
                onClick: function onClick(e) {
                  e.stopPropagation();
                  if (quantity > 1) {
                    decreaseQuantity();
                  }
                },
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                  className: "text-base font-bold",
                  children: "\u2212"
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                className: "w-12 h-8 flex items-center justify-center bg-white border-l border-r border-gray-200",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                  className: "text-base font-bold text-gray-900",
                  children: quantity
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                className: "w-8 h-8 flex items-center justify-center transition-colors ".concat(quantity < 50 ? 'bg-white text-gray-700 activecbg-gray-100' : 'bg-gray-100 text-gray-400'),
                onClick: function onClick(e) {
                  e.stopPropagation();
                  if (quantity < 50) {
                    increaseQuantity();
                  }
                },
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                  className: "text-base font-bold",
                  children: "+"
                })
              })]
            })
          })]
        })
      }), showBlessing && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "mb-6 px-4",
        onClick: function onClick(e) {
          return e.stopPropagation();
        },
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex items-center justify-between mb-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
            className: "text-base font-semibold text-gray-900",
            children: "@\u795D\u798F\u8BED"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
            className: "text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded",
            children: "\u8BF7\u586B\u5199\u7559\u8A00"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Input, {
          className: "w-full text-sm px-4 py-3 border border-gray-200 rounded-lg bg-white focuscborder-green-500 transition-colors",
          placeholder: "\u8BF7\u8F93\u5165\u795D\u798F\u8BED\uFF08\u53EF\u9009\uFF09",
          value: blessing,
          onInput: function onInput(e) {
            return setBlessing(e.detail.value);
          },
          maxlength: 50,
          onClick: function onClick(e) {
            return e.stopPropagation();
          }
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "pb-4 px-4",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_Button__WEBPACK_IMPORTED_MODULE_2__.Button, {
          onClick: handleConfirm,
          variant: "primary",
          size: "lg",
          className: "w-full bg-green-500 hovercbg-green-600 text-white font-semibold text-base py-3 rounded-xl",
          disabled: !selectedOption && !selectedId,
          children: "\u4E0B\u4E00\u6B65"
        })
      })]
    })
  });
}

/***/ }),

/***/ "./src/components/ui/EmptyState.tsx":
/*!******************************************!*\
  !*** ./src/components/ui/EmptyState.tsx ***!
  \******************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EmptyState": function() { return /* binding */ EmptyState; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);



function EmptyState(_ref) {
  var _ref$icon = _ref.icon,
    icon = _ref$icon === void 0 ? '📦' : _ref$icon,
    title = _ref.title,
    description = _ref.description,
    actionText = _ref.actionText,
    actionUrl = _ref.actionUrl,
    onAction = _ref.onAction,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className;
  var handleAction = function handleAction() {
    if (onAction) {
      onAction();
    } else if (actionUrl) {
      (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.navigateTo)({
        url: actionUrl
      });
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
    className: "text-center  px-10 py-16 ".concat(className),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Image, {
      src: icon,
      className: "w-full",
      mode: "widthFix"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
      className: "text-black block text-lg font-bold mb-2",
      children: title
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
      className: "text-gray-500  text-sm mb-6",
      children: description
    }), actionText && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold rounded-lg cursor-pointer hovercfrom-blue-700 hovercto-indigo-700 transition-all duration-200 text-center activecscale-95 shadow-md",
      onClick: handleAction,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
        className: "text-white text-sm font-bold",
        children: actionText
      })
    })]
  });
}

/***/ }),

/***/ "./src/components/ui/Indicator.tsx":
/*!*****************************************!*\
  !*** ./src/components/ui/Indicator.tsx ***!
  \*****************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export Indicator */
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);


function Indicator(_ref) {
  var total = _ref.total,
    current = _ref.current,
    _onClick = _ref.onClick,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
    className: "flex justify-center gap-2 ".concat(className),
    children: Array.from({
      length: total
    }).map(function (_, index) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
        className: "w-2 h-2 rounded-full cursor-pointer transition-all duration-300 ".concat(index === current ? 'bg-accent-neon shadow-neon scale-110' : 'bg-whites30 hovercbg-whites50'),
        onClick: function onClick() {
          return _onClick === null || _onClick === void 0 ? void 0 : _onClick(index);
        }
      }, index);
    })
  });
}

/***/ }),

/***/ "./src/components/ui/Input.tsx":
/*!*************************************!*\
  !*** ./src/components/ui/Input.tsx ***!
  \*************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Input": function() { return /* binding */ Input; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);


var _excluded = ["variant", "size", "label", "error", "leftIcon", "rightIcon", "fullWidth", "className", "placeholder", "disabled"];


function Input(_ref) {
  var _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'underline' : _ref$variant,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'md' : _ref$size,
    label = _ref.label,
    error = _ref.error,
    leftIcon = _ref.leftIcon,
    rightIcon = _ref.rightIcon,
    _ref$fullWidth = _ref.fullWidth,
    fullWidth = _ref$fullWidth === void 0 ? true : _ref$fullWidth,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    _ref$placeholder = _ref.placeholder,
    placeholder = _ref$placeholder === void 0 ? '' : _ref$placeholder,
    disabled = _ref.disabled,
    props = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_1__["default"])(_ref, _excluded);
  var variantClasses = {
    minimal: 'bg-transparent border-none text-gray-900',
    underline: 'bg-transparent border-b border-gray-200 text-gray-900 focuscborder-gray-400',
    filled: 'bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focuscborder-gray-400',
    outlined: 'bg-white border border-gray-300 rounded-lg text-gray-900 focuscborder-gray-500'
  };
  var sizeClasses = {
    sm: 'py-2 text-sm',
    md: 'py-3 text-base',
    lg: 'py-4 text-lg'
  };
  var baseClasses = 'w-full  transition-colors duration-200 outline-none';
  var disabledClasses = 'opacity-50 cursor-not-allowed';
  var inputClasses = [baseClasses, variantClasses[variant], sizeClasses[size], disabled ? disabledClasses : '', leftIcon ? 'pl-10' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
    className: fullWidth ? 'w-full' : '',
    children: [label && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "mb-2",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
        className: "text-gray-500 text-sm",
        children: label
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "relative bg-bg-secondary px-4 rounded-full",
      children: [leftIcon && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        className: "absolute left-0 top-1s2 transform -translate-y-1s2 z-10",
        children: leftIcon
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Input, (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__["default"])({
        className: inputClasses,
        placeholder: placeholder,
        placeholderClass: "text-gray-400",
        disabled: disabled
      }, props))]
    }), error && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "mt-1",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
        className: "text-xs text-red-500",
        children: error
      })
    })]
  });
}

/***/ }),

/***/ "./src/components/ui/Loading.tsx":
/*!***************************************!*\
  !*** ./src/components/ui/Loading.tsx ***!
  \***************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export Loading */
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _Typography__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Typography */ "./src/components/ui/Typography.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);


var _excluded = ["type", "size", "variant", "text", "fullScreen", "overlay", "className"];



function Loading(_ref) {
  var _ref$type = _ref.type,
    type = _ref$type === void 0 ? 'neon-ring' : _ref$type,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'md' : _ref$size,
    _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'neon' : _ref$variant,
    text = _ref.text,
    _ref$fullScreen = _ref.fullScreen,
    fullScreen = _ref$fullScreen === void 0 ? false : _ref$fullScreen,
    _ref$overlay = _ref.overlay,
    overlay = _ref$overlay === void 0 ? false : _ref$overlay,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    props = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_ref, _excluded);
  var sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  };
  var variantClasses = {
    default: 'border-gray-400',
    neon: 'border-accent-neon',
    pink: 'border-accent-pink',
    green: 'border-accent-green'
  };
  var textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  };
  var renderLoader = function renderLoader() {
    var baseClasses = sizeClasses[size];
    switch (type) {
      case 'spinner':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "".concat(baseClasses, " border-2 border-t-transparent rounded-full animate-spin ").concat(variantClasses[variant])
        });
      case 'dots':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "flex gap-1",
          children: [0, 1, 2].map(function (i) {
            return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
              className: "w-2 h-2 rounded-full animate-bounce ".concat(variant === 'neon' ? 'bg-accent-neon shadow-neon' : variant === 'pink' ? 'bg-accent-pink shadow-pink' : variant === 'green' ? 'bg-accent-green shadow-green' : 'bg-gray-400'),
              style: {
                animationDelay: "".concat(i * 0.1, "s")
              }
            }, i);
          })
        });
      case 'pulse':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "".concat(baseClasses, " rounded-full animate-pulse ").concat(variant === 'neon' ? 'bg-accent-neon shadow-neon' : variant === 'pink' ? 'bg-accent-pink shadow-pink' : variant === 'green' ? 'bg-accent-green shadow-green' : 'bg-gray-400')
        });
      case 'bars':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "flex gap-1 items-end",
          children: [0, 1, 2, 3].map(function (i) {
            return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
              className: "w-1 animate-bounce ".concat(variant === 'neon' ? 'bg-accent-neon shadow-neon' : variant === 'pink' ? 'bg-accent-pink shadow-pink' : variant === 'green' ? 'bg-accent-green shadow-green' : 'bg-gray-400'),
              style: {
                height: "".concat(12 + i * 4, "px"),
                animationDelay: "".concat(i * 0.1, "s")
              }
            }, i);
          })
        });
      case 'neon-ring':
      default:
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "relative",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "".concat(baseClasses, " border-2 border-transparent rounded-full"),
            style: {
              borderImage: "conic-gradient(from 0deg, transparent, ".concat(variant === 'neon' ? '#00ffff' : variant === 'pink' ? '#ff00ff' : variant === 'green' ? '#00ff00' : '#999', ") 1"),
              animation: 'spin 1s linear infinite'
            }
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "".concat(baseClasses, " absolute inset-0 border-2 border-transparent rounded-full opacity-50"),
            style: {
              borderImage: "conic-gradient(from 180deg, transparent, ".concat(variant === 'neon' ? '#00ffff' : variant === 'pink' ? '#ff00ff' : variant === 'green' ? '#00ff00' : '#999', ") 1"),
              animation: 'spin 1.5s linear infinite reverse'
            }
          })]
        });
    }
  };
  var content = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({
    className: "flex flex-col items-center justify-center gap-4 ".concat(className)
  }, props), {}, {
    children: [renderLoader(), text && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Typography__WEBPACK_IMPORTED_MODULE_0__.Typography, {
      variant: "body2",
      color: variant === 'default' ? 'secondary' : variant,
      glow: variant !== 'default',
      className: "".concat(textSizeClasses[size], " font-medium"),
      children: text
    })]
  }));
  if (fullScreen) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "fixed inset-0 z-highest flex items-center justify-center bg-blacks80 backdrop-blur-sm",
      children: content
    });
  }
  if (overlay) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "absolute inset-0 z-high flex items-center justify-center bg-blacks50 backdrop-blur-sm",
      children: content
    });
  }
  return content;
}

/***/ }),

/***/ "./src/components/ui/MessageItem.tsx":
/*!*******************************************!*\
  !*** ./src/components/ui/MessageItem.tsx ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MessageItem": function() { return /* binding */ MessageItem; },
/* harmony export */   "MessageOptions": function() { return /* binding */ MessageOptions; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../assets */ "./src/assets/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);



function MessageItem(_ref) {
  var message = _ref.message,
    currentQuestion = _ref.currentQuestion,
    isTyping = _ref.isTyping;
  if (message.type === 'ai') {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "flex items-start gap-3 pr-12",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        className: "w-10 h-10 border border-black rounded-full flex items-center justify-center flex-shrink-0 shadow-blue",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Image, {
          src: _assets__WEBPACK_IMPORTED_MODULE_0__.ipIcon,
          className: "w-10 h-10",
          mode: "aspectFit"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        className: "flex-shrink-0",
        children: message.isTyping ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
          className: "bg-white p-4 shadow-gray border border-black ",
          style: {
            borderRadius: '25px'
          },
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
            className: "flex items-center gap-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
              className: "flex space-x-1",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
                className: "w-2 h-2 bg-accent-blue rounded-full animate-bounce"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
                className: "w-2 h-2 bg-accent-blue rounded-full animate-bounce",
                style: {
                  animationDelay: '0.1s'
                }
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
                className: "w-2 h-2 bg-accent-blue rounded-full animate-bounce",
                style: {
                  animationDelay: '0.2s'
                }
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
              className: "text-sm",
              children: "AI\u8C03\u9999\u5E08\u6B63\u5728\u5206\u6790\u4E2D..."
            })]
          })
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
          className: "bg-white p-4 shadow-gray border border-black rounded-4xl",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
            className: "text-sm leading-relaxed",
            children: message.content
          })
        })
      })]
    });
  }
  if (message.type === 'user') {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "flex items-start gap-3 flex-row-reverse pl-12",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        className: "flex-shrink-0",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
          className: "bg-primary text-white p-4 shadow-sm rounded-l-2xl",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
            className: "text-sm leading-relaxed text-black",
            children: message.content
          })
        })
      })
    });
  }
  return null;
}

// 选择按钮组件
function MessageOptions(_ref2) {
  var currentQuestion = _ref2.currentQuestion,
    isTyping = _ref2.isTyping,
    onOptionSelect = _ref2.onOptionSelect;
  if (!currentQuestion || isTyping || !currentQuestion.options || currentQuestion.options.length === 0) return null;

  // 为选项生成颜色配置
  var getOptionColor = function getOptionColor(index) {
    var colors = ['bg-_h77DEE0_ text-black ', 'bg-_h000000_ text-white ', 'bg-_hF971B5_ text-white ', 'bg-_hEFF3FF_ text-black ', 'bg-orange-100 text-orange-700 border-orange-200', 'bg-yellow-100 text-yellow-700 border-yellow-200'];
    return colors[index % colors.length];
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
    className: "flex flex-row items-center",
    children: currentQuestion.options.map(function (option, index) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        className: "".concat(getOptionColor(index), " px-3  text-left  py-2 text-xs rounded-2xl font-medium shadow-md hovercshadow-lg transition-all duration-300 relative z-10"),
        style: {
          borderRadius: '20px',
          marginLeft: index > 0 ? '-8px' : '0px',
          zIndex: index + 1
        },
        onClick: function onClick() {
          return onOptionSelect === null || onOptionSelect === void 0 ? void 0 : onOptionSelect(option);
        },
        children: option
      }, index);
    })
  });
}

/***/ }),

/***/ "./src/components/ui/Modal.tsx":
/*!*************************************!*\
  !*** ./src/components/ui/Modal.tsx ***!
  \*************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export Modal */
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _Card__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Card */ "./src/components/ui/Card.tsx");
/* harmony import */ var _Typography__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Typography */ "./src/components/ui/Typography.tsx");
/* harmony import */ var _Button__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Button */ "./src/components/ui/Button.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);


var _excluded = ["visible", "title", "onClose", "onConfirm", "onCancel", "confirmText", "cancelText", "variant", "size", "showCloseButton", "maskClosable", "children", "className"];





function Modal(_ref) {
  var visible = _ref.visible,
    title = _ref.title,
    onClose = _ref.onClose,
    onConfirm = _ref.onConfirm,
    onCancel = _ref.onCancel,
    _ref$confirmText = _ref.confirmText,
    confirmText = _ref$confirmText === void 0 ? '确认' : _ref$confirmText,
    _ref$cancelText = _ref.cancelText,
    cancelText = _ref$cancelText === void 0 ? '取消' : _ref$cancelText,
    _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'glass' : _ref$variant,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'md' : _ref$size,
    _ref$showCloseButton = _ref.showCloseButton,
    showCloseButton = _ref$showCloseButton === void 0 ? true : _ref$showCloseButton,
    _ref$maskClosable = _ref.maskClosable,
    maskClosable = _ref$maskClosable === void 0 ? true : _ref$maskClosable,
    children = _ref.children,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    props = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_ref, _excluded);
  if (!visible) return null;
  var sizeClasses = {
    sm: 'max-w-xs',
    md: 'max-w-sm',
    lg: 'max-w-md'
  };
  var handleMaskClick = function handleMaskClick() {
    if (maskClosable && onClose) {
      onClose();
    }
  };
  var handleModalClick = function handleModalClick(e) {
    e.stopPropagation();
  };
  var handleCancel = function handleCancel() {
    onCancel === null || onCancel === void 0 || onCancel();
    onClose === null || onClose === void 0 || onClose();
  };
  var handleConfirm = function handleConfirm() {
    onConfirm === null || onConfirm === void 0 || onConfirm();
    onClose === null || onClose === void 0 || onClose();
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_6__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_6__["default"])({
    className: "fixed inset-0 z-highest flex items-center justify-center p-5 bg-blacks80 backdrop-blur-sm",
    onClick: handleMaskClick
  }, props), {}, {
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "w-full ".concat(sizeClasses[size], " transform transition-all duration-300 ").concat(className),
      onClick: handleModalClick,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_Card__WEBPACK_IMPORTED_MODULE_0__.Card, {
        variant: variant,
        padding: "lg",
        className: "relative",
        children: [showCloseButton && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-glass-bg hovercbg-glass-bg-light cursor-pointer transition-colors duration-200",
          onClick: onClose,
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_Typography__WEBPACK_IMPORTED_MODULE_1__.Typography, {
            variant: "body1",
            color: "secondary",
            children: "\u2715"
          })
        }), title && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "mb-6",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_Typography__WEBPACK_IMPORTED_MODULE_1__.Typography, {
            variant: "h3",
            color: "neon",
            glow: true,
            className: "text-center",
            children: title
          })
        }), children && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "mb-6",
          children: children
        }), (onConfirm || onCancel) && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex gap-3",
          children: [onCancel && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_Button__WEBPACK_IMPORTED_MODULE_2__.Button, {
            variant: "outline",
            size: "md",
            fullWidth: true,
            onClick: handleCancel,
            children: cancelText
          }), onConfirm && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_Button__WEBPACK_IMPORTED_MODULE_2__.Button, {
            variant: "primary",
            size: "md",
            fullWidth: true,
            onClick: handleConfirm,
            children: confirmText
          })]
        })]
      })
    })
  }));
}

/***/ }),

/***/ "./src/components/ui/NavigationBar.tsx":
/*!*********************************************!*\
  !*** ./src/components/ui/NavigationBar.tsx ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export NavigationBar */
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _Typography__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Typography */ "./src/components/ui/Typography.tsx");
/* harmony import */ var _Button__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Button */ "./src/components/ui/Button.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);
/* provided dependency */ var window = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime")["window"];


var _excluded = ["title", "showBack", "onBack", "leftContent", "rightContent", "variant", "backgroundColor", "textColor", "glow", "fixed", "bordered", "height", "className"];




function NavigationBar(_ref) {
  var title = _ref.title,
    _ref$showBack = _ref.showBack,
    showBack = _ref$showBack === void 0 ? true : _ref$showBack,
    onBack = _ref.onBack,
    leftContent = _ref.leftContent,
    rightContent = _ref.rightContent,
    _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'glass' : _ref$variant,
    backgroundColor = _ref.backgroundColor,
    _ref$textColor = _ref.textColor,
    textColor = _ref$textColor === void 0 ? 'primary' : _ref$textColor,
    _ref$glow = _ref.glow,
    glow = _ref$glow === void 0 ? false : _ref$glow,
    _ref$fixed = _ref.fixed,
    fixed = _ref$fixed === void 0 ? false : _ref$fixed,
    _ref$bordered = _ref.bordered,
    bordered = _ref$bordered === void 0 ? true : _ref$bordered,
    _ref$height = _ref.height,
    height = _ref$height === void 0 ? 'md' : _ref$height,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    props = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_ref, _excluded);
  var heightClasses = {
    sm: 'h-12',
    md: 'h-14',
    lg: 'h-16'
  };
  var variantClasses = {
    default: 'bg-bg-primary',
    glass: 'bg-glass-bg backdrop-blur-glass-strong',
    neon: 'bg-glass-bg backdrop-blur-glass-strong border-accent-neon/20',
    transparent: 'bg-transparent'
  };
  var baseClasses = ['flex items-center justify-between px-4 w-full', heightClasses[height], variantClasses[variant], bordered && variant !== 'transparent' ? 'border-b border-glass-border' : '', fixed ? 'fixed top-0 left-0 right-0 z-nav' : '', backgroundColor || '', className].filter(Boolean).join(' ');
  var handleBack = function handleBack() {
    if (onBack) {
      onBack();
    } else {
      // 默认返回行为
      if (typeof window !== 'undefined' && window.history.length > 1) {
        window.history.back();
      }
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])({
    className: baseClasses
  }, props), {}, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "flex items-center flex-shrink-0",
      children: leftContent ? leftContent : showBack ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Button__WEBPACK_IMPORTED_MODULE_1__.Button, {
        variant: "ghost",
        size: "sm",
        onClick: handleBack,
        className: "p-2",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Typography__WEBPACK_IMPORTED_MODULE_0__.Typography, {
          variant: "body1",
          color: textColor,
          glow: glow,
          className: "font-bold",
          children: "\u2190 \u8FD4\u56DE"
        })
      }) : null
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "flex-1 flex items-center justify-center px-4",
      children: title && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Typography__WEBPACK_IMPORTED_MODULE_0__.Typography, {
        variant: "h4",
        color: textColor,
        glow: glow,
        className: "font-bold truncate",
        children: title
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "flex items-center flex-shrink-0",
      children: rightContent
    })]
  }));
}

/***/ }),

/***/ "./src/components/ui/OnboardingOverlay.tsx":
/*!*************************************************!*\
  !*** ./src/components/ui/OnboardingOverlay.tsx ***!
  \*************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ OnboardingOverlay; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);





function OnboardingOverlay(_ref) {
  var visible = _ref.visible,
    backgroundImage = _ref.backgroundImage,
    mainImage = _ref.mainImage,
    _ref$duration = _ref.duration,
    duration = _ref$duration === void 0 ? 3000 : _ref$duration,
    _ref$animationDuratio = _ref.animationDuration,
    animationDuration = _ref$animationDuratio === void 0 ? 1000 : _ref$animationDuratio,
    onComplete = _ref.onComplete,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    _ref$backgroundStyle = _ref.backgroundStyle,
    backgroundStyle = _ref$backgroundStyle === void 0 ? {} : _ref$backgroundStyle,
    _ref$mainImageStyle = _ref.mainImageStyle,
    mainImageStyle = _ref$mainImageStyle === void 0 ? {} : _ref$mainImageStyle;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState, 2),
    isVisible = _useState2[0],
    setIsVisible = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState4 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState3, 2),
    overlayVisible = _useState4[0],
    setOverlayVisible = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState6 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState5, 2),
    imageVisible = _useState6[0],
    setImageVisible = _useState6[1];
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    if (visible) {
      // 开始显示onboarding
      setIsVisible(true);
      setOverlayVisible(true);

      // 延迟显示图片，让放大动画更明显
      var imageTimer = setTimeout(function () {
        setImageVisible(true);
      }, 300);

      // 设置退出动画
      var exitTimer = setTimeout(function () {
        setOverlayVisible(false);
        setImageVisible(false);
      }, duration - animationDuration);

      // 完全隐藏
      var hideTimer = setTimeout(function () {
        setIsVisible(false);
        onComplete === null || onComplete === void 0 || onComplete();
      }, duration);
      return function () {
        clearTimeout(imageTimer);
        clearTimeout(exitTimer);
        clearTimeout(hideTimer);
      };
    } else {
      setIsVisible(false);
      setOverlayVisible(false);
      setImageVisible(false);
    }
  }, [visible, duration, animationDuration, onComplete]);
  if (!isVisible) {
    return null;
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    style: {
      zIndex: 1000,
      opacity: overlayVisible ? 1 : 0,
      transition: "opacity ".concat(animationDuration, "ms ease-out")
    },
    className: "fixed top-0 left-0 right-0 w-screen h-screen flex items-center justify-center bg-white ".concat(className),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "w-full relative",
      children: [backgroundImage && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Image, {
        src: backgroundImage,
        style: (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({
          zIndex: 99,
          opacity: overlayVisible ? 0.3 : 0,
          transition: "opacity ".concat(animationDuration, "ms ease-out")
        }, backgroundStyle),
        className: "w-full absolute top-0 left-0",
        mode: "widthFix"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "relative mx-4 rounded-2xl overflow-hidden",
        style: {
          zIndex: 100,
          opacity: imageVisible ? 1 : 0,
          transform: imageVisible ? 'scale(1) translateY(0)' : 'scale(0.4) translateY(50px)',
          transition: "opacity ".concat(animationDuration, "ms ease-out, transform ").concat(animationDuration * 2, "ms cubic-bezier(0.34, 1.56, 0.64, 1)"),
          backgroundColor: 'white'
        },
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Image, {
          src: mainImage,
          className: "w-full",
          mode: "widthFix",
          style: (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, mainImageStyle)
        })
      })]
    })
  });
}

/***/ }),

/***/ "./src/components/ui/PerfumeLoadingOverlay.tsx":
/*!*****************************************************!*\
  !*** ./src/components/ui/PerfumeLoadingOverlay.tsx ***!
  \*****************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ PerfumeLoadingOverlay; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);


function PerfumeLoadingOverlay(_ref) {
  var visible = _ref.visible,
    _ref$title = _ref.title,
    title = _ref$title === void 0 ? '正在为你调配专属香氛' : _ref$title,
    _ref$description = _ref.description,
    description = _ref$description === void 0 ? '基于你的偏好和个性，AI正在精心调配一款独特的香氛配方，这需要一点时间...' : _ref$description,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    _ref$backgroundStyle = _ref.backgroundStyle,
    backgroundStyle = _ref$backgroundStyle === void 0 ? {} : _ref$backgroundStyle,
    _ref$contentStyle = _ref.contentStyle,
    contentStyle = _ref$contentStyle === void 0 ? {} : _ref$contentStyle;
  if (!visible) {
    return null;
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
    className: "fixed inset-0 z-_9999_ bg-white flex flex-col items-center justify-center ".concat(className),
    style: backgroundStyle,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
      className: "absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-amber-50"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
      className: "relative z-10 flex flex-col items-center justify-center px-8",
      style: contentStyle,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
        className: "relative mb-8",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
          className: "w-24 h-24 border-4 border-purple-200 border-t-purple-500 rounded-full animate-spin"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
          className: "absolute inset-2 w-20 h-20 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin",
          style: {
            animationDirection: 'reverse',
            animationDuration: '1.5s'
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
          className: "absolute inset-4 w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
            className: "text-white text-2xl",
            children: "\uD83C\uDF38"
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
        className: "text-2xl font-bold text-gray-800 mb-4 text-center",
        children: title
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
        className: "text-gray-600 text-center leading-relaxed mb-8 max-w-sm",
        children: description
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
        className: "flex flex-col items-center space-y-3",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
          className: "flex items-center space-x-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
            className: "w-2 h-2 bg-purple-400 rounded-full animate-pulse"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
            className: "text-sm text-gray-500",
            children: "\u5206\u6790\u4F60\u7684\u9999\u6C1B\u504F\u597D"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
          className: "flex items-center space-x-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
            className: "w-2 h-2 bg-pink-400 rounded-full animate-pulse",
            style: {
              animationDelay: '0.5s'
            }
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
            className: "text-sm text-gray-500",
            children: "\u5339\u914D\u6700\u9002\u5408\u7684\u9999\u8C03"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
          className: "flex items-center space-x-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
            className: "w-2 h-2 bg-amber-400 rounded-full animate-pulse",
            style: {
              animationDelay: '1s'
            }
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
            className: "text-sm text-gray-500",
            children: "\u751F\u6210\u4E13\u5C5E\u914D\u65B9"
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
        className: "absolute top-10 left-10 w-8 h-8 bg-purple-200s30 rounded-full animate-float"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
        className: "absolute top-20 right-16 w-6 h-6 bg-pink-200s40 rounded-full animate-float",
        style: {
          animationDelay: '1s'
        }
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
        className: "absolute bottom-20 left-16 w-4 h-4 bg-amber-200s50 rounded-full animate-float",
        style: {
          animationDelay: '2s'
        }
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
        className: "absolute bottom-10 right-10 w-10 h-10 bg-purple-100s60 rounded-full animate-float",
        style: {
          animationDelay: '0.5s'
        }
      })]
    })]
  });
}

/***/ }),

/***/ "./src/components/ui/Progress.tsx":
/*!****************************************!*\
  !*** ./src/components/ui/Progress.tsx ***!
  \****************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony exports Progress, CircularProgress */
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);



function Progress(_ref) {
  var _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'linear' : _ref$variant,
    progress = _ref.progress,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'md' : _ref$size,
    _ref$color = _ref.color,
    color = _ref$color === void 0 ? 'primary' : _ref$color,
    _ref$showText = _ref.showText,
    showText = _ref$showText === void 0 ? false : _ref$showText,
    thickness = _ref.thickness,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className;
  if (variant === 'circular') {
    var sizeMap = {
      sm: 60,
      md: 80,
      lg: 100
    };
    var strokeMap = {
      sm: 4,
      md: 6,
      lg: 8
    };
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(CircularProgress, {
      percentage: progress,
      size: sizeMap[size],
      strokeWidth: thickness || strokeMap[size],
      color: getColorValue(color),
      showText: showText,
      className: className
    });
  }

  // 线性进度条的原有实现...
  var sizeClasses = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3'
  };
  var colorClasses = {
    primary: 'bg-accent-blue',
    secondary: 'bg-gray-400',
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    error: 'bg-red-500',
    neon: 'bg-accent-neon'
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
    className: "w-full bg-gray-200 rounded-full overflow-hidden ".concat(className),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "".concat(sizeClasses[size], " ").concat(colorClasses[color], " transition-all duration-300 ease-out rounded-full"),
      style: {
        width: "".concat(Math.min(Math.max(progress, 0), 100), "%")
      }
    }), showText && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
      className: "text-xs text-center mt-1 text-gray-600",
      children: [Math.round(progress), "%"]
    })]
  });
}
function CircularProgress(_ref2) {
  var percentage = _ref2.percentage,
    _ref2$size = _ref2.size,
    size = _ref2$size === void 0 ? 80 : _ref2$size,
    _ref2$strokeWidth = _ref2.strokeWidth,
    strokeWidth = _ref2$strokeWidth === void 0 ? 6 : _ref2$strokeWidth,
    _ref2$color = _ref2.color,
    color = _ref2$color === void 0 ? '#2A61FC' : _ref2$color,
    _ref2$backgroundColor = _ref2.backgroundColor,
    backgroundColor = _ref2$backgroundColor === void 0 ? '#E5E7EB' : _ref2$backgroundColor,
    _ref2$showText = _ref2.showText,
    showText = _ref2$showText === void 0 ? true : _ref2$showText,
    _ref2$textColor = _ref2.textColor,
    textColor = _ref2$textColor === void 0 ? '#374151' : _ref2$textColor,
    _ref2$className = _ref2.className,
    className = _ref2$className === void 0 ? '' : _ref2$className;
  // 计算圆的参数
  var radius = (size - strokeWidth) / 2;
  var circumference = 2 * Math.PI * radius;
  var strokeDasharray = circumference;
  var strokeDashoffset = circumference - percentage / 100 * circumference;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
    className: "relative ".concat(className),
    style: {
      width: size,
      height: size
    },
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("svg", {
      width: size,
      height: size,
      className: "transform -rotate-90",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("circle", {
        cx: size / 2,
        cy: size / 2,
        r: radius,
        stroke: backgroundColor,
        strokeWidth: strokeWidth,
        fill: "none"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("circle", {
        cx: size / 2,
        cy: size / 2,
        r: radius,
        stroke: color,
        strokeWidth: strokeWidth,
        fill: "none",
        strokeLinecap: "round",
        strokeDasharray: strokeDasharray,
        strokeDashoffset: strokeDashoffset,
        style: {
          transition: 'stroke-dashoffset 0.6s ease-in-out'
        }
      })]
    }), showText && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "absolute inset-0 flex items-center justify-center",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
        className: "font-semibold",
        style: {
          color: textColor,
          fontSize: size > 60 ? '14px' : '12px'
        },
        children: [Math.round(percentage), "%"]
      })
    })]
  });
}

// 辅助函数：获取颜色值
function getColorValue(color) {
  var colorMap = {
    primary: '#2A61FC',
    secondary: '#6B7280',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    neon: '#00FFFF'
  };
  return colorMap[color] || colorMap.primary;
}

/***/ }),

/***/ "./src/components/ui/SearchBox.tsx":
/*!*****************************************!*\
  !*** ./src/components/ui/SearchBox.tsx ***!
  \*****************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SearchBox": function() { return /* binding */ SearchBox; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _actions_util__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/actions/util */ "./src/actions/util.ts");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);


var _excluded = ["value", "onInput", "placeholder", "placeholderClass", "icon", "className", "inputClassName", "showPadding"];





var SearchBox = function SearchBox(_ref) {
  var _ref$value = _ref.value,
    value = _ref$value === void 0 ? '' : _ref$value,
    onInput = _ref.onInput,
    _ref$placeholder = _ref.placeholder,
    placeholder = _ref$placeholder === void 0 ? '搜索...' : _ref$placeholder,
    _ref$placeholderClass = _ref.placeholderClass,
    placeholderClass = _ref$placeholderClass === void 0 ? 'text-gray-400' : _ref$placeholderClass,
    _ref$icon = _ref.icon,
    icon = _ref$icon === void 0 ? _assets__WEBPACK_IMPORTED_MODULE_2__.search : _ref$icon,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    _ref$inputClassName = _ref.inputClassName,
    inputClassName = _ref$inputClassName === void 0 ? '' : _ref$inputClassName,
    _ref$showPadding = _ref.showPadding,
    showPadding = _ref$showPadding === void 0 ? true : _ref$showPadding,
    props = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_ref, _excluded);
  var containerClass = showPadding ? 'px-4 pt-4 pb-3' : '';
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
    className: (0,_actions_util__WEBPACK_IMPORTED_MODULE_1__.cn)(containerClass, className),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "bg-white rounded-full shadow-sm border border-gray-100 flex items-center px-1 py-1 gap-2 hovercshadow-md transition-shadow",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Image, {
        src: icon,
        className: "w-6 h-6"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Input, (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_6__["default"])({
        value: value,
        onInput: onInput,
        placeholder: placeholder,
        placeholderClass: placeholderClass,
        className: "flex-1 bg-transparent outline-none text-sm text-gray-700 placeholderctext-gray-400 ".concat(inputClassName)
      }, props)), value && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "w-4 h-4 bg-gray-100 rounded-full flex items-center justify-center",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
          className: "text-gray-500 text-xs"
        })
      })]
    })
  });
};
/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (SearchBox);

/***/ }),

/***/ "./src/components/ui/StepProgress.tsx":
/*!********************************************!*\
  !*** ./src/components/ui/StepProgress.tsx ***!
  \********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export StepProgress */
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);


function StepProgress(_ref) {
  var currentStep = _ref.currentStep,
    totalSteps = _ref.totalSteps,
    onRestart = _ref.onRestart,
    _ref$startLabel = _ref.startLabel,
    startLabel = _ref$startLabel === void 0 ? '开始' : _ref$startLabel,
    _ref$endLabel = _ref.endLabel,
    endLabel = _ref$endLabel === void 0 ? '完成' : _ref$endLabel,
    _ref$showRestartButto = _ref.showRestartButton,
    showRestartButton = _ref$showRestartButto === void 0 ? true : _ref$showRestartButto,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className;
  // 计算进度百分比
  var getProgress = function getProgress() {
    return Math.min(currentStep / totalSteps * 100, 100);
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
    className: "bg-white px-4 py-3 shadow-gray border border-gray-light/20 rounded-xl ".concat(className),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
      className: "flex flex-row items-center justify-between mb-2",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
        className: "flex flex-row items-center gap-2",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
          className: "text-xs text-bg-secondary font-medium",
          children: [currentStep, "/", totalSteps]
        }), showRestartButton && onRestart && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
          className: "bg-transparent border-none p-0 w-6 h-6 flex items-center justify-center hover:bg-gray-light/20 rounded-full transition-colors",
          onClick: onRestart,
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
            className: "text-bg-secondary text-sm",
            children: "\uD83D\uDD04"
          })
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
      className: "w-full bg-gray-light/30 rounded-full h-2 relative overflow-hidden",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
        className: "bg-gradient-blue h-2 rounded-full transition-all duration-500 relative shadow-blue",
        style: {
          width: "".concat(getProgress(), "%")
        },
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
          className: "absolute inset-0 bg-gradient-blue-green opacity-80"
        })
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
      className: "flex flex-row justify-between mt-2",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
        className: "text-xs text-text-secondary font-medium",
        children: startLabel
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
        className: "text-xs text-text-secondary font-medium",
        children: endLabel
      })]
    })]
  });
}

/***/ }),

/***/ "./src/components/ui/Switch.tsx":
/*!**************************************!*\
  !*** ./src/components/ui/Switch.tsx ***!
  \**************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export Switch */
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _Typography__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Typography */ "./src/components/ui/Typography.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);


var _excluded = ["checked", "onChange", "variant", "size", "disabled", "label", "labelPosition", "children", "className"];



function Switch(_ref) {
  var _ref$checked = _ref.checked,
    checked = _ref$checked === void 0 ? false : _ref$checked,
    onChange = _ref.onChange,
    _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'neon' : _ref$variant,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'md' : _ref$size,
    _ref$disabled = _ref.disabled,
    disabled = _ref$disabled === void 0 ? false : _ref$disabled,
    label = _ref.label,
    _ref$labelPosition = _ref.labelPosition,
    labelPosition = _ref$labelPosition === void 0 ? 'right' : _ref$labelPosition,
    children = _ref.children,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    props = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_ref, _excluded);
  var sizeClasses = {
    sm: {
      container: 'w-10 h-5',
      thumb: 'w-4 h-4',
      translate: 'translate-x-5'
    },
    md: {
      container: 'w-12 h-6',
      thumb: 'w-5 h-5',
      translate: 'translate-x-6'
    },
    lg: {
      container: 'w-14 h-7',
      thumb: 'w-6 h-6',
      translate: 'translate-x-7'
    }
  };
  var variantClasses = {
    default: {
      active: 'bg-gray-600',
      inactive: 'bg-gray-400',
      thumb: 'bg-white'
    },
    neon: {
      active: 'bg-accent-neon shadow-neon',
      inactive: 'bg-glass-bg border border-glass-border',
      thumb: 'bg-white shadow-neon'
    },
    pink: {
      active: 'bg-accent-pink shadow-pink',
      inactive: 'bg-glass-bg border border-glass-border',
      thumb: 'bg-white shadow-pink'
    },
    green: {
      active: 'bg-accent-green shadow-green',
      inactive: 'bg-glass-bg border border-glass-border',
      thumb: 'bg-white shadow-green'
    }
  };
  var handleToggle = function handleToggle() {
    if (disabled) return;
    onChange === null || onChange === void 0 || onChange(!checked);
  };
  var switchElement = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({
    className: "\n        relative inline-flex items-center cursor-pointer transition-all duration-300 rounded-full\n        ".concat(sizeClasses[size].container, "\n        ").concat(checked ? variantClasses[variant].active : variantClasses[variant].inactive, "\n        ").concat(disabled ? 'opacity-50 cursor-not-allowed' : 'hovercscale-105', "\n      "),
    onClick: handleToggle
  }, props), {}, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "\n          absolute left-0d5 top-0d5 rounded-full transition-all duration-300\n          ".concat(sizeClasses[size].thumb, "\n          ").concat(variantClasses[variant].thumb, "\n          ").concat(checked ? sizeClasses[size].translate : 'translate-x-0', "\n          ").concat(disabled ? '' : 'hovercshadow-lg', "\n        ")
    }), checked && variant !== 'default' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "\n            absolute inset-0 rounded-full opacity-30 animate-pulse\n            ".concat(variantClasses[variant].active, "\n          ")
    })]
  }));
  var labelElement = (label || children) && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    className: "flex-1",
    children: label ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Typography__WEBPACK_IMPORTED_MODULE_0__.Typography, {
      variant: "body1",
      color: disabled ? 'secondary' : 'primary',
      className: "font-medium ".concat(disabled ? 'opacity-50' : ''),
      children: label
    }) : children
  });
  if (!label && !children) {
    return switchElement;
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    className: "flex items-center gap-3 ".concat(className),
    children: [labelPosition === 'left' && labelElement, switchElement, labelPosition === 'right' && labelElement]
  });
}

/***/ }),

/***/ "./src/components/ui/TabBar.tsx":
/*!**************************************!*\
  !*** ./src/components/ui/TabBar.tsx ***!
  \**************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export TabBar */
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _Typography__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Typography */ "./src/components/ui/Typography.tsx");
/* harmony import */ var _Badge__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Badge */ "./src/components/ui/Badge.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);


var _excluded = ["items", "activeKey", "onChange", "variant", "position", "size", "animated", "showBadge", "fixed", "safeArea", "glow", "className"];




function TabBar(_ref) {
  var items = _ref.items,
    activeKey = _ref.activeKey,
    onChange = _ref.onChange,
    _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'glass' : _ref$variant,
    _ref$position = _ref.position,
    position = _ref$position === void 0 ? 'bottom' : _ref$position,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'md' : _ref$size,
    _ref$animated = _ref.animated,
    animated = _ref$animated === void 0 ? true : _ref$animated,
    _ref$showBadge = _ref.showBadge,
    showBadge = _ref$showBadge === void 0 ? true : _ref$showBadge,
    _ref$fixed = _ref.fixed,
    fixed = _ref$fixed === void 0 ? false : _ref$fixed,
    _ref$safeArea = _ref.safeArea,
    safeArea = _ref$safeArea === void 0 ? true : _ref$safeArea,
    _ref$glow = _ref.glow,
    glow = _ref$glow === void 0 ? false : _ref$glow,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    props = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_ref, _excluded);
  var sizeClasses = {
    sm: 'h-12 text-xs',
    md: 'h-16 text-sm',
    lg: 'h-20 text-base'
  };
  var variantClasses = {
    default: 'bg-bg-primary border-glass-border',
    glass: 'bg-glass-bg backdrop-blur-glass-strong border-glass-border',
    neon: 'bg-glass-bg backdrop-blur-glass-strong border-accent-neon/20',
    floating: 'bg-glass-bg backdrop-blur-glass-strong border-glass-border rounded-t-3xl'
  };
  var baseClasses = ['flex items-center justify-around w-full border-t', sizeClasses[size], variantClasses[variant], position === 'top' ? 'border-b border-t-0' : '', fixed ? position === 'bottom' ? 'fixed bottom-0 left-0 right-0 z-nav' : 'fixed top-0 left-0 right-0 z-nav' : '', safeArea ? 'pb-safe' : '', className].filter(Boolean).join(' ');
  var handleTabClick = function handleTabClick(item) {
    if (item.disabled) return;
    onChange === null || onChange === void 0 || onChange(item.key);
  };
  var renderTabItem = function renderTabItem(item, index) {
    var isActive = activeKey === item.key;
    var iconToShow = isActive && item.activeIcon ? item.activeIcon : item.icon;
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "\n          relative flex flex-col items-center justify-center flex-1 cursor-pointer transition-all duration-300\n          ".concat(animated ? 'transform' : '', "\n          ").concat(isActive ? 'scale-105' : 'hover:scale-102', "\n          ").concat(item.disabled ? 'opacity-50 cursor-not-allowed' : '', "\n        "),
      onClick: function onClick() {
        return handleTabClick(item);
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "relative mb-1",
        children: [iconToShow && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "\n                transition-all duration-300\n                ".concat(isActive ? 'text-accent-neon' : 'text-text-secondary', "\n                ").concat(glow && isActive ? 'text-shadow-neon' : '', "\n              "),
          children: iconToShow
        }), showBadge && item.badge && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "absolute -top-1 -right-1",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Badge__WEBPACK_IMPORTED_MODULE_1__.Badge, {
            variant: "primary",
            size: "sm",
            className: "min-w-4 h-4 text-xs",
            children: typeof item.badge === 'number' && item.badge > 99 ? '99+' : item.badge
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Typography__WEBPACK_IMPORTED_MODULE_0__.Typography, {
        variant: "caption",
        color: isActive ? 'neon' : 'secondary',
        glow: glow && isActive,
        className: "\n            font-medium transition-all duration-300\n            ".concat(isActive ? 'text-accent-neon' : 'text-text-secondary', "\n          "),
        children: item.label
      }), isActive && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "\n              absolute top-0 left-1s2 transform -translate-x-1s2 w-8 h-0d5 rounded-full transition-all duration-300\n              ".concat(variant === 'neon' ? 'bg-accent-neon shadow-neon' : 'bg-accent-neon', "\n              ").concat(glow ? 'shadow-neon' : '', "\n            ")
      }), isActive && glow && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "\n              absolute inset-0 rounded-xl opacity-10 transition-all duration-300\n              ".concat(variant === 'neon' ? 'bg-accent-neon' : 'bg-accent-neon', "\n            ")
      })]
    }, item.key);
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])({
    className: baseClasses
  }, props), {}, {
    children: items.map(function (item, index) {
      return renderTabItem(item, index);
    })
  }));
}

/***/ }),

/***/ "./src/components/ui/Typography.tsx":
/*!******************************************!*\
  !*** ./src/components/ui/Typography.tsx ***!
  \******************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Typography": function() { return /* binding */ Typography; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);


var _excluded = ["variant", "color", "glow", "className", "children"];


function Typography(_ref) {
  var _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'body1' : _ref$variant,
    _ref$color = _ref.color,
    color = _ref$color === void 0 ? 'primary' : _ref$color,
    _ref$glow = _ref.glow,
    glow = _ref$glow === void 0 ? false : _ref$glow,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    children = _ref.children,
    props = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_1__["default"])(_ref, _excluded);
  var variantClasses = {
    h1: 'text-4xl font-bold leading-tight',
    h2: 'text-3xl font-bold leading-tight',
    h3: 'text-2xl font-bold leading-tight',
    h4: 'text-xl font-bold leading-tight',
    body1: 'text-base leading-normal',
    body2: 'text-sm leading-relaxed',
    caption: 'text-xs leading-normal'
  };
  var colorClasses = {
    primary: 'text-text-primary',
    secondary: 'text-text-secondary',
    neon: 'text-accent-neon',
    pink: 'text-accent-pink',
    green: 'text-accent-green',
    white: 'text-white'
  };
  var glowClasses = {
    primary: 'text-shadow-glow',
    secondary: 'text-shadow-glow',
    neon: 'text-shadow-neon',
    pink: 'text-shadow-pink',
    green: 'text-shadow-neon',
    white: 'text-shadow-glow'
  };
  var finalClasses = [variantClasses[variant], colorClasses[color], glow ? glowClasses[color] : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__["default"])({
    className: finalClasses
  }, props), {}, {
    children: children
  }));
}

/***/ }),

/***/ "./src/data/areaData.ts":
/*!******************************!*\
  !*** ./src/data/areaData.ts ***!
  \******************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "areaData": function() { return /* binding */ areaData; }
/* harmony export */ });
// 省份城市区县数据（三级联动）
var areaData = [{
  "value": "北京",
  "children": [{
    "value": "市辖区",
    "children": ["东城区", "西城区", "朝阳区", "丰台区", "石景山区", "海淀区", "门头沟区", "房山区", "通州区", "顺义区", "昌平区", "大兴区", "怀柔区", "平谷区", "密云区", "延庆区"]
  }]
}, {
  "value": "天津",
  "children": [{
    "value": "市辖区",
    "children": ["和平区", "河东区", "河西区", "南开区", "河北区", "红桥区", "东丽区", "西青区", "津南区", "北辰区", "武清区", "宝坻区", "滨海新区", "宁河区", "静海区", "蓟州区"]
  }]
}, {
  "value": "河北",
  "children": [{
    "value": "石家庄市",
    "children": ["长安区", "桥西区", "新华区", "井陉矿区", "裕华区", "藁城区", "鹿泉区", "栾城区", "井陉县", "正定县", "行唐县", "灵寿县", "高邑县", "深泽县", "赞皇县", "无极县", "平山县", "元氏县", "赵县", "石家庄高新技术产业开发区", "石家庄循环化工园区", "辛集市", "晋州市", "新乐市"]
  }, {
    "value": "唐山市",
    "children": ["路南区", "路北区", "古冶区", "开平区", "丰南区", "丰润区", "曹妃甸区", "滦南县", "乐亭县", "迁西县", "玉田县", "河北唐山芦台经济开发区", "唐山市汉沽管理区", "唐山高新技术产业开发区", "河北唐山海港经济开发区", "遵化市", "迁安市", "滦州市"]
  }, {
    "value": "秦皇岛市",
    "children": ["海港区", "山海关区", "北戴河区", "抚宁区", "青龙满族自治县", "昌黎县", "卢龙县", "秦皇岛市经济技术开发区", "北戴河新区"]
  }, {
    "value": "邯郸市",
    "children": ["邯山区", "丛台区", "复兴区", "峰峰矿区", "肥乡区", "永年区", "临漳县", "成安县", "大名县", "涉县", "磁县", "邱县", "鸡泽县", "广平县", "馆陶县", "魏县", "曲周县", "邯郸经济技术开发区", "邯郸冀南新区", "武安市"]
  }, {
    "value": "邢台市",
    "children": ["襄都区", "信都区", "任泽区", "南和区", "临城县", "内丘县", "柏乡县", "隆尧县", "宁晋县", "巨鹿县", "新河县", "广宗县", "平乡县", "威县", "清河县", "临西县", "河北邢台经济开发区", "南宫市", "沙河市"]
  }, {
    "value": "保定市",
    "children": ["竞秀区", "莲池区", "满城区", "清苑区", "徐水区", "涞水县", "阜平县", "定兴县", "唐县", "高阳县", "容城县", "涞源县", "望都县", "安新县", "易县", "曲阳县", "蠡县", "顺平县", "博野县", "雄县", "保定高新技术产业开发区", "保定白沟新城", "涿州市", "定州市", "安国市", "高碑店市"]
  }, {
    "value": "张家口市",
    "children": ["桥东区", "桥西区", "宣化区", "下花园区", "万全区", "崇礼区", "张北县", "康保县", "沽源县", "尚义县", "蔚县", "阳原县", "怀安县", "怀来县", "涿鹿县", "赤城县", "张家口经济开发区", "张家口市察北管理区", "张家口市塞北管理区"]
  }, {
    "value": "承德市",
    "children": ["双桥区", "双滦区", "鹰手营子矿区", "承德县", "兴隆县", "滦平县", "隆化县", "丰宁满族自治县", "宽城满族自治县", "围场满族蒙古族自治县", "承德高新技术产业开发区", "平泉市"]
  }, {
    "value": "沧州市",
    "children": ["新华区", "运河区", "沧县", "青县", "东光县", "海兴县", "盐山县", "肃宁县", "南皮县", "吴桥县", "献县", "孟村回族自治县", "河北沧州经济开发区", "沧州高新技术产业开发区", "沧州渤海新区", "泊头市", "任丘市", "黄骅市", "河间市"]
  }, {
    "value": "廊坊市",
    "children": ["安次区", "广阳区", "固安县", "永清县", "香河县", "大城县", "文安县", "大厂回族自治县", "廊坊经济技术开发区", "霸州市", "三河市"]
  }, {
    "value": "衡水市",
    "children": ["桃城区", "冀州区", "枣强县", "武邑县", "武强县", "饶阳县", "安平县", "故城县", "景县", "阜城县", "河北衡水高新技术产业开发区", "衡水滨湖新区", "深州市"]
  }]
}, {
  "value": "山西",
  "children": [{
    "value": "太原市",
    "children": ["小店区", "迎泽区", "杏花岭区", "尖草坪区", "万柏林区", "晋源区", "清徐县", "阳曲县", "娄烦县", "山西转型综合改革示范区", "古交市"]
  }, {
    "value": "大同市",
    "children": ["新荣区", "平城区", "云冈区", "云州区", "阳高县", "天镇县", "广灵县", "灵丘县", "浑源县", "左云县", "山西大同经济开发区"]
  }, {
    "value": "阳泉市",
    "children": ["城区", "矿区", "郊区", "平定县", "盂县"]
  }, {
    "value": "长治市",
    "children": ["潞州区", "上党区", "屯留区", "潞城区", "襄垣县", "平顺县", "黎城县", "壶关县", "长子县", "武乡县", "沁县", "沁源县"]
  }, {
    "value": "晋城市",
    "children": ["城区", "沁水县", "阳城县", "陵川县", "泽州县", "高平市"]
  }, {
    "value": "朔州市",
    "children": ["朔城区", "平鲁区", "山阴县", "应县", "右玉县", "山西朔州经济开发区", "怀仁市"]
  }, {
    "value": "晋中市",
    "children": ["榆次区", "太谷区", "榆社县", "左权县", "和顺县", "昔阳县", "寿阳县", "祁县", "平遥县", "灵石县", "介休市"]
  }, {
    "value": "运城市",
    "children": ["盐湖区", "临猗县", "万荣县", "闻喜县", "稷山县", "新绛县", "绛县", "垣曲县", "夏县", "平陆县", "芮城县", "永济市", "河津市"]
  }, {
    "value": "忻州市",
    "children": ["忻府区", "定襄县", "五台县", "代县", "繁峙县", "宁武县", "静乐县", "神池县", "五寨县", "岢岚县", "河曲县", "保德县", "偏关县", "五台山风景名胜区", "原平市"]
  }, {
    "value": "临汾市",
    "children": ["尧都区", "曲沃县", "翼城县", "襄汾县", "洪洞县", "古县", "安泽县", "浮山县", "吉县", "乡宁县", "大宁县", "隰县", "永和县", "蒲县", "汾西县", "侯马市", "霍州市"]
  }, {
    "value": "吕梁市",
    "children": ["离石区", "文水县", "交城县", "兴县", "临县", "柳林县", "石楼县", "岚县", "方山县", "中阳县", "交口县", "孝义市", "汾阳市"]
  }]
}, {
  "value": "内蒙古",
  "children": [{
    "value": "呼和浩特市",
    "children": ["新城区", "回民区", "玉泉区", "赛罕区", "土默特左旗", "托克托县", "和林格尔县", "清水河县", "武川县", "呼和浩特经济技术开发区"]
  }, {
    "value": "包头市",
    "children": ["东河区", "昆都仑区", "青山区", "石拐区", "白云鄂博矿区", "九原区", "土默特右旗", "固阳县", "达尔罕茂明安联合旗", "包头稀土高新技术产业开发区"]
  }, {
    "value": "乌海市",
    "children": ["海勃湾区", "海南区", "乌达区"]
  }, {
    "value": "赤峰市",
    "children": ["红山区", "元宝山区", "松山区", "阿鲁科尔沁旗", "巴林左旗", "巴林右旗", "林西县", "克什克腾旗", "翁牛特旗", "喀喇沁旗", "宁城县", "敖汉旗"]
  }, {
    "value": "通辽市",
    "children": ["科尔沁区", "科尔沁左翼中旗", "科尔沁左翼后旗", "开鲁县", "库伦旗", "奈曼旗", "扎鲁特旗", "通辽经济技术开发区", "霍林郭勒市"]
  }, {
    "value": "鄂尔多斯市",
    "children": ["东胜区", "康巴什区", "达拉特旗", "准格尔旗", "鄂托克前旗", "鄂托克旗", "杭锦旗", "乌审旗", "伊金霍洛旗"]
  }, {
    "value": "呼伦贝尔市",
    "children": ["海拉尔区", "扎赉诺尔区", "阿荣旗", "莫力达瓦达斡尔族自治旗", "鄂伦春自治旗", "鄂温克族自治旗", "陈巴尔虎旗", "新巴尔虎左旗", "新巴尔虎右旗", "满洲里市", "牙克石市", "扎兰屯市", "额尔古纳市", "根河市"]
  }, {
    "value": "巴彦淖尔市",
    "children": ["临河区", "五原县", "磴口县", "乌拉特前旗", "乌拉特中旗", "乌拉特后旗", "杭锦后旗"]
  }, {
    "value": "乌兰察布市",
    "children": ["集宁区", "卓资县", "化德县", "商都县", "兴和县", "凉城县", "察哈尔右翼前旗", "察哈尔右翼中旗", "察哈尔右翼后旗", "四子王旗", "丰镇市"]
  }, {
    "value": "兴安盟",
    "children": ["乌兰浩特市", "阿尔山市", "科尔沁右翼前旗", "科尔沁右翼中旗", "扎赉特旗", "突泉县"]
  }, {
    "value": "锡林郭勒盟",
    "children": ["二连浩特市", "锡林浩特市", "阿巴嘎旗", "苏尼特左旗", "苏尼特右旗", "东乌珠穆沁旗", "西乌珠穆沁旗", "太仆寺旗", "镶黄旗", "正镶白旗", "正蓝旗", "多伦县", "乌拉盖管理区管委会"]
  }, {
    "value": "阿拉善盟",
    "children": ["阿拉善左旗", "阿拉善右旗", "额济纳旗", "内蒙古阿拉善高新技术产业开发区"]
  }]
}, {
  "value": "辽宁",
  "children": [{
    "value": "沈阳市",
    "children": ["和平区", "沈河区", "大东区", "皇姑区", "铁西区", "苏家屯区", "浑南区", "沈北新区", "于洪区", "辽中区", "康平县", "法库县", "新民市"]
  }, {
    "value": "大连市",
    "children": ["中山区", "西岗区", "沙河口区", "甘井子区", "旅顺口区", "金州区", "普兰店区", "长海县", "瓦房店市", "庄河市"]
  }, {
    "value": "鞍山市",
    "children": ["铁东区", "铁西区", "立山区", "千山区", "台安县", "岫岩满族自治县", "海城市"]
  }, {
    "value": "抚顺市",
    "children": ["新抚区", "东洲区", "望花区", "顺城区", "抚顺县", "新宾满族自治县", "清原满族自治县"]
  }, {
    "value": "本溪市",
    "children": ["平山区", "溪湖区", "明山区", "南芬区", "本溪满族自治县", "桓仁满族自治县"]
  }, {
    "value": "丹东市",
    "children": ["元宝区", "振兴区", "振安区", "宽甸满族自治县", "东港市", "凤城市"]
  }, {
    "value": "锦州市",
    "children": ["古塔区", "凌河区", "太和区", "黑山县", "义县", "凌海市", "北镇市"]
  }, {
    "value": "营口市",
    "children": ["站前区", "西市区", "鲅鱼圈区", "老边区", "盖州市", "大石桥市"]
  }, {
    "value": "阜新市",
    "children": ["海州区", "新邱区", "太平区", "清河门区", "细河区", "阜新蒙古族自治县", "彰武县"]
  }, {
    "value": "辽阳市",
    "children": ["白塔区", "文圣区", "宏伟区", "弓长岭区", "太子河区", "辽阳县", "灯塔市"]
  }, {
    "value": "盘锦市",
    "children": ["双台子区", "兴隆台区", "大洼区", "盘山县"]
  }, {
    "value": "铁岭市",
    "children": ["银州区", "清河区", "铁岭县", "西丰县", "昌图县", "调兵山市", "开原市"]
  }, {
    "value": "朝阳市",
    "children": ["双塔区", "龙城区", "朝阳县", "建平县", "喀喇沁左翼蒙古族自治县", "北票市", "凌源市"]
  }, {
    "value": "葫芦岛市",
    "children": ["连山区", "龙港区", "南票区", "绥中县", "建昌县", "兴城市"]
  }]
}, {
  "value": "吉林",
  "children": [{
    "value": "长春市",
    "children": ["南关区", "宽城区", "朝阳区", "二道区", "绿园区", "双阳区", "九台区", "农安县", "长春经济技术开发区", "长春净月高新技术产业开发区", "长春高新技术产业开发区", "长春汽车经济技术开发区", "榆树市", "德惠市", "公主岭市"]
  }, {
    "value": "吉林市",
    "children": ["昌邑区", "龙潭区", "船营区", "丰满区", "永吉县", "吉林经济开发区", "吉林高新技术产业开发区", "吉林中国新加坡食品区", "蛟河市", "桦甸市", "舒兰市", "磐石市"]
  }, {
    "value": "四平市",
    "children": ["铁西区", "铁东区", "梨树县", "伊通满族自治县", "双辽市"]
  }, {
    "value": "辽源市",
    "children": ["龙山区", "西安区", "东丰县", "东辽县"]
  }, {
    "value": "通化市",
    "children": ["东昌区", "二道江区", "通化县", "辉南县", "柳河县", "梅河口市", "集安市"]
  }, {
    "value": "白山市",
    "children": ["浑江区", "江源区", "抚松县", "靖宇县", "长白朝鲜族自治县", "临江市"]
  }, {
    "value": "松原市",
    "children": ["宁江区", "前郭尔罗斯蒙古族自治县", "长岭县", "乾安县", "吉林松原经济开发区", "扶余市"]
  }, {
    "value": "白城市",
    "children": ["洮北区", "镇赉县", "通榆县", "吉林白城经济开发区", "洮南市", "大安市"]
  }, {
    "value": "延边朝鲜族自治州",
    "children": ["延吉市", "图们市", "敦化市", "珲春市", "龙井市", "和龙市", "汪清县", "安图县"]
  }]
}, {
  "value": "黑龙江",
  "children": [{
    "value": "哈尔滨市",
    "children": ["道里区", "南岗区", "道外区", "平房区", "松北区", "香坊区", "呼兰区", "阿城区", "双城区", "依兰县", "方正县", "宾县", "巴彦县", "木兰县", "通河县", "延寿县", "尚志市", "五常市"]
  }, {
    "value": "齐齐哈尔市",
    "children": ["龙沙区", "建华区", "铁锋区", "昂昂溪区", "富拉尔基区", "碾子山区", "梅里斯达斡尔族区", "龙江县", "依安县", "泰来县", "甘南县", "富裕县", "克山县", "克东县", "拜泉县", "讷河市"]
  }, {
    "value": "鸡西市",
    "children": ["鸡冠区", "恒山区", "滴道区", "梨树区", "城子河区", "麻山区", "鸡东县", "虎林市", "密山市"]
  }, {
    "value": "鹤岗市",
    "children": ["向阳区", "工农区", "南山区", "兴安区", "东山区", "兴山区", "萝北县", "绥滨县"]
  }, {
    "value": "双鸭山市",
    "children": ["尖山区", "岭东区", "四方台区", "宝山区", "集贤县", "友谊县", "宝清县", "饶河县"]
  }, {
    "value": "大庆市",
    "children": ["萨尔图区", "龙凤区", "让胡路区", "红岗区", "大同区", "肇州县", "肇源县", "林甸县", "杜尔伯特蒙古族自治县", "大庆高新技术产业开发区"]
  }, {
    "value": "伊春市",
    "children": ["伊美区", "乌翠区", "友好区", "嘉荫县", "汤旺县", "丰林县", "大箐山县", "南岔县", "金林区", "铁力市"]
  }, {
    "value": "佳木斯市",
    "children": ["向阳区", "前进区", "东风区", "郊区", "桦南县", "桦川县", "汤原县", "同江市", "富锦市", "抚远市"]
  }, {
    "value": "七台河市",
    "children": ["新兴区", "桃山区", "茄子河区", "勃利县"]
  }, {
    "value": "牡丹江市",
    "children": ["东安区", "阳明区", "爱民区", "西安区", "林口县", "绥芬河市", "海林市", "宁安市", "穆棱市", "东宁市"]
  }, {
    "value": "黑河市",
    "children": ["爱辉区", "逊克县", "孙吴县", "北安市", "五大连池市", "嫩江市"]
  }, {
    "value": "绥化市",
    "children": ["北林区", "望奎县", "兰西县", "青冈县", "庆安县", "明水县", "绥棱县", "安达市", "肇东市", "海伦市"]
  }, {
    "value": "大兴安岭地区",
    "children": ["漠河市", "呼玛县", "塔河县", "加格达奇区", "松岭区", "新林区", "呼中区"]
  }]
}, {
  "value": "上海",
  "children": [{
    "value": "市辖区",
    "children": ["黄浦区", "徐汇区", "长宁区", "静安区", "普陀区", "虹口区", "杨浦区", "闵行区", "宝山区", "嘉定区", "浦东新区", "金山区", "松江区", "青浦区", "奉贤区", "崇明区"]
  }]
}, {
  "value": "江苏",
  "children": [{
    "value": "南京市",
    "children": ["玄武区", "秦淮区", "建邺区", "鼓楼区", "浦口区", "栖霞区", "雨花台区", "江宁区", "六合区", "溧水区", "高淳区"]
  }, {
    "value": "无锡市",
    "children": ["锡山区", "惠山区", "滨湖区", "梁溪区", "新吴区", "江阴市", "宜兴市"]
  }, {
    "value": "徐州市",
    "children": ["鼓楼区", "云龙区", "贾汪区", "泉山区", "铜山区", "丰县", "沛县", "睢宁县", "徐州经济技术开发区", "新沂市", "邳州市"]
  }, {
    "value": "常州市",
    "children": ["天宁区", "钟楼区", "新北区", "武进区", "金坛区", "溧阳市"]
  }, {
    "value": "苏州市",
    "children": ["虎丘区", "吴中区", "相城区", "姑苏区", "吴江区", "苏州工业园区", "常熟市", "张家港市", "昆山市", "太仓市"]
  }, {
    "value": "南通市",
    "children": ["通州区", "崇川区", "海门区", "如东县", "南通经济技术开发区", "启东市", "如皋市", "海安市"]
  }, {
    "value": "连云港市",
    "children": ["连云区", "海州区", "赣榆区", "东海县", "灌云县", "灌南县", "连云港经济技术开发区"]
  }, {
    "value": "淮安市",
    "children": ["淮安区", "淮阴区", "清江浦区", "洪泽区", "涟水县", "盱眙县", "金湖县", "淮安经济技术开发区"]
  }, {
    "value": "盐城市",
    "children": ["亭湖区", "盐都区", "大丰区", "响水县", "滨海县", "阜宁县", "射阳县", "建湖县", "盐城经济技术开发区", "东台市"]
  }, {
    "value": "扬州市",
    "children": ["广陵区", "邗江区", "江都区", "宝应县", "扬州经济技术开发区", "仪征市", "高邮市"]
  }, {
    "value": "镇江市",
    "children": ["京口区", "润州区", "丹徒区", "镇江新区", "丹阳市", "扬中市", "句容市"]
  }, {
    "value": "泰州市",
    "children": ["海陵区", "高港区", "姜堰区", "兴化市", "靖江市", "泰兴市"]
  }, {
    "value": "宿迁市",
    "children": ["宿城区", "宿豫区", "沭阳县", "泗阳县", "泗洪县", "宿迁经济技术开发区"]
  }]
}, {
  "value": "浙江",
  "children": [{
    "value": "杭州市",
    "children": ["上城区", "拱墅区", "西湖区", "滨江区", "萧山区", "余杭区", "富阳区", "临安区", "临平区", "钱塘区", "桐庐县", "淳安县", "建德市"]
  }, {
    "value": "宁波市",
    "children": ["海曙区", "江北区", "北仑区", "镇海区", "鄞州区", "奉化区", "象山县", "宁海县", "余姚市", "慈溪市"]
  }, {
    "value": "温州市",
    "children": ["鹿城区", "龙湾区", "瓯海区", "洞头区", "永嘉县", "平阳县", "苍南县", "文成县", "泰顺县", "瑞安市", "乐清市", "龙港市"]
  }, {
    "value": "嘉兴市",
    "children": ["南湖区", "秀洲区", "嘉善县", "海盐县", "海宁市", "平湖市", "桐乡市"]
  }, {
    "value": "湖州市",
    "children": ["吴兴区", "南浔区", "德清县", "长兴县", "安吉县"]
  }, {
    "value": "绍兴市",
    "children": ["越城区", "柯桥区", "上虞区", "新昌县", "诸暨市", "嵊州市"]
  }, {
    "value": "金华市",
    "children": ["婺城区", "金东区", "武义县", "浦江县", "磐安县", "兰溪市", "义乌市", "东阳市", "永康市"]
  }, {
    "value": "衢州市",
    "children": ["柯城区", "衢江区", "常山县", "开化县", "龙游县", "江山市"]
  }, {
    "value": "舟山市",
    "children": ["定海区", "普陀区", "岱山县", "嵊泗县"]
  }, {
    "value": "台州市",
    "children": ["椒江区", "黄岩区", "路桥区", "三门县", "天台县", "仙居县", "温岭市", "临海市", "玉环市"]
  }, {
    "value": "丽水市",
    "children": ["莲都区", "青田县", "缙云县", "遂昌县", "松阳县", "云和县", "庆元县", "景宁畲族自治县", "龙泉市"]
  }]
}, {
  "value": "安徽",
  "children": [{
    "value": "合肥市",
    "children": ["瑶海区", "庐阳区", "蜀山区", "包河区", "长丰县", "肥东县", "肥西县", "庐江县", "合肥高新技术产业开发区", "合肥经济技术开发区", "合肥新站高新技术产业开发区", "巢湖市"]
  }, {
    "value": "芜湖市",
    "children": ["镜湖区", "鸠江区", "弋江区", "湾沚区", "繁昌区", "南陵县", "芜湖经济技术开发区", "安徽芜湖三山经济开发区", "无为市"]
  }, {
    "value": "蚌埠市",
    "children": ["龙子湖区", "蚌山区", "禹会区", "淮上区", "怀远县", "五河县", "固镇县", "蚌埠市高新技术开发区", "蚌埠市经济开发区"]
  }, {
    "value": "淮南市",
    "children": ["大通区", "田家庵区", "谢家集区", "八公山区", "潘集区", "凤台县", "寿县"]
  }, {
    "value": "马鞍山市",
    "children": ["花山区", "雨山区", "博望区", "当涂县", "含山县", "和县"]
  }, {
    "value": "淮北市",
    "children": ["杜集区", "相山区", "烈山区", "濉溪县"]
  }, {
    "value": "铜陵市",
    "children": ["铜官区", "义安区", "郊区", "枞阳县"]
  }, {
    "value": "安庆市",
    "children": ["迎江区", "大观区", "宜秀区", "怀宁县", "太湖县", "宿松县", "望江县", "岳西县", "安徽安庆经济开发区", "桐城市", "潜山市"]
  }, {
    "value": "黄山市",
    "children": ["屯溪区", "黄山区", "徽州区", "歙县", "休宁县", "黟县", "祁门县"]
  }, {
    "value": "滁州市",
    "children": ["琅琊区", "南谯区", "来安县", "全椒县", "定远县", "凤阳县", "中新苏滁高新技术产业开发区", "滁州经济技术开发区", "天长市", "明光市"]
  }, {
    "value": "阜阳市",
    "children": ["颍州区", "颍东区", "颍泉区", "临泉县", "太和县", "阜南县", "颍上县", "阜阳合肥现代产业园区", "阜阳经济技术开发区", "界首市"]
  }, {
    "value": "宿州市",
    "children": ["埇桥区", "砀山县", "萧县", "灵璧县", "泗县", "宿州马鞍山现代产业园区", "宿州经济技术开发区"]
  }, {
    "value": "六安市",
    "children": ["金安区", "裕安区", "叶集区", "霍邱县", "舒城县", "金寨县", "霍山县"]
  }, {
    "value": "亳州市",
    "children": ["谯城区", "涡阳县", "蒙城县", "利辛县"]
  }, {
    "value": "池州市",
    "children": ["贵池区", "东至县", "石台县", "青阳县"]
  }, {
    "value": "宣城市",
    "children": ["宣州区", "郎溪县", "泾县", "绩溪县", "旌德县", "宣城市经济开发区", "宁国市", "广德市"]
  }]
}, {
  "value": "福建",
  "children": [{
    "value": "福州市",
    "children": ["鼓楼区", "台江区", "仓山区", "马尾区", "晋安区", "长乐区", "闽侯县", "连江县", "罗源县", "闽清县", "永泰县", "平潭县", "福清市"]
  }, {
    "value": "厦门市",
    "children": ["思明区", "海沧区", "湖里区", "集美区", "同安区", "翔安区"]
  }, {
    "value": "莆田市",
    "children": ["城厢区", "涵江区", "荔城区", "秀屿区", "仙游县"]
  }, {
    "value": "三明市",
    "children": ["三元区", "沙县区", "明溪县", "清流县", "宁化县", "大田县", "尤溪县", "将乐县", "泰宁县", "建宁县", "永安市"]
  }, {
    "value": "泉州市",
    "children": ["鲤城区", "丰泽区", "洛江区", "泉港区", "惠安县", "安溪县", "永春县", "德化县", "金门县", "石狮市", "晋江市", "南安市"]
  }, {
    "value": "漳州市",
    "children": ["芗城区", "龙文区", "龙海区", "长泰区", "云霄县", "漳浦县", "诏安县", "东山县", "南靖县", "平和县", "华安县"]
  }, {
    "value": "南平市",
    "children": ["延平区", "建阳区", "顺昌县", "浦城县", "光泽县", "松溪县", "政和县", "邵武市", "武夷山市", "建瓯市"]
  }, {
    "value": "龙岩市",
    "children": ["新罗区", "永定区", "长汀县", "上杭县", "武平县", "连城县", "漳平市"]
  }, {
    "value": "宁德市",
    "children": ["蕉城区", "霞浦县", "古田县", "屏南县", "寿宁县", "周宁县", "柘荣县", "福安市", "福鼎市"]
  }]
}, {
  "value": "江西",
  "children": [{
    "value": "南昌市",
    "children": ["东湖区", "西湖区", "青云谱区", "青山湖区", "新建区", "红谷滩区", "南昌县", "安义县", "进贤县"]
  }, {
    "value": "景德镇市",
    "children": ["昌江区", "珠山区", "浮梁县", "乐平市"]
  }, {
    "value": "萍乡市",
    "children": ["安源区", "湘东区", "莲花县", "上栗县", "芦溪县"]
  }, {
    "value": "九江市",
    "children": ["濂溪区", "浔阳区", "柴桑区", "武宁县", "修水县", "永修县", "德安县", "都昌县", "湖口县", "彭泽县", "瑞昌市", "共青城市", "庐山市"]
  }, {
    "value": "新余市",
    "children": ["渝水区", "分宜县"]
  }, {
    "value": "鹰潭市",
    "children": ["月湖区", "余江区", "贵溪市"]
  }, {
    "value": "赣州市",
    "children": ["章贡区", "南康区", "赣县区", "信丰县", "大余县", "上犹县", "崇义县", "安远县", "定南县", "全南县", "宁都县", "于都县", "兴国县", "会昌县", "寻乌县", "石城县", "瑞金市", "龙南市"]
  }, {
    "value": "吉安市",
    "children": ["吉州区", "青原区", "吉安县", "吉水县", "峡江县", "新干县", "永丰县", "泰和县", "遂川县", "万安县", "安福县", "永新县", "井冈山市"]
  }, {
    "value": "宜春市",
    "children": ["袁州区", "奉新县", "万载县", "上高县", "宜丰县", "靖安县", "铜鼓县", "丰城市", "樟树市", "高安市"]
  }, {
    "value": "抚州市",
    "children": ["临川区", "东乡区", "南城县", "黎川县", "南丰县", "崇仁县", "乐安县", "宜黄县", "金溪县", "资溪县", "广昌县"]
  }, {
    "value": "上饶市",
    "children": ["信州区", "广丰区", "广信区", "玉山县", "铅山县", "横峰县", "弋阳县", "余干县", "鄱阳县", "万年县", "婺源县", "德兴市"]
  }]
}, {
  "value": "山东",
  "children": [{
    "value": "济南市",
    "children": ["历下区", "市中区", "槐荫区", "天桥区", "历城区", "长清区", "章丘区", "济阳区", "莱芜区", "钢城区", "平阴县", "商河县", "济南高新技术产业开发区"]
  }, {
    "value": "青岛市",
    "children": ["市南区", "市北区", "黄岛区", "崂山区", "李沧区", "城阳区", "即墨区", "胶州市", "平度市", "莱西市"]
  }, {
    "value": "淄博市",
    "children": ["淄川区", "张店区", "博山区", "临淄区", "周村区", "桓台县", "高青县", "沂源县"]
  }, {
    "value": "枣庄市",
    "children": ["市中区", "薛城区", "峄城区", "台儿庄区", "山亭区", "滕州市"]
  }, {
    "value": "东营市",
    "children": ["东营区", "河口区", "垦利区", "利津县", "广饶县", "东营经济技术开发区", "东营港经济开发区"]
  }, {
    "value": "烟台市",
    "children": ["芝罘区", "福山区", "牟平区", "莱山区", "蓬莱区", "烟台高新技术产业开发区", "烟台经济技术开发区", "龙口市", "莱阳市", "莱州市", "招远市", "栖霞市", "海阳市"]
  }, {
    "value": "潍坊市",
    "children": ["潍城区", "寒亭区", "坊子区", "奎文区", "临朐县", "昌乐县", "潍坊滨海经济技术开发区", "青州市", "诸城市", "寿光市", "安丘市", "高密市", "昌邑市"]
  }, {
    "value": "济宁市",
    "children": ["任城区", "兖州区", "微山县", "鱼台县", "金乡县", "嘉祥县", "汶上县", "泗水县", "梁山县", "济宁高新技术产业开发区", "曲阜市", "邹城市"]
  }, {
    "value": "泰安市",
    "children": ["泰山区", "岱岳区", "宁阳县", "东平县", "新泰市", "肥城市"]
  }, {
    "value": "威海市",
    "children": ["环翠区", "文登区", "威海火炬高技术产业开发区", "威海经济技术开发区", "威海临港经济技术开发区", "荣成市", "乳山市"]
  }, {
    "value": "日照市",
    "children": ["东港区", "岚山区", "五莲县", "莒县", "日照经济技术开发区"]
  }, {
    "value": "临沂市",
    "children": ["兰山区", "罗庄区", "河东区", "沂南县", "郯城县", "沂水县", "兰陵县", "费县", "平邑县", "莒南县", "蒙阴县", "临沭县", "临沂高新技术产业开发区"]
  }, {
    "value": "德州市",
    "children": ["德城区", "陵城区", "宁津县", "庆云县", "临邑县", "齐河县", "平原县", "夏津县", "武城县", "德州天衢新区", "乐陵市", "禹城市"]
  }, {
    "value": "聊城市",
    "children": ["东昌府区", "茌平区", "阳谷县", "莘县", "东阿县", "冠县", "高唐县", "临清市"]
  }, {
    "value": "滨州市",
    "children": ["滨城区", "沾化区", "惠民县", "阳信县", "无棣县", "博兴县", "邹平市"]
  }, {
    "value": "菏泽市",
    "children": ["牡丹区", "定陶区", "曹县", "单县", "成武县", "巨野县", "郓城县", "鄄城县", "东明县", "菏泽经济技术开发区", "菏泽高新技术开发区"]
  }]
}, {
  "value": "河南",
  "children": [{
    "value": "郑州市",
    "children": ["中原区", "二七区", "管城回族区", "金水区", "上街区", "惠济区", "中牟县", "郑州经济技术开发区", "郑州高新技术产业开发区", "郑州航空港经济综合实验区", "巩义市", "荥阳市", "新密市", "新郑市", "登封市"]
  }, {
    "value": "开封市",
    "children": ["龙亭区", "顺河回族区", "鼓楼区", "禹王台区", "祥符区", "杞县", "通许县", "尉氏县", "兰考县"]
  }, {
    "value": "洛阳市",
    "children": ["老城区", "西工区", "瀍河回族区", "涧西区", "偃师区", "孟津区", "洛龙区", "新安县", "栾川县", "嵩县", "汝阳县", "宜阳县", "洛宁县", "伊川县", "洛阳高新技术产业开发区"]
  }, {
    "value": "平顶山市",
    "children": ["新华区", "卫东区", "石龙区", "湛河区", "宝丰县", "叶县", "鲁山县", "郏县", "平顶山高新技术产业开发区", "平顶山市城乡一体化示范区", "舞钢市", "汝州市"]
  }, {
    "value": "安阳市",
    "children": ["文峰区", "北关区", "殷都区", "龙安区", "安阳县", "汤阴县", "滑县", "内黄县", "安阳高新技术产业开发区", "林州市"]
  }, {
    "value": "鹤壁市",
    "children": ["鹤山区", "山城区", "淇滨区", "浚县", "淇县", "鹤壁经济技术开发区"]
  }, {
    "value": "新乡市",
    "children": ["红旗区", "卫滨区", "凤泉区", "牧野区", "新乡县", "获嘉县", "原阳县", "延津县", "封丘县", "新乡高新技术产业开发区", "新乡经济技术开发区", "新乡市平原城乡一体化示范区", "卫辉市", "辉县市", "长垣市"]
  }, {
    "value": "焦作市",
    "children": ["解放区", "中站区", "马村区", "山阳区", "修武县", "博爱县", "武陟县", "温县", "焦作城乡一体化示范区", "沁阳市", "孟州市"]
  }, {
    "value": "濮阳市",
    "children": ["华龙区", "清丰县", "南乐县", "范县", "台前县", "濮阳县", "河南濮阳工业园区", "濮阳经济技术开发区"]
  }, {
    "value": "许昌市",
    "children": ["魏都区", "建安区", "鄢陵县", "襄城县", "许昌经济技术开发区", "禹州市", "长葛市"]
  }, {
    "value": "漯河市",
    "children": ["源汇区", "郾城区", "召陵区", "舞阳县", "临颍县", "漯河经济技术开发区"]
  }, {
    "value": "三门峡市",
    "children": ["湖滨区", "陕州区", "渑池县", "卢氏县", "河南三门峡经济开发区", "义马市", "灵宝市"]
  }, {
    "value": "南阳市",
    "children": ["宛城区", "卧龙区", "南召县", "方城县", "西峡县", "镇平县", "内乡县", "淅川县", "社旗县", "唐河县", "新野县", "桐柏县", "南阳高新技术产业开发区", "南阳市城乡一体化示范区", "邓州市"]
  }, {
    "value": "商丘市",
    "children": ["梁园区", "睢阳区", "民权县", "睢县", "宁陵县", "柘城县", "虞城县", "夏邑县", "豫东综合物流产业聚集区", "河南商丘经济开发区", "永城市"]
  }, {
    "value": "信阳市",
    "children": ["浉河区", "平桥区", "罗山县", "光山县", "新县", "商城县", "固始县", "潢川县", "淮滨县", "息县", "信阳高新技术产业开发区"]
  }, {
    "value": "周口市",
    "children": ["川汇区", "淮阳区", "扶沟县", "西华县", "商水县", "沈丘县", "郸城县", "太康县", "鹿邑县", "周口临港开发区", "项城市"]
  }, {
    "value": "驻马店市",
    "children": ["驿城区", "西平县", "上蔡县", "平舆县", "正阳县", "确山县", "泌阳县", "汝南县", "遂平县", "新蔡县", "河南驻马店经济开发区"]
  }, {
    "value": "省直辖县级行政区划",
    "children": ["济源市"]
  }]
}, {
  "value": "湖北",
  "children": [{
    "value": "武汉市",
    "children": ["江岸区", "江汉区", "硚口区", "汉阳区", "武昌区", "青山区", "洪山区", "东西湖区", "汉南区", "蔡甸区", "江夏区", "黄陂区", "新洲区"]
  }, {
    "value": "黄石市",
    "children": ["黄石港区", "西塞山区", "下陆区", "铁山区", "阳新县", "大冶市"]
  }, {
    "value": "十堰市",
    "children": ["茅箭区", "张湾区", "郧阳区", "郧西县", "竹山县", "竹溪县", "房县", "丹江口市"]
  }, {
    "value": "宜昌市",
    "children": ["西陵区", "伍家岗区", "点军区", "猇亭区", "夷陵区", "远安县", "兴山县", "秭归县", "长阳土家族自治县", "五峰土家族自治县", "宜都市", "当阳市", "枝江市"]
  }, {
    "value": "襄阳市",
    "children": ["襄城区", "樊城区", "襄州区", "南漳县", "谷城县", "保康县", "老河口市", "枣阳市", "宜城市"]
  }, {
    "value": "鄂州市",
    "children": ["梁子湖区", "华容区", "鄂城区"]
  }, {
    "value": "荆门市",
    "children": ["东宝区", "掇刀区", "沙洋县", "钟祥市", "京山市"]
  }, {
    "value": "孝感市",
    "children": ["孝南区", "孝昌县", "大悟县", "云梦县", "应城市", "安陆市", "汉川市"]
  }, {
    "value": "荆州市",
    "children": ["沙市区", "荆州区", "公安县", "江陵县", "荆州经济技术开发区", "石首市", "洪湖市", "松滋市", "监利市"]
  }, {
    "value": "黄冈市",
    "children": ["黄州区", "团风县", "红安县", "罗田县", "英山县", "浠水县", "蕲春县", "黄梅县", "龙感湖管理区", "麻城市", "武穴市"]
  }, {
    "value": "咸宁市",
    "children": ["咸安区", "嘉鱼县", "通城县", "崇阳县", "通山县", "赤壁市"]
  }, {
    "value": "随州市",
    "children": ["曾都区", "随县", "广水市"]
  }, {
    "value": "恩施土家族苗族自治州",
    "children": ["恩施市", "利川市", "建始县", "巴东县", "宣恩县", "咸丰县", "来凤县", "鹤峰县"]
  }, {
    "value": "省直辖县级行政区划",
    "children": ["仙桃市", "潜江市", "天门市", "神农架林区"]
  }]
}, {
  "value": "湖南",
  "children": [{
    "value": "长沙市",
    "children": ["芙蓉区", "天心区", "岳麓区", "开福区", "雨花区", "望城区", "长沙县", "浏阳市", "宁乡市"]
  }, {
    "value": "株洲市",
    "children": ["荷塘区", "芦淞区", "石峰区", "天元区", "渌口区", "攸县", "茶陵县", "炎陵县", "醴陵市"]
  }, {
    "value": "湘潭市",
    "children": ["雨湖区", "岳塘区", "湘潭县", "湖南湘潭高新技术产业园区", "湘潭昭山示范区", "湘潭九华示范区", "湘乡市", "韶山市"]
  }, {
    "value": "衡阳市",
    "children": ["珠晖区", "雁峰区", "石鼓区", "蒸湘区", "南岳区", "衡阳县", "衡南县", "衡山县", "衡东县", "祁东县", "湖南衡阳松木经济开发区", "湖南衡阳高新技术产业园区", "耒阳市", "常宁市"]
  }, {
    "value": "邵阳市",
    "children": ["双清区", "大祥区", "北塔区", "新邵县", "邵阳县", "隆回县", "洞口县", "绥宁县", "新宁县", "城步苗族自治县", "武冈市", "邵东市"]
  }, {
    "value": "岳阳市",
    "children": ["岳阳楼区", "云溪区", "君山区", "岳阳县", "华容县", "湘阴县", "平江县", "岳阳市屈原管理区", "汨罗市", "临湘市"]
  }, {
    "value": "常德市",
    "children": ["武陵区", "鼎城区", "安乡县", "汉寿县", "澧县", "临澧县", "桃源县", "石门县", "常德市西洞庭管理区", "津市市"]
  }, {
    "value": "张家界市",
    "children": ["永定区", "武陵源区", "慈利县", "桑植县"]
  }, {
    "value": "益阳市",
    "children": ["资阳区", "赫山区", "南县", "桃江县", "安化县", "益阳市大通湖管理区", "湖南益阳高新技术产业园区", "沅江市"]
  }, {
    "value": "郴州市",
    "children": ["北湖区", "苏仙区", "桂阳县", "宜章县", "永兴县", "嘉禾县", "临武县", "汝城县", "桂东县", "安仁县", "资兴市"]
  }, {
    "value": "永州市",
    "children": ["零陵区", "冷水滩区", "东安县", "双牌县", "道县", "江永县", "宁远县", "蓝山县", "新田县", "江华瑶族自治县", "永州经济技术开发区", "永州市回龙圩管理区", "祁阳市"]
  }, {
    "value": "怀化市",
    "children": ["鹤城区", "中方县", "沅陵县", "辰溪县", "溆浦县", "会同县", "麻阳苗族自治县", "新晃侗族自治县", "芷江侗族自治县", "靖州苗族侗族自治县", "通道侗族自治县", "怀化市洪江管理区", "洪江市"]
  }, {
    "value": "娄底市",
    "children": ["娄星区", "双峰县", "新化县", "冷水江市", "涟源市"]
  }, {
    "value": "湘西土家族苗族自治州",
    "children": ["吉首市", "泸溪县", "凤凰县", "花垣县", "保靖县", "古丈县", "永顺县", "龙山县"]
  }]
}, {
  "value": "广东",
  "children": [{
    "value": "广州市",
    "children": ["荔湾区", "越秀区", "海珠区", "天河区", "白云区", "黄埔区", "番禺区", "花都区", "南沙区", "从化区", "增城区"]
  }, {
    "value": "韶关市",
    "children": ["武江区", "浈江区", "曲江区", "始兴县", "仁化县", "翁源县", "乳源瑶族自治县", "新丰县", "乐昌市", "南雄市"]
  }, {
    "value": "深圳市",
    "children": ["罗湖区", "福田区", "南山区", "宝安区", "龙岗区", "盐田区", "龙华区", "坪山区", "光明区"]
  }, {
    "value": "珠海市",
    "children": ["香洲区", "斗门区", "金湾区"]
  }, {
    "value": "汕头市",
    "children": ["龙湖区", "金平区", "濠江区", "潮阳区", "潮南区", "澄海区", "南澳县"]
  }, {
    "value": "佛山市",
    "children": ["禅城区", "南海区", "顺德区", "三水区", "高明区"]
  }, {
    "value": "江门市",
    "children": ["蓬江区", "江海区", "新会区", "台山市", "开平市", "鹤山市", "恩平市"]
  }, {
    "value": "湛江市",
    "children": ["赤坎区", "霞山区", "坡头区", "麻章区", "遂溪县", "徐闻县", "廉江市", "雷州市", "吴川市"]
  }, {
    "value": "茂名市",
    "children": ["茂南区", "电白区", "高州市", "化州市", "信宜市"]
  }, {
    "value": "肇庆市",
    "children": ["端州区", "鼎湖区", "高要区", "广宁县", "怀集县", "封开县", "德庆县", "四会市"]
  }, {
    "value": "惠州市",
    "children": ["惠城区", "惠阳区", "博罗县", "惠东县", "龙门县"]
  }, {
    "value": "梅州市",
    "children": ["梅江区", "梅县区", "大埔县", "丰顺县", "五华县", "平远县", "蕉岭县", "兴宁市"]
  }, {
    "value": "汕尾市",
    "children": ["城区", "海丰县", "陆河县", "陆丰市"]
  }, {
    "value": "河源市",
    "children": ["源城区", "紫金县", "龙川县", "连平县", "和平县", "东源县"]
  }, {
    "value": "阳江市",
    "children": ["江城区", "阳东区", "阳西县", "阳春市"]
  }, {
    "value": "清远市",
    "children": ["清城区", "清新区", "佛冈县", "阳山县", "连山壮族瑶族自治县", "连南瑶族自治县", "英德市", "连州市"]
  }, {
    "value": "东莞市",
    "children": ["东城街道", "南城街道", "万江街道", "莞城街道", "石碣镇", "石龙镇", "茶山镇", "石排镇", "企石镇", "横沥镇", "桥头镇", "谢岗镇", "东坑镇", "常平镇", "寮步镇", "樟木头镇", "大朗镇", "黄江镇", "清溪镇", "塘厦镇", "凤岗镇", "大岭山镇", "长安镇", "虎门镇", "厚街镇", "沙田镇", "道滘镇", "洪梅镇", "麻涌镇", "望牛墩镇", "中堂镇", "高埗镇", "松山湖", "东莞港", "东莞生态园", "东莞滨海湾新区"]
  }, {
    "value": "中山市",
    "children": ["石岐街道", "东区街道", "中山港街道", "西区街道", "南区街道", "五桂山街道", "民众街道", "南朗街道", "黄圃镇", "东凤镇", "古镇镇", "沙溪镇", "坦洲镇", "港口镇", "三角镇", "横栏镇", "南头镇", "阜沙镇", "三乡镇", "板芙镇", "大涌镇", "神湾镇", "小榄镇"]
  }, {
    "value": "潮州市",
    "children": ["湘桥区", "潮安区", "饶平县"]
  }, {
    "value": "揭阳市",
    "children": ["榕城区", "揭东区", "揭西县", "惠来县", "普宁市"]
  }, {
    "value": "云浮市",
    "children": ["云城区", "云安区", "新兴县", "郁南县", "罗定市"]
  }]
}, {
  "value": "广西壮族",
  "children": [{
    "value": "南宁市",
    "children": ["兴宁区", "青秀区", "江南区", "西乡塘区", "良庆区", "邕宁区", "武鸣区", "隆安县", "马山县", "上林县", "宾阳县", "横州市"]
  }, {
    "value": "柳州市",
    "children": ["城中区", "鱼峰区", "柳南区", "柳北区", "柳江区", "柳城县", "鹿寨县", "融安县", "融水苗族自治县", "三江侗族自治县"]
  }, {
    "value": "桂林市",
    "children": ["秀峰区", "叠彩区", "象山区", "七星区", "雁山区", "临桂区", "阳朔县", "灵川县", "全州县", "兴安县", "永福县", "灌阳县", "龙胜各族自治县", "资源县", "平乐县", "恭城瑶族自治县", "荔浦市"]
  }, {
    "value": "梧州市",
    "children": ["万秀区", "长洲区", "龙圩区", "苍梧县", "藤县", "蒙山县", "岑溪市"]
  }, {
    "value": "北海市",
    "children": ["海城区", "银海区", "铁山港区", "合浦县"]
  }, {
    "value": "防城港市",
    "children": ["港口区", "防城区", "上思县", "东兴市"]
  }, {
    "value": "钦州市",
    "children": ["钦南区", "钦北区", "灵山县", "浦北县"]
  }, {
    "value": "贵港市",
    "children": ["港北区", "港南区", "覃塘区", "平南县", "桂平市"]
  }, {
    "value": "玉林市",
    "children": ["玉州区", "福绵区", "容县", "陆川县", "博白县", "兴业县", "北流市"]
  }, {
    "value": "百色市",
    "children": ["右江区", "田阳区", "田东县", "德保县", "那坡县", "凌云县", "乐业县", "田林县", "西林县", "隆林各族自治县", "靖西市", "平果市"]
  }, {
    "value": "贺州市",
    "children": ["八步区", "平桂区", "昭平县", "钟山县", "富川瑶族自治县"]
  }, {
    "value": "河池市",
    "children": ["金城江区", "宜州区", "南丹县", "天峨县", "凤山县", "东兰县", "罗城仫佬族自治县", "环江毛南族自治县", "巴马瑶族自治县", "都安瑶族自治县", "大化瑶族自治县"]
  }, {
    "value": "来宾市",
    "children": ["兴宾区", "忻城县", "象州县", "武宣县", "金秀瑶族自治县", "合山市"]
  }, {
    "value": "崇左市",
    "children": ["江州区", "扶绥县", "宁明县", "龙州县", "大新县", "天等县", "凭祥市"]
  }]
}, {
  "value": "海南",
  "children": [{
    "value": "海口市",
    "children": ["秀英区", "龙华区", "琼山区", "美兰区"]
  }, {
    "value": "三亚市",
    "children": ["海棠区", "吉阳区", "天涯区", "崖州区"]
  }, {
    "value": "三沙市",
    "children": ["西沙群岛", "南沙群岛", "中沙群岛的岛礁及其海域"]
  }, {
    "value": "儋州市",
    "children": ["那大镇", "和庆镇", "南丰镇", "大成镇", "雅星镇", "兰洋镇", "光村镇", "木棠镇", "海头镇", "峨蔓镇", "王五镇", "白马井镇", "中和镇", "排浦镇", "东成镇", "新州镇", "洋浦经济开发区", "华南热作学院"]
  }, {
    "value": "省直辖县级行政区划",
    "children": ["五指山市", "琼海市", "文昌市", "万宁市", "东方市", "定安县", "屯昌县", "澄迈县", "临高县", "白沙黎族自治县", "昌江黎族自治县", "乐东黎族自治县", "陵水黎族自治县", "保亭黎族苗族自治县", "琼中黎族苗族自治县"]
  }]
}, {
  "value": "重庆",
  "children": [{
    "value": "市辖区",
    "children": ["万州区", "涪陵区", "渝中区", "大渡口区", "江北区", "沙坪坝区", "九龙坡区", "南岸区", "北碚区", "綦江区", "大足区", "渝北区", "巴南区", "黔江区", "长寿区", "江津区", "合川区", "永川区", "南川区", "璧山区", "铜梁区", "潼南区", "荣昌区", "开州区", "梁平区", "武隆区"]
  }, {
    "value": "县",
    "children": ["城口县", "丰都县", "垫江县", "忠县", "云阳县", "奉节县", "巫山县", "巫溪县", "石柱土家族自治县", "秀山土家族苗族自治县", "酉阳土家族苗族自治县", "彭水苗族土家族自治县"]
  }]
}, {
  "value": "四川",
  "children": [{
    "value": "成都市",
    "children": ["锦江区", "青羊区", "金牛区", "武侯区", "成华区", "龙泉驿区", "青白江区", "新都区", "温江区", "双流区", "郫都区", "新津区", "金堂县", "大邑县", "蒲江县", "都江堰市", "彭州市", "邛崃市", "崇州市", "简阳市"]
  }, {
    "value": "自贡市",
    "children": ["自流井区", "贡井区", "大安区", "沿滩区", "荣县", "富顺县"]
  }, {
    "value": "攀枝花市",
    "children": ["东区", "西区", "仁和区", "米易县", "盐边县"]
  }, {
    "value": "泸州市",
    "children": ["江阳区", "纳溪区", "龙马潭区", "泸县", "合江县", "叙永县", "古蔺县"]
  }, {
    "value": "德阳市",
    "children": ["旌阳区", "罗江区", "中江县", "广汉市", "什邡市", "绵竹市"]
  }, {
    "value": "绵阳市",
    "children": ["涪城区", "游仙区", "安州区", "三台县", "盐亭县", "梓潼县", "北川羌族自治县", "平武县", "江油市"]
  }, {
    "value": "广元市",
    "children": ["利州区", "昭化区", "朝天区", "旺苍县", "青川县", "剑阁县", "苍溪县"]
  }, {
    "value": "遂宁市",
    "children": ["船山区", "安居区", "蓬溪县", "大英县", "射洪市"]
  }, {
    "value": "内江市",
    "children": ["市中区", "东兴区", "威远县", "资中县", "隆昌市"]
  }, {
    "value": "乐山市",
    "children": ["市中区", "沙湾区", "五通桥区", "金口河区", "犍为县", "井研县", "夹江县", "沐川县", "峨边彝族自治县", "马边彝族自治县", "峨眉山市"]
  }, {
    "value": "南充市",
    "children": ["顺庆区", "高坪区", "嘉陵区", "南部县", "营山县", "蓬安县", "仪陇县", "西充县", "阆中市"]
  }, {
    "value": "眉山市",
    "children": ["东坡区", "彭山区", "仁寿县", "洪雅县", "丹棱县", "青神县"]
  }, {
    "value": "宜宾市",
    "children": ["翠屏区", "南溪区", "叙州区", "江安县", "长宁县", "高县", "珙县", "筠连县", "兴文县", "屏山县"]
  }, {
    "value": "广安市",
    "children": ["广安区", "前锋区", "岳池县", "武胜县", "邻水县", "华蓥市"]
  }, {
    "value": "达州市",
    "children": ["通川区", "达川区", "宣汉县", "开江县", "大竹县", "渠县", "万源市"]
  }, {
    "value": "雅安市",
    "children": ["雨城区", "名山区", "荥经县", "汉源县", "石棉县", "天全县", "芦山县", "宝兴县"]
  }, {
    "value": "巴中市",
    "children": ["巴州区", "恩阳区", "通江县", "南江县", "平昌县"]
  }, {
    "value": "资阳市",
    "children": ["雁江区", "安岳县", "乐至县"]
  }, {
    "value": "阿坝藏族羌族自治州",
    "children": ["马尔康市", "汶川县", "理县", "茂县", "松潘县", "九寨沟县", "金川县", "小金县", "黑水县", "壤塘县", "阿坝县", "若尔盖县", "红原县"]
  }, {
    "value": "甘孜藏族自治州",
    "children": ["康定市", "泸定县", "丹巴县", "九龙县", "雅江县", "道孚县", "炉霍县", "甘孜县", "新龙县", "德格县", "白玉县", "石渠县", "色达县", "理塘县", "巴塘县", "乡城县", "稻城县", "得荣县"]
  }, {
    "value": "凉山彝族自治州",
    "children": ["西昌市", "会理市", "木里藏族自治县", "盐源县", "德昌县", "会东县", "宁南县", "普格县", "布拖县", "金阳县", "昭觉县", "喜德县", "冕宁县", "越西县", "甘洛县", "美姑县", "雷波县"]
  }]
}, {
  "value": "贵州",
  "children": [{
    "value": "贵阳市",
    "children": ["南明区", "云岩区", "花溪区", "乌当区", "白云区", "观山湖区", "开阳县", "息烽县", "修文县", "清镇市"]
  }, {
    "value": "六盘水市",
    "children": ["钟山区", "六枝特区", "水城区", "盘州市"]
  }, {
    "value": "遵义市",
    "children": ["红花岗区", "汇川区", "播州区", "桐梓县", "绥阳县", "正安县", "道真仡佬族苗族自治县", "务川仡佬族苗族自治县", "凤冈县", "湄潭县", "余庆县", "习水县", "赤水市", "仁怀市"]
  }, {
    "value": "安顺市",
    "children": ["西秀区", "平坝区", "普定县", "镇宁布依族苗族自治县", "关岭布依族苗族自治县", "紫云苗族布依族自治县"]
  }, {
    "value": "毕节市",
    "children": ["七星关区", "大方县", "金沙县", "织金县", "纳雍县", "威宁彝族回族苗族自治县", "赫章县", "黔西市"]
  }, {
    "value": "铜仁市",
    "children": ["碧江区", "万山区", "江口县", "玉屏侗族自治县", "石阡县", "思南县", "印江土家族苗族自治县", "德江县", "沿河土家族自治县", "松桃苗族自治县"]
  }, {
    "value": "黔西南布依族苗族自治州",
    "children": ["兴义市", "兴仁市", "普安县", "晴隆县", "贞丰县", "望谟县", "册亨县", "安龙县"]
  }, {
    "value": "黔东南苗族侗族自治州",
    "children": ["凯里市", "黄平县", "施秉县", "三穗县", "镇远县", "岑巩县", "天柱县", "锦屏县", "剑河县", "台江县", "黎平县", "榕江县", "从江县", "雷山县", "麻江县", "丹寨县"]
  }, {
    "value": "黔南布依族苗族自治州",
    "children": ["都匀市", "福泉市", "荔波县", "贵定县", "瓮安县", "独山县", "平塘县", "罗甸县", "长顺县", "龙里县", "惠水县", "三都水族自治县"]
  }]
}, {
  "value": "云南",
  "children": [{
    "value": "昆明市",
    "children": ["五华区", "盘龙区", "官渡区", "西山区", "东川区", "呈贡区", "晋宁区", "富民县", "宜良县", "石林彝族自治县", "嵩明县", "禄劝彝族苗族自治县", "寻甸回族彝族自治县", "安宁市"]
  }, {
    "value": "曲靖市",
    "children": ["麒麟区", "沾益区", "马龙区", "陆良县", "师宗县", "罗平县", "富源县", "会泽县", "宣威市"]
  }, {
    "value": "玉溪市",
    "children": ["红塔区", "江川区", "通海县", "华宁县", "易门县", "峨山彝族自治县", "新平彝族傣族自治县", "元江哈尼族彝族傣族自治县", "澄江市"]
  }, {
    "value": "保山市",
    "children": ["隆阳区", "施甸县", "龙陵县", "昌宁县", "腾冲市"]
  }, {
    "value": "昭通市",
    "children": ["昭阳区", "鲁甸县", "巧家县", "盐津县", "大关县", "永善县", "绥江县", "镇雄县", "彝良县", "威信县", "水富市"]
  }, {
    "value": "丽江市",
    "children": ["古城区", "玉龙纳西族自治县", "永胜县", "华坪县", "宁蒗彝族自治县"]
  }, {
    "value": "普洱市",
    "children": ["思茅区", "宁洱哈尼族彝族自治县", "墨江哈尼族自治县", "景东彝族自治县", "景谷傣族彝族自治县", "镇沅彝族哈尼族拉祜族自治县", "江城哈尼族彝族自治县", "孟连傣族拉祜族佤族自治县", "澜沧拉祜族自治县", "西盟佤族自治县"]
  }, {
    "value": "临沧市",
    "children": ["临翔区", "凤庆县", "云县", "永德县", "镇康县", "双江拉祜族佤族布朗族傣族自治县", "耿马傣族佤族自治县", "沧源佤族自治县"]
  }, {
    "value": "楚雄彝族自治州",
    "children": ["楚雄市", "禄丰市", "双柏县", "牟定县", "南华县", "姚安县", "大姚县", "永仁县", "元谋县", "武定县"]
  }, {
    "value": "红河哈尼族彝族自治州",
    "children": ["个旧市", "开远市", "蒙自市", "弥勒市", "屏边苗族自治县", "建水县", "石屏县", "泸西县", "元阳县", "红河县", "金平苗族瑶族傣族自治县", "绿春县", "河口瑶族自治县"]
  }, {
    "value": "文山壮族苗族自治州",
    "children": ["文山市", "砚山县", "西畴县", "麻栗坡县", "马关县", "丘北县", "广南县", "富宁县"]
  }, {
    "value": "西双版纳傣族自治州",
    "children": ["景洪市", "勐海县", "勐腊县"]
  }, {
    "value": "大理白族自治州",
    "children": ["大理市", "漾濞彝族自治县", "祥云县", "宾川县", "弥渡县", "南涧彝族自治县", "巍山彝族回族自治县", "永平县", "云龙县", "洱源县", "剑川县", "鹤庆县"]
  }, {
    "value": "德宏傣族景颇族自治州",
    "children": ["瑞丽市", "芒市", "梁河县", "盈江县", "陇川县"]
  }, {
    "value": "怒江傈僳族自治州",
    "children": ["泸水市", "福贡县", "贡山独龙族怒族自治县", "兰坪白族普米族自治县"]
  }, {
    "value": "迪庆藏族自治州",
    "children": ["香格里拉市", "德钦县", "维西傈僳族自治县"]
  }]
}, {
  "value": "西藏",
  "children": [{
    "value": "拉萨市",
    "children": ["城关区", "堆龙德庆区", "达孜区", "林周县", "当雄县", "尼木县", "曲水县", "墨竹工卡县", "格尔木藏青工业园区", "拉萨经济技术开发区", "西藏文化旅游创意园区", "达孜工业园区"]
  }, {
    "value": "日喀则市",
    "children": ["桑珠孜区", "南木林县", "江孜县", "定日县", "萨迦县", "拉孜县", "昂仁县", "谢通门县", "白朗县", "仁布县", "康马县", "定结县", "仲巴县", "亚东县", "吉隆县", "聂拉木县", "萨嘎县", "岗巴县"]
  }, {
    "value": "昌都市",
    "children": ["卡若区", "江达县", "贡觉县", "类乌齐县", "丁青县", "察雅县", "八宿县", "左贡县", "芒康县", "洛隆县", "边坝县"]
  }, {
    "value": "林芝市",
    "children": ["巴宜区", "工布江达县", "墨脱县", "波密县", "察隅县", "朗县", "米林市"]
  }, {
    "value": "山南市",
    "children": ["乃东区", "扎囊县", "贡嘎县", "桑日县", "琼结县", "曲松县", "措美县", "洛扎县", "加查县", "隆子县", "浪卡子县", "错那市"]
  }, {
    "value": "那曲市",
    "children": ["色尼区", "嘉黎县", "比如县", "聂荣县", "安多县", "申扎县", "索县", "班戈县", "巴青县", "尼玛县", "双湖县"]
  }, {
    "value": "阿里地区",
    "children": ["普兰县", "札达县", "噶尔县", "日土县", "革吉县", "改则县", "措勤县"]
  }]
}, {
  "value": "陕西",
  "children": [{
    "value": "西安市",
    "children": ["新城区", "碑林区", "莲湖区", "灞桥区", "未央区", "雁塔区", "阎良区", "临潼区", "长安区", "高陵区", "鄠邑区", "蓝田县", "周至县"]
  }, {
    "value": "铜川市",
    "children": ["王益区", "印台区", "耀州区", "宜君县"]
  }, {
    "value": "宝鸡市",
    "children": ["渭滨区", "金台区", "陈仓区", "凤翔区", "岐山县", "扶风县", "眉县", "陇县", "千阳县", "麟游县", "凤县", "太白县"]
  }, {
    "value": "咸阳市",
    "children": ["秦都区", "杨陵区", "渭城区", "三原县", "泾阳县", "乾县", "礼泉县", "永寿县", "长武县", "旬邑县", "淳化县", "武功县", "兴平市", "彬州市"]
  }, {
    "value": "渭南市",
    "children": ["临渭区", "华州区", "潼关县", "大荔县", "合阳县", "澄城县", "蒲城县", "白水县", "富平县", "韩城市", "华阴市"]
  }, {
    "value": "延安市",
    "children": ["宝塔区", "安塞区", "延长县", "延川县", "志丹县", "吴起县", "甘泉县", "富县", "洛川县", "宜川县", "黄龙县", "黄陵县", "子长市"]
  }, {
    "value": "汉中市",
    "children": ["汉台区", "南郑区", "城固县", "洋县", "西乡县", "勉县", "宁强县", "略阳县", "镇巴县", "留坝县", "佛坪县"]
  }, {
    "value": "榆林市",
    "children": ["榆阳区", "横山区", "府谷县", "靖边县", "定边县", "绥德县", "米脂县", "佳县", "吴堡县", "清涧县", "子洲县", "神木市"]
  }, {
    "value": "安康市",
    "children": ["汉滨区", "汉阴县", "石泉县", "宁陕县", "紫阳县", "岚皋县", "平利县", "镇坪县", "白河县", "旬阳市"]
  }, {
    "value": "商洛市",
    "children": ["商州区", "洛南县", "丹凤县", "商南县", "山阳县", "镇安县", "柞水县"]
  }]
}, {
  "value": "甘肃",
  "children": [{
    "value": "兰州市",
    "children": ["城关区", "七里河区", "西固区", "安宁区", "红古区", "永登县", "皋兰县", "榆中县", "兰州新区"]
  }, {
    "value": "嘉峪关市",
    "children": ["雄关街道", "钢城街道", "新城镇", "峪泉镇", "文殊镇"]
  }, {
    "value": "金昌市",
    "children": ["金川区", "永昌县"]
  }, {
    "value": "白银市",
    "children": ["白银区", "平川区", "靖远县", "会宁县", "景泰县"]
  }, {
    "value": "天水市",
    "children": ["秦州区", "麦积区", "清水县", "秦安县", "甘谷县", "武山县", "张家川回族自治县"]
  }, {
    "value": "武威市",
    "children": ["凉州区", "民勤县", "古浪县", "天祝藏族自治县"]
  }, {
    "value": "张掖市",
    "children": ["甘州区", "肃南裕固族自治县", "民乐县", "临泽县", "高台县", "山丹县"]
  }, {
    "value": "平凉市",
    "children": ["崆峒区", "泾川县", "灵台县", "崇信县", "庄浪县", "静宁县", "华亭市"]
  }, {
    "value": "酒泉市",
    "children": ["肃州区", "金塔县", "瓜州县", "肃北蒙古族自治县", "阿克塞哈萨克族自治县", "玉门市", "敦煌市"]
  }, {
    "value": "庆阳市",
    "children": ["西峰区", "庆城县", "环县", "华池县", "合水县", "正宁县", "宁县", "镇原县"]
  }, {
    "value": "定西市",
    "children": ["安定区", "通渭县", "陇西县", "渭源县", "临洮县", "漳县", "岷县"]
  }, {
    "value": "陇南市",
    "children": ["武都区", "成县", "文县", "宕昌县", "康县", "西和县", "礼县", "徽县", "两当县"]
  }, {
    "value": "临夏回族自治州",
    "children": ["临夏市", "临夏县", "康乐县", "永靖县", "广河县", "和政县", "东乡族自治县", "积石山保安族东乡族撒拉族自治县"]
  }, {
    "value": "甘南藏族自治州",
    "children": ["合作市", "临潭县", "卓尼县", "舟曲县", "迭部县", "玛曲县", "碌曲县", "夏河县"]
  }]
}, {
  "value": "青海",
  "children": [{
    "value": "西宁市",
    "children": ["城东区", "城中区", "城西区", "城北区", "湟中区", "大通回族土族自治县", "湟源县"]
  }, {
    "value": "海东市",
    "children": ["乐都区", "平安区", "民和回族土族自治县", "互助土族自治县", "化隆回族自治县", "循化撒拉族自治县"]
  }, {
    "value": "海北藏族自治州",
    "children": ["门源回族自治县", "祁连县", "海晏县", "刚察县"]
  }, {
    "value": "黄南藏族自治州",
    "children": ["同仁市", "尖扎县", "泽库县", "河南蒙古族自治县"]
  }, {
    "value": "海南藏族自治州",
    "children": ["共和县", "同德县", "贵德县", "兴海县", "贵南县"]
  }, {
    "value": "果洛藏族自治州",
    "children": ["玛沁县", "班玛县", "甘德县", "达日县", "久治县", "玛多县"]
  }, {
    "value": "玉树藏族自治州",
    "children": ["玉树市", "杂多县", "称多县", "治多县", "囊谦县", "曲麻莱县"]
  }, {
    "value": "海西蒙古族藏族自治州",
    "children": ["格尔木市", "德令哈市", "茫崖市", "乌兰县", "都兰县", "天峻县", "大柴旦行政委员会"]
  }]
}, {
  "value": "宁夏回族",
  "children": [{
    "value": "银川市",
    "children": ["兴庆区", "西夏区", "金凤区", "永宁县", "贺兰县", "灵武市"]
  }, {
    "value": "石嘴山市",
    "children": ["大武口区", "惠农区", "平罗县"]
  }, {
    "value": "吴忠市",
    "children": ["利通区", "红寺堡区", "盐池县", "同心县", "青铜峡市"]
  }, {
    "value": "固原市",
    "children": ["原州区", "西吉县", "隆德县", "泾源县", "彭阳县"]
  }, {
    "value": "中卫市",
    "children": ["沙坡头区", "中宁县", "海原县"]
  }]
}, {
  "value": "新疆维吾尔",
  "children": [{
    "value": "乌鲁木齐市",
    "children": ["天山区", "沙依巴克区", "新市区", "水磨沟区", "头屯河区", "达坂城区", "米东区", "乌鲁木齐县"]
  }, {
    "value": "克拉玛依市",
    "children": ["独山子区", "克拉玛依区", "白碱滩区", "乌尔禾区"]
  }, {
    "value": "吐鲁番市",
    "children": ["高昌区", "鄯善县", "托克逊县"]
  }, {
    "value": "哈密市",
    "children": ["伊州区", "巴里坤哈萨克自治县", "伊吾县"]
  }, {
    "value": "昌吉回族自治州",
    "children": ["昌吉市", "阜康市", "呼图壁县", "玛纳斯县", "奇台县", "吉木萨尔县", "木垒哈萨克自治县"]
  }, {
    "value": "博尔塔拉蒙古自治州",
    "children": ["博乐市", "阿拉山口市", "精河县", "温泉县"]
  }, {
    "value": "巴音郭楞蒙古自治州",
    "children": ["库尔勒市", "轮台县", "尉犁县", "若羌县", "且末县", "焉耆回族自治县", "和静县", "和硕县", "博湖县"]
  }, {
    "value": "阿克苏地区",
    "children": ["阿克苏市", "库车市", "温宿县", "沙雅县", "新和县", "拜城县", "乌什县", "阿瓦提县", "柯坪县"]
  }, {
    "value": "克孜勒苏柯尔克孜自治州",
    "children": ["阿图什市", "阿克陶县", "阿合奇县", "乌恰县"]
  }, {
    "value": "喀什地区",
    "children": ["喀什市", "疏附县", "疏勒县", "英吉沙县", "泽普县", "莎车县", "叶城县", "麦盖提县", "岳普湖县", "伽师县", "巴楚县", "塔什库尔干塔吉克自治县"]
  }, {
    "value": "和田地区",
    "children": ["和田市", "和田县", "墨玉县", "皮山县", "洛浦县", "策勒县", "于田县", "民丰县"]
  }, {
    "value": "伊犁哈萨克自治州",
    "children": ["伊宁市", "奎屯市", "霍尔果斯市", "伊宁县", "察布查尔锡伯自治县", "霍城县", "巩留县", "新源县", "昭苏县", "特克斯县", "尼勒克县"]
  }, {
    "value": "塔城地区",
    "children": ["塔城市", "乌苏市", "沙湾市", "额敏县", "托里县", "裕民县", "和布克赛尔蒙古自治县"]
  }, {
    "value": "阿勒泰地区",
    "children": ["阿勒泰市", "布尔津县", "富蕴县", "福海县", "哈巴河县", "青河县", "吉木乃县"]
  }, {
    "value": "自治区直辖县级行政区划",
    "children": ["石河子市", "阿拉尔市", "图木舒克市", "五家渠市", "北屯市", "铁门关市", "双河市", "可克达拉市", "昆玉市", "胡杨河市", "新星市", "白杨市"]
  }]
}];

/***/ }),

/***/ "./src/data/formulas.ts":
/*!******************************!*\
  !*** ./src/data/formulas.ts ***!
  \******************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony exports recommendedFormulas, convertToFormulaCardData, getRecommendedFormulas, getRecommendedFormulasForCard, getFormulaById, getFormulasByType, getFormulasByTag, getUserFormulas */
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/toConsumableArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/toConsumableArray.js");


var recommendedFormulas = [{
  id: "sweet-d003",
  code: "#SWEET-D003",
  name: "糖渍回忆",
  name_en: "Sugared Memory",
  user_persona: {
    title: "甜梦型",
    description: "他们像是被糖衣包裹的记忆收藏家，在日常的细节中寻找温柔和趣味。习惯用轻盈的方式化解沉重，对世界始终保有好奇与柔软。正如双子般机敏灵动，又带着塔罗愚者的浪漫冒险气息，天真却不浮浅，甜美而不粘腻。"
  },
  notes: {
    top: "初闻之际，如清晨拉开窗帘，空气中弥漫着甜点铺刚出炉的香气，带着一丝顽皮与惊喜。",
    middle: "温柔的花香与蜂蜜交融，像童年午后熟悉的光影，缓慢而深情地流动，唤醒内心的柔软与安宁。",
    base: "木质与香草在尾调融合，仿佛一封多年未拆的信，封存着关于爱、时间与回忆的温暖余韵。"
  },
  type: "美食调（甜香）",
  lasting_time: "6小时左右",
  price: 5.99,
  imageUrl: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/julia-zolotova-M_xIaxQE3Ms-unsplash.jpg",
  isRecommended: true
}, {
  id: "fresh-s001",
  code: "#FRESH-S001",
  name: "晨露诗篇",
  name_en: "Morning Dew Poetry",
  user_persona: {
    title: "清新型",
    description: "他们是自然的信徒，喜欢在简单中发现美好。如春风般轻盈，总能在繁忙中保持内心的宁静与清澈。"
  },
  notes: {
    top: "清晨的第一缕阳光洒在青草上，带着露珠的清香和薄荷的凉意，瞬间唤醒沉睡的感官。",
    middle: "淡雅的白茶香与铃兰的纯净交织，如山间清泉般纯净透彻，让人心境平和。",
    base: "轻柔的麝香与檀香作底，如云朵般轻盈，留下淡淡的禅意与宁静。"
  },
  type: "清新调",
  lasting_time: "4-5小时",
  price: 4.99,
  imageUrl: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/julia-zolotova-M_xIaxQE3Ms-unsplash.jpg",
  isRecommended: true
}, {
  id: "elegant-e002",
  code: "#ELEGANT-E002",
  name: "夜色华尔兹",
  name_en: "Midnight Waltz",
  user_persona: {
    title: "优雅型",
    description: "他们如夜色中的华尔兹，优雅而神秘。善于在细节中展现品味，总是散发着从容不迫的魅力。"
  },
  notes: {
    top: "黑醋栗的神秘与粉红胡椒的微辣交融，如夜幕降临前的最后一抹霞光，充满诱惑。",
    middle: "经典花香的三重奏，如舞会上的华尔兹，优雅而富有层次，每一个转身都是惊喜。",
    base: "温暖的琥珀与神秘的广藿香缠绵，如午夜的拥抱，深情而持久。"
  },
  type: "花香调（优雅）",
  lasting_time: "8-10小时",
  price: 7.99,
  imageUrl: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/julia-zolotova-M_xIaxQE3Ms-unsplash.jpg",
  isRecommended: true
}, {
  id: "energetic-v003",
  code: "#ENERGETIC-V003",
  name: "活力晨光",
  name_en: "Vibrant Dawn",
  user_persona: {
    title: "活力型",
    description: "他们是生活的行动派，充满正能量。如初升的太阳般热情，总能感染身边的每一个人。"
  },
  notes: {
    top: "葡萄柚的酸甜与橙花的清香混合，生姜带来微微的辛辣，如清晨的第一杯咖啡般提神醒脑。",
    middle: "海盐的清新与香草的宁静形成对比，如海风吹过薰衣草田，自由而奔放。",
    base: "温暖的木质调作底，如坚实的大地支撑着自由的灵魂，充满力量感。"
  },
  type: "柑橘调（活力）",
  lasting_time: "5-6小时",
  price: 5.49,
  imageUrl: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/julia-zolotova-M_xIaxQE3Ms-unsplash.jpg",
  isRecommended: true
}];

// 转换为FormulaCard所需的数据格式
var convertToFormulaCardData = function convertToFormulaCardData(formulaData) {
  // 获取香调的主要成分
  var allAccords = [formulaData.notes.top, formulaData.notes.middle, formulaData.notes.base];

  // 根据类型设置渐变色
  var getGradientByType = function getGradientByType(type) {
    if (type.includes('甜香') || type.includes('美食')) return 'from-pink-400 to-rose-500';
    if (type.includes('清新')) return 'from-green-400 to-emerald-500';
    if (type.includes('优雅') || type.includes('花香')) return 'from-purple-400 to-indigo-500';
    if (type.includes('活力') || type.includes('柑橘')) return 'from-orange-400 to-yellow-500';
    return 'from-blue-400 to-cyan-500';
  };

  // 根据类型设置配色方案
  var getColorSchemeByType = function getColorSchemeByType(type) {
    if (type.includes('甜香') || type.includes('美食')) return ['#ec4899', '#f97316', '#10b981', '#f3f4f6'];
    if (type.includes('清新')) return ['#10b981', '#06b6d4', '#3b82f6', '#f3f4f6'];
    if (type.includes('优雅') || type.includes('花香')) return ['#8b5cf6', '#6366f1', '#f59e0b', '#f3f4f6'];
    if (type.includes('活力') || type.includes('柑橘')) return ['#f97316', '#eab308', '#10b981', '#f3f4f6'];
    return ['#3b82f6', '#06b6d4', '#10b981', '#f3f4f6'];
  };
  return {
    id: parseInt(formulaData.id.replace(/\D/g, '')) || Math.random() * 1000,
    name: formulaData.name,
    description: "".concat(formulaData.name_en, " \xB7 ").concat(formulaData.type),
    type: formulaData.type,
    created: new Date().toISOString().split('T')[0],
    notes: allAccords.slice(0, 3),
    // 取前3个主要香调
    rating: 0,
    review: '',
    usageCount: 0,
    location: '系统推荐',
    status: 'trial',
    statusText: '推荐体验',
    isFavorited: false,
    colorScheme: getColorSchemeByType(formulaData.type),
    imageUrl: formulaData.imageUrl,
    gradient: getGradientByType(formulaData.type),
    features: "".concat(formulaData.notes.top, " \u9002\u5408").concat(formulaData.user_persona.title, "\u4EBA\u683C\uFF0C").concat(formulaData.type, "\u7684\u7ECF\u5178\u4EE3\u8868\u3002")
  };
};

// 获取推荐配方
var getRecommendedFormulas = function getRecommendedFormulas() {
  return recommendedFormulas.filter(function (formula) {
    return formula.isRecommended;
  });
};

// 获取转换后的FormulaCard数据
var getRecommendedFormulasForCard = function getRecommendedFormulasForCard() {
  return getRecommendedFormulas().map(convertToFormulaCardData);
};

// 根据ID获取配方
var getFormulaById = function getFormulaById(id) {
  return recommendedFormulas.find(function (formula) {
    return formula.id === id;
  });
};

// 根据类型筛选配方
var getFormulasByType = function getFormulasByType(type) {
  return recommendedFormulas.filter(function (formula) {
    return formula.type.includes(type);
  });
};

// 根据标签筛选配方
var getFormulasByTag = function getFormulasByTag(tag) {
  return recommendedFormulas.filter(function (formula) {
    return formula.type.includes(tag);
  });
};

// 为我的配方页面创建模拟用户配方数据
var getUserFormulas = function getUserFormulas() {
  return [{
    id: 1,
    name: '梦幻花园',
    description: '清新花香调 · 浪漫优雅',
    type: '花香调配方',
    created: '2024-01-15',
    notes: ['柑橘', '玫瑰', '麝香', '檀香'],
    rating: 5,
    review: '香味层次非常丰富，持香时间很长。特别适合春天使用，让人感觉很清新自然。朋友们都说很好闻！',
    usageCount: 3,
    location: '上海静安寺店',
    status: 'used',
    statusText: '已使用',
    isFavorited: true,
    colorScheme: ['#7c3aed', '#f59e0b', '#10b981', '#f3f4f6'],
    imageUrl: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/julia-zolotova-M_xIaxQE3Ms-unsplash.jpg',
    gradient: 'from-pink-400 to-rose-500',
    features: '柑橘前调带来清新活力，玫瑰花心注入浪漫气息，麝香与檀香的温暖基调创造出持久的优雅魅力。适合追求浪漫气质的现代女性。'
  }].concat((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_0__["default"])(getRecommendedFormulasForCard().map(function (formula) {
    return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_1__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_1__["default"])({}, formula), {}, {
      id: formula.id + 100,
      // 避免ID冲突
      created: '2024-01-20',
      rating: 0,
      review: '',
      usageCount: 0,
      location: '系统推荐',
      status: 'trial',
      statusText: '推荐体验',
      isFavorited: Math.random() > 0.7 // 随机收藏状态
    });
  })));
};

/***/ }),

/***/ "./src/data/imgUrl.ts":
/*!****************************!*\
  !*** ./src/data/imgUrl.ts ***!
  \****************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "imgUrl": function() { return /* binding */ imgUrl; }
/* harmony export */ });
/* unused harmony export FONT_URL */
var imgUrl = {
  sprayStart: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/spraystart.png',
  sprayEnd: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/sprayend.png',
  xiangXiaoShi: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/ip.png',
  buy: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/141751854356_.pic.jpg'
};
var FONT_URL = "https://odefonts.oss-cn-shanghai.aliyuncs.com/siyuansong/SourceHanSerifCN-Light.otf";

/***/ }),

/***/ "./src/data/index.ts":
/*!***************************!*\
  !*** ./src/data/index.ts ***!
  \***************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "imgUrl": function() { return /* reexport safe */ _imgUrl__WEBPACK_IMPORTED_MODULE_2__.imgUrl; }
/* harmony export */ });
/* harmony import */ var _areaData__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./areaData */ "./src/data/areaData.ts");
/* harmony import */ var _formulas__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./formulas */ "./src/data/formulas.ts");
/* harmony import */ var _imgUrl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./imgUrl */ "./src/data/imgUrl.ts");
/* harmony import */ var _route__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./route */ "./src/data/route.ts");
/* harmony import */ var _myPageData__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./myPageData */ "./src/data/myPageData.ts");
/* harmony import */ var _orderData__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./orderData */ "./src/data/orderData.ts");
/* harmony import */ var _question__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./question */ "./src/data/question.ts");
// 导出地区数据


// 导出配方数据


// 导出图片URL数据


// 导出路由数据


// 导出我的页面数据


// 导出订单数据


// 导出问卷数据


/***/ }),

/***/ "./src/data/myPageData.ts":
/*!********************************!*\
  !*** ./src/data/myPageData.ts ***!
  \********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "defaultUserInfo": function() { return /* binding */ defaultUserInfo; },
/* harmony export */   "settingItems": function() { return /* binding */ settingItems; }
/* harmony export */ });
/* unused harmony export defaultOrderStats */
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../assets */ "./src/assets/index.ts");


// 用户信息类型定义

// 订单统计类型定义

// 设置菜单项类型定义

// 默认用户信息
var defaultUserInfo = {
  name: 'Sophia',
  status: '今日已使用香氛 ✅',
  avatarUrl: '/assets/images/user-avatar.jpg',
  level: 12
};

// 默认订单统计数据
var defaultOrderStats = {
  pending: 2,
  // 待使用
  experience: 1,
  // 喷香体验  
  purchase: 15,
  // 香水购买
  completed: 3 // 已完成
};

// 设置菜单项数据
var settingItems = [{
  id: 1,
  title: '联系客服',
  icon: _assets__WEBPACK_IMPORTED_MODULE_0__.contact,
  path: '/pages/customer-service/index',
  openType: 'contact'
}, {
  id: 2,
  title: '用户协议',
  icon: _assets__WEBPACK_IMPORTED_MODULE_0__.serviceItem,
  path: '/pages/user-agreement/index'
}, {
  id: 3,
  title: '关于我们',
  icon: _assets__WEBPACK_IMPORTED_MODULE_0__.about,
  description: '关注公众号获取更多资讯',
  path: '/pages/about/index'
}];

/***/ }),

/***/ "./src/data/orderData.ts":
/*!*******************************!*\
  !*** ./src/data/orderData.ts ***!
  \*******************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony exports defaultOrders, orderDetailData, defaultShippingSteps, tabOptions */
// 订单类型定义

// 订单详情类型定义

// 物流步骤类型定义

// 标签页类型定义

// 默认订单数据
var defaultOrders = [{
  id: 1,
  orderNumber: 'NF202403001',
  perfumeName: '午夜花香',
  type: 'experience',
  typeText: '喷香体验',
  status: 'completed',
  statusText: '已完成',
  createTime: '2024-03-1514:23',
  price: 9.9,
  imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=200&h=200&fit=crop&crop=center'
}, {
  id: 2,
  orderNumber: 'NF202402001',
  perfumeName: '柑橘爆发',
  type: 'purchase',
  typeText: '香水购买',
  status: 'shipped',
  statusText: '已发货',
  createTime: '2024-02-20 09:15',
  price: 198.0,
  imageUrl: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=200&h=200&fit=crop&crop=center'
}, {
  id: 3,
  orderNumber: 'NF202401001',
  perfumeName: '海洋微风',
  type: 'experience',
  typeText: '喷香体验',
  status: 'completed',
  statusText: '已完成',
  createTime: '2024-01-10 16:42',
  price: 12.8,
  imageUrl: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59d32?w=200&h=200&fit=crop&crop=center'
}, {
  id: 4,
  orderNumber: 'NF202312001',
  perfumeName: '森林私语',
  type: 'purchase',
  typeText: '香水购买',
  status: 'cancelled',
  statusText: '已取消',
  createTime: '2023-12-05 11:30',
  price: 259.0,
  imageUrl: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=200&h=200&fit=crop&crop=center'
}];

// 订单详情数据
var orderDetailData = {
  '1': {
    id: 1,
    orderNumber: 'NF202403001',
    perfumeName: '午夜花香',
    type: 'experience',
    typeText: '喷香体验',
    status: 'completed',
    statusText: '已完成',
    createTime: '2024-03-15 20:30',
    price: 9.9,
    imageUrl: '/assets/images/perfume-midnight.jpg',
    description: '深邃神秘的夜晚花香，融合茉莉与玫瑰的优雅'
  },
  '2': {
    id: 2,
    orderNumber: 'NF202402001',
    perfumeName: '柑橘爆发',
    type: 'purchase',
    typeText: '香水购买',
    status: 'shipped',
    statusText: '已发货',
    createTime: '2024-02-20 14:15',
    price: 198.0,
    imageUrl: '/assets/images/perfume-citrus.jpg',
    description: '清新活力的柑橘调香水，带来阳光般的温暖',
    shippingAddress: '北京市朝阳区工体北路88号',
    trackingNumber: 'SF202402001'
  },
  '3': {
    id: 3,
    orderNumber: 'NF202401001',
    perfumeName: '海洋微风',
    type: 'experience',
    typeText: '喷香体验',
    status: 'completed',
    statusText: '已完成',
    createTime: '2024-01-10 16:45',
    price: 12.8,
    imageUrl: '/assets/images/perfume-ocean.jpg',
    description: '清新海洋调，带来海风般的清爽感受'
  },
  '4': {
    id: 4,
    orderNumber: 'NF202312001',
    perfumeName: '森林私语',
    type: 'purchase',
    typeText: '香水购买',
    status: 'cancelled',
    statusText: '已取消',
    createTime: '2023-12-05 10:20',
    price: 259.0,
    imageUrl: '/assets/images/perfume-forest.jpg',
    description: '神秘森林调，木质香调带来深沉的自然气息'
  }
};

// 默认物流步骤数据
var defaultShippingSteps = [{
  step: '订单确认',
  status: 'completed',
  time: '2024-02-20 14:15'
}, {
  step: '商品出库',
  status: 'completed',
  time: '2024-02-21 09:30'
}, {
  step: '运输中',
  status: 'current',
  time: '2024-02-21 15:45'
}, {
  step: '派送中',
  status: 'pending',
  time: ''
}, {
  step: '已签收',
  status: 'pending',
  time: ''
}];

// 标签页配置
var tabOptions = [{
  key: 'all',
  label: '全部'
}, {
  key: 'experience',
  label: '喷香体验'
}, {
  key: 'purchase',
  label: '香水购买'
}, {
  key: 'completed',
  label: '已完成'
}, {
  key: 'cancelled',
  label: '已取消'
}];

/***/ }),

/***/ "./src/data/question.ts":
/*!******************************!*\
  !*** ./src/data/question.ts ***!
  \******************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "welcomeMessage": function() { return /* binding */ welcomeMessage; }
/* harmony export */ });
/* unused harmony export questionare */
var questionare = {
  "success": true,
  "data": {
    "id": "cmdfdsp2200068ophcpdjfk4e",
    "title": "香水偏好问卷",
    "description": "了解您的香水偏好",
    "version": "1.0",
    "isActive": true,
    "createdAt": "2025-07-23T03:05:46.935Z",
    "updatedAt": "2025-07-23T03:05:46.935Z",
    "questions": [{
      "id": "cmdfdsp2200078ophrkv4cypb",
      "questionnaireId": "cmdfdsp2200068ophcpdjfk4e",
      "title": "🌸 嗨！我是你的专属调香师小香～\n\n首先想了解一下，你平时最喜欢哪种类型的香味呢？\n\n这就像选择你的心情一样，告诉我你的第一感觉就好～",
      "description": null,
      "options": ["🍊 清新自然（柑橘、青草、海风）", "🌲 温暖木质（檀香、雪松、琥珀）", "🌹 柔美花香（玫瑰、茉莉、铃兰）", "✨ 神秘东方（香料、麝香、香草）"],
      "isRequired": true,
      "order": 1,
      "createdAt": "2025-07-23T03:05:46.935Z"
    }, {
      "id": "cmdfdsp2200088ophfiwv0aog",
      "questionnaireId": "cmdfdsp2200068ophcpdjfk4e",
      "title": "好的！接下来，你希望这款香水能带给你什么样的心情呢？\n\n还有3道题，加油！ 🌟",
      "description": null,
      "options": ["💝 温柔治愈（像被拥抱的感觉）", "⚡ 清醒自律（充满能量的感觉）", "💫 感性迷人（神秘魅力的感觉）", "🌈 轻松愉悦（快乐自在的感觉）"],
      "isRequired": true,
      "order": 2,
      "createdAt": "2025-07-23T03:05:46.935Z"
    }, {
      "id": "cmdfdsp2200098ophsdqzoet7",
      "questionnaireId": "cmdfdsp2200068ophcpdjfk4e",
      "title": "不错！你主要会在什么场合使用这款香水呢？\n\n还有2道题，快完成了！ 💕",
      "description": null,
      "options": ["💼 日常通勤（办公室、约会）", "💕 亲密约会（浪漫时光）", "🌙 夜晚独处（放松时刻）", "🎉 特殊场合（派对、聚会）"],
      "isRequired": true,
      "order": 3,
      "createdAt": "2025-07-23T03:05:46.935Z"
    }, {
      "id": "cmdfdsp22000a8opha6w9c938",
      "questionnaireId": "cmdfdsp2200068ophcpdjfk4e",
      "title": "很好！最后一个选择性问题：你希望香水的留香时间有多久呢？\n\n最后1道题了！ ✨",
      "description": null,
      "options": ["⏰ 持久留香（8小时以上，陪伴一整天）", "🕐 中等时长（4-8小时，刚刚好）", "🌬️ 清淡短暂（2-4小时，若隐若现）"],
      "isRequired": true,
      "order": 4,
      "createdAt": "2025-07-23T03:05:46.935Z"
    }, {
      "id": "cmdfdsp22000b8ophy0qrgqmo",
      "questionnaireId": "cmdfdsp2200068ophcpdjfk4e",
      "title": "太棒了！现在，我想听听你的故事～\n\n💭 告诉我一个你记忆中最美好的味道，或者描述一下你希望这款香水能带给你什么样的感受？\n\n比如：雨后青草的清新、阳光晒过的被子、妈妈做的饭菜香...\n\n越详细越好，这样我就能为你调制出最完美的香氛啦～ ✨",
      "description": null,
      "isRequired": false,
      "order": 5,
      "createdAt": "2025-07-23T03:05:46.935Z"
    }]
  },
  "message": "获取问卷详情成功",
  "timestamp": "2025-07-23T03:05:58.703Z"
};

// 欢迎词：
var welcomeMessage = "\n\u2728 \u6B22\u8FCE\u6765\u5230\u4F60\u7684\u4E13\u5C5E\u6C14\u5473\u5B9E\u9A8C\u5BA4\uFF01\n\n\u4F60\u597D\uFF0C\u6211\u662F\u4F60\u7684AI\u8C03\u9999\u5E08\u5C0F\u9999\uFF5E \uD83C\uDF38\n\u65E0\u9700\u731C\u6D4B\uFF0C\u65E0\u9700\u76F2\u9009\u2014\u20143\u5206\u949F\uFF0C\u4E3A\u4F60\u5B9A\u5236\u4E00\u74F6\u7075\u9B42\u6DF1\u5904\u7684\u9999\u6C14\u3002\n\n\u63A5\u4E0B\u6765\uFF0C\u56DE\u7B54\u51E0\u4E2A\u5173\u4E8E\"\u4F60\"\u7684\u5C0F\u95EE\u9898\uFF0C\u89E3\u9501\u4F60\u7684\u672C\u547D\u9999\u914D\u65B9\uFF01\n\u8BA9\u6211\u4EEC\u5F00\u59CB\u8FD9\u6BB5\u9999\u6C1B\u4E4B\u65C5\u5427\uFF5E \uD83D\uDCAB\n";

/***/ }),

/***/ "./src/data/route.ts":
/*!***************************!*\
  !*** ./src/data/route.ts ***!
  \***************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "BASE_URL_DEV": function() { return /* binding */ BASE_URL_DEV; },
/* harmony export */   "BASE_URL_PROD": function() { return /* binding */ BASE_URL_PROD; },
/* harmony export */   "routes": function() { return /* binding */ routes; }
/* harmony export */ });
/* unused harmony export BaseUrl */
var routes = {
  launched: {
    // 用户授权
    userAuth: {
      path: '/auth/wechat/login',
      method: 'POST'
    },
    // 获取推荐配方
    recommend: {
      path: '/recipes/recommended',
      method: 'GET'
    },
    // 获取卡包列表
    getcardlist: {
      path: '/recipes/my',
      method: 'GET'
    },
    createOrder: {
      path: '/orders/experience',
      method: 'POST'
    },
    wepay: {
      path: '/payment/wechat/prepay',
      method: 'POST'
    },
    refreshMachine: {
      path: '/machines/code/:code',
      method: 'GET'
    },
    addFavorite: {
      path: '/recipes/:id/favorite',
      method: 'POST'
    },
    removeFavorite: {
      path: '/recipes/:id/favorite',
      method: 'DELETE'
    },
    // 获取体验订单详情
    getExperienceOrderDetail: {
      path: '/orders/experience/:id',
      method: 'GET'
    },
    // 获取购买订单详情
    getOrder: {
      path: '/orders/purchase',
      method: 'GET'
    },
    getOrderDetail: {
      path: '/orders/purchase/:id',
      method: 'GET'
    },
    getFragranceDetail: {
      path: '/recipes/:id',
      method: 'GET'
    },
    getMessage: {
      path: '/logs',
      method: 'GET'
    },
    aiGenerate: {
      path: '/chat/completions',
      method: 'POST'
    },
    createUserCardRecord: {
      path: '/recipes',
      method: 'POST'
    },
    cardFavorited: {
      path: '/recipes/my',
      method: 'GET'
    },
    getUserInfo: {
      path: '/auth/wechat/login',
      method: 'POST'
    },
    updateUserInfo: {
      path: '/auth/wechat/login',
      method: 'POST'
    },
    getUnlimitedQRCode: {
      path: '/machines/qr-mappings',
      method: 'POST'
    },
    getMessages: {
      path: '/logs',
      method: 'GET'
    },
    getMessageDetail: {
      path: '/logs/:id',
      method: 'GET'
    },
    receiveMessage: {
      path: '/logs',
      method: 'POST'
    },
    uploadAvatar: {
      path: '/file/upload',
      method: 'POST'
    },
    // 香水商城相关接口
    getPerfumeList: {
      path: '/recipes/recommended',
      method: 'GET'
    },
    getPerfumeDetail: {
      path: '/recipes',
      method: 'GET'
    },
    // 地址管理相关接口
    getAddressList: {
      path: '/addresses',
      method: 'GET'
    },
    addAddress: {
      path: '/addresses',
      method: 'POST'
    },
    editAddress: {
      path: '/addresses',
      method: 'PUT'
    },
    deleteAddress: {
      path: '/addresses',
      method: 'DELETE'
    },
    getAddressDetail: {
      path: '/addresses',
      method: 'GET'
    },
    setDefaultAddress: {
      path: '/addresses/:id/default',
      method: 'PUT'
    },
    getAddressDefault: {
      path: '/addresses/default',
      method: 'GET'
    },
    // 查询商品规格
    getPerfumeSize: {
      path: '/prices',
      method: 'GET'
    },
    // 添加操作日志
    addOperLog: {
      path: '/logs',
      method: 'POST'
    },
    // 新增的 API 端点
    // 健康检查
    health: {
      path: '/health',
      method: 'GET'
    },
    chatHealth: {
      path: '/chat/health',
      method: 'GET'
    },
    authHealth: {
      path: '/auth/health',
      method: 'GET'
    },
    recipesHealth: {
      path: '/recipes/health',
      method: 'GET'
    },
    logsHealth: {
      path: '/logs/health',
      method: 'GET'
    },
    ordersHealth: {
      path: '/orders/health',
      method: 'GET'
    },
    pricesHealth: {
      path: '/prices/health',
      method: 'GET'
    },
    addressesHealth: {
      path: '/addresses/health',
      method: 'GET'
    },
    paymentHealth: {
      path: '/payment/health',
      method: 'GET'
    },
    questionnairesHealth: {
      path: '/questionnaires/health',
      method: 'GET'
    },
    ingredientsHealth: {
      path: '/ingredients/health',
      method: 'GET'
    },
    machinesHealth: {
      path: '/machines/health',
      method: 'GET'
    },
    // 聊天相关
    chatModels: {
      path: '/chat/models',
      method: 'GET'
    },
    // 配方相关
    recipesMy: {
      path: '/recipes/my',
      method: 'GET'
    },
    recipesExperienced: {
      path: '/recipes/experienced',
      method: 'GET'
    },
    recipesTypes: {
      path: '/recipes/types',
      method: 'GET'
    },
    recipesCreate: {
      path: '/recipes',
      method: 'POST'
    },
    recipesDetail: {
      path: '/recipes/:id',
      method: 'GET'
    },
    // 日志相关
    logsBatch: {
      path: '/logs/batch',
      method: 'POST'
    },
    logsStats: {
      path: '/logs/stats',
      method: 'GET'
    },
    // 订单相关
    ordersExperience: {
      path: '/orders/experience',
      method: 'POST'
    },
    ordersExperienceList: {
      path: '/orders/experience',
      method: 'GET'
    },
    ordersExperienceDetail: {
      path: '/orders/experience/:id',
      method: 'GET'
    },
    ordersExperienceStatus: {
      path: '/orders/experience/:id/status',
      method: 'PUT'
    },
    ordersPurchase: {
      path: '/orders/purchase',
      method: 'POST'
    },
    ordersPurchaseList: {
      path: '/orders/purchase',
      method: 'GET'
    },
    ordersPurchaseDetail: {
      path: '/orders/purchase/:id',
      method: 'GET'
    },
    ordersPurchaseStatus: {
      path: '/orders/purchase/:id/status',
      method: 'PUT'
    },
    ordersPurchaseShipping: {
      path: '/orders/purchase/:id/shipping',
      method: 'PUT'
    },
    ordersStats: {
      path: '/orders/stats',
      method: 'GET'
    },
    // 获取所有订单
    ordersAll: {
      path: '/orders',
      method: 'GET'
    },
    // 价格相关
    pricesActive: {
      path: '/prices/active',
      method: 'GET'
    },
    pricesGrouped: {
      path: '/prices/grouped',
      method: 'GET'
    },
    pricesByType: {
      path: '/prices/type',
      method: 'GET'
    },
    pricesDetail: {
      path: '/prices/:id',
      method: 'GET'
    },
    // 地址相关
    addressesDefault: {
      path: '/addresses/default',
      method: 'GET'
    },
    // 支付相关
    paymentWechatNotify: {
      path: '/payment/wechat/notify',
      method: 'POST'
    },
    paymentWechatTestSign: {
      path: '/payment/wechat/test-sign',
      method: 'POST'
    },
    paymentWechatConfigCheck: {
      path: '/payment/wechat/config-check',
      method: 'GET'
    },
    paymentWechatQuery: {
      path: '/payment/wechat/query',
      method: 'GET'
    },
    // 问卷相关
    randomQuestionnaire: {
      path: '/questionnaires/random',
      method: 'GET'
    },
    questionnaires: {
      path: '/questionnaires',
      method: 'GET'
    },
    questionnairesDetail: {
      path: '/questionnaires/:id',
      method: 'GET'
    },
    questionnairesCreate: {
      path: '/questionnaires',
      method: 'POST'
    },
    questionnairesUpdate: {
      path: '/questionnaires/:id',
      method: 'PUT'
    },
    questionnairesDelete: {
      path: '/questionnaires/:id',
      method: 'DELETE'
    },
    questionnairesStats: {
      path: '/questionnaires/stats',
      method: 'GET'
    },
    questionnairesStart: {
      path: '/questionnaires/:questionnaireId/start',
      method: 'POST'
    },
    questionnairesUserResponses: {
      path: '/questionnaires/user-responses',
      method: 'GET'
    },
    questionnairesSubmit: {
      path: '/questionnaires/user-responses/:id/submit',
      method: 'POST'
    },
    // 原料相关
    ingredients: {
      path: '/ingredients',
      method: 'GET'
    },
    ingredientsDetail: {
      path: '/ingredients/:id',
      method: 'GET'
    },
    ingredientsCreate: {
      path: '/ingredients',
      method: 'POST'
    },
    ingredientsUpdate: {
      path: '/ingredients/:id',
      method: 'PUT'
    },
    ingredientsDelete: {
      path: '/ingredients/:id',
      method: 'DELETE'
    },
    ingredientsStats: {
      path: '/ingredients/stats',
      method: 'GET'
    },
    ingredientsCategories: {
      path: '/ingredients/categories',
      method: 'GET'
    },
    ingredientsCategoriesDetail: {
      path: '/ingredients/categories/:id',
      method: 'GET'
    },
    ingredientsCategoriesCreate: {
      path: '/ingredients/categories',
      method: 'POST'
    },
    ingredientsCategoriesUpdate: {
      path: '/ingredients/categories/:id',
      method: 'PUT'
    },
    ingredientsCategoriesDelete: {
      path: '/ingredients/categories/:id',
      method: 'DELETE'
    },
    // 点击喷香
    clickSpray: {
      path: '/spray',
      method: 'POST'
    },
    // 机器相关
    machines: {
      path: '/machines',
      method: 'GET'
    },
    machinesDetail: {
      path: '/machines/:id',
      method: 'GET'
    },
    machinesByCode: {
      path: '/machines/code/:code',
      method: 'GET'
    },
    machinesCreate: {
      path: '/machines',
      method: 'POST'
    },
    machinesUpdate: {
      path: '/machines/:id',
      method: 'PUT'
    },
    machinesDelete: {
      path: '/machines/:id',
      method: 'DELETE'
    },
    machinesStats: {
      path: '/machines/stats',
      method: 'GET'
    },
    machinesNozzles: {
      path: '/machines/:id/nozzles',
      method: 'POST'
    },
    machinesNozzlesUpdate: {
      path: '/machines/nozzles/:nozzleId',
      method: 'PUT'
    },
    machinesNozzlesDelete: {
      path: '/machines/nozzles/:nozzleId',
      method: 'DELETE'
    },
    machinesQrMappings: {
      path: '/machines/qr-mappings',
      method: 'POST'
    }
  }
};
var BaseUrl = 'https://hotel.ode.asia/api';
var BASE_URL_DEV = 'https://hotel.ode.asia/shabi/api';
var BASE_URL_PROD = 'https://www.ode.asia/api/ode_mini_new/wxApi';

/***/ }),

/***/ "./src/hooks/useSystemInfo.ts":
/*!************************************!*\
  !*** ./src/hooks/useSystemInfo.ts ***!
  \************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useNavBarInfo": function() { return /* binding */ useNavBarInfo; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _actions_util__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../actions/util */ "./src/actions/util.ts");



function useNavBarInfo() {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({
      statusBarHeight: 20,
      navBarHeight: 44,
      menuButtonTop: 32,
      totalHeight: 0,
      menuButtonBottom: 0
    }),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState, 2),
    navInfo = _useState2[0],
    setNavInfo = _useState2[1];
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    var info = (0,_actions_util__WEBPACK_IMPORTED_MODULE_1__.getNavBarInfo)();
    setNavInfo(info);
  }, []);
  return navInfo;
}

/***/ }),

/***/ "./src/usehooks/index.ts":
/*!*******************************!*\
  !*** ./src/usehooks/index.ts ***!
  \*******************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useNavBarInfo": function() { return /* reexport safe */ _useNavHeight__WEBPACK_IMPORTED_MODULE_6__.useNavBarInfo; },
/* harmony export */   "usePageData": function() { return /* reexport safe */ _usePageData__WEBPACK_IMPORTED_MODULE_4__.usePageData; }
/* harmony export */ });
/* harmony import */ var _useCountdown__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./useCountdown */ "./src/usehooks/useCountdown.ts");
/* harmony import */ var _useDeviceId__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./useDeviceId */ "./src/usehooks/useDeviceId.ts");
/* harmony import */ var _useDeviceModel__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./useDeviceModel */ "./src/usehooks/useDeviceModel.ts");
/* harmony import */ var _useFetch__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./useFetch */ "./src/usehooks/useFetch.ts");
/* harmony import */ var _usePageData__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./usePageData */ "./src/usehooks/usePageData.ts");
/* harmony import */ var _useLoadingHandler__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./useLoadingHandler */ "./src/usehooks/useLoadingHandler.ts");
/* harmony import */ var _useNavHeight__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./useNavHeight */ "./src/usehooks/useNavHeight.ts");
/* harmony import */ var _useTabHeight__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./useTabHeight */ "./src/usehooks/useTabHeight.ts");
/* harmony import */ var _useUser__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./useUser */ "./src/usehooks/useUser.ts");
// 导出所有自定义 hooks










/***/ }),

/***/ "./src/usehooks/useCountdown.ts":
/*!**************************************!*\
  !*** ./src/usehooks/useCountdown.ts ***!
  \**************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export useCountdown */
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);


function useCountdown(_ref) {
  var initialTime = _ref.initialTime,
    onComplete = _ref.onComplete,
    _ref$autoStart = _ref.autoStart,
    autoStart = _ref$autoStart === void 0 ? true : _ref$autoStart;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(initialTime),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(_useState, 2),
    time = _useState2[0],
    setTime = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(autoStart),
    _useState4 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(_useState3, 2),
    isRunning = _useState4[0],
    setIsRunning = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState6 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(_useState5, 2),
    isCompleted = _useState6[0],
    setIsCompleted = _useState6[1];

  // 格式化时间为 MM:SS 格式
  var formatTime = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (seconds) {
    var minutes = Math.floor(seconds / 60);
    var remainingSeconds = seconds % 60;
    return "".concat(minutes.toString().padStart(2, '0'), ":").concat(remainingSeconds.toString().padStart(2, '0'));
  }, []);
  var start = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    setIsRunning(true);
    setIsCompleted(false);
  }, []);
  var pause = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    setIsRunning(false);
  }, []);
  var reset = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    setTime(initialTime);
    setIsRunning(autoStart);
    setIsCompleted(false);
  }, [initialTime, autoStart]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    var intervalId = null;
    if (isRunning && time > 0) {
      intervalId = setInterval(function () {
        setTime(function (prevTime) {
          var newTime = prevTime - 1;
          if (newTime <= 0) {
            setIsRunning(false);
            setIsCompleted(true);
            onComplete === null || onComplete === void 0 || onComplete();
            return 0;
          }
          return newTime;
        });
      }, 1000);
    }
    return function () {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isRunning, time, onComplete]);
  return {
    time: time,
    formattedTime: formatTime(time),
    isRunning: isRunning,
    start: start,
    pause: pause,
    reset: reset,
    isCompleted: isCompleted
  };
}

/***/ }),

/***/ "./src/usehooks/useDeviceId.ts":
/*!*************************************!*\
  !*** ./src/usehooks/useDeviceId.ts ***!
  \*************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export useDeviceId */
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);




var useDeviceId = function useDeviceId() {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState, 2),
    deviceId = _useState2[0],
    setDeviceId = _useState2[1];
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(function () {
    var deviceId = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync('deviceId') || null;
    setDeviceId(deviceId);
  }, []);
  return deviceId;
};

/***/ }),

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

/***/ }),

/***/ "./src/usehooks/useFetch.ts":
/*!**********************************!*\
  !*** ./src/usehooks/useFetch.ts ***!
  \**********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export useFetch */
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/typeof.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/typeof.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");








function useFetch(_ref) {
  var url = _ref.url,
    _ref$method = _ref.method,
    method = _ref$method === void 0 ? 'GET' : _ref$method,
    postData = _ref.postData,
    _ref$isAuthRequired = _ref.isAuthRequired,
    isAuthRequired = _ref$isAuthRequired === void 0 ? true : _ref$isAuthRequired,
    _ref$isDev = _ref.isDev,
    isDev = _ref$isDev === void 0 ? true : _ref$isDev,
    cacheKey = _ref.cacheKey;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState, 2),
    data = _useState2[0],
    setData = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState4 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState3, 2),
    error = _useState4[0],
    setError = _useState4[1];
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    // if (!depend) return

    var token = _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().getStorageSync('token');
    if (!token && url !== _data_route__WEBPACK_IMPORTED_MODULE_2__.routes.launched.recommend.path && isAuthRequired) {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
        title: '请先登录',
        icon: 'none',
        duration: 2000
      });
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().navigateTo({
        url: '/pages/login/login'
      });
      return;
    }
    var baseUrl = isDev ? _data_route__WEBPACK_IMPORTED_MODULE_2__.BASE_URL_DEV : _data_route__WEBPACK_IMPORTED_MODULE_2__.BASE_URL_PROD;
    console.log('baseUrl', baseUrl + url);
    var fetchData = /*#__PURE__*/function () {
      var _ref2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_4__["default"])(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_5__["default"])().m(function _callee() {
        var res, _t;
        return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_5__["default"])().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showLoading({
                title: '加载中...'
              });
              _context.p = 1;
              _context.n = 2;
              return _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().request((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_6__["default"])({
                url: baseUrl + url,
                method: method,
                header: {
                  'Content-Type': 'application/json',
                  Authorization: token
                }
              }, method === 'POST' && postData ? {
                data: postData
              } : {}));
            case 2:
              res = _context.v;
              console.log('res', res);
              if (res.statusCode === 200) {
                // 检查响应数据是否有效
                if (res.data && (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_7__["default"])(res.data) === 'object') {
                  if (res.data.data !== undefined) {
                    setData(res.data.data);
                  } else {
                    setData(res.data);
                  }
                } else {
                  console.warn('API响应数据格式异常:', res.data);
                  setError('数据格式错误');
                }
              } else {
                setError("\u63A5\u53E3\u8FD4\u56DE\u9519\u8BEF code=".concat(res.statusCode));
              }
              _context.n = 4;
              break;
            case 3:
              _context.p = 3;
              _t = _context.v;
              console.error('请求错误:', _t);
              setError('网络请求失败');
            case 4:
              _context.p = 4;
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().hideLoading();
              return _context.f(4);
            case 5:
              return _context.a(2);
          }
        }, _callee, null, [[1, 3, 4, 5]]);
      }));
      return function fetchData() {
        return _ref2.apply(this, arguments);
      };
    }();
    fetchData();
  }, [url, method, isDev, JSON.stringify(postData), cacheKey]);
  return {
    data: data,
    error: error
  };
}

/***/ }),

/***/ "./src/usehooks/useLoadingHandler.ts":
/*!*******************************************!*\
  !*** ./src/usehooks/useLoadingHandler.ts ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export useLoadingHandler */
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);


function useLoadingHandler(_ref) {
  var loading = _ref.loading,
    error = _ref.error,
    _ref$loadingTitle = _ref.loadingTitle,
    loadingTitle = _ref$loadingTitle === void 0 ? '加载中...' : _ref$loadingTitle;
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    if (loading) {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showLoading({
        title: loadingTitle
      });
    } else {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().hideLoading();
    }
    if (error) {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
        title: error,
        icon: 'error',
        duration: 3000
      });
    }
    return function () {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().hideLoading();
    };
  }, [loading, error, loadingTitle]);
}

/***/ }),

/***/ "./src/usehooks/useNavHeight.ts":
/*!**************************************!*\
  !*** ./src/usehooks/useNavHeight.ts ***!
  \**************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useNavBarInfo": function() { return /* binding */ useNavBarInfo; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _actions_util__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/actions/util */ "./src/actions/util.ts");



function useNavBarInfo() {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({
      statusBarHeight: 20,
      navBarHeight: 44,
      menuButtonTop: 32,
      totalHeight: 0,
      menuButtonBottom: 0
    }),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState, 2),
    navInfo = _useState2[0],
    setNavInfo = _useState2[1];
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    var info = (0,_actions_util__WEBPACK_IMPORTED_MODULE_1__.getNavBarInfo)();
    setNavInfo(info);
  }, []);
  return navInfo;
}

/***/ }),

/***/ "./src/usehooks/usePageData.ts":
/*!*************************************!*\
  !*** ./src/usehooks/usePageData.ts ***!
  \*************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "usePageData": function() { return /* binding */ usePageData; }
/* harmony export */ });
/* unused harmony export useListData */
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/typeof.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/typeof.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/actions/api */ "./src/actions/api.ts");






var _excluded = ["pageSize", "currentPage"];





/**
 * usePageData 配置选项
 */

/**
 * usePageData 返回值类型
 */

/**
 * 列表数据配置选项
 */

/**
 * 检查用户登录状态
 */
var checkAuthStatus = function checkAuthStatus(isAuthRequired, url) {
  if (!isAuthRequired) return true;
  var token = _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().getStorageSync('token');
  var isPublicRoute = url === _data_route__WEBPACK_IMPORTED_MODULE_2__.routes.launched.recommend.path;
  if (!token && !isPublicRoute) {
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
      title: '请先登录',
      icon: 'none',
      duration: 2000
    });
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().navigateTo({
      url: '/pages/login/index'
    });
    return false;
  }
  return true;
};

/**
 * 处理 API 响应数据
 */
var processResponseData = function processResponseData(res) {
  if (!res || (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_4__["default"])(res) !== 'object') {
    throw new Error('数据格式错误');
  }

  // 兼容不同的响应格式
  return res.data !== undefined ? res.data : res;
};

/**
 * 页面数据加载钩子
 * 
 * @description 提供统一的页面数据加载、错误处理和状态管理功能
 * @example
 * ```typescript
 * const { data, loading, error, refresh } = usePageData<User[]>({
 *   url: '/api/users',
 *   method: 'GET',
 *   pageName: 'UserList'
 * })
 * ```
 */
function usePageData(options) {
  var url = options.url,
    _options$method = options.method,
    method = _options$method === void 0 ? 'GET' : _options$method,
    postData = options.postData,
    _options$isAuthRequir = options.isAuthRequired,
    isAuthRequired = _options$isAuthRequir === void 0 ? false : _options$isAuthRequir,
    _options$isDev = options.isDev,
    isDev = _options$isDev === void 0 ? true : _options$isDev,
    pageName = options.pageName,
    onSuccess = options.onSuccess,
    onError = options.onError;

  // 状态管理
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState, 2),
    data = _useState2[0],
    setData = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState4 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState3, 2),
    error = _useState4[0],
    setError = _useState4[1];

  // 初始化状态追踪
  var isInitialized = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(false);
  var isLoadingRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(false);

  /**
   * 核心数据加载逻辑
   */
  var loadData = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().m(function _callee() {
    var showLoading,
      response,
      processedData,
      errorMessage,
      _args = arguments,
      _t;
    return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          showLoading = _args.length > 0 && _args[0] !== undefined ? _args[0] : true;
          if (!isLoadingRef.current) {
            _context.n = 1;
            break;
          }
          console.log("".concat(pageName || 'Page', " \u6B63\u5728\u52A0\u8F7D\u4E2D\uFF0C\u8DF3\u8FC7\u91CD\u590D\u8BF7\u6C42"));
          return _context.a(2);
        case 1:
          isLoadingRef.current = true;
          setError(null);
          _context.p = 2;
          if (checkAuthStatus(isAuthRequired, url)) {
            _context.n = 3;
            break;
          }
          isLoadingRef.current = false;
          return _context.a(2);
        case 3:
          // 显示加载提示
          if (showLoading) {
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showLoading({
              title: isInitialized.current ? '刷新中...' : '加载中...',
              mask: true
            });
          }
          console.log("".concat(pageName || 'Page', " \u5F00\u59CB\u8BF7\u6C42\u6570\u636E:"), {
            url: url,
            method: method,
            postData: postData
          });

          // 发送请求
          _context.n = 4;
          return (0,_actions_api__WEBPACK_IMPORTED_MODULE_3__.request)({
            url: url,
            isAuthRequired: isAuthRequired,
            dev: isDev,
            options: {
              method: method,
              data: postData
            }
          });
        case 4:
          response = _context.v;
          console.log('response', response);
          (0,_actions_api__WEBPACK_IMPORTED_MODULE_3__.trackUserBehavior)({
            eventType: 'page_view',
            eventName: url,
            pagePath: pageName,
            eventProperties: {
              method: method,
              data: postData,
              response: response
            }
          });
          // 处理响应数据
          processedData = processResponseData(response);
          setData(processedData);

          // 触发成功回调
          if (!isInitialized.current) {
            isInitialized.current = true;
            onSuccess === null || onSuccess === void 0 || onSuccess(processedData);
          }
          console.log("".concat(pageName || 'Page', " \u6570\u636E\u52A0\u8F7D\u6210\u529F:"), processedData);
          _context.n = 6;
          break;
        case 5:
          _context.p = 5;
          _t = _context.v;
          console.error("".concat(pageName || 'Page', " \u6570\u636E\u52A0\u8F7D\u5931\u8D25:"), _t);
          errorMessage = _t instanceof Error ? _t.message : '网络请求失败';
          setError(errorMessage);

          // 触发错误回调
          if (!isInitialized.current) {
            isInitialized.current = true;
            onError === null || onError === void 0 || onError(errorMessage);
          }

          // 显示错误提示
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
            title: errorMessage,
            icon: 'none',
            duration: 2000
          });
        case 6:
          _context.p = 6;
          isLoadingRef.current = false;
          if (showLoading) {
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().hideLoading();
          }
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().hideToast();
          return _context.f(6);
        case 7:
          return _context.a(2);
      }
    }, _callee, null, [[2, 5, 6, 7]]);
  })), [url, method, postData, isAuthRequired, isDev, pageName, onSuccess, onError]);

  /**
   * 页面加载时自动执行数据加载
   */
  (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.useLoad)(function () {
    console.log("".concat(pageName || 'Page', " \u9875\u9762\u5F00\u59CB\u52A0\u8F7D"));
    loadData();
  });

  /**
   * 手动刷新数据
   */
  var refresh = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().m(function _callee2() {
    return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          console.log("".concat(pageName || 'Page', " \u624B\u52A8\u5237\u65B0\u6570\u636E"));
          _context2.n = 1;
          return loadData(true);
        case 1:
          return _context2.a(2);
      }
    }, _callee2);
  })), [loadData, pageName]);

  /**
   * 重新加载页面
   */
  var reload = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    console.log("".concat(pageName || 'Page', " \u91CD\u65B0\u52A0\u8F7D\u9875\u9762"));
    var currentPages = _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().getCurrentPages();
    var currentPage = currentPages[currentPages.length - 1];
    if (currentPage !== null && currentPage !== void 0 && currentPage.route) {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().reLaunch({
        url: '/' + currentPage.route
      });
    } else {
      console.log("".concat(pageName || 'Page', " \u65E0\u6CD5\u83B7\u53D6\u5F53\u524D\u9875\u9762\u8DEF\u7531\uFF0C\u6267\u884C\u6570\u636E\u5237\u65B0"));
      refresh();
    }
  }, [pageName, refresh]);

  /**
   * 手动设置数据
   */
  var setDataManually = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (newData) {
    console.log("".concat(pageName || 'Page', " \u624B\u52A8\u8BBE\u7F6E\u6570\u636E:"), newData);
    setData(newData);
  }, [pageName]);
  return {
    data: data,
    error: error,
    refresh: refresh,
    reload: reload,
    setData: setDataManually
  };
}

/**
 * 列表数据加载钩子
 * 
 * @description 专门用于列表数据的加载，支持分页参数
 * @example
 * ```typescript
 * const { data, loading, error, refresh } = useListData<User>({
 *   url: '/api/users',
 *   pageSize: 20,
 *   currentPage: 1,
 *   pageName: 'UserList'
 * })
 * ```
 */
function useListData(options) {
  var _options$pageSize = options.pageSize,
    pageSize = _options$pageSize === void 0 ? 10 : _options$pageSize,
    _options$currentPage = options.currentPage,
    currentPage = _options$currentPage === void 0 ? 1 : _options$currentPage,
    restOptions = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectWithoutProperties_js__WEBPACK_IMPORTED_MODULE_8__["default"])(options, _excluded);
  return usePageData((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_9__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_9__["default"])({}, restOptions), {}, {
    postData: (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_9__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_9__["default"])({}, restOptions.postData), {}, {
      pageSize: pageSize,
      currentPage: currentPage
    })
  }));
}

/**
 * 导出类型定义供外部使用
 */

/***/ }),

/***/ "./src/usehooks/useTabHeight.ts":
/*!**************************************!*\
  !*** ./src/usehooks/useTabHeight.ts ***!
  \**************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useTabHeight": function() { return /* binding */ useTabHeight; }
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);



/**
 * 获取底部安全距离的 hook
 * @returns {number} 底部安全距离高度（单位：px）
 */
function useTabHeight() {
  var tabHeight = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(function () {
    var systemInfo = _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().getSystemInfoSync();
    // 获取底部安全区域高度
    if (systemInfo.safeArea && systemInfo.screenHeight) {
      return systemInfo.screenHeight - systemInfo.safeArea.bottom;
    }
    // 如果获取失败，返回默认值
    return 22;
  }, []);
  return tabHeight;
}
/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (useTabHeight);

/***/ }),

/***/ "./src/usehooks/useUser.ts":
/*!*********************************!*\
  !*** ./src/usehooks/useUser.ts ***!
  \*********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export useUserInfo */
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/typeof.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/typeof.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);




/**
 * 获取用户信息的 Hook
 * @param redirectIfNotLogin 是否跳转到登录页（默认 true）
 */
function useUserInfo() {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState, 2),
    user = _useState2[0],
    setUser = _useState2[1];
  var loadUser = function loadUser() {
    var token = _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().getStorageSync('token');
    var userInfo = _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().getStorageSync('userInfo');
    if (!token) {
      // Taro.redirectTo({ url: '/pages/login/login' })
      setUser(null);
      return;
    }
    if (token && userInfo) {
      try {
        // 检查userInfo是否已经是对象类型
        if ((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_3__["default"])(userInfo) === 'object' && userInfo !== null) {
          setUser(userInfo);
        } else if (typeof userInfo === 'string') {
          // 只有在是字符串的情况下才进行JSON解析
          var parsedUserInfo = JSON.parse(userInfo);
          setUser(parsedUserInfo);
        } else {
          // 如果数据格式不正确，清除存储并跳转到登录页
          console.warn('用户信息格式不正确，清除存储');
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().removeStorageSync('userInfo');
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().removeStorageSync('token');
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().redirectTo({
            url: '/pages/login/login'
          });
        }
      } catch (error) {
        console.error('JSON解析用户信息失败:', error);
        // 清除损坏的数据
        _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().removeStorageSync('userInfo');
        _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().removeStorageSync('token');
        _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().redirectTo({
          url: '/pages/login/login'
        });
      }
    } else {
      // Taro.redirectTo({ url: '/pages/login/login' })
      setUser(null);
      return;
    }
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(loadUser, []);
  return {
    user: user,
    setUser: setUser
  };
}

/***/ }),

/***/ "./src/assets/bottle.svg":
/*!*******************************!*\
  !*** ./src/assets/bottle.svg ***!
  \*******************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/bottle.svg";

/***/ }),

/***/ "./src/assets/icons/StarFilled.svg":
/*!*****************************************!*\
  !*** ./src/assets/icons/StarFilled.svg ***!
  \*****************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/icons/StarFilled.svg";

/***/ }),

/***/ "./src/assets/icons/about.svg":
/*!************************************!*\
  !*** ./src/assets/icons/about.svg ***!
  \************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/icons/about.svg";

/***/ }),

/***/ "./src/assets/icons/bottle-cta.svg":
/*!*****************************************!*\
  !*** ./src/assets/icons/bottle-cta.svg ***!
  \*****************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/icons/bottle-cta.svg";

/***/ }),

/***/ "./src/assets/icons/calendar.svg":
/*!***************************************!*\
  !*** ./src/assets/icons/calendar.svg ***!
  \***************************************/
/***/ (function(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTE2IDhIMTQuNDAwNEMxMi4xNjAyIDggMTEuMDM5MiA4IDEwLjE4MzYgOC40MzU5N0M5LjQzMDk1IDguODE5NDcgOC44MTk0NyA5LjQzMDk1IDguNDM1OTcgMTAuMTgzNkM4IDExLjAzOTIgOCAxMi4xNjAyIDggMTQuNDAwNFYxNk0xNiA4SDMyTTE2IDhWNE0zMiA4SDMzLjYwMDRDMzUuODQwNiA4IDM2Ljk1OTEgOCAzNy44MTQ4IDguNDM1OTdDMzguNTY3NCA4LjgxOTQ3IDM5LjE4MSA5LjQzMDk1IDM5LjU2NDUgMTAuMTgzNkM0MCAxMS4wMzg0IDQwIDEyLjE1OCA0MCAxNC4zOTM4VjE2TTMyIDhWNE04IDE2VjMzLjYwMDRDOCAzNS44NDA2IDggMzYuOTYwMSA4LjQzNTk3IDM3LjgxNThDOC44MTk0NyAzOC41Njg0IDkuNDMwOTUgMzkuMTgxIDEwLjE4MzYgMzkuNTY0NUMxMS4wMzg0IDQwIDEyLjE1OCA0MCAxNC4zOTM4IDQwSDMzLjYwNjJDMzUuODQyIDQwIDM2Ljk2IDQwIDM3LjgxNDggMzkuNTY0NUMzOC41Njc0IDM5LjE4MSAzOS4xODEgMzguNTY4NCAzOS41NjQ1IDM3LjgxNThDNDAgMzYuOTYxIDQwIDM1Ljg0MyA0MCAzMy42MDcyVjE2TTggMTZINDBNMzIgMzJIMzIuMDA0TDMyLjAwMzkgMzIuMDA0TDMyIDMyLjAwMzlWMzJaTTI0IDMySDI0LjAwNEwyNC4wMDM5IDMyLjAwNEwyNCAzMi4wMDM5VjMyWk0xNiAzMkgxNi4wMDRMMTYuMDAzOSAzMi4wMDRMMTYgMzIuMDAzOVYzMlpNMzIuMDAzOSAyNFYyNC4wMDRMMzIgMjQuMDAzOVYyNEgzMi4wMDM5Wk0yNCAyNEgyNC4wMDRMMjQuMDAzOSAyNC4wMDRMMjQgMjQuMDAzOVYyNFpNMTYgMjRIMTYuMDA0TDE2LjAwMzkgMjQuMDA0TDE2IDI0LjAwMzlWMjRaIiBzdHJva2U9ImJsYWNrIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K";

/***/ }),

/***/ "./src/assets/icons/cart.svg":
/*!***********************************!*\
  !*** ./src/assets/icons/cart.svg ***!
  \***********************************/
/***/ (function(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTM0IDM0QzMxLjc5MDkgMzQgMzAgMzUuNzkwOSAzMCAzOEMzMCA0MC4yMDkxIDMxLjc5MDkgNDIgMzQgNDJDMzYuMjA5MSA0MiAzOCA0MC4yMDkxIDM4IDM4QzM4IDM1Ljc5MDkgMzYuMjA5MSAzNCAzNCAzNFpNMzQgMzRIMTguNTg3OUMxNy42NjU4IDM0IDE3LjIwMzkgMzQgMTYuODI0MiAzMy44MzU5QzE2LjQ4OTMgMzMuNjkxMiAxNi4xOTg4IDMzLjQ1ODIgMTUuOTg3MSAzMy4xNjExQzE1Ljc0OTggMzIuODI4IDE1LjY1NDQgMzIuMzgyNiAxNS40NjU1IDMxLjUwMUwxMC41NDMgOC41MjkzQzEwLjM0OTcgNy42MjcyNyAxMC4yNTE3IDcuMTc2NzUgMTAuMDExNyA2LjgzOTg0QzkuODAwMDMgNi41NDI3IDkuNTA5NTQgNi4zMDg4MyA5LjE3NDYzIDYuMTY0MUM4Ljc5NDkxIDYgOC4zMzU1OCA2IDcuNDEzMDcgNkg2TTEyIDEySDM3Ljc0NjRDMzkuMTkgMTIgMzkuOTExMSAxMiA0MC4zOTU1IDEyLjMwMDdDNDAuODE5OSAxMi41NjQxIDQxLjEzMDYgMTIuOTc3MiA0MS4yNjYxIDEzLjQ1OEM0MS40MjA3IDE0LjAwNjkgNDEuMjIyMSAxNC42OTk5IDQwLjgyMiAxNi4wODY5TDM4LjA1MjcgMjUuNjg2OUMzNy44MTM1IDI2LjUxNjIgMzcuNjkzOSAyNi45MzAxIDM3LjQ1MTIgMjcuMjM3OEMzNy4yMzcgMjcuNTA5NCAzNi45NTQ0IDI3LjcyMiAzNi42MzQxIDI3Ljg1MjVDMzYuMjcyMiAyOCAzNS44NDIyIDI4IDM0Ljk4NDIgMjhIMTUuNDYwOU0xNiA0MkMxMy43OTA5IDQyIDEyIDQwLjIwOTEgMTIgMzhDMTIgMzUuNzkwOSAxMy43OTA5IDM0IDE2IDM0QzE4LjIwOTEgMzQgMjAgMzUuNzkwOSAyMCAzOEMyMCA0MC4yMDkxIDE4LjIwOTEgNDIgMTYgNDJaIiBzdHJva2U9ImJsYWNrIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K";

/***/ }),

/***/ "./src/assets/icons/check-right.svg":
/*!******************************************!*\
  !*** ./src/assets/icons/check-right.svg ***!
  \******************************************/
/***/ (function(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDQiIGhlaWdodD0iNDQiIHZpZXdCb3g9IjAgMCA0NCA0NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTE3LjAyMjEgMzMuMjcxMkwyOC4xMjczIDIyLjE2NjFMMTcuMDIyMSAxMS4wNjA5QzE2LjQzNjMgMTAuNDc1MSAxNi40MzYzIDkuNTI1MzUgMTcuMDIyMSA4LjkzOTU3QzE3LjYwNzkgOC4zNTM3OCAxOC41NTc2IDguMzUzNzggMTkuMTQzNCA4LjkzOTU3TDMxLjMwOTMgMjEuMTA1NEMzMS44OTQ3IDIxLjY5MTIgMzEuODk0OSAyMi42NDEgMzEuMzA5MyAyMy4yMjY3TDE5LjE0MzQgMzUuMzkyNUMxOC41NTc3IDM1Ljk3NzkgMTcuNjA3OCAzNS45Nzc5IDE3LjAyMjEgMzUuMzkyNUMxNi40MzY0IDM0LjgwNjkgMTYuNDM2NiAzMy44NTcgMTcuMDIyMSAzMy4yNzEyWiIgZmlsbD0iYmxhY2siLz4KPC9zdmc+Cg==";

/***/ }),

/***/ "./src/assets/icons/chevron-left.svg":
/*!*******************************************!*\
  !*** ./src/assets/icons/chevron-left.svg ***!
  \*******************************************/
/***/ (function(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzEiIGhlaWdodD0iMzEiIHZpZXdCb3g9IjAgMCAzMSAzMSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTE4Ljc3NCA3LjgxNTk2TDExLjIwMjMgMTUuMzg3N0wxOC43NzQgMjIuOTU5NEMxOS4xNzM0IDIzLjM1ODggMTkuMTczNCAyNC4wMDYzIDE4Ljc3NCAyNC40MDU3QzE4LjM3NDYgMjQuODA1MSAxNy43MjcgMjQuODA1MSAxNy4zMjc2IDI0LjQwNTdMOS4wMzI3MiAxNi4xMTA4QzguNjMzNTMgMTUuNzExNCA4LjYzMzM5IDE1LjA2MzggOS4wMzI3MiAxNC42NjQ1TDE3LjMyNzYgNi4zNjk2MUMxNy43MjcgNS45NzA0OCAxOC4zNzQ2IDUuOTcwNDggMTguNzc0IDYuMzY5NjFDMTkuMTczMyA2Ljc2ODk0IDE5LjE3MzIgNy40MTY1NSAxOC43NzQgNy44MTU5NloiIGZpbGw9IiMwMzAzMDMiLz4KPC9zdmc+Cg==";

/***/ }),

/***/ "./src/assets/icons/contact.svg":
/*!**************************************!*\
  !*** ./src/assets/icons/contact.svg ***!
  \**************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/icons/contact.svg";

/***/ }),

/***/ "./src/assets/icons/edit.svg":
/*!***********************************!*\
  !*** ./src/assets/icons/edit.svg ***!
  \***********************************/
/***/ (function(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTQgMjAuMDAwMUgyME00IDIwLjAwMDFWMTYuMDAwMUwxNC44Njg2IDUuMTMxNDZMMTQuODcwNCA1LjEyOTc2QzE1LjI2NTIgNC43MzQ4OCAxNS40NjMgNC41MzcwOSAxNS42OTEgNC40NjMwMUMxNS44OTE5IDQuMzk3NzUgMTYuMTA4MiA0LjM5Nzc1IDE2LjMwOTEgNC40NjMwMUMxNi41MzY5IDQuNTM3MDQgMTYuNzM0NSA0LjczNDYgMTcuMTI4OCA1LjEyODkyTDE4Ljg2ODYgNi44Njg3MkMxOS4yNjQ2IDcuMjY0NzQgMTkuNDYyNyA3LjQ2Mjg0IDE5LjUzNjkgNy42OTExN0MxOS42MDIyIDcuODkyMDEgMTkuNjAyMSA4LjEwODM1IDE5LjUzNjkgOC4zMDkyQzE5LjQ2MjggOC41MzczNiAxOS4yNjUgOC43MzUxNiAxOC44Njk1IDkuMTMwNjFMMTguODY4NiA5LjEzMTQ2TDggMjAuMDAwMUw0IDIwLjAwMDFaIiBzdHJva2U9ImJsYWNrIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K";

/***/ }),

/***/ "./src/assets/icons/gift.svg":
/*!***********************************!*\
  !*** ./src/assets/icons/gift.svg ***!
  \***********************************/
/***/ (function(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTI0IDExVjE2TTI0IDExQzI0IDguMjM4NTggMjYuMjM4NiA2IDI5IDZDMzEuNzYxNCA2IDM0IDguMjM4NTggMzQgMTFDMzQgMTMuNzYxNCAzMS43NjE0IDE2IDI5IDE2TTI0IDExQzI0IDguMjM4NTggMjEuNzYxNCA2IDE5IDZDMTYuMjM4NiA2IDE0IDguMjM4NTggMTQgMTFDMTQgMTMuNzYxNCAxNi4yMzg2IDE2IDE5IDE2TTI0IDE2SDI5TTI0IDE2SDE5TTI0IDE2VjI4TTI5IDE2SDM1LjYwMDRDMzcuODQwNiAxNiAzOC45NTkxIDE2IDM5LjgxNDggMTYuNDM2QzQwLjU2NzQgMTYuODE5NSA0MS4xODEgMTcuNDMwOSA0MS41NjQ1IDE4LjE4MzZDNDIgMTkuMDM4NCA0MiAyMC4xNTggNDIgMjIuMzkzOFYyOE0xOSAxNkgxMi40MDA0QzEwLjE2MDIgMTYgOS4wMzkyNCAxNiA4LjE4MzU5IDE2LjQzNkM3LjQzMDk1IDE2LjgxOTUgNi44MTk0NyAxNy40MzA5IDYuNDM1OTcgMTguMTgzNkM2IDE5LjAzOTIgNiAyMC4xNjAyIDYgMjIuNDAwNFYyOE02IDI4VjMzLjYwMDRDNiAzNS44NDA2IDYgMzYuOTYwMSA2LjQzNTk3IDM3LjgxNThDNi44MTk0NyAzOC41Njg0IDcuNDMwOTUgMzkuMTgxIDguMTgzNTkgMzkuNTY0NUM5LjAzODQgNDAgMTAuMTU4IDQwIDEyLjM5MzggNDBIMjRNNiAyOEgyNE0yNCAyOFY0ME0yNCAyOEg0Mk0yNCA0MEgzNS42MDYyQzM3Ljg0MiA0MCAzOC45NiA0MCAzOS44MTQ4IDM5LjU2NDVDNDAuNTY3NCAzOS4xODEgNDEuMTgxIDM4LjU2ODQgNDEuNTY0NSAzNy44MTU4QzQyIDM2Ljk2MSA0MiAzNS44NDMgNDIgMzMuNjA3MlYyOCIgc3Ryb2tlPSJibGFjayIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+Cg==";

/***/ }),

/***/ "./src/assets/icons/icon-home.svg":
/*!****************************************!*\
  !*** ./src/assets/icons/icon-home.svg ***!
  \****************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/icons/icon-home.svg";

/***/ }),

/***/ "./src/assets/icons/image.svg":
/*!************************************!*\
  !*** ./src/assets/icons/image.svg ***!
  \************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/icons/image.svg";

/***/ }),

/***/ "./src/assets/icons/map.svg":
/*!**********************************!*\
  !*** ./src/assets/icons/map.svg ***!
  \**********************************/
/***/ (function(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEwIDE5Ljg0NTdDMTAgMjkuNTQ5MyAxOC40ODkgMzcuNTczOSAyMi4yNDY0IDQwLjY1MDRDMjIuNzg0MSA0MS4wOTA3IDIzLjA1NjIgNDEuMzEzNSAyMy40NTc0IDQxLjQyNjVDMjMuNzY5OCA0MS41MTQ0IDI0LjIyOTYgNDEuNTE0NCAyNC41NDIgNDEuNDI2NUMyNC45NDM5IDQxLjMxMzMgMjUuMjE0MSA0MS4wOTI3IDI1Ljc1MzkgNDAuNjUwN0MyOS41MTEzIDM3LjU3NDIgMzcuOTk5OCAyOS41NTAyIDM3Ljk5OTggMTkuODQ2NkMzNy45OTk4IDE2LjE3NDQgMzYuNTI0OSAxMi42NTIxIDMzLjg5OTQgMTAuMDU1NEMzMS4yNzM5IDcuNDU4NzkgMjcuNzEzMiA2IDI0LjAwMDIgNkMyMC4yODcxIDYgMTYuNzI2IDcuNDU5MDEgMTQuMTAwNSAxMC4wNTU3QzExLjQ3NSAxMi42NTIzIDEwIDE2LjE3MzUgMTAgMTkuODQ1N1oiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS13aWR0aD0iNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CjxwYXRoIGQ9Ik0yMCAxOEMyMCAyMC4yMDkxIDIxLjc5MDkgMjIgMjQgMjJDMjYuMjA5MSAyMiAyOCAyMC4yMDkxIDI4IDE4QzI4IDE1Ljc5MDkgMjYuMjA5MSAxNCAyNCAxNEMyMS43OTA5IDE0IDIwIDE1Ljc5MDkgMjAgMThaIiBzdHJva2U9ImJsYWNrIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K";

/***/ }),

/***/ "./src/assets/icons/order.svg":
/*!************************************!*\
  !*** ./src/assets/icons/order.svg ***!
  \************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/icons/order.svg";

/***/ }),

/***/ "./src/assets/icons/re.svg":
/*!*********************************!*\
  !*** ./src/assets/icons/re.svg ***!
  \*********************************/
/***/ (function(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDQiIGhlaWdodD0iNDQiIHZpZXdCb3g9IjAgMCA0NCA0NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTI0LjY5NjUgMjguMDU1NkgzMS40MzcxVjM1TTE5LjMwNCAxNi45NDQ0SDEyLjU2MzVWMTBNMzIgMTguMzM4MUMzMS4yNDQxIDE2LjQxMDYgMjkuOTc4NiAxNC43NDAzIDI4LjM0NzIgMTMuNTE3QzI2LjcxNTkgMTIuMjkzNiAyNC43ODQ0IDExLjU2NiAyMi43NzE4IDExLjQxNzRDMjAuNzU5MiAxMS4yNjg3IDE4Ljc0NiAxMS43MDQ3IDE2Ljk2MiAxMi42NzU5QzE1LjE3NzkgMTMuNjQ3IDEzLjY5NDMgMTUuMTE0NiAxMi42NzkzIDE2LjkxMTNNMTIgMjYuNjYyNkMxMi43NTU5IDI4LjU5IDE0LjAyMTQgMzAuMjYwMyAxNS42NTI4IDMxLjQ4MzdDMTcuMjg0MSAzMi43MDcgMTkuMjE3NiAzMy40MzM3IDIxLjIzMDIgMzMuNTgyNEMyMy4yNDI4IDMzLjczMSAyNS4yNTQzIDMzLjI5NTEgMjcuMDM4NCAzMi4zMjM5QzI4LjgyMjQgMzEuMzUyOCAzMC4zMDUgMjkuODg1NCAzMS4zMiAyOC4wODg4IiBzdHJva2U9ImJsYWNrIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K";

/***/ }),

/***/ "./src/assets/icons/search.svg":
/*!*************************************!*\
  !*** ./src/assets/icons/search.svg ***!
  \*************************************/
/***/ (function(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDQiIGhlaWdodD0iNDQiIHZpZXdCb3g9IjAgMCA0NCA0NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTI2IDI2TDM0IDM0TTE5LjMzMzMgMjguNjY2N0MxNC4xNzg3IDI4LjY2NjcgMTAgMjQuNDg4IDEwIDE5LjMzMzNDMTAgMTQuMTc4NyAxNC4xNzg3IDEwIDE5LjMzMzMgMTBDMjQuNDg4IDEwIDI4LjY2NjcgMTQuMTc4NyAyOC42NjY3IDE5LjMzMzNDMjguNjY2NyAyNC40ODggMjQuNDg4IDI4LjY2NjcgMTkuMzMzMyAyOC42NjY3WiIgc3Ryb2tlPSJibGFjayIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+Cg==";

/***/ }),

/***/ "./src/assets/icons/send.svg":
/*!***********************************!*\
  !*** ./src/assets/icons/send.svg ***!
  \***********************************/
/***/ (function(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDQiIGhlaWdodD0iNDQiIHZpZXdCb3g9IjAgMCA0NCA0NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTIyLjI0MzcgMTJMMzIuNDg3MiAyMi4yNDM2TTIyLjI0MzcgMTJMMTIuMDAwMSAyMi4yNDM2TTIyLjI0MzcgMTJWMzIuNDg3MiIgc3Ryb2tlPSJibGFjayIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+Cg==";

/***/ }),

/***/ "./src/assets/icons/service-item.svg":
/*!*******************************************!*\
  !*** ./src/assets/icons/service-item.svg ***!
  \*******************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/icons/service-item.svg";

/***/ }),

/***/ "./src/assets/icons/share.svg":
/*!************************************!*\
  !*** ./src/assets/icons/share.svg ***!
  \************************************/
/***/ (function(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTE4IDEyTDI0IDZNMjQgNkwzMCAxMk0yNCA2VjI2TTE0LjAwMDUgMjBDMTIuMTM2NyAyMCAxMS4yMDQ4IDIwIDEwLjQ2OTcgMjAuMzA0NUM5LjQ4OTYxIDIwLjcxMDUgOC43MTA0NiAyMS40ODk2IDguMzA0NDggMjIuNDY5N0M4IDIzLjIwNDggOCAyNC4xMzYyIDggMjZWMzUuNkM4IDM3Ljg0MDIgOCAzOC45NTk1IDguNDM1OTcgMzkuODE1MkM4LjgxOTQ3IDQwLjU2NzggOS40MzA5NSA0MS4xODEgMTAuMTgzNiA0MS41NjQ1QzExLjAzODQgNDIgMTIuMTU4IDQyIDE0LjM5MzggNDJIMzMuNjA3MkMzNS44NDMgNDIgMzYuOTYxIDQyIDM3LjgxNTggNDEuNTY0NUMzOC41Njg0IDQxLjE4MSAzOS4xODEgNDAuNTY3OCAzOS41NjQ1IDM5LjgxNTJDNDAgMzguOTYwNCA0MCAzNy44NDIgNDAgMzUuNjA2MlYyNkM0MCAyNC4xMzYyIDM5Ljk5OTggMjMuMjA0OCAzOS42OTUzIDIyLjQ2OTdDMzkuMjg5MyAyMS40ODk2IDM4LjUxMDggMjAuNzEwNSAzNy41MzA3IDIwLjMwNDVDMzYuNzk1NiAyMCAzNS44NjM4IDIwIDM0IDIwIiBzdHJva2U9ImJsYWNrIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K";

/***/ }),

/***/ "./src/assets/icons/star-purchase.svg":
/*!********************************************!*\
  !*** ./src/assets/icons/star-purchase.svg ***!
  \********************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/icons/star-purchase.svg";

/***/ }),

/***/ "./src/assets/icons/tag.svg":
/*!**********************************!*\
  !*** ./src/assets/icons/tag.svg ***!
  \**********************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/icons/tag.svg";

/***/ }),

/***/ "./src/assets/icons/user.svg":
/*!***********************************!*\
  !*** ./src/assets/icons/user.svg ***!
  \***********************************/
/***/ (function(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTM0IDM4QzM0IDM2LjY2NzYgMzMuMTg5IDM1LjIxNzEgMzEuMzc1IDM0LjAwNzhDMjkuNTc1IDMyLjgwNzkgMjYuOTczNyAzMiAyNCAzMkMyMS4wMjYzIDMyIDE4LjQyNSAzMi44MDc5IDE2LjYyNSAzNC4wMDc4QzE0LjgxMSAzNS4yMTcxIDE0IDM2LjY2NzYgMTQgMzhDMTQgMzkuMTA0NiAxMy4xMDQ2IDQwIDEyIDQwQzEwLjg5NTQgNDAgMTAgMzkuMTA0NiAxMCAzOEMxMCAzNC45MTQxIDExLjg3NzEgMzIuMzY1OCAxNC40MDYyIDMwLjY3OTdDMTYuOTQ5MyAyOC45ODQ0IDIwLjM0NjcgMjggMjQgMjhDMjcuNjUzMyAyOCAzMS4wNTA3IDI4Ljk4NDQgMzMuNTkzOCAzMC42Nzk3QzM2LjEyMjkgMzIuMzY1OCAzOCAzNC45MTQxIDM4IDM4QzM4IDM5LjEwNDYgMzcuMTA0NiA0MCAzNiA0MEMzNC44OTU0IDQwIDM0IDM5LjEwNDYgMzQgMzhaTTMwIDE2QzMwIDEyLjY4NjMgMjcuMzEzNyAxMCAyNCAxMEMyMC42ODYzIDEwIDE4IDEyLjY4NjMgMTggMTZDMTggMTkuMzEzNyAyMC42ODYzIDIyIDI0IDIyQzI3LjMxMzcgMjIgMzAgMTkuMzEzNyAzMCAxNlpNMzQgMTZDMzQgMjEuNTIyOCAyOS41MjI4IDI2IDI0IDI2QzE4LjQ3NzIgMjYgMTQgMjEuNTIyOCAxNCAxNkMxNCAxMC40NzcyIDE4LjQ3NzIgNiAyNCA2QzI5LjUyMjggNiAzNCAxMC40NzcyIDM0IDE2WiIgZmlsbD0iYmxhY2siLz4KPC9zdmc+Cg==";

/***/ }),

/***/ "./src/assets/ip/empty.svg":
/*!*********************************!*\
  !*** ./src/assets/ip/empty.svg ***!
  \*********************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/ip/empty.svg";

/***/ }),

/***/ "./src/assets/ip/ip.svg":
/*!******************************!*\
  !*** ./src/assets/ip/ip.svg ***!
  \******************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/ip/ip.svg";

/***/ }),

/***/ "./src/assets/ip/login-logo.svg":
/*!**************************************!*\
  !*** ./src/assets/ip/login-logo.svg ***!
  \**************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/ip/login-logo.svg";

/***/ }),

/***/ "./src/assets/ip/login-text.svg":
/*!**************************************!*\
  !*** ./src/assets/ip/login-text.svg ***!
  \**************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/ip/login-text.svg";

/***/ }),

/***/ "./src/assets/logo.svg":
/*!*****************************!*\
  !*** ./src/assets/logo.svg ***!
  \*****************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/logo.svg";

/***/ }),

/***/ "./src/assets/onboarding-bg.svg":
/*!**************************************!*\
  !*** ./src/assets/onboarding-bg.svg ***!
  \**************************************/
/***/ (function(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDMxIiBoZWlnaHQ9Ijc2OSIgdmlld0JveD0iMCAwIDQzMSA3NjkiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxjaXJjbGUgY3g9IjIxOS4zMjQiIGN5PSIzODQuNjgiIHI9IjM4NC4yNjYiIGZpbGw9IndoaXRlIi8+CjxjaXJjbGUgY3g9IjIxOS4zMjQiIGN5PSIzODQuNjgiIHI9IjM4NC4yNjYiIGZpbGw9ImJsYWNrIiBmaWxsLW9wYWNpdHk9IjAuMDIiLz4KPC9zdmc+Cg==";

/***/ }),

/***/ "./src/assets/onboarding.svg":
/*!***********************************!*\
  !*** ./src/assets/onboarding.svg ***!
  \***********************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/onboarding.svg";

/***/ }),

/***/ "./src/assets/profile.svg":
/*!********************************!*\
  !*** ./src/assets/profile.svg ***!
  \********************************/
/***/ (function(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjgiIGhlaWdodD0iMzYiIHZpZXdCb3g9IjAgMCAyOCAzNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTYgOEM2IDEyLjQxODMgOS41ODE3MiAxNiAxNCAxNkMxOC40MTgzIDE2IDIyIDEyLjQxODMgMjIgOEMyMiAzLjU4MTcyIDE4LjQxODMgMCAxNCAwQzkuNTgxNzIgMCA2IDMuNTgxNzIgNiA4WiIgZmlsbD0iYmxhY2siLz4KPHBhdGggZD0iTTI4IDM2QzI4IDI4LjI2OCAyMS43MzIgMjIgMTQgMjJDNi4yNjgwMSAyMiAwIDI4LjI2OCAwIDM2SDI4WiIgZmlsbD0iYmxhY2siLz4KPC9zdmc+Cg==";

/***/ }),

/***/ "./src/assets/progress.svg":
/*!*********************************!*\
  !*** ./src/assets/progress.svg ***!
  \*********************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/progress.svg";

/***/ }),

/***/ "./src/assets/star.svg":
/*!*****************************!*\
  !*** ./src/assets/star.svg ***!
  \*****************************/
/***/ (function(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTciIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNyAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTguMjQ5ODkgMTEuODMzMUw0LjEzNTIyIDEzLjk5NjVMNC45MjEyMiA5LjQxNDQ3TDEuNTg3ODkgNi4xNjk4MUw2LjE4Nzg5IDUuNTAzMTRMOC4yNDUyMiAxLjMzNDQ3TDEwLjMwMjYgNS41MDMxNEwxNC45MDI2IDYuMTY5ODFMMTEuNTY5MiA5LjQxNDQ3TDEyLjM1NTIgMTMuOTk2NUw4LjI0OTg5IDExLjgzMzFaIiBzdHJva2U9ImJsYWNrIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+Cg==";

/***/ }),

/***/ "./src/assets/tabs/home-active.svg":
/*!*****************************************!*\
  !*** ./src/assets/tabs/home-active.svg ***!
  \*****************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/tabs/home-active.svg";

/***/ }),

/***/ "./src/assets/tabs/home.svg":
/*!**********************************!*\
  !*** ./src/assets/tabs/home.svg ***!
  \**********************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/tabs/home.svg";

/***/ }),

/***/ "./src/assets/tabs/perfume-active.svg":
/*!********************************************!*\
  !*** ./src/assets/tabs/perfume-active.svg ***!
  \********************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/tabs/perfume-active.svg";

/***/ }),

/***/ "./src/assets/tabs/perfume.svg":
/*!*************************************!*\
  !*** ./src/assets/tabs/perfume.svg ***!
  \*************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/tabs/perfume.svg";

/***/ }),

/***/ "./src/assets/tabs/sqcode.svg":
/*!************************************!*\
  !*** ./src/assets/tabs/sqcode.svg ***!
  \************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/tabs/sqcode.svg";

/***/ }),

/***/ "./src/assets/top.svg":
/*!****************************!*\
  !*** ./src/assets/top.svg ***!
  \****************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/top.svg";

/***/ }),

/***/ "./src/assets/triangle.svg":
/*!*********************************!*\
  !*** ./src/assets/triangle.svg ***!
  \*********************************/
/***/ (function(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDIiIGhlaWdodD0iMzEiIHZpZXdCb3g9IjAgMCA0MiAzMSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTE3LjgwMjkgMi4yNTIwMkMxOS40MDMxIDAuMTIzODYzIDIyLjU5NjkgMC4xMjM4NjIgMjQuMTk3MSAyLjI1MjAyTDQwLjQzMzYgMjMuODQ2MUM0Mi40MTU5IDI2LjQ4MjQgNDAuNTM1IDMwLjI1IDM3LjIzNjYgMzAuMjVINC43NjM0NEMxLjQ2NTAyIDMwLjI1IC0wLjQxNTg5NyAyNi40ODI0IDEuNTY2MzYgMjMuODQ2MUwxNy44MDI5IDIuMjUyMDJaIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K";

/***/ }),

/***/ "./src/assets/wechat.svg":
/*!*******************************!*\
  !*** ./src/assets/wechat.svg ***!
  \*******************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/wechat.svg";

/***/ })

}]);
//# sourceMappingURL=common.js.map