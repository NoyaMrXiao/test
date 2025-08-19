"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageB/dev/index"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/dev/index!./src/packageB/dev/index.tsx":
/*!*************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/dev/index!./src/packageB/dev/index.tsx ***!
  \*************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ Dev; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/toConsumableArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/toConsumableArray.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components */ "./src/packageB/dev/components/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);







// 答题结果类型定义

// 测试数据接口

function Dev() {
  // 状态管理
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('scan-loading'),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState, 2),
    currentStep = _useState2[0],
    setCurrentStep = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState3, 2),
    testData = _useState4[0],
    setTestData = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState5, 2),
    resultData = _useState6[0],
    setResultData = _useState6[1];
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(''),
    _useState8 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState7, 2),
    customName = _useState8[0],
    setCustomName = _useState8[1];

  // 答题结果记录
  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({
      answers: [],
      startTime: Date.now(),
      totalQuestions: 0,
      completedQuestions: 0
    }),
    _useState0 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState9, 2),
    testResult = _useState0[0],
    setTestResult = _useState0[1];
  var handleTestComplete = function handleTestComplete() {
    console.log('测试流程完成');
    console.log('完整答题记录:', testResult);
    // 这里可以添加完成后的逻辑，比如跳转到其他页面
  };

  // 记录单个答案
  var recordAnswer = function recordAnswer(questionId, question, answer, selectedOption) {
    var newAnswer = {
      questionId: questionId,
      question: question,
      answer: answer,
      selectedOption: selectedOption,
      timestamp: Date.now()
    };
    setTestResult(function (prev) {
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, prev), {}, {
        answers: [].concat((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(prev.answers), [newAnswer]),
        completedQuestions: prev.completedQuestions + 1
      });
    });
    console.log('记录答案:', newAnswer);
  };

  // 开始测试
  var startTest = function startTest(totalQuestions) {
    setTestResult(function (prev) {
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, prev), {}, {
        startTime: Date.now(),
        totalQuestions: totalQuestions,
        completedQuestions: 0,
        answers: []
      });
    });
    console.log('开始测试，总题数:', totalQuestions);
  };

  // 完成测试
  var completeTest = function completeTest() {
    setTestResult(function (prev) {
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, prev), {}, {
        endTime: Date.now()
      });
    });
    console.log('测试完成，总用时:', Date.now() - testResult.startTime, 'ms');
  };

  // 记录用户姓名
  var recordUserName = function recordUserName(name) {
    setTestResult(function (prev) {
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, prev), {}, {
        userName: name
      });
    });
    console.log('记录用户姓名:', name);
  };
  var handleStepChange = function handleStepChange(step, data) {
    setCurrentStep(step);
    if (data) {
      if (step === 'test-chapters') {
        setTestData(data);
        // 如果data包含题目信息，初始化测试
        if (data.totalQuestions) {
          startTest(data.totalQuestions);
        }
      } else if (step === 'custom-name') {
        setCustomName(data);
        // 记录用户姓名
        recordUserName(data);
      } else if (step === 'result-loading') {
        // 处理从custom-name传递过来的姓名数据
        setCustomName(data);
        recordUserName(data);
      } else if (step === 'result-display') {
        setResultData(data);
        // 测试完成，记录结束时间
        completeTest();
      }
    }
  };
  var renderCurrentStep = function renderCurrentStep() {
    switch (currentStep) {
      case 'scan-loading':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.ScanLoading, {
          onComplete: function onComplete() {
            return handleStepChange('test-entry');
          }
        });
      case 'test-entry':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.TestEntry, {
          onStart: function onStart() {
            return handleStepChange('test-chapters');
          }
        });
      case 'test-chapters':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.TestChapters, {
          testData: testData,
          onComplete: function onComplete(data) {
            return handleStepChange('custom-name', data);
          },
          onAnswerRecord: recordAnswer
        });
      case 'result-loading':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.ResultLoading, {
          testData: testData,
          userName: customName,
          onComplete: function onComplete(data) {
            return handleStepChange('result-display', data);
          }
        });
      case 'custom-name':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.CustomName, {
          onComplete: function onComplete(name) {
            // 跳转到结果加载页面，传递姓名数据
            handleStepChange('result-loading', name);
          }
        });
      case 'result-display':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.ResultDisplay, {
          resultData: resultData,
          customName: customName,
          testResult: testResult,
          onComplete: handleTestComplete
        });
      default:
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.ScanLoading, {
          onComplete: function onComplete() {
            return handleStepChange('test-entry');
          }
        });
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
    className: "dev-page min-h-screen relative bg-white",
    children: renderCurrentStep()
  });
}

/***/ }),

/***/ "./src/components/CloudShape.tsx":
/*!***************************************!*\
  !*** ./src/components/CloudShape.tsx ***!
  \***************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ CloudShape; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);


function CloudShape(_ref) {
  var _ref$width = _ref.width,
    width = _ref$width === void 0 ? 95 : _ref$width,
    _ref$height = _ref.height,
    height = _ref$height === void 0 ? 96 : _ref$height,
    _ref$color = _ref.color,
    color = _ref$color === void 0 ? '#F9B7FF' : _ref$color,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    children = _ref.children,
    _ref$textColor = _ref.textColor,
    textColor = _ref$textColor === void 0 ? '#000000' : _ref$textColor;
  // 根据容器尺寸计算圆形大小，优先使用宽度
  var isFullWidth = className.includes('w-full');
  var isFullHeight = className.includes('h-full');
  var circleSize = isFullWidth ? '50%' : "".concat(width * 0.5, "px");
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
    className: "relative ".concat(className),
    style: {
      width: className.includes('w-full') ? '100%' : "".concat(width, "px"),
      height: className.includes('h-full') ? '100%' : "".concat(height, "px"),
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
      className: "absolute rounded-full",
      style: {
        width: circleSize,
        height: circleSize,
        backgroundColor: color,
        top: '0px',
        left: '50%',
        transform: 'translateX(-50%)'
      }
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
      className: "absolute rounded-full",
      style: {
        width: circleSize,
        height: circleSize,
        backgroundColor: color,
        top: '50%',
        right: '0px',
        transform: 'translateY(-50%)'
      }
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
      className: "absolute rounded-full",
      style: {
        width: circleSize,
        height: circleSize,
        backgroundColor: color,
        bottom: '0px',
        left: '50%',
        transform: 'translateX(-50%)'
      }
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
      className: "absolute rounded-full",
      style: {
        width: circleSize,
        height: circleSize,
        backgroundColor: color,
        top: '50%',
        left: '0px',
        transform: 'translateY(-50%)'
      }
    }), children && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
      className: "text-sm font-medium relative z-10",
      style: {
        color: textColor
      },
      children: children
    })]
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/CustomName.tsx":
/*!****************************************************!*\
  !*** ./src/packageB/dev/components/CustomName.tsx ***!
  \****************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ CustomName; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var _chapters_ChapterContain__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./chapters/ChapterContain */ "./src/packageB/dev/components/chapters/ChapterContain.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);







function CustomName(_ref) {
  var onComplete = _ref.onComplete;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(''),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState, 2),
    name = _useState2[0],
    setName = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState3, 2),
    isVisible = _useState4[0],
    setIsVisible = _useState4[1];

  // 组件挂载后触发动画
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    setTimeout(function () {
      setIsVisible(true);
    }, 100);
  }, []);
  var onNameChange = function onNameChange(e) {
    setName(e.detail.value);
  };
  var handleSubmit = function handleSubmit() {
    if (name.trim()) {
      onComplete(name.trim());
    }
  };
  var isNameValid = name.trim().length > 0;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_chapters_ChapterContain__WEBPACK_IMPORTED_MODULE_3__["default"], {
    className: "flex flex-col items-center px-6",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
      className: "flex w-full flex-col items-start transition-all duration-1000 ease-out ".concat(isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
        className: "text-3xl font-bold text-black",
        children: "\u544A\u8BC9\u6211"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
        className: "text-5xl text-black mb-8 leading-relaxed",
        children: "\u4F60\u7684\u540D\u5B57"
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
      className: "w-full max-w-xs mb-8 transition-all duration-1000 ease-out delay-300 ".concat(isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
        className: "relative",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
          className: "absolute inset-0 bg-whites10 backdrop-blur-md rounded-3xl border border-whites20 shadow-2xl"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
          className: "absolute inset-0 bg-gradient-to-r from-purple-400s30 via-pink-400s30 to-purple-400s30 rounded-3xl blur-sm"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Input, {
          className: "relative w-full px-4 py-2 text-sm bg-transparent border-0 rounded-3xl text-gray-800 placeholder-gray-500 focuscoutline-none z-10",
          placeholder: "\u8F93\u5165\u4F60\u7684\u540D\u5B57...",
          value: name,
          onInput: onNameChange,
          maxlength: 20,
          style: {
            textShadow: '0 1px 2px rgba(0,0,0,0.1)'
          }
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
      className: "w-full max-w-sm mb-8 flex justify-center transition-all duration-1000 ease-out delay-600 ".concat(isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
        className: "w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 ".concat(isNameValid ? 'bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg hovercshadow-xl transform hovercscale-105' : 'bg-gray-300 cursor-not-allowed'),
        onClick: handleSubmit,
        disabled: !isNameValid,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Image, {
          src: isNameValid ? _assets__WEBPACK_IMPORTED_MODULE_2__.arrowRightWhite : _assets__WEBPACK_IMPORTED_MODULE_2__.arrowRightGray,
          className: "w-14 h-14"
        })
      })
    })]
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/PromotionPage.tsx":
/*!*******************************************************!*\
  !*** ./src/packageB/dev/components/PromotionPage.tsx ***!
  \*******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ PromotionPage; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);





function PromotionPage(_ref) {
  var formulaData = _ref.formulaData,
    customName = _ref.customName,
    onPurchase = _ref.onPurchase,
    onBack = _ref.onBack;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState, 2),
    isVisible = _useState2[0],
    setIsVisible = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState3, 2),
    showContent = _useState4[0],
    setShowContent = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState5, 2),
    showFormula = _useState6[0],
    setShowFormula = _useState6[1];
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState8 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState7, 2),
    showButtons = _useState8[0],
    setShowButtons = _useState8[1];
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(function () {
    // 页面加载时的动画序列
    setIsVisible(true);
    var timer1 = setTimeout(function () {
      setShowContent(true);
    }, 300);
    var timer2 = setTimeout(function () {
      setShowFormula(true);
    }, 600);
    var timer3 = setTimeout(function () {
      setShowButtons(true);
    }, 900);
    return function () {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
    className: "h-screen bg-white flex flex-col transition-all duration-1000 ease-out ".concat(isVisible ? 'opacity-100' : 'opacity-0'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "flex-1 flex items-center justify-center px-6",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "w-full max-w-md p-8 transition-all duration-700 ease-out ".concat(showContent ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "text-center mb-8",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-2xl block font-light text-gray-900 mb-4 tracking-wide transition-all duration-800 ease-out ".concat(isVisible ? 'opacity-100' : 'opacity-0'),
            children: (formulaData === null || formulaData === void 0 ? void 0 : formulaData.name) || '破曉之森'
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
            className: "inline-block border-b border-gray-300 pb-1 transition-all duration-600 ease-out delay-400 ".concat(isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
              className: "text-sm text-gray-500 tracking-widest uppercase",
              children: "\u82B1\u9999\u6728\u8D28\u8C03"
            })
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "text-center mb-8 transition-all duration-800 ease-out delay-200 ".concat(isVisible ? 'opacity-100' : 'opacity-0'),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-sm block text-gray-600 leading-relaxed text-center mb-4",
            children: "\u57FA\u4E8E\u4F60\u7684INFP\u6027\u683C\u7279\u5F81\uFF0C\u82B1\u9999\u6728\u8D28\u8C03\u5B8C\u7F8E\u5951\u5408\u4F60\u7684\u7406\u60F3\u4E3B\u4E49\u7279\u8D28\u3002\u82B1\u9999\u8C03\u4F53\u73B0\u4F60\u7684\u6D6A\u6F2B\u60C5\u6000\u548C\u654F\u611F\u5185\u5FC3\uFF0C\u6728\u8D28\u8C03\u5219\u5C55\u73B0\u4F60\u7684\u6DF1\u5EA6\u601D\u8003\u548C\u5185\u5728\u529B\u91CF\u3002"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-xs text-gray-400 leading-relaxed text-center",
            children: "\u8FD9\u4E2A\u914D\u65B9\u80FD\u591F\u8BA9\u4F60\u5728\u4FDD\u6301\u6E29\u67D4\u7684\u540C\u65F6\uFF0C\u6563\u53D1\u51FA\u72EC\u7279\u7684\u9B45\u529B\u3002"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "mb-8 transition-all duration-700 ease-out ".concat(showFormula ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-xl font-light text-gray-900 mb-6 text-center tracking-wide",
            children: "\u9999\u8C03\u914D\u65B9"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
            className: "space-y-4",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
              className: "flex items-start space-x-4 transition-all duration-600 ease-out delay-600 ".concat(showFormula ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'),
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
                className: "w-12 flex-shrink-0",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
                  className: "text-xs text-gray-400 tracking-widest uppercase",
                  children: "\u524D\u8C03"
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
                className: "flex-1",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
                  className: "text-sm block font-light text-gray-900 mb-1",
                  children: "\u73AB\u7470\u3001\u8309\u8389\u3001\u94C3\u5170"
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
                  className: "text-xs text-gray-500 leading-relaxed",
                  children: "\u6E05\u65B0\u6D6A\u6F2B\u7684\u82B1\u9999\uFF0C\u8BA9\u4F60\u5728\u521D\u6B21\u76F8\u9047\u65F6\u7559\u4E0B\u6DF1\u523B\u5370\u8C61"
                })]
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
              className: "flex items-start space-x-4 transition-all duration-600 ease-out delay-800 ".concat(showFormula ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'),
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
                className: "w-12 flex-shrink-0",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
                  className: "text-xs text-gray-400 tracking-widest uppercase",
                  children: "\u4E2D\u8C03"
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
                className: "flex-1",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
                  className: "text-sm block font-light text-gray-900 mb-1",
                  children: "\u9E22\u5C3E\u82B1\u3001\u4F9D\u5170"
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
                  className: "text-xs text-gray-500 leading-relaxed",
                  children: "\u6E29\u6696\u4E30\u5BCC\u7684\u5C42\u6B21\uFF0C\u5C55\u73B0\u4F60\u5185\u5FC3\u7684\u6DF1\u5EA6\u4E0E\u4F18\u96C5"
                })]
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
              className: "flex items-start space-x-4 transition-all duration-600 ease-out delay-1000 ".concat(showFormula ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'),
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
                className: "w-12 flex-shrink-0",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
                  className: "text-xs text-gray-400 tracking-widest uppercase",
                  children: "\u540E\u8C03"
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
                className: "flex-1",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
                  className: "text-sm block font-light text-gray-900 mb-1",
                  children: "\u6A80\u9999\u3001\u96EA\u677E"
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
                  className: "text-xs text-gray-500 leading-relaxed",
                  children: "\u6C89\u7A33\u6DF1\u5EA6\u7684\u6728\u8D28\u8C03\uFF0C\u4F53\u73B0\u4F60\u7684\u6210\u719F\u4E0E\u667A\u6167"
                })]
              })]
            })]
          })]
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "px-6 py-8 flex flex-col items-center space-y-4 transition-all duration-700 ease-out ".concat(showButtons ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_components__WEBPACK_IMPORTED_MODULE_0__.Button, {
        className: "px-8 py-3 bg-gray-900 text-white rounded-none font-light text-sm tracking-wide transform transition-all duration-300 hovercscale-105 hovercbg-gray-800 activecscale-95",
        onClick: onPurchase,
        children: "\xA55.99 \u7ACB\u5373\u4F53\u9A8C\u55B7\u9999"
      }), onBack && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_components__WEBPACK_IMPORTED_MODULE_0__.Button, {
        className: "px-8 py-3 mt-2 bg-gray-100 text-gray-600 rounded-none font-light text-sm tracking-wide transform transition-all duration-300 hovercscale-105 hovercbg-gray-200 activecscale-95",
        onClick: onBack,
        children: "\u67E5\u770B\u4E0A\u4E00\u9875"
      })]
    })]
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/ResultDisplay.tsx":
/*!*******************************************************!*\
  !*** ./src/packageB/dev/components/ResultDisplay.tsx ***!
  \*******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ ResultDisplay; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _PromotionPage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./PromotionPage */ "./src/packageB/dev/components/PromotionPage.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);







