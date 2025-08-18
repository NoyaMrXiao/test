"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageA/recommend/index"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/recommend/index!./src/packageA/recommend/index.tsx":
/*!*************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/recommend/index!./src/packageA/recommend/index.tsx ***!
  \*************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ RecommendFormulas; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../components */ "./src/components/index.ts");
/* harmony import */ var _components_business_FormulaCard__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../components/business/FormulaCard */ "./src/components/business/FormulaCard.tsx");
/* harmony import */ var _hooks_useSystemInfo__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../hooks/useSystemInfo */ "./src/hooks/useSystemInfo.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__);









function RecommendFormulas() {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(''),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState, 2),
    searchValue = _useState2[0],
    setSearchValue = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('all'),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState3, 2),
    selectedCategory = _useState4[0],
    setSelectedCategory = _useState4[1];
  var _useNavBarInfo = (0,_hooks_useSystemInfo__WEBPACK_IMPORTED_MODULE_5__.useNavBarInfo)(),
    statusBarHeight = _useNavBarInfo.statusBarHeight,
    navBarHeight = _useNavBarInfo.navBarHeight,
    totalHeight = _useNavBarInfo.totalHeight;

  // 推荐配方数据
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState5, 1),
    recommendedFormulas = _useState6[0];

  // 推荐分类
  var categories = [{
    id: 'all',
    name: '全部推荐',
    variant: 'secondary'
  }, {
    id: 'hot',
    name: '热门推荐',
    variant: 'primary'
  }, {
    id: 'season',
    name: '季节推荐',
    variant: 'success'
  }, {
    id: 'personal',
    name: '个性化',
    variant: 'warning'
  }, {
    id: 'new',
    name: '新品推荐',
    variant: 'primary'
  }];
  (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.useLoad)(function () {
    console.log('推荐配方页面加载');
  });
  var handleSearchChange = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (e) {
    setSearchValue(e.detail.value);
  }, []);
  var handleCategoryChange = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (categoryId) {
    setSelectedCategory(categoryId);
  }, []);
  var handleFormulaClick = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (formulaId) {
    (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.navigateTo)({
      url: "/packageA/formula-detail/index?id=".concat(formulaId)
    });
  }, []);
  var handleCreateFormula = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.navigateTo)({
      url: '/pages/ai-chat/index'
    });
  }, []);

  // 根据分类筛选配方
  var getFilteredFormulas = function getFilteredFormulas() {
    var filtered = recommendedFormulas;

    // 根据搜索筛选
    if (searchValue) {
      filtered = filtered.filter(function (formula) {
        var _formula$notes, _formula$notes2, _formula$notes3;
        return formula.name.toLowerCase().includes(searchValue.toLowerCase()) || ((_formula$notes = formula.notes) === null || _formula$notes === void 0 || (_formula$notes = _formula$notes.top) === null || _formula$notes === void 0 ? void 0 : _formula$notes.toLowerCase().includes(searchValue.toLowerCase())) || ((_formula$notes2 = formula.notes) === null || _formula$notes2 === void 0 || (_formula$notes2 = _formula$notes2.middle) === null || _formula$notes2 === void 0 ? void 0 : _formula$notes2.toLowerCase().includes(searchValue.toLowerCase())) || ((_formula$notes3 = formula.notes) === null || _formula$notes3 === void 0 || (_formula$notes3 = _formula$notes3.base) === null || _formula$notes3 === void 0 ? void 0 : _formula$notes3.toLowerCase().includes(searchValue.toLowerCase())) || formula.type.toLowerCase().includes(searchValue.toLowerCase());
      });
    }

    // 根据分类筛选
    if (selectedCategory !== 'all') {
      switch (selectedCategory) {
        case 'hot':
          filtered = filtered.filter(function (formula) {
            return formula.isRecommended;
          });
          break;
        case 'season':
          filtered = filtered.filter(function (formula) {
            return formula.type.includes('花香') || formula.type.includes('木质');
          });
          break;
        case 'personal':
          filtered = filtered.filter(function (formula) {
            var _formula$userPersona, _formula$userPersona2;
            return ((_formula$userPersona = formula.userPersona) === null || _formula$userPersona === void 0 ? void 0 : _formula$userPersona.title) === '优雅型' || ((_formula$userPersona2 = formula.userPersona) === null || _formula$userPersona2 === void 0 ? void 0 : _formula$userPersona2.title) === '温暖型';
          });
          break;
        case 'new':
          filtered = filtered.slice(0, 3); // 最新的3个
          break;
      }
    }
    return filtered;
  };
  var filteredFormulas = getFilteredFormulas();
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_2__.AppContainer, {
    showNavigation: false,
    backgroundColor: "#f8f9fa",
    className: "h-screen flex flex-col",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "fixed top-0 left-0 right-0 h-32 bg-gradient-to-b from-emerald-50 to-transparent"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "fixed top-8 right-8 w-16 h-16 bg-emerald-100s30 rounded-full animate-pulse",
      style: {
        animationDelay: '2s'
      }
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "fixed top-16 left-8 w-12 h-12 bg-cyan-100s40 rounded-full animate-float",
      style: {
        animationDelay: '1s'
      }
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "fixed top-0 left-0 right-0 z-50",
      style: {
        paddingTop: statusBarHeight + 'px',
        height: totalHeight + 'px'
      },
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "flex items-center justify-start",
        style: {
          height: "".concat(navBarHeight, "px")
        },
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.BackButton, {
          className: "ml-4"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.SearchBox, {
          value: searchValue,
          onInput: handleSearchChange,
          placeholder: "\u641C\u7D22\u63A8\u8350\u914D\u65B9..."
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      style: {
        paddingTop: totalHeight + 'px'
      },
      className: "px-4 py-4",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.ScrollView, {
        className: "flex gap-3 overflow-x-auto",
        scrollX: true,
        showScrollbar: false,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "flex gap-3 my-2 pb-2",
          children: categories.map(function (category) {
            return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              onClick: function onClick() {
                return handleCategoryChange(category.id);
              },
              className: "cursor-pointer ",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.Badge, {
                variant: selectedCategory === category.id ? category.variant : 'secondary',
                size: "sm",
                className: "transition-all duration-200 whitespace-nowrap ".concat(selectedCategory === category.id ? 'shadow-md transform scale-105' : 'opacity-60 hovercopacity-80'),
                children: category.name
              })
            }, category.id);
          })
        })
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.ScrollView, {
      className: "pb-20",
      style: {
        height: "calc(100vh - ".concat(totalHeight, "px)")
      },
      scrollY: true,
      scrollWithAnimation: true,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "flex px-4 flex-col items-center space-y-4",
        children: filteredFormulas.map(function (formula) {
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components_business_FormulaCard__WEBPACK_IMPORTED_MODULE_4__.FormulaCard, {
            formula: formula,
            onCardClick: handleFormulaClick,
            className: "w-full"
          }, formula.id);
        })
      }), filteredFormulas.length === 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "flex flex-col items-center justify-center py-16",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
          className: "text-gray-500 text-base mb-6 text-center",
          children: searchValue ? '没有找到相关推荐配方' : '暂无推荐配方'
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
          variant: "primary",
          size: "md",
          onClick: handleCreateFormula,
          children: "\u521B\u5EFA\u4E13\u5C5E\u914D\u65B9"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "h-20"
      })]
    })]
  });
}

/***/ }),

/***/ "./src/packageA/recommend/index.tsx":
/*!******************************************!*\
  !*** ./src/packageA/recommend/index.tsx ***!
  \******************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_recommend_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/recommend/index!./index.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/recommend/index!./src/packageA/recommend/index.tsx");


var config = {"navigationBarTitleText":"推荐配方","navigationStyle":"custom","backgroundColor":"#f8f9fa"};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_recommend_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'packageA/recommend/index', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_recommend_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/packageA/recommend/index.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=index.js.map