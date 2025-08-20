"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["pages/dev/index"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/dev/index!./src/pages/dev/index.tsx":
/*!*******************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/dev/index!./src/pages/dev/index.tsx ***!
  \*******************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ Dev; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/typeof.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/typeof.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/toConsumableArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/toConsumableArray.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components */ "./src/pages/dev/components/index.ts");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);









// 答题结果类型定义

// 测试数据接口

function Dev() {
  // 状态管理
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('test-chapters'),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState, 2),
    currentStep = _useState2[0],
    setCurrentStep = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState3, 2),
    testData = _useState4[0],
    setTestData = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(''),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState5, 2),
    customName = _useState6[0],
    setCustomName = _useState6[1];

  // 答题结果记录
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({
      answers: [],
      startTime: Date.now(),
      totalQuestions: 0,
      completedQuestions: 0
    }),
    _useState8 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(_useState7, 2),
    testResult = _useState8[0],
    setTestResult = _useState8[1];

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
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])({}, prev), {}, {
        answers: [].concat((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_6__["default"])(prev.answers), [newAnswer]),
        completedQuestions: prev.completedQuestions + 1
      });
    });
    console.log('记录答案:', newAnswer);
  };

  // 开始测试
  var startTest = function startTest(totalQuestions) {
    setTestResult(function (prev) {
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])({}, prev), {}, {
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
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])({}, prev), {}, {
        endTime: Date.now()
      });
    });
    console.log('测试完成，总用时:', Date.now() - testResult.startTime, 'ms');
  };

  // 记录用户姓名
  var recordUserName = function recordUserName(name) {
    setTestResult(function (prev) {
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])({}, prev), {}, {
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
        console.log('📊 设置测试数据:', data);
        // 如果data包含题目信息，初始化测试
        if (data.totalQuestions) {
          startTest(data.totalQuestions);
        }
      } else if (step === 'custom-name') {
        setCustomName(data);
        // 记录用户姓名
        recordUserName(data);
        console.log('👤 设置用户姓名:', data);
      } else if (step === 'result-loading') {
        // 处理从custom-name传递过来的姓名数据
        setCustomName(data);
        recordUserName(data);
        console.log('🔄 跳转到结果加载页面，用户姓名:', data);
        console.log('🔍 当前testData状态:', testData);
      } else if (step === 'result-display') {
        // 处理API返回的结果数据
        if (data && (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_typeof_js__WEBPACK_IMPORTED_MODULE_7__["default"])(data) === 'object') {
          // 确保数据格式正确
          completeTest();

          // 跳转到配方详情页面
          console.log('🎯 准备跳转到配方详情页面', data);
          // 这里可以使用Taro.navigateTo跳转到新页面
          // 或者使用其他导航方式
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().navigateTo({
            url: '/packageA/formula-detail/index?recipeId=' + data.recipeId
          });
        } else {
          console.warn('API返回的数据格式不正确:', data);
          // 测试完成，记录结束时间
          completeTest();

          // 跳转到配方详情页面
          console.log('🎯 准备跳转到配方详情页面（使用默认数据）');
        }
      }
    }
  };
  var renderCurrentStep = function renderCurrentStep() {
    switch (currentStep) {
      case 'scan-loading':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.ScanLoading, {
          onComplete: function onComplete() {
            return handleStepChange('test-entry');
          }
        });
      case 'test-entry':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.TestEntry, {
          onStart: function onStart() {
            return handleStepChange('test-chapters');
          }
        });
      case 'test-chapters':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.TestChapters, {
          testData: testData,
          onComplete: function onComplete(data) {
            return handleStepChange('custom-name', data);
          },
          onAnswerRecord: recordAnswer
        });
      case 'result-loading':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.ResultLoading, {
          testData: testData,
          userName: customName,
          onComplete: function onComplete(data) {
            // 直接处理结果数据，不再跳转到result-display步骤
            console.log('🎯 ResultLoading完成，准备跳转到配方详情页面');
            handleStepChange('result-display', data);
          }
        });
      case 'custom-name':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.CustomName, {
          testData: testData,
          onComplete: function onComplete(data) {
            // 处理返回的数据结构
            var name = data.name,
              returnedTestData = data.testData;
            console.log('📝 CustomName完成，姓名:', name, '测试数据:', returnedTestData);

            // 如果返回了测试数据，更新状态
            if (returnedTestData) {
              setTestData(returnedTestData);
              console.log('🔄 更新测试数据:', returnedTestData);
            } else {
              // 如果没有返回测试数据，检查是否有testResult数据
              console.log('⚠️  没有返回测试数据，检查testResult:', testResult);
              if (testResult.answers && testResult.answers.length > 0) {
                // 从testResult构建testData
                var constructedTestData = {
                  answers: testResult.answers,
                  startTime: testResult.startTime,
                  endTime: Date.now(),
                  totalQuestions: testResult.totalQuestions,
                  completedQuestions: testResult.completedQuestions,
                  userName: name
                };
                console.log('🔧 从testResult构建测试数据:', constructedTestData);
                setTestData(constructedTestData);
              }
            }

            // 跳转到结果加载页面，传递姓名数据
            handleStepChange('result-loading', name);
          }
        });
      default:
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.ScanLoading, {
          onComplete: function onComplete() {
            return handleStepChange('test-entry');
          }
        });
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
    className: "dev-page min-h-screen relative bg-white",
    children: renderCurrentStep()
  });
}

/***/ }),

/***/ "./src/pages/dev/index.tsx":
/*!*********************************!*\
  !*** ./src/pages/dev/index.tsx ***!
  \*********************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_dev_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/dev/index!./index.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/dev/index!./src/pages/dev/index.tsx");


var config = {"navigationBarTitleText":"香氛问卷","navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","navigationStyle":"custom","backgroundColor":"#ffffff","disableScroll":true};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_dev_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'pages/dev/index', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_dev_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/pages/dev/index.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=index.js.map