function ResultDisplay(_ref) {
  var resultData = _ref.resultData,
    customName = _ref.customName,
    onComplete = _ref.onComplete;
  var _ref2 = resultData || {},
    formula = _ref2.formula;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState, 2),
    showPromotion = _useState2[0],
    setShowPromotion = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(0),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState3, 2),
    touchStartY = _useState4[0],
    setTouchStartY = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(0),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState5, 2),
    touchEndY = _useState6[0],
    setTouchEndY = _useState6[1];
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState8 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState7, 2),
    isAnimating = _useState8[0],
    setIsAnimating = _useState8[1];
  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState0 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState9, 2),
    isLoaded = _useState0[0],
    setIsLoaded = _useState0[1];

  // 页面加载动画
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(function () {
    var timer = setTimeout(function () {
      setIsLoaded(true);
    }, 100);
    return function () {
      return clearTimeout(timer);
    };
  }, []);
  var handleComplete = function handleComplete() {
    setShowPromotion(true);
  };
  var handlePurchase = function handlePurchase() {
    if (onComplete) {
      onComplete();
    }
  };
  var handleBack = function handleBack() {
    setShowPromotion(false);
  };
  var handleNext = function handleNext() {
    if (!isAnimating) {
      setIsAnimating(true);
      setTimeout(function () {
        handleComplete();
        setIsAnimating(false);
      }, 300);
    }
  };

  // 触摸事件处理
  var handleTouchStart = function handleTouchStart(e) {
    setTouchStartY(e.touches[0].clientY);
  };
  var handleTouchMove = function handleTouchMove(e) {
    setTouchEndY(e.touches[0].clientY);
  };
  var handleTouchEnd = function handleTouchEnd() {
    if (!touchStartY || !touchEndY) return;
    var distance = touchStartY - touchEndY;
    var minDistance = 50; // 最小滑动距离

    if (Math.abs(distance) > minDistance) {
      if (distance > 0) {
        // 向上滑动，跳转到促销页面
        handleNext();
      }
    }
    setTouchStartY(0);
    setTouchEndY(0);
  };

  // 如果显示促销页面，则渲染促销页面
  if (showPromotion) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_PromotionPage__WEBPACK_IMPORTED_MODULE_2__["default"], {
      formulaData: formula,
      customName: customName,
      onPurchase: handlePurchase,
      onBack: handleBack
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
    className: "h-screen bg-white flex flex-col overflow-hidden",
    onTouchStart: handleTouchStart,
    onTouchMove: handleTouchMove,
    onTouchEnd: handleTouchEnd,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "flex-1 flex items-center justify-center px-6",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "w-full max-w-md p-8 transition-all duration-500 ease-out ".concat(isAnimating ? 'transform translate-y-4 opacity-80 scale-95' : 'transform translate-y-0 opacity-100 scale-100', " ").concat(isLoaded ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'),
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "w-full max-w-sm",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
            className: "mb-8 text-center animate-fade-in-delay-1",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
              className: "text-sm text-gray-500 tracking-wide animate-text-glow",
              children: ["@", customName || '你']
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
              className: "text-2xl font-light text-gray-900 mt-2 block tracking-wide animate-fade-in-delay-2",
              children: "\u4F60\u7684\u6C14\u5473\u7EF4\u5EA6\u5361"
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
            className: "flex justify-between items-end space-x-4 mb-8 animate-fade-in-delay-3",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
              className: "flex flex-col items-center group cursor-pointer transition-transform duration-300 hovercscale-110",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                className: "w-10 h-16 bg-gray-200 rounded-t-sm flex items-end justify-center mb-3 overflow-hidden relative",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                  className: "w-full bg-gradient-to-t from-orange-400 to-orange-300 rounded-t-sm transition-all duration-1000 ease-out animate-bar-fill",
                  style: {
                    height: '72%'
                  }
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                  className: "absolute inset-0 bg-gradient-to-t from-transparent to-white opacity-20"
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                className: "text-xs text-gray-600 tracking-wide group-hover:text-orange-600 transition-colors duration-300",
                children: "\u6E29\u6696\u5EA6"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                className: "text-xs text-gray-400 mt-1 group-hover:text-orange-500 transition-colors duration-300",
                children: "72%"
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
              className: "flex flex-col items-center group cursor-pointer transition-transform duration-300 hovercscale-110",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                className: "w-10 h-16 bg-gray-200 rounded-t-sm flex items-end justify-center mb-3 overflow-hidden relative",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                  className: "w-full bg-gradient-to-t from-purple-400 to-purple-300 rounded-t-sm transition-all duration-1000 ease-out animate-bar-fill-delay-1",
                  style: {
                    height: '78%'
                  }
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                  className: "absolute inset-0 bg-gradient-to-t from-transparent to-white opacity-20"
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                className: "text-xs text-gray-600 tracking-wide group-hoverctext-purple-600 transition-colors duration-300",
                children: "\u795E\u79D8\u611F"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                className: "text-xs text-gray-400 mt-1 group-hoverctext-purple-500 transition-colors duration-300",
                children: "78%"
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
              className: "flex flex-col items-center group cursor-pointer transition-transform duration-300 hovercscale-110",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                className: "w-10 h-16 bg-gray-200 rounded-t-sm flex items-end justify-center mb-3 overflow-hidden relative",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                  className: "w-full bg-gradient-to-t from-green-400 to-green-300 rounded-t-sm transition-all duration-1000 ease-out animate-bar-fill-delay-2",
                  style: {
                    height: '85%'
                  }
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                  className: "absolute inset-0 bg-gradient-to-t from-transparent to-white opacity-20"
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                className: "text-xs text-gray-600 tracking-wide group-hoverctext-green-600 transition-colors duration-300",
                children: "\u6D3B\u529B\u503C"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                className: "text-xs text-gray-400 mt-1 group-hoverctext-green-500 transition-colors duration-300",
                children: "85%"
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
              className: "flex flex-col items-center group cursor-pointer transition-transform duration-300 hovercscale-110",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                className: "w-10 h-16 bg-gray-200 rounded-t-sm flex items-end justify-center mb-3 overflow-hidden relative",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                  className: "w-full bg-gradient-to-t from-blue-400 to-blue-300 rounded-t-sm transition-all duration-1000 ease-out animate-bar-fill-delay-3",
                  style: {
                    height: '69%'
                  }
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                  className: "absolute inset-0 bg-gradient-to-t from-transparent to-white opacity-20"
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                className: "text-xs text-gray-600 tracking-wide group-hoverctext-blue-600 transition-colors duration-300",
                children: "\u6CBB\u6108\u529B"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                className: "text-xs text-gray-400 mt-1 group-hoverctext-blue-500 transition-colors duration-300",
                children: "69%"
              })]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
            className: "w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-8 animate-fade-in-delay-4"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
            className: "text-center animate-fade-in-delay-5",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
              className: "text-xl font-light text-gray-900 mb-6 block tracking-wide animate-text-shimmer",
              children: "\u6027\u683C\u753B\u50CF"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
              className: "text-sm text-gray-600 leading-relaxed text-center animate-fade-in-delay-6",
              children: "\u4F60\u662F\u5929\u751F\u7684\u7406\u60F3\u4E3B\u4E49\u8005\uFF0C\u5185\u5FC3\u4E30\u5BCC\u800C\u654F\u611F\u3002\u8FFD\u6C42\u548C\u8C10\u4E0E\u771F\u5B9E\uFF0C\u5584\u4E8E\u7406\u89E3\u4ED6\u4EBA\u60C5\u611F\uFF0C\u5728\u6DF1\u5EA6\u601D\u8003\u4E2D\u5BFB\u627E\u4EBA\u751F\u7684\u610F\u4E49\u3002"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
              className: "text-xs text-gray-400 mt-4 text-center leading-relaxed animate-fade-in-delay-7",
              children: "\u670B\u53CB\u4EEC\u90FD\u8BF4\u4F60\u5F88\u6E29\u6696\u5F88\u771F\u5B9E\uFF0C\u56E0\u4E3A\u4F60\u6562\u4E8E\u6D3B\u51FA\u5185\u5FC3\u7684\u6837\u5B50\u3002"
            })]
          })]
        })
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "flex justify-center items-center py-4 animate-fade-in-delay-8",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "flex flex-col items-center",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
          className: "text-xs text-gray-400 tracking-wide animate-bounce-subtle",
          children: "\u5411\u4E0A\u6ED1\u52A8\u4F53\u9A8C\u4F60\u7684\u4E13\u5C5E\u9999\u6C34"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "w-4 h-4 mt-2 animate-arrow-bounce",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
            className: "w-2 h-2 border-t-2 border-r-2 border-gray-400 transform rotate-45"
          })
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "px-6 py-8 flex justify-center items-center animate-fade-in-delay-9",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_components__WEBPACK_IMPORTED_MODULE_0__.Button, {
        className: "px-8 py-3 bg-gray-900 text-white rounded-none font-light text-sm tracking-wide transition-all duration-300 hovercbg-gray-800 hovercscale-105 activecscale-95 shadow-lg hovercshadow-xl",
        onClick: handleNext,
        children: "\u5F00\u59CB\u4F53\u9A8C"
      })
    })]
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/ResultLoading.tsx":
/*!*******************************************************!*\
  !*** ./src/packageB/dev/components/ResultLoading.tsx ***!
  \*******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ ResultLoading; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);




function ResultLoading(_ref) {
  var testData = _ref.testData,
    userName = _ref.userName,
    onComplete = _ref.onComplete;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState, 2),
    visibleSteps = _useState2[0],
    setVisibleSteps = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState3, 2),
    showPersonalInfo = _useState4[0],
    setShowPersonalInfo = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState5, 2),
    showMBTI = _useState6[0],
    setShowMBTI = _useState6[1];

  // 根据用户测试数据生成个性化的分析步骤
  var generateAnalysisSteps = function generateAnalysisSteps(testData) {
    // 从章节数据中提取用户选择
    var extractUserChoices = function extractUserChoices(data) {
      if (!data) return [];
      var choices = [];

      // 从各个章节中提取选择
      if (data.chapter1 !== undefined) {
        choices.push(data.chapter1);
      }
      if (data.chapter2 !== undefined) {
        choices.push(data.chapter2);
      }
      if (data.chapter3 !== undefined) {
        choices.push(data.chapter3);
      }
      if (data.chapter4 !== undefined) {
        choices.push(data.chapter4);
      }
      if (data.chapter5 !== undefined) {
        choices.push(data.chapter5);
      }
      return choices;
    };
    var userChoices = extractUserChoices(testData);
    if (userChoices.length === 0) {
      // 默认分析步骤
      return ['你停下脚步，气味在你身边停留。', '你触碰旧信，记忆从纸页升起。', '你会等人，也更容易让人想念。', '你不想听见什么，你只想「听见静」。', '你还愿意再读一遍，就像香气从未走远。'];
    }
    var analysisSteps = [];

    // 根据第一题选择分析香调偏好
    if (userChoices.length > 0) {
      var firstChoice = userChoices[0];
      var firstOptions = ['多汁花瓣和甜蜜糖果的世界', '清幽茶花与厚重老树的森林', '腐朽神秘但生人勿近的古堡'];
      var selectedOption = firstOptions[firstChoice] || firstOptions[0];
      analysisSteps.push("\u4F60\u9009\u62E9\u4E86\u300C".concat(selectedOption, "\u300D\uFF0C\u8FD9\u63ED\u793A\u4E86\u4F60\u7684\u5185\u5FC3\u4E16\u754C\u3002"));
    }

    // 根据第二题选择分析日常偏好
    if (userChoices.length > 1) {
      var secondChoice = userChoices[1];
      var _firstChoice = userChoices[0];
      var secondOptions = [];
      if (_firstChoice === 0) {
        // 花果型
        secondOptions = ['在阿斯巴甜的簇拥中梦醒', '恋人拥抱中的余温和挑逗', '黄金宫殿正中的奢靡风情', '好莱坞女星的肮脏更衣室', '巴黎左岸咖啡厅的马卡龙', '英式庄园里的天鹅绒床上'];
      } else if (_firstChoice === 1) {
        // 木茶型
        secondOptions = ['雪夜松林中的独自冥想', '清冽山泉旁的岩上徒步', '老城街角外的怀旧书店', '极简主义者的干净卧室', '晨雾中的东方水墨画前'];
      } else if (_firstChoice === 2) {
        // 东方香调
        secondOptions = ['清新而澄澈的雨后庭院', '大马士革的华尔兹乐曲', '苔藓与焚香的秘密花园', '普罗旺斯的阳光照耀下'];
      }
      var selectedSecondOption = secondOptions[secondChoice] || secondOptions[0];
      analysisSteps.push("\u4F60\u7684\u4E00\u5929\u4ECE\u300C".concat(selectedSecondOption, "\u300D\u5F00\u59CB\uFF0C\u8FD9\u5851\u9020\u4E86\u4F60\u7684\u751F\u6D3B\u8282\u594F\u3002"));
    }

    // 根据随机问题的选择分析个性特征
    if (userChoices.length > 2) {
      var randomChoices = userChoices.slice(2);

      // 为每个额外的选择生成分析
      randomChoices.forEach(function (choice, index) {
        // 根据章节类型生成不同的分析
        var analysisTemplates = ["\u4F60\u7684\u7B2C".concat(index + 3, "\u4E2A\u9009\u62E9\u662F").concat(choice, "\uFF0C\u8FD9\u53CD\u6620\u4E86\u4F60\u7684\u6DF1\u5C42\u504F\u597D\u3002"), "\u4F60\u7684\u7B2C".concat(index + 3, "\u4E2A\u9009\u62E9\u662F").concat(choice, "\uFF0C\u8FD9\u63ED\u793A\u4E86\u4F60\u7684\u4E2A\u6027\u7279\u5F81\u3002"), "\u4F60\u7684\u7B2C".concat(index + 3, "\u4E2A\u9009\u62E9\u662F").concat(choice, "\uFF0C\u8FD9\u4F53\u73B0\u4E86\u4F60\u7684\u4EF7\u503C\u89C2\u3002"), "\u4F60\u7684\u7B2C".concat(index + 3, "\u4E2A\u9009\u62E9\u662F").concat(choice, "\uFF0C\u8FD9\u5C55\u73B0\u4E86\u4F60\u7684\u751F\u6D3B\u6001\u5EA6\u3002"), "\u4F60\u7684\u7B2C".concat(index + 3, "\u4E2A\u9009\u62E9\u662F").concat(choice, "\uFF0C\u8FD9\u5B9A\u4E49\u4E86\u4F60\u7684\u4E2A\u4EBA\u98CE\u683C\u3002")];
        analysisSteps.push(analysisTemplates[index] || analysisTemplates[0]);
      });
    }

    // 如果分析步骤不足5个，补充默认步骤
    while (analysisSteps.length < 5) {
      var defaultSteps = ['你的选择揭示了内心深处的渴望。', '每一个偏好都指向你独特的个性。', '你的品味塑造了你的世界。', '在香气中，你找到了自己的影子。', '这就是你，独一无二的你。'];
      analysisSteps.push(defaultSteps[analysisSteps.length - 1] || '你的选择很有意义。');
    }

    // 只返回前5个分析步骤
    return analysisSteps.slice(0, 5);
  };
  var analysisSteps = generateAnalysisSteps(testData);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    // 连贯的流程：个人信息 → 分析过程 → 结果展示
    var timeline = [{
      action: function action() {
        return setShowPersonalInfo(true);
      },
      delay: 300
    }, {
      action: function action() {
        return setVisibleSteps([0]);
      },
      delay: 1000
    }, {
      action: function action() {
        return setVisibleSteps([0, 1]);
      },
      delay: 2000
    }, {
      action: function action() {
        return setVisibleSteps([0, 1, 2]);
      },
      delay: 3000
    }, {
      action: function action() {
        return setVisibleSteps([0, 1, 2, 3]);
      },
      delay: 4000
    }, {
      action: function action() {
        return setVisibleSteps([0, 1, 2, 3, 4]);
      },
      delay: 5000
    }, {
      action: function action() {
        setShowMBTI(true);
      },
      delay: 6000
    },
    // 分析完成后直接显示结果
    {
      action: function action() {
        // 停留3秒后进入下一步
        var resultData = {
          formula: {
            name: '专属香氛配方',
            description: '基于您的测试结果，我们为您定制了这款专属香氛',
            ingredients: [{
              name: '玫瑰精油',
              percentage: 30
            }, {
              name: '茉莉精油',
              percentage: 25
            }, {
              name: '柑橘精油',
              percentage: 20
            }, {
              name: '檀香精油',
              percentage: 15
            }, {
              name: '麝香精油',
              percentage: 10
            }],
            characteristics: ['清新淡雅', '持久舒适', '适合日常使用'],
            recommendation: '这款配方特别适合您的个人偏好和使用场景'
          },
          testData: testData,
          userName: userName
        };
        onComplete(resultData);
      },
      delay: 9000
    }];

    // 执行连贯的时间轴
    timeline.forEach(function (_ref2) {
      var action = _ref2.action,
        delay = _ref2.delay;
      setTimeout(action, delay);
    });
    return function () {
      // 清理定时器
    };
  }, [testData, onComplete]);

  // 计算每句话的透明度和层次感
  var getStepOpacity = function getStepOpacity(stepIndex) {
    if (!visibleSteps.includes(stepIndex)) return 0;
    var stepOrder = visibleSteps.indexOf(stepIndex);
    var totalVisible = visibleSteps.length;

    // 营造层次感：越早出现的文字越淡，最新出现的文字最清晰
    if (stepOrder === totalVisible - 1) return 1; // 最新文字
    if (stepOrder === totalVisible - 2) return 0.7; // 第二新文字
    if (stepOrder === totalVisible - 3) return 0.5; // 第三新文字
    if (stepOrder === totalVisible - 4) return 0.4; // 第四新文字
    return 0.2; // 最早的文字
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    className: "flex min-h-screen items-center justify-center bg-white px-6 py-12",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "w-full max-w-md space-y-10",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "text-center space-y-4 transition-all duration-1000 ease-in-out ".concat(showPersonalInfo ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "block text-2xl font-light text-gray-900 tracking-wide",
          children: userName || '@张三'
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "block text-base text-gray-600 tracking-wide",
          children: "\u6B63\u5728\u63A8\u6F14\u4F60\u7684\u7ED3\u679C"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "space-y-3",
        children: analysisSteps.map(function (step, index) {
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "transition-all duration-800 ease-in-out ".concat(visibleSteps.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'),
            style: {
              opacity: getStepOpacity(index),
              transform: visibleSteps.includes(index) ? 'translateY(0)' : 'translateY(8px)'
            },
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "block text-center text-lg leading-relaxed tracking-wide text-gray-900",
              children: step
            })
          }, index);
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "text-center space-y-4 transition-all duration-1000 ease-in-out ".concat(showMBTI ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "block text-lg text-gray-800 tracking-wide",
          children: "\u6240\u4EE5"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "block text-lg text-gray-800 tracking-wide",
          children: "\u4F60\u7684\u4E2D\u56FD\u7248MBTI"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "block text-3xl font-light text-gray-900 tracking-wider",
          children: "\u662F"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "text-center transition-all duration-1000 ease-in-out ".concat(showMBTI ? 'opacity-0' : 'opacity-100'),
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "text-xs text-gray-400 tracking-wider",
          children: "\u63A2\u7D22\u4E2D..."
        })
      })]
    })
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/ScanLoading.tsx":
/*!*****************************************************!*\
  !*** ./src/packageB/dev/components/ScanLoading.tsx ***!
  \*****************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ ScanLoading; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);





function ScanLoading(_ref) {
  var onComplete = _ref.onComplete;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState, 2),
    progress = _useState2[0],
    setProgress = _useState2[1];
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    var totalDuration = 1800; // 1.8秒总时长
    var interval = 50; // 每50ms更新一次
    var steps = totalDuration / interval;
    var progressIncrement = 100 / steps;
    var currentStep = 0;
    var timer = setInterval(function () {
      currentStep++;
      var newProgress = Math.min(currentStep * progressIncrement, 100);
      setProgress(newProgress);
      if (newProgress >= 100) {
        clearInterval(timer);
        setTimeout(function () {
          onComplete();
        }, 200); // 200ms延迟后完成
      }
    }, interval);
    return function () {
      clearInterval(timer);
    };
  }, [onComplete]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    className: "min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "flex flex-col items-center space-y-8",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "perfume-bottle-loader",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "bottle-neck"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "bottle-body",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "liquid-fill",
            style: {
              height: "".concat(progress, "%")
            }
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "liquid-surface"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "bottle-base"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "w-64 h-1 bg-white bg-opacity-20 rounded-full overflow-hidden",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "h-full bg-white rounded-full transition-all duration-100 ease-out",
          style: {
            width: "".concat(progress, "%")
          }
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "text-center",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "text-white text-opacity-80 text-sm",
          children: [Math.round(progress), "%"]
        })
      })]
    })
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/TestChapters.tsx":
/*!******************************************************!*\
  !*** ./src/packageB/dev/components/TestChapters.tsx ***!
  \******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ TestChapters; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _chapters__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./chapters */ "./src/packageB/dev/components/chapters/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);






