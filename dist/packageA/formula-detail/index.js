"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageA/formula-detail/index"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/formula-detail/index!./src/packageA/formula-detail/index.tsx":
/*!***********************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/formula-detail/index!./src/packageA/formula-detail/index.tsx ***!
  \***********************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ FormulaDetail; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var _usehooks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/usehooks */ "./src/usehooks/index.ts");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/data */ "./src/data/index.ts");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _pages_dev_components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/pages/dev/components */ "./src/pages/dev/components/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__);







// 接口

function FormulaDetail() {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)({
      warmth: 72,
      id: '123',
      creatorName: '微信用户',
      mystery: 78,
      vitality: 85,
      healing: 69,
      personality: '理想主义者',
      personalityDescription: '你是天生的理想主义者，内心丰富而敏感。',
      formula: {
        name: '春日花园',
        nameEn: 'Spring Garden',
        type: '花香调',
        lastingTime: '6-8小时',
        description: '清新淡雅的花香调香水，如同春日花园中的第一缕阳光。',
        image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/perfume-bottle.jpg',
        topNotes: '佛手柑、柠檬、薄荷',
        topNotesDescription: '清新明亮的柑橘调开场，佛手柑的酸甜与柠檬的清爽完美融合，薄荷的清凉感为整体增添一丝活力。',
        middleNotes: '茉莉、玫瑰、铃兰',
        middleNotesDescription: '优雅的花香中调，茉莉的纯净、玫瑰的浪漫与铃兰的清新交织在一起。',
        baseNotes: '麝香、雪松、琥珀',
        baseNotesDescription: '温暖持久的木质调尾调，留下深刻而难忘的印象'
      }
    }),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState, 2),
    resultData = _useState2[0],
    setResultData = _useState2[1];
  var _usePageData = (0,_usehooks__WEBPACK_IMPORTED_MODULE_1__.usePageData)({
      url: _data__WEBPACK_IMPORTED_MODULE_3__.routes.launched.getFragranceDetail.path.replace(':id', _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().getCurrentInstance().router.params.recipeId || ''),
      method: 'GET',
      isAuthRequired: true,
      isDev: true,
      pageName: 'formula-detail',
      onSuccess: function onSuccess(data) {
        setResultData(data);
      }
    }),
    formulaData = _usePageData.data,
    error = _usePageData.error,
    refresh = _usePageData.refresh,
    reload = _usePageData.reload;
  var from = _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().getCurrentInstance().router.params.from;
  console.log('formulaData', formulaData);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components_layout__WEBPACK_IMPORTED_MODULE_0__.AppContainer, {
    showNavigation: true,
    navigationConfig: {
      title: '配方详情',
      showBack: from === 'dev' ? false : true,
      showHome: from === 'dev' ? true : false
    },
    className: "h-screen flex flex-col",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_pages_dev_components__WEBPACK_IMPORTED_MODULE_5__.ResultDisplay, {
      resultData: resultData,
      testResult: resultData
    })
  });
}

/***/ }),

/***/ "./src/packageA/formula-detail/index.tsx":
/*!***********************************************!*\
  !*** ./src/packageA/formula-detail/index.tsx ***!
  \***********************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_formula_detail_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/formula-detail/index!./index.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/formula-detail/index!./src/packageA/formula-detail/index.tsx");


var config = {"navigationBarTitleText":"香氛详情","navigationBarBackgroundColor":"#161122","navigationBarTextStyle":"black","navigationStyle":"custom","backgroundColor":"#161122","disableScroll":true};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_formula_detail_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'packageA/formula-detail/index', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_formula_detail_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/packageA/formula-detail/index.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=index.js.map