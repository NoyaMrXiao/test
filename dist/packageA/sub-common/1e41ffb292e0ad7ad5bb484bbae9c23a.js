"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["sub-common/1e41ffb292e0ad7ad5bb484bbae9c23a"],{

/***/ "./src/usehooks/useUser.ts":
/*!*********************************!*\
  !*** ./src/usehooks/useUser.ts ***!
  \*********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useUserInfo": function() { return /* binding */ useUserInfo; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/typeof.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/typeof.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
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
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState, 2),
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
        if ((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_3__["default"])(userInfo) === 'object' && userInfo !== null) {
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

/***/ })

}]);
//# sourceMappingURL=1e41ffb292e0ad7ad5bb484bbae9c23a.js.map