function TestChapters(_ref) {
  var testData = _ref.testData,
    onComplete = _ref.onComplete,
    onAnswerRecord = _ref.onAnswerRecord;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(1),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState, 2),
    currentChapter = _useState2[0],
    setCurrentChapter = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(testData || {}),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState3, 2),
    chapterData = _useState4[0],
    setChapterData = _useState4[1];
  // 黑幕过渡相关状态 
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState5, 2),
    isTransitioning = _useState6[0],
    setIsTransitioning = _useState6[1];
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState8 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState7, 2),
    nextChapter = _useState8[0],
    setNextChapter = _useState8[1];
  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState0 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState9, 2),
    fadeOut = _useState0[0],
    setFadeOut = _useState0[1];
  var _useState1 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState10 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState1, 2),
    fadeIn = _useState10[0],
    setFadeIn = _useState10[1];
  var _useState11 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(''),
    _useState12 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState11, 2),
    transitionKeyword = _useState12[0],
    setTransitionKeyword = _useState12[1];
  var _useState13 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState14 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState13, 2),
    showKeywords = _useState14[0],
    setShowKeywords = _useState14[1];
  var _useState15 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),
    _useState16 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState15, 2),
    maskOpacity = _useState16[0],
    setMaskOpacity = _useState16[1];
  var _useState17 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),
    _useState18 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState17, 2),
    bottleScale = _useState18[0],
    setBottleScale = _useState18[1];

  // 生成过渡关键词的函数
  var generateTransitionKeywords = function generateTransitionKeywords(fromChapter, toChapter) {
    var keywordsMap = {
      1: '个性',
      2: '场景',
      3: '香调',
      4: '情感',
      5: '定制'
    };

    // 返回当前章节的关键词
    return keywordsMap[fromChapter] || '分析';
  };
  var startTransition = function startTransition(target) {
    if (isTransitioning) return;

    // 生成过渡关键词
    var keyword = generateTransitionKeywords(currentChapter, target);
    setTransitionKeyword(keyword);
    setNextChapter(target);
    setIsTransitioning(true);

    // 第一阶段：淡出当前页面
    setFadeOut(true);

    // 第二阶段：开始蒙版动画
    setTimeout(function () {
      setMaskOpacity(1);
      setBottleScale(1);
    }, 300);

    // 第三阶段：显示关键词
    setTimeout(function () {
      setShowKeywords(true);
    }, 800);

    // 第四阶段：开始淡出蒙版
    setTimeout(function () {
      setMaskOpacity(0);
      setBottleScale(0);
    }, 1600);

    // 第五阶段：切换章节并开始淡入
    setTimeout(function () {
      setCurrentChapter(target);
      setFadeOut(false);
      setShowKeywords(false);
      setFadeIn(true);

      // 第六阶段：完成过渡
      setTimeout(function () {
        setIsTransitioning(false);
        setFadeIn(false);
        setNextChapter(null);
        setTransitionKeyword('');
      }, 600);
    }, 2200);
  };
  var handleChapterComplete = function handleChapterComplete(chapterNumber, data) {
    var newData = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, chapterData);
    newData["chapter".concat(chapterNumber)] = data;
    setChapterData(newData);
    if (chapterNumber < 5) {
      startTransition(chapterNumber + 1);
    } else {
      // 所有章节完成
      onComplete(newData);
    }
  };
  var handleChapterBack = function handleChapterBack() {
    if (currentChapter > 1 && !isTransitioning) {
      startTransition(currentChapter - 1);
    }
  };
  var renderChapterByIndex = function renderChapterByIndex(index) {
    var commonProps = {
      onComplete: function onComplete(data) {
        return handleChapterComplete(index, data);
      },
      onBack: index > 1 ? handleChapterBack : undefined,
      data: chapterData["chapter".concat(index)],
      onAnswerRecord: onAnswerRecord
    };
    switch (index) {
      case 1:
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_chapters__WEBPACK_IMPORTED_MODULE_1__.Chapter1, (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, commonProps));
      case 2:
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_chapters__WEBPACK_IMPORTED_MODULE_1__.Chapter2, (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, commonProps));
      case 3:
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_chapters__WEBPACK_IMPORTED_MODULE_1__.Chapter3, (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, commonProps));
      case 4:
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_chapters__WEBPACK_IMPORTED_MODULE_1__.Chapter4, (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, commonProps));
      case 5:
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_chapters__WEBPACK_IMPORTED_MODULE_1__.Chapter5, (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, commonProps));
      default:
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_chapters__WEBPACK_IMPORTED_MODULE_1__.Chapter1, (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, commonProps));
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
    className: "relative h-screen overflow-hidden",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "h-screen w-full transition-opacity duration-300 ".concat(fadeOut ? 'opacity-0' : 'opacity-100'),
      children: renderChapterByIndex(currentChapter)
    }), isTransitioning && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "absolute inset-0 h-screen w-full z-50",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "absolute inset-0 bg-black transition-opacity duration-1000",
        style: {
          opacity: maskOpacity
        }
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "absolute inset-0 flex items-center justify-center",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "relative transition-all duration-1000 ease-in-out",
          style: {
            width: '200px',
            height: '320px',
            transform: "scale(".concat(bottleScale, ")"),
            opacity: maskOpacity
          },
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
            className: "absolute top-0 left-1s2 transform -translate-x-1s2 w-8 h-16 bg-black",
            style: {
              borderRadius: '8px 8px 0 0'
            }
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
            className: "absolute top-16 left-1s2 transform -translate-x-1s2 w-32 h-48 bg-black",
            style: {
              borderRadius: '16px 16px 8px 8px'
            }
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
            className: "absolute bottom-0 left-1s2 transform -translate-x-1s2 w-40 h-8 bg-black",
            style: {
              borderRadius: '0 0 20px 20px'
            }
          })]
        })
      }), showKeywords && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "absolute inset-0 flex items-center justify-center",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex flex-col items-center",
          children: transitionKeyword.split('').map(function (_char, index) {
            return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
              className: "text-white text-3xl font-medium animate-fade-in-up",
              style: {
                animationDelay: "".concat(index * 100, "ms")
              },
              children: _char
            }, index);
          })
        })
      })]
    }), isTransitioning && nextChapter !== null && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "absolute inset-0 h-screen w-full transition-opacity duration-300 ".concat(fadeIn ? 'opacity-100' : 'opacity-0'),
      children: renderChapterByIndex(nextChapter)
    })]
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/TestEntry.tsx":
/*!***************************************************!*\
  !*** ./src/packageB/dev/components/TestEntry.tsx ***!
  \***************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ TestEntry; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var _data_imgUrl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/data/imgUrl */ "./src/data/imgUrl.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);





