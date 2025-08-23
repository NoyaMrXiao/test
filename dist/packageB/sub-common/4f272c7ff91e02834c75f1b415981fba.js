"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["sub-common/4f272c7ff91e02834c75f1b415981fba"],{

/***/ "./src/usehooks/useCountdown.ts":
/*!**************************************!*\
  !*** ./src/usehooks/useCountdown.ts ***!
  \**************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* unused harmony export useCountdown */
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);


function useCountdown(_ref) {
  var initialTime = _ref.initialTime,
    onComplete = _ref.onComplete,
    _ref$autoStart = _ref.autoStart,
    autoStart = _ref$autoStart === void 0 ? true : _ref$autoStart;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(initialTime),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(_useState, 2),
    time = _useState2[0],
    setTime = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(autoStart),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(_useState3, 2),
    isRunning = _useState4[0],
    setIsRunning = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(_useState5, 2),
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

/***/ })

}]);
//# sourceMappingURL=4f272c7ff91e02834c75f1b415981fba.js.map