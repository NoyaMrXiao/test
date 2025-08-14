"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["pages/my-formulas/index"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/my-formulas/index!./src/pages/my-formulas/index.tsx":
/*!***********************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/my-formulas/index!./src/pages/my-formulas/index.tsx ***!
  \***********************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ MyFormulas; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../components */ "./src/components/index.ts");
/* harmony import */ var _components_business_FormulaCard__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../components/business/FormulaCard */ "./src/components/business/FormulaCard.tsx");
/* harmony import */ var _hooks_useSystemInfo__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../hooks/useSystemInfo */ "./src/hooks/useSystemInfo.ts");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var _usehooks_usePageData__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/usehooks/usePageData */ "./src/usehooks/usePageData.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__);















function MyFormulas() {
  var _usePageData = (0,_usehooks_usePageData__WEBPACK_IMPORTED_MODULE_7__.usePageData)({
      url: _data_route__WEBPACK_IMPORTED_MODULE_8__.routes.launched.getcardlist.path,
      method: _data_route__WEBPACK_IMPORTED_MODULE_8__.routes.launched.getcardlist.method,
      pageName: 'MyFormulas'
    }),
    recipes = _usePageData.data,
    error = _usePageData.error,
    refresh = _usePageData.refresh;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_useState, 2),
    isRefreshing = _useState2[0],
    setIsRefreshing = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState4 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_useState3, 2),
    showRefreshHint = _useState4[0],
    setShowRefreshHint = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState6 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_useState5, 2),
    showRefreshSuccess = _useState6[0],
    setShowRefreshSuccess = _useState6[1];
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(''),
    _useState8 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_useState7, 2),
    searchValue = _useState8[0],
    setSearchValue = _useState8[1];
  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('all'),
    _useState0 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_useState9, 2),
    selectedCategory = _useState0[0],
    setSelectedCategory = _useState0[1];
  var _useNavBarInfo = (0,_hooks_useSystemInfo__WEBPACK_IMPORTED_MODULE_5__.useNavBarInfo)(),
    statusBarHeight = _useNavBarInfo.statusBarHeight,
    navBarHeight = _useNavBarInfo.navBarHeight,
    totalHeight = _useNavBarInfo.totalHeight;
  var categories = [{
    id: 'all',
    name: '全部',
    variant: 'secondary'
  }, {
    id: 'purchased',
    name: '待体验',
    variant: 'primary'
  }, {
    id: 'used',
    name: '已使用',
    variant: 'success'
  }, {
    id: 'trial',
    name: '试用',
    variant: 'warning'
  }];
  var handleSearchChange = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (e) {
    setSearchValue(e.detail.value);
  }, []);
  var handleCategoryChange = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (categoryId) {
    setSelectedCategory(categoryId);
  }, []);

  // 下拉刷新处理函数
  var handleRefresh = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_12__["default"])().m(function _callee() {
    var _t;
    return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_12__["default"])().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          if (!isRefreshing) {
            _context.n = 1;
            break;
          }
          return _context.a(2);
        case 1:
          setIsRefreshing(true);
          _context.p = 2;
          _context.n = 3;
          return refresh();
        case 3:
          setShowRefreshSuccess(true);
          setTimeout(function () {
            setShowRefreshSuccess(false);
          }, 2000);
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
            title: '刷新成功',
            icon: 'success',
            duration: 1500
          });
          _context.n = 5;
          break;
        case 4:
          _context.p = 4;
          _t = _context.v;
          console.error('刷新失败:', _t);
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
            title: '刷新失败',
            icon: 'error',
            duration: 1500
          });
        case 5:
          _context.p = 5;
          setIsRefreshing(false);
          return _context.f(5);
        case 6:
          return _context.a(2);
      }
    }, _callee, null, [[2, 4, 5, 6]]);
  })), [refresh, isRefreshing]);

  // 下拉刷新开始
  var handleRefresherPulling = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    setShowRefreshHint(true);
  }, []);

  // 下拉刷新结束
  var handleRefresherRestore = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    setShowRefreshHint(false);
  }, []);
  var handleExperience = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (formulaId) {
    var formula = recipes === null || recipes === void 0 ? void 0 : recipes.find(function (f) {
      return parseInt(f.id) === formulaId;
    });
    if (!formula) return;
    if (formula.usageCount > 0 && (!formula.remainingUses || formula.remainingUses === 0)) {
      // 跳转购买页面
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().navigateTo({
        url: "/packageB/buyPerfume/buyPerfume?recipeId=".concat(formulaId)
      });
    } else if (!!formula.remainingUses && formula.remainingUses > 0) {
      // 跳转喷香页面
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().navigateTo({
        url: "/packageA/spray/index?id=".concat(formulaId)
      });
    }
  }, [recipes]);

  // 过滤和分组配方
  var timelineGroups = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(function () {
    if (!recipes) return [];

    // 过滤配方
    var filteredFormulas = recipes.filter(function (formula) {
      var _formula$notes, _formula$notes2, _formula$notes3;
      var matchesSearch = formula.name.toLowerCase().includes(searchValue.toLowerCase()) || ((_formula$notes = formula.notes) === null || _formula$notes === void 0 || (_formula$notes = _formula$notes.top) === null || _formula$notes === void 0 ? void 0 : _formula$notes.toLowerCase().includes(searchValue.toLowerCase())) || ((_formula$notes2 = formula.notes) === null || _formula$notes2 === void 0 || (_formula$notes2 = _formula$notes2.middle) === null || _formula$notes2 === void 0 ? void 0 : _formula$notes2.toLowerCase().includes(searchValue.toLowerCase())) || ((_formula$notes3 = formula.notes) === null || _formula$notes3 === void 0 || (_formula$notes3 = _formula$notes3.base) === null || _formula$notes3 === void 0 ? void 0 : _formula$notes3.toLowerCase().includes(searchValue.toLowerCase()));

      // 简化状态判断
      var matchesCategory = selectedCategory === 'all' || selectedCategory === 'used' && formula.usageCount > 0 || selectedCategory === 'purchased' && formula.usageCount === 0 && !formula.isRecommended || selectedCategory === 'trial' && formula.isRecommended;
      return matchesSearch && matchesCategory;
    });
    if (!filteredFormulas.length) return [];

    // 按创建日期排序并分组（先按月分组，再按天分组）
    var monthGroups = {};
    filteredFormulas.sort(function (a, b) {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }).forEach(function (formula) {
      var date = new Date(formula.createdAt);
      var monthKey = "".concat(date.getFullYear(), "-").concat(String(date.getMonth() + 1).padStart(2, '0'));
      var dayKey = "".concat(date.getFullYear(), "-").concat(String(date.getMonth() + 1).padStart(2, '0'), "-").concat(String(date.getDate()).padStart(2, '0'));
      if (!monthGroups[monthKey]) {
        monthGroups[monthKey] = {};
      }
      if (!monthGroups[monthKey][dayKey]) {
        monthGroups[monthKey][dayKey] = [];
      }
      monthGroups[monthKey][dayKey].push(formula);
    });

    // 转换为时间线组数据，为同一天的配方添加序号
    return Object.entries(monthGroups).map(function (_ref2) {
      var _ref3 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_ref2, 2),
        monthKey = _ref3[0],
        dayGroups = _ref3[1];
      var _monthKey$split = monthKey.split('-'),
        _monthKey$split2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_monthKey$split, 2),
        year = _monthKey$split2[0],
        month = _monthKey$split2[1];
      var displayDate = "".concat(year, "\u5E74").concat(parseInt(month), "\u6708");

      // 处理每天的分组，添加序号
      var dayGroupsWithIndex = Object.entries(dayGroups).map(function (_ref4) {
        var _ref5 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_ref4, 2),
          dayKey = _ref5[0],
          formulas = _ref5[1];
        var date = new Date(dayKey);
        var dayDisplay = "".concat(date.getMonth() + 1, "/").concat(date.getDate());

        // 为同一天的配方添加序号
        var formulasWithIndex = formulas.map(function (formula, index) {
          return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_13__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_13__["default"])({}, formula), {}, {
            dayIndex: index + 1
          });
        });
        return {
          dayKey: dayKey,
          dayDisplay: dayDisplay,
          formulas: formulasWithIndex
        };
      }).sort(function (a, b) {
        return new Date(b.dayKey).getTime() - new Date(a.dayKey).getTime();
      });
      return {
        date: monthKey,
        displayDate: displayDate,
        dayGroups: dayGroupsWithIndex
      };
    });
  }, [recipes, searchValue, selectedCategory]);

  // 获取状态文本
  var getStatusText = function getStatusText(formula) {
    if (formula.usageCount > 0) return "\u5DF2\u4F7F\u7528".concat(formula.usageCount, "\u6B21");
    return '尚未体验';
  };

  // 判断是否显示体验按钮
  var shouldShowExperienceButton = function shouldShowExperienceButton(formula) {
    return formula.usageCount > 0 && (!formula.remainingUses || formula.remainingUses === 0) || !!formula.remainingUses && formula.remainingUses > 0;
  };

  // 获取体验按钮文本
  var getExperienceButtonText = function getExperienceButtonText(formula) {
    if (formula.usageCount > 0 && (!formula.remainingUses || formula.remainingUses === 0)) {
      return '整瓶购买';
    }
    if (formula.remainingUses && formula.remainingUses > 0) {
      return '去使用';
    }
    return '';
  };

  // 根据香调类型获取序号颜色
  var getFragranceTypeColor = function getFragranceTypeColor(formula) {
    var type = formula.type || '';
    if (type.includes('花香')) return 'bg-pink-500';
    if (type.includes('木质')) return 'bg-amber-500';
    if (type.includes('海洋')) return 'bg-cyan-500';
    if (type.includes('果香')) return 'bg-purple-500';
    if (type.includes('草本')) return 'bg-emerald-500';
    return 'bg-emerald-500'; // 默认颜色
  };

  // 加载状态
  if (error) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_components_layout__WEBPACK_IMPORTED_MODULE_2__.AppContainer, {
      showNavigation: true,
      showTabBar: true,
      navigationConfig: {
        title: "我的配方",
        showBack: false
      },
      backgroundColor: "#f8fafc",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
        className: "flex flex-col items-center justify-center py-16",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
          className: "w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
            className: "text-2xl",
            children: "\u26A0\uFE0F"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
          className: "text-gray-600 text-lg mb-2",
          children: "\u52A0\u8F7D\u5931\u8D25"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
          className: "text-gray-400 text-sm",
          children: "\u8BF7\u68C0\u67E5\u7F51\u7EDC\u8FDE\u63A5\u540E\u91CD\u8BD5"
        })]
      })
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_2__.AppContainer, {
    showNavigation: false,
    showTabBar: true,
    backgroundColor: "#f8f9fa",
    className: "h-screen flex flex-col",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
      className: "fixed top-0 left-0 right-0 h-32 bg-gradient-to-b from-emerald-50 to-transparent animate-fade-in",
      style: {
        animationDelay: '0.05s'
      }
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
      className: "fixed top-8 right-8 w-16 h-16 bg-emerald-100s30 rounded-full animate-pulse animate-fade-in-scale",
      style: {
        animationDelay: '0.2s'
      }
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
      className: "fixed top-16 left-8 w-12 h-12 bg-cyan-100s40 rounded-full animate-float animate-fade-in-scale",
      style: {
        animationDelay: '0.3s'
      }
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
      className: "fixed top-0 left-0 right-0 z-50 animate-fade-in-down",
      style: {
        paddingTop: statusBarHeight + 'px',
        height: totalHeight + 'px',
        animationDelay: '0.1s'
      },
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
        className: "flex items-center justify-between px-4",
        style: {
          height: "".concat(navBarHeight, "px")
        },
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
          className: "flex-1 mr-3",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.SearchBox, {
            icon: _assets__WEBPACK_IMPORTED_MODULE_6__.search,
            value: searchValue,
            onInput: handleSearchChange,
            placeholder: "\u641C\u7D22\u914D\u65B9\u540D\u79F0\u6216\u9999\u8C03..."
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
          className: "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ".concat(isRefreshing ? 'bg-emerald-100' : 'bg-white shadow-md hovercshadow-lg activecscale-95'),
          onClick: handleRefresh,
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
            className: "w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full ".concat(isRefreshing ? 'animate-spin' : '')
          })
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
      style: {
        paddingTop: totalHeight + 'px'
      },
      className: "flex gap-3 overflow-x-auto my-2 px-4 animate-fade-in-up",
      children: categories.map(function (category, index) {
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
          onClick: function onClick() {
            return handleCategoryChange(category.id);
          },
          className: "cursor-pointer animate-fade-in-right",
          style: {
            animationDelay: "".concat(0.15 + index * 0.05, "s")
          },
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.Badge, {
            variant: selectedCategory === category.id ? category.variant : 'secondary',
            size: "md",
            className: "transition-all duration-200 ".concat(selectedCategory === category.id ? 'shadow-md transform scale-105' : 'opacity-60 hovercopacity-80'),
            children: category.name
          })
        }, category.id);
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.ScrollView, {
      className: "pb-20",
      style: {
        height: "calc(100vh - ".concat(totalHeight + 80, "px)")
      },
      scrollY: true,
      scrollWithAnimation: true,
      refresherEnabled: true,
      refresherTriggered: isRefreshing,
      onRefresherRefresh: handleRefresh,
      onRefresherPulling: handleRefresherPulling,
      onRefresherRestore: handleRefresherRestore,
      refresherBackground: "#f8f9fa",
      refresherDefaultStyle: "black",
      refresherThreshold: 80,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
        className: "px-4 animate-fade-in-up",
        style: {
          animationDelay: '0.2s'
        },
        children: [showRefreshHint && !isRefreshing && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
          className: "flex items-center justify-center py-3 mb-2 bg-emerald-50 rounded-lg border border-emerald-200",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
            className: "flex items-center space-x-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
              className: "w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
              className: "text-sm text-emerald-600",
              children: "\u4E0B\u62C9\u5237\u65B0\u914D\u65B9\u5217\u8868"
            })]
          })
        }), isRefreshing && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
          className: "flex items-center justify-center py-4 mb-4",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
            className: "flex items-center space-x-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
              className: "w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
              className: "text-sm text-emerald-600",
              children: "\u6B63\u5728\u5237\u65B0\u914D\u65B9\u5217\u8868..."
            })]
          })
        }), showRefreshSuccess && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
          className: "flex items-center justify-center py-3 mb-4 bg-green-50 rounded-lg border border-green-200 animate-fade-in",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
            className: "flex items-center space-x-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
              className: "w-4 h-4 bg-green-500 rounded-full flex items-center justify-center",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
                className: "text-white text-xs",
                children: "\u2713"
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
              className: "text-sm text-green-600",
              children: ["\u914D\u65B9\u5217\u8868\u5DF2\u66F4\u65B0 (", (recipes === null || recipes === void 0 ? void 0 : recipes.length) || 0, " \u4E2A\u914D\u65B9)"]
            })]
          })
        }), timelineGroups.map(function (group, groupIndex) {
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
            className: "relative animate-fade-in-up",
            style: {
              animationDelay: "".concat(0.25 + groupIndex * 0.05, "s")
            },
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
              className: "flex flex-row items-center mb-6 mt-6",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                className: "flex flex-row items-center",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                  className: "w-4 h-4 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full mr-3 shadow-lg"
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
                  className: "text-lg font-bold text-gray-800",
                  children: group.displayDate
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                className: "flex-1 h-px bg-gradient-to-r from-emerald-200 to-transparent ml-4"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
                className: "text-xs text-gray-400 ml-4",
                children: [group.dayGroups.reduce(function (total, dayGroup) {
                  return total + dayGroup.formulas.length;
                }, 0), " \u4E2A\u914D\u65B9"]
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
              className: "relative",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                className: "absolute left-6 top-0 bottom-0 w-0d5 bg-gradient-to-b from-emerald-300 via-cyan-300 to-emerald-300 opacity-30"
              }), group.dayGroups.map(function (dayGroup, dayIndex) {
                return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                    className: "relative mb-4",
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                      className: "absolute left-4 top-1s2 w-8 h-0d5 bg-gradient-to-r from-emerald-300 to-emerald-200 transform -translate-y-1s2"
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                      className: "ml-12 flex flex-row items-center",
                      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                        className: "flex flex-row items-center bg-gradient-to-r from-emerald-50 to-cyan-50 px-3 py-2 rounded-lg shadow-sm relative",
                        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                          className: "absolute -left-1 top-1s2 w-2 h-2 bg-emerald-400 rounded-full transform -translate-y-1s2 border-2 border-white shadow-sm"
                        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                          className: "flex flex-col ml-1",
                          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
                            className: "text-sm font-bold text-emerald-700",
                            children: dayGroup.dayDisplay
                          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
                            className: "text-xs font-medium text-emerald-600 mt-0d5",
                            children: [dayGroup.formulas.length, " \u4E2A\u914D\u65B9"]
                          })]
                        })]
                      })
                    })]
                  }), dayGroup.formulas.map(function (formula, formulaIndex) {
                    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                      className: "relative mb-6 animate-fade-in-left",
                      style: {
                        animationDelay: "".concat(0.3 + groupIndex * 0.05 + dayIndex * 0.02 + formulaIndex * 0.01, "s")
                      },
                      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                        className: "absolute left-4 top-6 w-6 h-6 text-white text-xs font-bold rounded-full shadow-lg z-10 flex items-center justify-center ".concat(getFragranceTypeColor(formula)),
                        children: formula.dayIndex
                      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                        className: "ml-12 mb-2 flex flex-row items-center justify-between",
                        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                          className: "flex flex-row items-center"
                        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                          className: "flex flex-row items-center",
                          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
                            className: "text-xs text-gray-400 mr-2",
                            children: getStatusText(formula)
                          })
                        })]
                      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                        className: "ml-12",
                        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_components_business_FormulaCard__WEBPACK_IMPORTED_MODULE_4__.FormulaCard, {
                          formula: formula,
                          onExperience: handleExperience,
                          className: "w-full shadow-md hovercshadow-lg transition-shadow border border-gray-100",
                          showExperienceButton: shouldShowExperienceButton(formula),
                          experienceButtonText: getExperienceButtonText(formula)
                        })
                      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                        className: "absolute left-7 top-0 w-5 h-6 border-l-2 border-b-2 border-emerald-200 border-dashed opacity-40"
                      })]
                    }, formula.id);
                  })]
                }, dayGroup.dayKey);
              })]
            }), groupIndex < timelineGroups.length - 1 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
              className: "flex items-center justify-center my-8",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                className: "w-8 h-0d5 bg-gradient-to-r from-transparent via-gray-300 to-transparent"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                className: "w-2 h-2 bg-gray-300 rounded-full mx-3"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                className: "w-8 h-0d5 bg-gradient-to-r from-transparent via-gray-300 to-transparent"
              })]
            })]
          }, group.date);
        })]
      }), timelineGroups.length === 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.EmptyState, {
        icon: _assets__WEBPACK_IMPORTED_MODULE_6__.empty,
        title: searchValue ? '没有找到相关配方' : '还没有专属配方',
        description: searchValue ? '试试调整搜索关键词，或者创建一个新的香氛配方' : '和AI香氛顾问聊聊，定制您的专属香氛配方',
        actionText: searchValue ? '创建新配方' : '开始定制配方',
        onAction: function onAction() {
          return _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().navigateTo({
            url: '/packageA/ai-chat/index'
          });
        }
      }), timelineGroups.length > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
        className: "flex flex-col items-center py-8",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
          className: "w-6 h-6 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full mb-2 shadow-lg animate-pulse"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
          className: "text-xs text-gray-400",
          children: "\u9999\u6C1B\u65F6\u5149\u8F74\u7684\u8D77\u70B9"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
        className: "h-20"
      })]
    })]
  });
}

/***/ }),

/***/ "./src/pages/my-formulas/index.tsx":
/*!*****************************************!*\
  !*** ./src/pages/my-formulas/index.tsx ***!
  \*****************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_my_formulas_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/my-formulas/index!./index.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/my-formulas/index!./src/pages/my-formulas/index.tsx");


var config = {"navigationBarTitleText":"我的香水","navigationBarBackgroundColor":"#131118","navigationBarTextStyle":"black","navigationStyle":"custom","backgroundColor":"#131118","disableScroll":true};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_my_formulas_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'pages/my-formulas/index', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_my_formulas_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/pages/my-formulas/index.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=index.js.map