function TestEntry(_ref) {
  var onStart = _ref.onStart;
  var handleStart = function handleStart() {
    onStart();
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    className: "h-screen text-white bg-_h623E9C_ flex flex-col relative overflow-hidden",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "absolute  mt-40 inset-0",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Image, {
        src: _data_imgUrl__WEBPACK_IMPORTED_MODULE_1__.imgUrl.quizBg,
        mode: "widthFix",
        className: "absolute top-0 left-0 w-full bg-fade-in",
        style: {
          animationDelay: '0.1s'
        }
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "flex-1 flex flex-col justify-between relative z-10",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "flex-col flex items-start px-6 py-16 gap-4",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "max-w-md mx-auto w-full fade-in-up",
          style: {
            animationDelay: '0s'
          },
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "block text-5xl font-bold tracking-tighter text-white mb-2 transform -rotate-2",
            children: "\u4E0D\u505A\u5927\u4F17\u5473"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "block text-xl font-medium tracking-tighter text-white mb-2 transform -rotate-2",
            children: "\u53EA\u8981\u4F60\u7684\u4E13\u5C5E\u6C14\u606F"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "max-w-md flex flex-col gap-1 mx-auto w-full fade-in-up",
          style: {
            animationDelay: '0.3s'
          },
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "block text-base font-medium tracking-tighter text-white",
            children: "\xB7 \u51E0\u4E2A\u76F4\u89C9\u95EE\u9898"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "block text-base font-medium tracking-tighter text-white",
            children: "\xB7 AI\u8BFB\u51FA\u4F60\u7684\u9999\u6C34\u5BC6\u7801"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
            className: "block text-base font-medium tracking-tighter text-white ",
            children: "\xB7 \u4E2A\u6027\u9999\u8C03\uFF0C\u5373\u53EF\u751F\u6210"
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "px-6 py-10",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "max-w-md mx-auto w-full",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "relative fade-in-up",
            style: {
              animationDelay: '0.6s'
            },
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_components__WEBPACK_IMPORTED_MODULE_0__.Button, {
              size: "lg",
              className: "bg-white text-_h623E9C_ rounded-full",
              onClick: handleStart,
              children: "\u6D4B\u51FA\u6211\u7684\u9999\u8C03"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "text-center text-sm text-white mt-4 fade-in",
            style: {
              animationDelay: '0.9s'
            },
            children: "30\u79D2\uFF0C\u627E\u5230\u4F60\u7684\u72EC\u4E00\u65E0\u4E8C"
          })]
        })
      })]
    })]
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/chapters/Chapter1.tsx":
/*!***********************************************************!*\
  !*** ./src/packageB/dev/components/chapters/Chapter1.tsx ***!
  \***********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ Chapter1; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _data_imgUrl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/data/imgUrl */ "./src/data/imgUrl.ts");
/* harmony import */ var _ChapterContain__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./ChapterContain */ "./src/packageB/dev/components/chapters/ChapterContain.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);








