"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["sub-common/1181732d2d9db91319efdadd311ce717"],{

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

/***/ })

}]);
//# sourceMappingURL=1181732d2d9db91319efdadd311ce717.js.map