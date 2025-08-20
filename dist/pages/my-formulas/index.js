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
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../components */ "./src/components/index.ts");
/* harmony import */ var _components_business_FormulaCard__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../components/business/FormulaCard */ "./src/components/business/FormulaCard.tsx");
/* harmony import */ var _usehooks_usePageData__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/usehooks/usePageData */ "./src/usehooks/usePageData.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__);













function MyFormulas() {
  var _usePageData = (0,_usehooks_usePageData__WEBPACK_IMPORTED_MODULE_5__.usePageData)({
      url: _data_route__WEBPACK_IMPORTED_MODULE_6__.routes.launched.getcardlist.path,
      method: _data_route__WEBPACK_IMPORTED_MODULE_6__.routes.launched.getcardlist.method,
      pageName: 'MyFormulas'
    }),
    recipes = _usePageData.data,
    error = _usePageData.error,
    refresh = _usePageData.refresh;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState, 2),
    isRefreshing = _useState2[0],
    setIsRefreshing = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState3, 2),
    showRefreshHint = _useState4[0],
    setShowRefreshHint = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState5, 2),
    showRefreshSuccess = _useState6[0],
    setShowRefreshSuccess = _useState6[1];
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('all'),
    _useState8 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState7, 2),
    selectedCategory = _useState8[0],
    setSelectedCategory = _useState8[1];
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
  var handleCategoryChange = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (categoryId) {
    setSelectedCategory(categoryId);
  }, []);

  // 下拉刷新处理函数
  var handleRefresh = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().m(function _callee() {
    var _t;
    return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().w(function (_context) {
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
      // 简化状态判断
      var matchesCategory = selectedCategory === 'all' || selectedCategory === 'used' && formula.usageCount > 0 || selectedCategory === 'purchased' && formula.usageCount === 0 && !formula.isRecommended || selectedCategory === 'trial' && formula.isRecommended;
      return matchesCategory;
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
      var _ref3 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_ref2, 2),
        monthKey = _ref3[0],
        dayGroups = _ref3[1];
      var _monthKey$split = monthKey.split('-'),
        _monthKey$split2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_monthKey$split, 2),
        year = _monthKey$split2[0],
        month = _monthKey$split2[1];
      var displayDate = "".concat(year, "\u5E74").concat(parseInt(month), "\u6708");

      // 处理每天的分组，添加序号
      var dayGroupsWithIndex = Object.entries(dayGroups).map(function (_ref4) {
        var _ref5 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_ref4, 2),
          dayKey = _ref5[0],
          formulas = _ref5[1];
        var date = new Date(dayKey);
        var dayDisplay = "".concat(date.getMonth() + 1, "/").concat(date.getDate());

        // 为同一天的配方添加序号
        var formulasWithIndex = formulas.map(function (formula, index) {
          return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_11__["default"])((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_11__["default"])({}, formula), {}, {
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
  }, [recipes, selectedCategory]);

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

  // 加载状态
  if (error) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_layout__WEBPACK_IMPORTED_MODULE_2__.AppContainer, {
      showNavigation: true,
      showTabBar: true,
      navigationConfig: {
        title: "我的配方",
        showBack: false
      },
      backgroundColor: "#fafafa",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
        className: "flex flex-col items-center justify-center py-20 px-8",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-6 border border-slate-100",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
            className: "text-2xl text-slate-400",
            children: "\u26A0"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
          className: "text-slate-600 text-lg font-light mb-2",
          children: "\u52A0\u8F7D\u5931\u8D25"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
          className: "text-slate-400 text-sm text-center leading-relaxed mb-6",
          children: "\u8BF7\u68C0\u67E5\u7F51\u7EDC\u8FDE\u63A5\u540E\u91CD\u8BD5"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "flex flex-col items-center space-y-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            onClick: handleRefresh,
            className: "px-6 py-3 bg-slate-100 hovercbg-slate-200 activecbg-slate-300 rounded-xl border border-slate-200 transition-all duration-200 cursor-pointer",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
              className: "text-slate-700 text-sm font-medium",
              children: "\u91CD\u65B0\u52A0\u8F7D"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            className: "flex items-center space-x-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "w-3 h-3 border-2 border-slate-300 border-t-transparent rounded-full animate-spin"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
              className: "text-xs text-slate-400",
              children: "\u70B9\u51FB\u6309\u94AE\u91CD\u8BD5"
            })]
          })]
        })]
      })
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_2__.AppContainer, {
    showNavigation: true,
    navigationConfig: {
      title: "我的配方",
      showBack: false
    },
    showTabBar: true,
    className: "h-screen flex flex-col",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
      className: "px-4 py-6 bg-white border-b border-slate-100",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
        className: "flex items-center justify-between mb-4",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
          className: "text-lg font-light text-slate-800",
          children: "\u914D\u65B9\u5206\u7C7B"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
          className: "text-sm text-slate-400 font-light",
          children: [categories.length, " \u4E2A\u5206\u7C7B"]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
        className: "flex gap-3 overflow-x-auto pb-2",
        children: categories.map(function (category, index) {
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            onClick: function onClick() {
              return handleCategoryChange(category.id);
            },
            className: "group cursor-pointer transform transition-all duration-500 ease-out",
            style: {
              animationDelay: "".concat(0.1 + index * 0.1, "s"),
              animationFillMode: 'both'
            },
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_components__WEBPACK_IMPORTED_MODULE_3__.Badge, {
              variant: selectedCategory === category.id ? category.variant : 'secondary',
              size: "md",
              className: "\n                  relative overflow-hidden transition-all duration-500 ease-out\n                  ".concat(selectedCategory === category.id ? 'shadow-lg ring-1 ring-offset-0 ring-slate-200' : 'shadow-sm hovercshadow-md opacity-90 hovercopacity-100', "\n                  ").concat(selectedCategory === category.id ? "ring-".concat(category.variant === 'primary' ? 'blue' : category.variant === 'success' ? 'emerald' : category.variant === 'warning' ? 'amber' : 'slate', "-200") : '', "\n                "),
              children: [selectedCategory === category.id && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                className: "absolute inset-0 bg-gradient-to-r from-transparent via-whites30 to-transparent animate-pulse"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                className: "relative z-10 flex items-center space-x-2 px-3 py-1d5",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                  className: "font-medium text-sm",
                  children: category.name
                }), selectedCategory === category.id && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                  className: "w-1d5 h-1d5 bg-current rounded-full animate-ping opacity-75"
                })]
              })]
            })
          }, category.id);
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
        className: "mt-4 px-1",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
          className: "text-xs text-slate-400 leading-relaxed font-light",
          children: [selectedCategory === 'all' && '显示所有配方，包括待体验、已使用和试用中的配方', selectedCategory === 'purchased' && '已购买但尚未体验的配方，可以随时开始体验', selectedCategory === 'used' && '已经体验过的配方，可以查看使用记录和重新体验', selectedCategory === 'trial' && '试用中的配方，体验次数有限，珍惜每一次机会']
        })
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.ScrollView, {
      style: {
        height: "calc(100vh - 100px)"
      },
      scrollY: true,
      scrollWithAnimation: true,
      refresherEnabled: true,
      refresherTriggered: isRefreshing,
      onRefresherRefresh: handleRefresh,
      onRefresherPulling: handleRefresherPulling,
      onRefresherRestore: handleRefresherRestore,
      refresherBackground: "#fafafa",
      refresherDefaultStyle: "black",
      refresherThreshold: 80,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
        className: "px-4 py-6",
        children: [showRefreshHint && !isRefreshing && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "flex items-center justify-center py-3 mb-4 bg-emerald-50 rounded-xl border border-emerald-100",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            className: "flex items-center space-x-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "w-3d5 h-3d5 border-2 border-emerald-300 border-t-transparent rounded-full animate-spin"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
              className: "text-xs text-emerald-600 font-light",
              children: "\u4E0B\u62C9\u5237\u65B0\u914D\u65B9\u5217\u8868"
            })]
          })
        }), isRefreshing && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "flex items-center justify-center py-3 mb-4",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            className: "flex items-center space-x-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "w-3d5 h-3d5 border-2 border-emerald-300 border-t-transparent rounded-full animate-spin"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
              className: "text-xs text-emerald-600 font-light",
              children: "\u6B63\u5728\u5237\u65B0..."
            })]
          })
        }), showRefreshSuccess && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "flex items-center justify-center py-3 mb-4 bg-emerald-50 rounded-xl border border-emerald-100 animate-fade-in",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            className: "flex items-center space-x-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "w-3d5 h-3d5 bg-emerald-400 rounded-full flex items-center justify-center",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                className: "text-white text-xs",
                children: "\u2713"
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
              className: "text-xs text-emerald-600 font-light",
              children: ["\u5DF2\u66F4\u65B0 (", (recipes === null || recipes === void 0 ? void 0 : recipes.length) || 0, ")"]
            })]
          })
        }), timelineGroups.map(function (group, groupIndex) {
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            className: "relative mb-8",
            style: {
              animationDelay: "".concat(0.25 + groupIndex * 0.05, "s")
            },
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "flex flex-row items-center mb-6",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                className: "flex flex-row items-center",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                  className: "w-3d5 h-3d5 bg-gradient-to-br from-slate-300 to-slate-400 rounded-full mr-3 shadow-sm"
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                  className: "text-base font-light text-slate-700",
                  children: group.displayDate
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                className: "flex-1 h-px bg-gradient-to-r from-slate-200 to-transparent ml-3"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                className: "text-xs text-slate-400 ml-3 font-light",
                children: [group.dayGroups.reduce(function (total, dayGroup) {
                  return total + dayGroup.formulas.length;
                }, 0), " \u4E2A\u914D\u65B9"]
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "relative",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                className: "absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-slate-200 via-slate-300 to-slate-200 opacity-30"
              }), group.dayGroups.map(function (dayGroup, dayIndex) {
                return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                  className: "mb-6",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                    className: "relative mb-4",
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                      className: "absolute left-5 top-1s2 w-6 h-px bg-gradient-to-r from-slate-300 to-slate-200 transform -translate-y-1s2"
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                      className: "ml-12 flex flex-row items-center",
                      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                        className: "flex flex-row items-center bg-white px-3 py-2 rounded-xl shadow-sm border border-slate-100 relative",
                        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                          className: "absolute -left-1d5 top-1s2 w-2d5 h-2d5 bg-slate-300 rounded-full transform -translate-y-1s2 border-2 border-white shadow-sm"
                        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                          className: "flex flex-col",
                          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                            className: "text-xs font-medium text-slate-700",
                            children: dayGroup.dayDisplay
                          })
                        })]
                      })
                    })]
                  }), dayGroup.formulas.map(function (formula, formulaIndex) {
                    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                      className: "relative mb-5",
                      style: {
                        animationDelay: "".concat(0.3 + groupIndex * 0.05 + dayIndex * 0.02 + formulaIndex * 0.01, "s")
                      },
                      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                        className: "absolute bg-slate-100 text-slate-700 border-slate-200 left-5 top-6 w-5 h-5 text-_10px_ font-medium rounded-full shadow-sm border flex items-center justify-center",
                        children: formula.dayIndex
                      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                        className: "ml-12 mb-2 flex flex-row items-center justify-end",
                        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                          className: "flex flex-row items-center",
                          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                            className: "text-_10px_ text-slate-400 font-light",
                            children: getStatusText(formula)
                          })
                        })
                      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                        className: "ml-12",
                        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_business_FormulaCard__WEBPACK_IMPORTED_MODULE_4__.FormulaCard, {
                          formula: formula,
                          onExperience: handleExperience,
                          className: "w-full shadow-sm hovercshadow-md transition-all duration-300 border border-slate-100 rounded-xl overflow-hidden",
                          showExperienceButton: shouldShowExperienceButton(formula),
                          experienceButtonText: getExperienceButtonText(formula)
                        })
                      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                        className: "absolute left-7 top-0 w-4 h-6 border-l border-b border-slate-200 border-dashed opacity-20"
                      })]
                    }, formula.id);
                  })]
                }, dayGroup.dayKey);
              })]
            }), groupIndex < timelineGroups.length - 1 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "flex items-center justify-center my-8",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                className: "w-6 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                className: "w-1d5 h-1d5 bg-slate-200 rounded-full mx-3"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                className: "w-6 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"
              })]
            })]
          }, group.date);
        })]
      }), timelineGroups.length > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
        className: "h-8"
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