var question = {
  id: 1,
  title: '今天的心情更像哪个季节?',
  options: [{
    name: '春',
    description: '万物复苏,唤醒感官',
    image: _data_imgUrl__WEBPACK_IMPORTED_MODULE_1__.chapter1Img.chun
  }, {
    name: '夏',
    description: '明亮热烈,阳光洒落肌肤',
    image: _data_imgUrl__WEBPACK_IMPORTED_MODULE_1__.chapter1Img.xia
  }, {
    name: '秋',
    description: '风吹落叶般静谧温柔',
    image: _data_imgUrl__WEBPACK_IMPORTED_MODULE_1__.chapter1Img.qiu
  }, {
    name: '冬',
    description: '初雪覆盖天地',
    image: _data_imgUrl__WEBPACK_IMPORTED_MODULE_1__.chapter1Img.dong
  }]
};
function Chapter1(_ref) {
  var onComplete = _ref.onComplete,
    data = _ref.data,
    onAnswerRecord = _ref.onAnswerRecord;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(data || null),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState, 2),
    selectedAnswer = _useState2[0],
    setSelectedAnswer = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState3, 2),
    isAnimating = _useState4[0],
    setIsAnimating = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState5, 2),
    animationPhase = _useState6[0],
    setAnimationPhase = _useState6[1]; // 0: 初始, 1: 放大中, 2: 完成
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState8 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState7, 2),
    maskVisible = _useState8[0],
    setMaskVisible = _useState8[1];
  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(true),
    _useState0 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState9, 2),
    cardMaskVisible = _useState0[0],
    setCardMaskVisible = _useState0[1];
  var handleAnswer = function handleAnswer(optionIndex) {
    setSelectedAnswer(optionIndex);
    setIsAnimating(true);

    // 记录答题结果
    if (onAnswerRecord) {
      var selectedOption = question.options[optionIndex];
      onAnswerRecord("chapter1_".concat(question.id), question.title, selectedOption.name, selectedOption.description);
    }

    // 第一阶段：开始放大动画
    setTimeout(function () {
      setAnimationPhase(1);
    }, 100);

    // 第二阶段：放大完成，开始遮幕动画
    setTimeout(function () {
      setAnimationPhase(2);
      setMaskVisible(true);
    }, 800);

    // 第三阶段：卡片遮罩从下往上撤去
    setTimeout(function () {
      setCardMaskVisible(false);
    }, 1000);

    // 第四阶段：遮幕从下往上撤去
    setTimeout(function () {
      setMaskVisible(false);
    }, 1400);

    // 第五阶段：完成章节
    setTimeout(function () {
      onComplete((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_5__["default"])({}, question.id, optionIndex));
    }, 1800);
  };

  // 计算选中卡片的transform样式
  var getSelectedCardStyle = function getSelectedCardStyle(index) {
    if (!isAnimating || selectedAnswer !== index) return {};

    // 根据卡片位置计算移动距离
    var isTop = index < 2;
    var isLeft = index % 2 === 0;

    // 计算移动到屏幕中央的距离
    // 假设屏幕中心在容器中央
    var translateX = isLeft ? '50%' : '-50%';
    var translateY = isTop ? '30%' : '-30%';

    // 根据动画阶段设置不同的transform
    if (animationPhase === 1) {
      // 放大阶段：逐渐放大并移动
      return {
        transform: "translate(".concat(translateX, ", ").concat(translateY, ") scale(1.8)"),
        zIndex: 50,
        transition: 'all 0.7s cubic-bezier(0.4, 0, 0.2, 1)'
      };
    } else if (animationPhase === 2) {
      // 完成阶段：保持放大状态
      return {
        transform: "translate(".concat(translateX, ", ").concat(translateY, ") scale(1.8)"),
        zIndex: 50
      };
    }
    return {};
  };

  // 计算其他卡片的样式
  var getOtherCardStyle = function getOtherCardStyle(index) {
    if (!isAnimating || selectedAnswer === index) return {};
    if (animationPhase >= 1) {
      return {
        opacity: 0,
        transform: 'scale(0.8)',
        transition: 'all 0.5s ease-out',
        pointerEvents: 'none'
      };
    }
    return {};
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_ChapterContain__WEBPACK_IMPORTED_MODULE_2__["default"], {
    className: "relative overflow-hidden",
    children: [isAnimating && animationPhase >= 2 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
      className: "absolute inset-0 bg-white z-50 transition-transform duration-700 ease-in-out ".concat(maskVisible ? 'translate-y-0' : '-translate-y-full')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
      className: "space-y-4 flex flex-col items-start transition-all duration-500 fade-in-up ".concat(isAnimating && animationPhase >= 1 ? 'opacity-0 transform scale-95' : 'opacity-100'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
        className: "text-center text-sm font-medium text-black",
        children: "1/5"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
        className: "text-center text-2xl font-bold text-black fade-in-up leading-relaxed",
        children: question.title
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
      className: "grid grid-cols-2 gap-3 mt-8",
      children: question.options.map(function (option, index) {
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
          className: "relative h-56 rounded-t-full overflow-hidden",
          style: (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_7__["default"])((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_7__["default"])({}, getSelectedCardStyle(index)), getOtherCardStyle(index)),
          onClick: function onClick() {
            return handleAnswer(index);
          },
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Image, {
            src: option.image,
            className: "absolute inset-0 w-full h-full object-cover blur-sm",
            mode: "aspectFill"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
            className: "absolute inset-0 bg-black bg-opacity-30 transition-transform duration-700 ease-in-out ".concat(isAnimating && selectedAnswer === index && !cardMaskVisible ? '-translate-y-full' : 'translate-y-0')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
            className: "absolute inset-0 flex flex-col justify-between p-3",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
              className: "flex-1 flex items-center justify-center",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
                className: "text-5xl font-bold text-white",
                children: option.name
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
              className: "text-sm text-center text-white leading-relaxed",
              children: option.description
            })]
          })]
        }, index);
      })
    })]
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/chapters/Chapter2.tsx":
/*!***********************************************************!*\
  !*** ./src/packageB/dev/components/chapters/Chapter2.tsx ***!
  \***********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ Chapter2; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _ChapterContain__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ChapterContain */ "./src/packageB/dev/components/chapters/ChapterContain.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);






var question = {
  id: 2,
  title: '你理想中的香气更偏向：',
  options: {
    left: '内敛柔和',
    right: '浓烈张扬'
  }
};

// 颜色配置
var COLORS = {
  left: {
    r: 37,
    g: 99,
    b: 235
  },
  // 深蓝色
  right: {
    r: 219,
    g: 39,
    b: 119
  } // 玫红色
};
function Chapter2(_ref) {
  var onComplete = _ref.onComplete,
    data = _ref.data,
    onAnswerRecord = _ref.onAnswerRecord;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(data !== undefined ? data : 50),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState, 2),
    sliderValue = _useState2[0],
    setSliderValue = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState3, 2),
    isDragging = _useState4[0],
    setIsDragging = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState5, 2),
    swipeStartY = _useState6[0],
    setSwipeStartY = _useState6[1];

  // 使用 useMemo 缓存颜色计算结果
  var colors = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(function () {
    var ratio = sliderValue / 100;
    var r = Math.round(COLORS.left.r + (COLORS.right.r - COLORS.left.r) * ratio);
    var g = Math.round(COLORS.left.g + (COLORS.right.g - COLORS.left.g) * ratio);
    var b = Math.round(COLORS.left.b + (COLORS.right.b - COLORS.left.b) * ratio);
    return {
      background: "rgba(".concat(r, ", ").concat(g, ", ").concat(b, ", 0.3)"),
      border: "rgba(".concat(r, ", ").concat(g, ", ").concat(b, ", 0.8)")
    };
  }, [sliderValue]);

  // 简化的触摸处理
  var handleTouch = function handleTouch(e) {
    var _e$preventDefault, _e$stopPropagation, _e$touches, _e$currentTarget$getB, _e$currentTarget;
    (_e$preventDefault = e.preventDefault) === null || _e$preventDefault === void 0 || _e$preventDefault.call(e);
    (_e$stopPropagation = e.stopPropagation) === null || _e$stopPropagation === void 0 || _e$stopPropagation.call(e);
    var touch = ((_e$touches = e.touches) === null || _e$touches === void 0 ? void 0 : _e$touches[0]) || e.detail;
    if (!touch) return;
    var rect = ((_e$currentTarget$getB = (_e$currentTarget = e.currentTarget).getBoundingClientRect) === null || _e$currentTarget$getB === void 0 ? void 0 : _e$currentTarget$getB.call(_e$currentTarget)) || {
      left: 0,
      width: 300
    };
    var clickX = (touch.clientX || touch.x) - rect.left;

    // 直接计算百分比，不考虑任何偏移
    var percentage = clickX / rect.width * 100;
    var newValue = Math.max(0, Math.min(100, percentage));
    setSliderValue(newValue);
  };

  // 简化的滑动处理
  var handleSwipe = function handleSwipe(e) {
    var _e$touches2;
    var touch = ((_e$touches2 = e.touches) === null || _e$touches2 === void 0 ? void 0 : _e$touches2[0]) || e.detail;
    if (!touch) return;
    var currentY = touch.clientY || touch.y;
    if (swipeStartY === null) {
      setSwipeStartY(currentY);
      return;
    }
    var deltaY = currentY - swipeStartY;
    if (deltaY < -50) {
      handleNextQuestion();
    }
  };
  var handleSwipeEnd = function handleSwipeEnd() {
    setSwipeStartY(null);
  };
  var handleNextQuestion = function handleNextQuestion() {
    if (onAnswerRecord) {
      var answer = sliderValue <= 50 ? question.options.left : question.options.right;
      onAnswerRecord("chapter2_".concat(question.id), question.title, answer, "\u6ED1\u5757\u503C: ".concat(sliderValue, "%"));
    }
    onComplete((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, question.id, sliderValue));
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_ChapterContain__WEBPACK_IMPORTED_MODULE_1__["default"], {
    className: "relative overflow-hidden",
    onTouchStart: handleSwipe,
    onTouchMove: handleSwipe,
    onTouchEnd: handleSwipeEnd,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "absolute inset-0 pointer-events-none",
      style: {
        zIndex: 0
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "absolute -top-20 -right-20 w-80 h-80 rounded-full blur-3xl",
        style: {
          background: colors.background,
          border: "1px solid ".concat(colors.border),
          backdropFilter: 'blur(40px)'
        }
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "absolute top-1s3 -left-16 w-48 h-48 rounded-full blur-2xl",
        style: {
          background: colors.background,
          border: "1px solid ".concat(colors.border),
          backdropFilter: 'blur(30px)'
        }
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "absolute bottom-1s4 right-1s4 w-32 h-32 rounded-full blur-xl",
        style: {
          background: colors.background,
          border: "1px solid ".concat(colors.border),
          backdropFilter: 'blur(20px)'
        }
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "space-y-4 flex flex-col items-start relative fade-in-up",
      style: {
        zIndex: 1,
        animationDelay: '0s'
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
        className: "text-center text-sm font-medium text-black",
        children: "2/5"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
        className: "text-center text-3xl font-bold text-black leading-relaxed",
        children: question.title
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "flex-1 flex flex-col justify-center items-center px-4 relative fade-in-up",
      style: {
        zIndex: 1,
        animationDelay: '0.2s'
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "relative w-full max-w-xs",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "w-full h-10 border-3 shadow-2xl border-black border-solid rounded-full relative overflow-hidden",
          style: {
            background: "linear-gradient(135deg, ".concat(colors.background, " 0%, rgba(196, 181, 253, 0.6) 50%, ").concat(colors.background, " 100%)"),
            backdropFilter: 'blur(20px)',
            boxShadow: '0 15px 50px rgba(0, 0, 0, 0.3), inset 0 2px 0 rgba(255, 255, 255, 0.4), 0 0 20px rgba(255, 255, 255, 0.1)'
          },
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
            className: "absolute inset-0 opacity-50",
            style: {
              background: 'radial-gradient(circle at 30% 50%, rgba(0, 0, 0, 0.6) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(0, 0, 0, 0.4) 0%, transparent 50%)'
            }
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
            className: "absolute top-0 left-0 w-full h-1s2 rounded-t-full opacity-40",
            style: {
              background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.5), transparent)'
            }
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
            className: "absolute top-1s2 left-0 w-full h-0d5 transform -translate-y-1s2 opacity-60",
            style: {
              background: 'linear-gradient(to right, transparent 0%, rgba(255, 255, 255, 0.8) 50%, transparent 100%)'
            }
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "absolute top-1s2 transform -translate-y-1s2 w-12 h-12 rounded-full z-20",
          style: {
            left: "".concat(sliderValue / 100 * 100, "%"),
            transform: 'translate(-50%, -50%)',
            background: isDragging ? 'linear-gradient(135deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.95) 100%)' : 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.8) 100%)',
            backdropFilter: 'blur(15px)',
            border: '4px solid rgba(255, 255, 255, 0.6)',
            boxShadow: isDragging ? '0 10px 35px rgba(0, 0, 0, 0.4), inset 0 2px 0 rgba(255, 255, 255, 0.9), 0 0 25px rgba(255, 255, 255, 0.4)' : '0 8px 30px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 0 20px rgba(255, 255, 255, 0.3)'
          },
          onTouchStart: function onTouchStart(e) {
            setIsDragging(true);
            handleTouch(e);
          },
          onTouchMove: handleTouch,
          onTouchEnd: function onTouchEnd() {
            return setIsDragging(false);
          },
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
            className: "absolute top-1d5 left-1d5 w-3 h-3 rounded-full opacity-70",
            style: {
              background: 'radial-gradient(circle, rgba(255, 255, 255, 0.9) 0%, transparent 70%)'
            }
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
            className: "absolute top-1s2 left-1s2 transform -translate-x-1s2 -translate-y-1s2 w-5 h-5 rounded-full opacity-30",
            style: {
              background: "radial-gradient(circle, ".concat(colors.border, " 0%, transparent 70%)")
            }
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "absolute inset-0 z-10 pointer-events-auto",
          onTouchStart: handleTouch,
          onTouchMove: handleTouch,
          onTouchEnd: function onTouchEnd() {}
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "flex justify-between w-full max-w-xs mt-2 px-2",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
          className: "text-lg text-black font-medium",
          children: question.options.left
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
          className: "text-lg text-black font-medium",
          children: question.options.right
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "flex flex-col items-center pb-8 relative fade-in-up",
      style: {
        zIndex: 1,
        animationDelay: '0.4s'
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
        className: "text-base text-black",
        children: "\u5411\u4E0A\u6ED1\u52A8\u7EE7\u7EED"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "flex flex-col items-center space-y-1 animate-bounce",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
          className: "text-2xl text-black",
          children: "\u2191"
        })
      })]
    })]
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/chapters/Chapter3.tsx":
/*!***********************************************************!*\
  !*** ./src/packageB/dev/components/chapters/Chapter3.tsx ***!
  \***********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ Chapter3; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _ChapterContain__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ChapterContain */ "./src/packageB/dev/components/chapters/ChapterContain.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);






