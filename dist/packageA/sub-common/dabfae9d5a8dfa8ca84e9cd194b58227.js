"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["sub-common/dabfae9d5a8dfa8ca84e9cd194b58227"],{

/***/ "./src/usehooks/useDeviceId.ts":
/*!*************************************!*\
  !*** ./src/usehooks/useDeviceId.ts ***!
  \*************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export useDeviceId */
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _actions_device__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/actions/device */ "./src/actions/device.ts");




var useDeviceId = function useDeviceId() {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState, 2),
    deviceId = _useState2[0],
    setDeviceId = _useState2[1];
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    var deviceId = (0,_actions_device__WEBPACK_IMPORTED_MODULE_1__.getCache)('deviceId');
    if (!deviceId) {
      // onScanDevice()
    } else {
      setDeviceId(deviceId);
    }
  }, []);
  return deviceId;
};

/***/ })

}]);
//# sourceMappingURL=dabfae9d5a8dfa8ca84e9cd194b58227.js.map