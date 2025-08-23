"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["sub-common/dbeb0d29f40658e5e25503821e28a6e7"],{

/***/ "./src/usehooks/useFetch.ts":
/*!**********************************!*\
  !*** ./src/usehooks/useFetch.ts ***!
  \**********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export useFetch */
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/typeof.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/typeof.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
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
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState, 2),
    data = _useState2[0],
    setData = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState3, 2),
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
      var _ref2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_4__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_5__["default"])().m(function _callee() {
        var res, _t;
        return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_5__["default"])().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showLoading({
                title: '加载中...'
              });
              _context.p = 1;
              _context.n = 2;
              return _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().request((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_6__["default"])({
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
                if (res.data && (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_7__["default"])(res.data) === 'object') {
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

/***/ })

}]);
//# sourceMappingURL=dbeb0d29f40658e5e25503821e28a6e7.js.map