var question = {
  id: 3,
  title: '当你走进一片未知的花园时，你更愿意追随哪一条小径？',
  options: ['光影洒落、清新明亮的草木意象', '花瓣飘落、温柔迷人的氛围']
};
function Chapter3(_ref) {
  var onComplete = _ref.onComplete,
    data = _ref.data,
    onAnswerRecord = _ref.onAnswerRecord;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(data || null),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState, 2),
    selectedAnswer = _useState2[0],
    setSelectedAnswer = _useState2[1];
  var handleAnswer = function handleAnswer(optionIndex) {
    setSelectedAnswer(optionIndex);

    // 记录答题结果
    if (onAnswerRecord) {
      var selectedOption = question.options[optionIndex];
      onAnswerRecord("chapter3_".concat(question.id), question.title, selectedOption, selectedOption);
    }

    // 延迟完成章节，让用户看到选中效果和背景铺满动画
    setTimeout(function () {
      onComplete((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, question.id, optionIndex));
    }, 1500);
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_ChapterContain__WEBPACK_IMPORTED_MODULE_1__["default"], {
    className: "relative overflow-hidden",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "absolute inset-0",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "absolute left-0 top-0 h-full",
        style: {
          width: selectedAnswer === 0 ? '100%' : selectedAnswer === 1 ? '0%' : '50%',
          transition: 'width 0.8s ease-out'
        },
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Image, {
          src: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/%E5%88%86%E4%BA%AB%E5%B0%81%E9%9D%A2/1.png",
          className: "w-full h-full object-cover",
          mode: "aspectFill"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "absolute top-0 h-full",
        style: {
          width: selectedAnswer === 1 ? '100%' : selectedAnswer === 0 ? '0%' : '50%',
          left: selectedAnswer === 1 ? '0%' : selectedAnswer === 0 ? '100%' : '50%',
          transition: 'width 0.8s ease-out, left 0.8s ease-out'
        },
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Image, {
          src: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/%E5%88%86%E4%BA%AB%E5%B0%81%E9%9D%A2/2.png",
          className: "w-full h-full object-cover",
          mode: "aspectFill"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "absolute inset-0 bg-black bg-opacity-30"
      })]
    }), selectedAnswer === null && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "absolute inset-0 z-40",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "absolute left-0 top-0 h-full w-1s2",
        onTap: function onTap() {
          return handleAnswer(0);
        }
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "absolute right-0 top-0 h-full w-1s2",
        onTap: function onTap() {
          return handleAnswer(1);
        }
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "relative z-10 pt-8 pl-6 fade-in-up ".concat(selectedAnswer === null ? 'opacity-100' : 'opacity-0'),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
        className: "text-sm font-medium text-white",
        children: "3/5"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "flex flex-col justify-center relative z-10 px-6",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "text-center mb-16 fade-in-up ".concat(selectedAnswer === null ? 'opacity-100' : 'opacity-0'),
        style: {
          animationDelay: '0.2s'
        },
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
          className: "text-white text-xl font-light leading-relaxed",
          children: "\u5F53\u4F60\u8D70\u8FDB\u4E00\u7247\u672A\u77E5\u7684\u82B1\u56ED\u65F6"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
          className: "text-white text-xl font-light leading-relaxed block mt-3",
          children: "\u4F60\u66F4\u613F\u610F\u8FFD\u968F\u54EA\u4E00\u6761\u5C0F\u5F84\uFF1F"
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "absolute bottom-20 left-0 right-0 z-30 fade-in-up ".concat(selectedAnswer === null ? 'opacity-100' : 'opacity-0'),
      style: {
        animationDelay: '0.6s'
      },
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "flex justify-center items-center",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex flex-col items-center",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
            className: "w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-2",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
              className: "text-white text-lg",
              children: "\uD83D\uDC46"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
            className: "text-white text-xs opacity-80",
            children: "\u70B9\u51FB\u56FE\u7247\u9009\u62E9"
          })]
        })
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "flex justify-center pb-4 relative z-10 fade-in-up ".concat(selectedAnswer === null ? 'opacity-100' : 'opacity-0'),
      style: {
        animationDelay: '0.4s'
      },
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "w-8 h-1 bg-white bg-opacity-60 rounded-full"
      })
    })]
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/chapters/Chapter4.tsx":
/*!***********************************************************!*\
  !*** ./src/packageB/dev/components/chapters/Chapter4.tsx ***!
  \***********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ Chapter4; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/toConsumableArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/toConsumableArray.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _ChapterContain__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ChapterContain */ "./src/packageB/dev/components/chapters/ChapterContain.tsx");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var _components_CloudShape__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/components/CloudShape */ "./src/components/CloudShape.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);









var question = {
  id: 4,
  title: '凭直觉，选三个词',
  subtitle: '让我为你写一首诗',
  words: ['花园', '街灯', '夏日', '星空', '丝绒', '钟楼', '旷野', '荧幕', '群鸟', '雪原', '晨雾', '草原', '海洋', '云端', '锦缎', '白马', '战鼓', '极光']
};

// 为每个词汇定义不同的颜色
var wordColors = [
// 第一行：4个 - 温暖色调
'#FFB3BA', '#FFDFBA', '#FFFFBA', '#BAFFC9',
// 第二行：3个 - 柔和色调
'#BAE1FF', '#FFB3D9', '#E8BAFF',
// 第三行：4个 - 清新色调
'#B3FFB3', '#FFE4B3', '#B3E6FF', '#F0B3FF',
// 第四行：3个 - 深沉色调
'#D4B3FF', '#B3D4FF', '#FFB3B3'];
function Chapter4(_ref) {
  var onComplete = _ref.onComplete,
    data = _ref.data,
    onAnswerRecord = _ref.onAnswerRecord;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(data || []),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState, 2),
    selectedWords = _useState2[0],
    setSelectedWords = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState3, 2),
    showResult = _useState4[0],
    setShowResult = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState5, 2),
    resultVisible = _useState6[0],
    setResultVisible = _useState6[1];
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState8 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState7, 2),
    showPoem = _useState8[0],
    setShowPoem = _useState8[1];
  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(''),
    _useState0 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState9, 2),
    displayedPoem = _useState0[0],
    setDisplayedPoem = _useState0[1];
  var _useState1 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),
    _useState10 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState1, 2),
    currentCharIndex = _useState10[0],
    setCurrentCharIndex = _useState10[1];

  // 打印机效果
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    if (showPoem && selectedWords.length === 3) {
      var fullPoem = "\u5728".concat(selectedWords[0], "\u7684\u6DF1\u5904\uFF0C\n").concat(selectedWords[1], "\u7167\u4EAE\u4E86\u591C\u665A\uFF0C\n").concat(selectedWords[2], "\u8BC9\u8BF4\u7740\u6C38\u6052\u7684\u6545\u4E8B\u3002");
      if (currentCharIndex < fullPoem.length) {
        var timer = setTimeout(function () {
          setDisplayedPoem(fullPoem.slice(0, currentCharIndex + 1));
          setCurrentCharIndex(function (prev) {
            return prev + 1;
          });
        }, 100); // 每100ms显示一个字符

        return function () {
          return clearTimeout(timer);
        };
      }
    }
  }, [showPoem, currentCharIndex, selectedWords]);
  var handleWordSelect = function handleWordSelect(word) {
    if (selectedWords.includes(word)) {
      // 如果已选中，则取消选择
      setSelectedWords(selectedWords.filter(function (w) {
        return w !== word;
      }));
    } else if (selectedWords.length < 3) {
      // 如果未选中且未满3个，则添加
      setSelectedWords([].concat((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_6__["default"])(selectedWords), [word]));
    }
    // 如果已满3个且点击的是新词，则忽略
  };
  var handleComplete = function handleComplete() {
    if (selectedWords.length === 3) {
      // 记录答题结果
      if (onAnswerRecord) {
        onAnswerRecord("chapter4_".concat(question.id), question.title, selectedWords.join(', '), "\u9009\u62E9\u4E863\u4E2A\u8BCD\u6C47: ".concat(selectedWords.join(', ')));
      }

      // 显示结果页面
      setShowResult(true);
      setResultVisible(true);

      // 开始诗歌动画
      setShowPoem(true);
      setCurrentCharIndex(0);
      setDisplayedPoem('');
    }
  };

  // 处理点击屏幕进行下一步
  var handleScreenClick = function handleScreenClick() {
    if (showPoem && currentCharIndex >= (selectedWords.length === 3 ? "\u5728".concat(selectedWords[0], "\u7684\u6DF1\u5904\uFF0C\n").concat(selectedWords[1], "\u7167\u4EAE\u4E86\u591C\u665A\uFF0C\n").concat(selectedWords[2], "\u8BC9\u8BF4\u7740\u6C38\u6052\u7684\u6545\u4E8B\u3002").length : 0)) {
      onComplete((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_7__["default"])({}, question.id, selectedWords));
    }
  };

  // 结果展示组件
  var ResultDisplay = function ResultDisplay() {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "absolute inset-0 bg-white z-50 flex flex-col items-center justify-center fade-in ".concat(resultVisible ? 'opacity-100' : 'opacity-0'),
      onClick: handleScreenClick,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "text-center mb-8 fade-in-up ".concat(resultVisible ? 'opacity-100' : 'opacity-0'),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
          className: "text-2xl block font-bold text-gray-800 mb-2",
          children: "\u4E3A\u4F60\u5199\u7684\u8BD7"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
          className: "text-base text-gray-600",
          children: "\u57FA\u4E8E\u4F60\u7684\u9009\u62E9\u521B\u4F5C"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "flex flex-col items-center justify-center mb-8 w-full",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "text-center fade-in-up ".concat(showPoem ? 'opacity-100' : 'opacity-0'),
          style: {
            animationDelay: '0.3s'
          },
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "text-lg text-gray-800 leading-relaxed text-center whitespace-pre-line",
            children: [displayedPoem, currentCharIndex < (selectedWords.length === 3 ? "\u5728".concat(selectedWords[0], "\u7684\u6DF1\u5904\uFF0C\n").concat(selectedWords[1], "\u7167\u4EAE\u4E86\u591C\u665A\uFF0C\n").concat(selectedWords[2], "\u8BC9\u8BF4\u7740\u6C38\u6052\u7684\u6545\u4E8B\u3002").length : 0) && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
              className: "text-purple-600 animate-pulse",
              children: "|"
            })]
          })
        })
      }), showPoem && currentCharIndex >= (selectedWords.length === 3 ? "\u5728".concat(selectedWords[0], "\u7684\u6DF1\u5904\uFF0C\n").concat(selectedWords[1], "\u7167\u4EAE\u4E86\u591C\u665A\uFF0C\n").concat(selectedWords[2], "\u8BC9\u8BF4\u7740\u6C38\u6052\u7684\u6545\u4E8B\u3002").length : 0) && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "mt-8 fade-in-up ".concat(resultVisible ? 'opacity-100' : 'opacity-0'),
        style: {
          animationDelay: '0.5s'
        },
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
          className: "text-sm text-purple-600 text-center",
          children: "\u70B9\u51FB\u5C4F\u5E55\u7EE7\u7EED"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "flex justify-center mt-2",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "w-1 h-1 bg-purple-400 rounded-full animate-pulse"
          })
        })]
      })]
    });
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_ChapterContain__WEBPACK_IMPORTED_MODULE_1__["default"], {
    className: "bg-white relative overflow-hidden",
    children: showResult ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(ResultDisplay, {}) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "flex flex-col items-start relative fade-in-up",
        style: {
          zIndex: 1
        },
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
          className: "text-center text-sm font-medium text-black",
          children: "4/5"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
          className: "text-4xl font-bold text-black leading-relaxed",
          children: question.title
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
          className: "text-base text-gray-600 block mt-2",
          children: question.subtitle
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "flex-1 px-4 fade-in-up",
        style: {
          animationDelay: '0.2s'
        },
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "flex flex-col gap-2 flex-1",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "flex flex-col gap-1 mt-10 flex-1",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "flex justify-center gap-2",
              children: question.words.slice(0, 4).map(function (word, index) {
                return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                  className: "text-center relative cursor-pointer w-20 h-20 fade-in-up",
                  style: {
                    animationDelay: "".concat(0.3 + index * 0.1, "s"),
                    transform: selectedWords.includes(word) ? 'scale(1.1)' : 'scale(1)',
                    transition: 'transform 0.3s ease-out'
                  },
                  onClick: function onClick() {
                    return handleWordSelect(word);
                  },
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components_CloudShape__WEBPACK_IMPORTED_MODULE_3__["default"], {
                    width: 80,
                    height: 80,
                    textColor: selectedWords.includes(word) ? '#7C3AED' : '#374151',
                    color: selectedWords.includes(word) ? wordColors[index] : '#E2E8F0',
                    className: "w-full h-full transition-all duration-300",
                    children: word
                  })
                }, index);
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "flex justify-center gap-2",
              children: question.words.slice(4, 7).map(function (word, index) {
                return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                  className: "text-center relative cursor-pointer w-20 h-20 fade-in-up",
                  style: {
                    animationDelay: "".concat(0.7 + index * 0.1, "s"),
                    transform: selectedWords.includes(word) ? 'scale(1.1)' : 'scale(1)',
                    transition: 'transform 0.3s ease-out'
                  },
                  onClick: function onClick() {
                    return handleWordSelect(word);
                  },
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components_CloudShape__WEBPACK_IMPORTED_MODULE_3__["default"], {
                    width: 80,
                    height: 80,
                    textColor: selectedWords.includes(word) ? '#7C3AED' : '#374151',
                    color: selectedWords.includes(word) ? wordColors[index + 4] : '#E2E8F0',
                    className: "w-full h-full transition-all duration-300",
                    children: word
                  })
                }, index + 4);
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "flex justify-center gap-2",
              children: question.words.slice(7, 11).map(function (word, index) {
                return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                  className: "text-center relative cursor-pointer w-20 h-20 fade-in-up",
                  style: {
                    animationDelay: "".concat(1.0 + index * 0.1, "s"),
                    transform: selectedWords.includes(word) ? 'scale(1.1)' : 'scale(1)',
                    transition: 'transform 0.3s ease-out'
                  },
                  onClick: function onClick() {
                    return handleWordSelect(word);
                  },
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components_CloudShape__WEBPACK_IMPORTED_MODULE_3__["default"], {
                    width: 80,
                    height: 80,
                    textColor: selectedWords.includes(word) ? '#7C3AED' : '#374151',
                    color: selectedWords.includes(word) ? wordColors[index + 7] : '#E2E8F0',
                    className: "w-full h-full transition-all duration-300",
                    children: word
                  })
                }, index + 7);
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "flex justify-center gap-2",
              children: question.words.slice(11, 14).map(function (word, index) {
                return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                  className: "text-center relative cursor-pointer w-20 h-20 fade-in-up",
                  style: {
                    animationDelay: "".concat(1.4 + index * 0.1, "s"),
                    transform: selectedWords.includes(word) ? 'scale(1.1)' : 'scale(1)',
                    transition: 'transform 0.3s ease-out'
                  },
                  onClick: function onClick() {
                    return handleWordSelect(word);
                  },
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components_CloudShape__WEBPACK_IMPORTED_MODULE_3__["default"], {
                    width: 80,
                    height: 80,
                    textColor: selectedWords.includes(word) ? '#7C3AED' : '#374151',
                    color: selectedWords.includes(word) ? wordColors[index + 11] : '#E2E8F0',
                    className: "w-full h-full transition-all duration-300",
                    children: word
                  })
                }, index + 11);
              })
            })]
          })
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "px-4 pb-6 fade-in-up mt-auto",
        style: {
          animationDelay: '0.4s'
        },
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
          onClick: handleComplete,
          disabled: selectedWords.length !== 3,
          className: "transition-all duration-300 ".concat(selectedWords.length === 3 ? 'scale-105 shadow-lg' : ''),
          children: ["\u9009\u597D\u4E86 (", selectedWords.length, "/3)"]
        })
      })]
    })
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/chapters/Chapter5.tsx":
/*!***********************************************************!*\
  !*** ./src/packageB/dev/components/chapters/Chapter5.tsx ***!
  \***********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ Chapter5; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/typeof.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/typeof.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _ChapterContain__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ChapterContain */ "./src/packageB/dev/components/chapters/ChapterContain.tsx");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);








// 优化的音频波形组件
var AudioWaveform = function AudioWaveform(_ref) {
  var isPlaying = _ref.isPlaying,
    onClick = _ref.onClick;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState, 2),
    bars = _useState2[0],
    setBars = _useState2[1];
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    if (isPlaying) {
      // 生成更自然的波形数据
      var generateBars = function generateBars() {
        var newBars = Array.from({
          length: 16
        }, function (_, i) {
          // 创建更自然的波形模式
          var baseHeight = 0.3;
          var waveHeight = Math.sin(i * 0.4 + Date.now() * 0.01) * 0.4;
          var randomVariation = (Math.random() - 0.5) * 0.2;
          return Math.max(0.1, Math.min(1, baseHeight + waveHeight + randomVariation));
        });
        setBars(newBars);
      };
      generateBars();
      var interval = setInterval(generateBars, 150);
      return function () {
        return clearInterval(interval);
      };
    } else {
      // 停止时显示静态波形
      setBars(Array.from({
        length: 16
      }, function () {
        return 0.25;
      }));
    }
  }, [isPlaying]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
    className: "flex items-center justify-center space-x-0d5 cursor-pointer group",
    onClick: onClick,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "w-6 h-6 rounded-full flex items-center justify-center mr-2 transition-all duration-300 ".concat(isPlaying ? 'bg-gradient-to-r from-purple-500 to-blue-500 shadow-lg' : 'bg-gray-300 group-hovercbg-gray-400'),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
        className: "text-white text-xs font-bold transition-all duration-300 ".concat(isPlaying ? 'opacity-0' : 'opacity-100'),
        children: "\u25B6"
      })
    }), bars.map(function (height, index) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "rounded-full transition-all duration-200 ".concat(isPlaying ? 'bg-gradient-to-t from-purple-400 to-blue-400 shadow-sm' : 'bg-gray-400'),
        style: {
          width: '2px',
          height: "".concat(height * 32, "px"),
          opacity: isPlaying ? 0.9 : 0.5,
          transform: isPlaying ? "scaleY(".concat(0.8 + Math.random() * 0.4, ")") : 'scaleY(1)'
        }
      }, index);
    })]
  });
};

// 选项卡片组件
var OptionCard = function OptionCard(_ref2) {
  var option = _ref2.option,
    index = _ref2.index,
    isSelected = _ref2.isSelected,
    isSubmitting = _ref2.isSubmitting,
    onClick = _ref2.onClick,
    showAnimation = _ref2.showAnimation,
    animationDelay = _ref2.animationDelay;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
    className: "relative w-32 h-32 rounded-full overflow-hidden transition-all duration-500 transform cursor-pointer ".concat(isSelected ? 'ring-4 ring-purple-500 ring-opacity-80 shadow-xl scale-110' : 'ring-2 ring-gray-200 hovercring-purple-300 hovercshadow-lg hovercscale-105', " ").concat(isSubmitting && !isSelected ? 'opacity-40 scale-95' : ''),
    style: {
      opacity: showAnimation ? 1 : 0,
      transform: showAnimation ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.8)',
      transitionDelay: "".concat(animationDelay, "ms"),
      transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
    },
    onClick: onClick,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Image, {
      src: option.image,
      className: "absolute inset-0 w-full h-full object-cover transition-transform duration-500",
      mode: "aspectFill",
      style: {
        transform: "scale(".concat(isSelected ? 1.05 : 1, ")")
      }
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "absolute inset-0 transition-all duration-500 ".concat(isSelected ? 'bg-gradient-to-t from-blacks80 via-blacks30 to-transparent' : 'bg-gradient-to-t from-blacks70 via-blacks20 to-transparent')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "absolute inset-0 flex flex-col justify-end p-3",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
        className: "text-center text-sm font-bold leading-tight transition-all duration-300 ".concat(isSelected ? 'text-white drop-shadow-lg' : 'text-white'),
        children: option.text
      })
    }), isSelected && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "absolute inset-0 rounded-full bg-gradient-to-r from-purple-400s20 to-blue-400s20 animate-pulse"
    })]
  });
};
var question = {
  id: 5,
  title: '选择你感受到的画面',
  options: [{
    text: '清晨的乡间小路',
    image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/options/img1.png'
  }, {
    text: '夏日湖畔的午后',
    image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/options/img2.png'
  }, {
    text: '傍晚的街角小店',
    image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/options/img3.png'
  }]
};
function Chapter5(_ref3) {
  var onComplete = _ref3.onComplete,
    data = _ref3.data,
    onAnswerRecord = _ref3.onAnswerRecord;
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(data || null),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState3, 2),
    selectedAnswer = _useState4[0],
    setSelectedAnswer = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState5, 2),
    isPlaying = _useState6[0],
    setIsPlaying = _useState6[1];
  var audioContextRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState8 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState7, 2),
    isSubmitting = _useState8[0],
    setIsSubmitting = _useState8[1];
  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState0 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState9, 2),
    showHeader = _useState0[0],
    setShowHeader = _useState0[1];
  var _useState1 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState10 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState1, 2),
    showTitle = _useState10[0],
    setShowTitle = _useState10[1];
  var _useState11 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState12 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState11, 2),
    showOptions = _useState12[0],
    setShowOptions = _useState12[1];

  // 初始化音频上下文并自动播放
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    // 优化的页面加载动画序列
    var headerTimer = setTimeout(function () {
      setShowHeader(true);
    }, 200);
    var titleTimer = setTimeout(function () {
      setShowTitle(true);
    }, 600);
    var optionsTimer = setTimeout(function () {
      setShowOptions(true);
    }, 1000);
    var audio = null;
    try {
      // 使用Taro的音频API
      audio = _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().createInnerAudioContext();

      // 确保使用HTTPS协议
      var audioUrl = 'https://odefonts.oss-cn-shanghai.aliyuncs.com/audio/%E4%B9%85%E7%9F%B3%E8%AD%B2%20-%20Summer.mp3';
      audio.src = audioUrl;
      audio.loop = true;
      audio.volume = 0.7;

      // 添加加载状态监听
      audio.onCanplay(function () {
        console.log('音频加载完成，开始播放');
        // 自动播放音乐
        try {
          var _audio;
          (_audio = audio) === null || _audio === void 0 || _audio.play();
          setIsPlaying(true);
        } catch (error) {
          console.error('音频播放失败:', error);
        }
      });
      audio.onPlay(function () {
        console.log('音频开始播放');
        setIsPlaying(true);
      });
      audio.onPause(function () {
        console.log('音频暂停');
        setIsPlaying(false);
      });
      audio.onStop(function () {
        console.log('音频停止');
        setIsPlaying(false);
      });
      audio.onError(function (res) {
        console.error('音频播放错误:', res);
        console.error('错误详情:', res.errMsg);
        setIsPlaying(false);

        // 尝试使用备用音频源
        if (res.errMsg && res.errMsg.includes('404')) {
          console.log('尝试使用备用音频源...');
          // 这里可以添加备用音频URL
        }
      });

      // 添加加载进度监听
      audio.onWaiting(function () {
        console.log('音频加载中...');
      });
      audioContextRef.current = audio;
    } catch (error) {
      console.error('音频初始化失败:', error);
      setIsPlaying(false);
    }

    // 清理函数
    return function () {
      clearTimeout(headerTimer);
      clearTimeout(titleTimer);
      clearTimeout(optionsTimer);
      try {
        // 更安全的音频销毁检查
        if (audio && (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_6__["default"])(audio) === 'object' && audio !== null) {
          // 先暂停音频
          if (typeof audio.pause === 'function') {
            audio.pause();
          }
          // 然后销毁
          if (typeof audio.destroy === 'function') {
            audio.destroy();
          }
        }
      } catch (error) {
        console.error('音频销毁失败:', error);
      }
    };
  }, []);
  var handlePlayMusic = function handlePlayMusic() {
    try {
      // 更安全的音频播放控制检查
      var audio = audioContextRef.current;
      if (audio && (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_6__["default"])(audio) === 'object' && audio !== null && audioContextRef.current === audio &&
      // 确保引用仍然有效
      typeof audio.pause === 'function' && typeof audio.play === 'function') {
        if (isPlaying) {
          audio.pause();
        } else {
          audio.play();
        }
      }
    } catch (error) {
      console.error('音频播放控制失败:', error);
    }
  };
  var handleAnswer = function handleAnswer(optionIndex) {
    // 防止重复点击
    if (isSubmitting) return;
    setSelectedAnswer(optionIndex);
    setIsSubmitting(true);

    // 记录答题结果
    if (onAnswerRecord) {
      var selectedOption = question.options[optionIndex];
      onAnswerRecord("chapter5_".concat(question.id), question.title, selectedOption.text, selectedOption.text);
    }

    // 停止音乐播放
    setTimeout(function () {
      try {
        // 更安全的音频暂停检查
        var audio = audioContextRef.current;
        if (audio && (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_6__["default"])(audio) === 'object' && audio !== null && typeof audio.pause === 'function' && isPlaying) {
          audio.pause();
        }
      } catch (error) {
        console.error('音频暂停失败:', error);
      }
    }, 1000);

    // 完成章节
    setTimeout(function () {
      onComplete((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_7__["default"])({}, question.id, optionIndex));
    }, 1500);
  };

  // 组件卸载时清理音频
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    return function () {
      try {
        // 更安全的音频上下文销毁检查
        var audio = audioContextRef.current;
        if (audio && (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_6__["default"])(audio) === 'object' && audio !== null) {
          // 先暂停音频
          if (typeof audio.pause === 'function') {
            audio.pause();
          }
          // 然后销毁
          if (typeof audio.destroy === 'function') {
            audio.destroy();
          }
          // 清空引用
          audioContextRef.current = null;
        }
      } catch (error) {
        console.error('音频上下文销毁失败:', error);
      }
    };
  }, []);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_ChapterContain__WEBPACK_IMPORTED_MODULE_1__["default"], {
    className: "bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "max-w-md mx-auto space-y-12",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "space-y-8 flex flex-col items-center relative",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "w-full flex justify-between items-center",
          style: {
            opacity: showHeader ? 1 : 0,
            transform: showHeader ? 'translateY(0)' : 'translateY(-20px)',
            transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
          },
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
            className: "text-center text-sm font-medium text-black",
            children: "5/5"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
            className: "flex items-center space-x-3",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(AudioWaveform, {
              isPlaying: isPlaying,
              onClick: handlePlayMusic
            })
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "text-center space-y-4",
          style: {
            opacity: showTitle ? 1 : 0,
            transform: showTitle ? 'translateY(0)' : 'translateY(-20px)',
            transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
            transitionDelay: '200ms'
          },
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
            className: "text-3xl font-bold text-gray-800 leading-relaxed",
            children: question.title
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "flex flex-col items-center space-y-12",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex justify-center",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(OptionCard, {
            option: question.options[0],
            index: 0,
            isSelected: selectedAnswer === 0,
            isSubmitting: isSubmitting,
            onClick: function onClick() {
              return handleAnswer(0);
            },
            showAnimation: showOptions,
            animationDelay: 0
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex justify-center space-x-16",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(OptionCard, {
            option: question.options[1],
            index: 1,
            isSelected: selectedAnswer === 1,
            isSubmitting: isSubmitting,
            onClick: function onClick() {
              return handleAnswer(1);
            },
            showAnimation: showOptions,
            animationDelay: 100
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(OptionCard, {
            option: question.options[2],
            index: 2,
            isSelected: selectedAnswer === 2,
            isSubmitting: isSubmitting,
            onClick: function onClick() {
              return handleAnswer(2);
            },
            showAnimation: showOptions,
            animationDelay: 200
          })]
        })]
      })]
    })
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/chapters/ChapterContain.tsx":
/*!*****************************************************************!*\
  !*** ./src/packageB/dev/components/chapters/ChapterContain.tsx ***!
  \*****************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _actions_util__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/actions/util */ "./src/actions/util.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);




var ChapterContain = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)(function (_ref, ref) {
  var children = _ref.children,
    className = _ref.className,
    onTouchStart = _ref.onTouchStart,
    onTouchMove = _ref.onTouchMove,
    onTouchEnd = _ref.onTouchEnd;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    ref: ref,
    className: (0,_actions_util__WEBPACK_IMPORTED_MODULE_1__.cn)("h-screen px-6 pt-40 flex flex-col", className),
    onTouchStart: onTouchStart,
    onTouchMove: onTouchMove,
    onTouchEnd: onTouchEnd,
    children: children
  });
});
ChapterContain.displayName = 'ChapterContain';
/* harmony default export */ __webpack_exports__["default"] = (ChapterContain);

/***/ }),

/***/ "./src/packageB/dev/components/chapters/index.ts":
/*!*******************************************************!*\
  !*** ./src/packageB/dev/components/chapters/index.ts ***!
  \*******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Chapter1": function() { return /* reexport safe */ _Chapter1__WEBPACK_IMPORTED_MODULE_0__["default"]; },
/* harmony export */   "Chapter2": function() { return /* reexport safe */ _Chapter2__WEBPACK_IMPORTED_MODULE_1__["default"]; },
/* harmony export */   "Chapter3": function() { return /* reexport safe */ _Chapter3__WEBPACK_IMPORTED_MODULE_2__["default"]; },
/* harmony export */   "Chapter4": function() { return /* reexport safe */ _Chapter4__WEBPACK_IMPORTED_MODULE_3__["default"]; },
/* harmony export */   "Chapter5": function() { return /* reexport safe */ _Chapter5__WEBPACK_IMPORTED_MODULE_4__["default"]; }
/* harmony export */ });
/* harmony import */ var _Chapter1__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Chapter1 */ "./src/packageB/dev/components/chapters/Chapter1.tsx");
/* harmony import */ var _Chapter2__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Chapter2 */ "./src/packageB/dev/components/chapters/Chapter2.tsx");
/* harmony import */ var _Chapter3__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Chapter3 */ "./src/packageB/dev/components/chapters/Chapter3.tsx");
/* harmony import */ var _Chapter4__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Chapter4 */ "./src/packageB/dev/components/chapters/Chapter4.tsx");
/* harmony import */ var _Chapter5__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Chapter5 */ "./src/packageB/dev/components/chapters/Chapter5.tsx");






/***/ }),

/***/ "./src/packageB/dev/components/index.ts":
/*!**********************************************!*\
  !*** ./src/packageB/dev/components/index.ts ***!
  \**********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CustomName": function() { return /* reexport safe */ _CustomName__WEBPACK_IMPORTED_MODULE_4__["default"]; },
/* harmony export */   "ResultDisplay": function() { return /* reexport safe */ _ResultDisplay__WEBPACK_IMPORTED_MODULE_5__["default"]; },
/* harmony export */   "ResultLoading": function() { return /* reexport safe */ _ResultLoading__WEBPACK_IMPORTED_MODULE_3__["default"]; },
/* harmony export */   "ScanLoading": function() { return /* reexport safe */ _ScanLoading__WEBPACK_IMPORTED_MODULE_0__["default"]; },
/* harmony export */   "TestChapters": function() { return /* reexport safe */ _TestChapters__WEBPACK_IMPORTED_MODULE_2__["default"]; },
/* harmony export */   "TestEntry": function() { return /* reexport safe */ _TestEntry__WEBPACK_IMPORTED_MODULE_1__["default"]; }
/* harmony export */ });
/* harmony import */ var _ScanLoading__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ScanLoading */ "./src/packageB/dev/components/ScanLoading.tsx");
/* harmony import */ var _TestEntry__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./TestEntry */ "./src/packageB/dev/components/TestEntry.tsx");
/* harmony import */ var _TestChapters__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./TestChapters */ "./src/packageB/dev/components/TestChapters.tsx");
/* harmony import */ var _ResultLoading__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./ResultLoading */ "./src/packageB/dev/components/ResultLoading.tsx");
/* harmony import */ var _CustomName__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./CustomName */ "./src/packageB/dev/components/CustomName.tsx");
/* harmony import */ var _ResultDisplay__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./ResultDisplay */ "./src/packageB/dev/components/ResultDisplay.tsx");
/* harmony import */ var _chapters_Chapter1__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./chapters/Chapter1 */ "./src/packageB/dev/components/chapters/Chapter1.tsx");
/* harmony import */ var _chapters_Chapter2__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./chapters/Chapter2 */ "./src/packageB/dev/components/chapters/Chapter2.tsx");
/* harmony import */ var _chapters_Chapter3__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./chapters/Chapter3 */ "./src/packageB/dev/components/chapters/Chapter3.tsx");
/* harmony import */ var _chapters_Chapter4__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./chapters/Chapter4 */ "./src/packageB/dev/components/chapters/Chapter4.tsx");
/* harmony import */ var _chapters_Chapter5__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./chapters/Chapter5 */ "./src/packageB/dev/components/chapters/Chapter5.tsx");







// 章节组件






// 类型导出

/***/ }),

/***/ "./src/packageB/dev/index.tsx":
/*!************************************!*\
  !*** ./src/packageB/dev/index.tsx ***!
  \************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_dev_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/dev/index!./index.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/dev/index!./src/packageB/dev/index.tsx");


var config = {"navigationBarTitleText":"香氛问卷","navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","navigationStyle":"custom","backgroundColor":"#ffffff","disableScroll":true};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_dev_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'packageB/dev/index', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_dev_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/packageB/dev/index.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=index.js.map