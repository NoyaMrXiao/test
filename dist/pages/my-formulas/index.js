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
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var _components_business_FormulaCard__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../components/business/FormulaCard */ "./src/components/business/FormulaCard.tsx");
/* harmony import */ var _usehooks_usePageData__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/usehooks/usePageData */ "./src/usehooks/usePageData.ts");
/* harmony import */ var _usehooks_useTabHeight__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/usehooks/useTabHeight */ "./src/usehooks/useTabHeight.ts");
/* harmony import */ var _usehooks_useNavHeight__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/usehooks/useNavHeight */ "./src/usehooks/useNavHeight.ts");
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/actions/api */ "./src/actions/api.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__);













function MyFormulas() {
  var _useUserRecipesData = (0,_usehooks_usePageData__WEBPACK_IMPORTED_MODULE_4__.useUserRecipesData)({
      pageSize: 20,
      initialPage: 1,
      pageName: 'MyFormulas'
    }),
    recipes = _useUserRecipesData.data,
    pagination = _useUserRecipesData.pagination,
    error = _useUserRecipesData.error,
    refresh = _useUserRecipesData.refresh,
    loadMore = _useUserRecipesData.loadMore;

  // 获取tab栏高度和导航栏信息
  var tabBarHeight = (0,_usehooks_useTabHeight__WEBPACK_IMPORTED_MODULE_5__.useTabHeight)();
  var _useNavBarInfo = (0,_usehooks_useNavHeight__WEBPACK_IMPORTED_MODULE_6__.useNavBarInfo)(),
    statusBarHeight = _useNavBarInfo.statusBarHeight;
  _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().useDidShow(function () {
    refresh();
    (0,_actions_api__WEBPACK_IMPORTED_MODULE_7__.trackEvent)('进入到我的配方页');
  });

  // 计算ScrollView的高度：100vh - 状态栏高度 - tab栏高度 - 分类区域高度(140px)
  var scrollViewHeight = "calc(100vh - ".concat(statusBarHeight, "px - ").concat(tabBarHeight, "px - 140px)");
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState2 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_9__["default"])(_useState, 2),
    showRefreshHint = _useState2[0],
    setShowRefreshHint = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState4 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_9__["default"])(_useState3, 2),
    showRefreshSuccess = _useState4[0],
    setShowRefreshSuccess = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('all'),
    _useState6 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_9__["default"])(_useState5, 2),
    selectedCategory = _useState6[0],
    setSelectedCategory = _useState6[1];
  var categories = [{
    id: 'all',
    name: '全部',
    variant: 'secondary',
    color: 'bg-slate-200 border-slate-300',
    activeColor: 'bg-slate-800 border-slate-800'
  }, {
    id: 'pending',
    name: '待使用',
    variant: 'primary',
    color: 'bg-blue-200 border-blue-300',
    activeColor: 'bg-blue-600 border-blue-600'
  }, {
    id: 'used',
    name: '已使用',
    variant: 'success',
    color: 'bg-emerald-200 border-emerald-300',
    activeColor: 'bg-emerald-600 border-emerald-600'
  }, {
    id: 'unused',
    name: '未使用',
    variant: 'warning',
    color: 'bg-amber-200 border-amber-300',
    activeColor: 'bg-amber-600 border-amber-600'
  }];
  var handleCategoryChange = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (categoryId) {
    setSelectedCategory(categoryId);
  }, []);

  // 下拉刷新处理函数
  var handleRefresh = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])().m(function _callee() {
    var _t;
    return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          if (!pagination.isRefreshing) {
            _context.n = 1;
            break;
          }
          return _context.a(2);
        case 1:
          _context.p = 1;
          _context.n = 2;
          return refresh();
        case 2:
          setShowRefreshSuccess(true);
          setTimeout(function () {
            setShowRefreshSuccess(false);
          }, 2000);
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
            title: '刷新成功',
            icon: 'success',
            duration: 1500
          });
          _context.n = 4;
          break;
        case 3:
          _context.p = 3;
          _t = _context.v;
          console.error('刷新失败:', _t);
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
            title: '刷新失败',
            icon: 'error',
            duration: 1500
          });
        case 4:
          return _context.a(2);
      }
    }, _callee, null, [[1, 3]]);
  })), [refresh, pagination.isRefreshing]);

  // 下拉刷新开始
  var handleRefresherPulling = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    setShowRefreshHint(true);
  }, []);

  // 下拉刷新结束
  var handleRefresherRestore = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    setShowRefreshHint(false);
  }, []);

  // 滚动到底部加载更多
  var handleScrollToLower = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    if (pagination.hasMore && !pagination.isLoading) {
      loadMore();
    }
  }, [loadMore, pagination.hasMore, pagination.isLoading]);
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

  // 过滤配方
  var filteredFormulas = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(function () {
    if (!recipes) return [];
    var formulas = recipes.filter(function (formula) {
      // 更新状态判断逻辑
      var hasRemainingUses = formula.remainingUses && formula.remainingUses > 0;
      var hasBeenUsed = formula.usageCount > 0;
      var matchesCategory = selectedCategory === 'all' || selectedCategory === 'pending' && hasRemainingUses || selectedCategory === 'used' && hasBeenUsed && !hasRemainingUses || selectedCategory === 'unused' && !hasBeenUsed && !hasRemainingUses;
      return matchesCategory;
    }).sort(function (a, b) {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    // 按月份分组
    var monthGroups = {};
    formulas.forEach(function (formula) {
      var date = new Date(formula.createdAt);
      var monthKey = "".concat(date.getFullYear(), "-").concat(String(date.getMonth() + 1).padStart(2, '0'));
      if (!monthGroups[monthKey]) {
        monthGroups[monthKey] = [];
      }
      monthGroups[monthKey].push(formula);
    });
    return Object.entries(monthGroups).map(function (_ref2) {
      var _ref3 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_9__["default"])(_ref2, 2),
        monthKey = _ref3[0],
        formulas = _ref3[1];
      var _monthKey$split = monthKey.split('-'),
        _monthKey$split2 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_9__["default"])(_monthKey$split, 2),
        year = _monthKey$split2[0],
        month = _monthKey$split2[1];
      var displayDate = "".concat(year, "\u5E74").concat(parseInt(month), "\u6708");
      return {
        date: monthKey,
        displayDate: displayDate,
        formulas: formulas
      };
    });
  }, [recipes, selectedCategory]);

  // 获取状态文本
  var getStatusText = function getStatusText(formula) {
    var hasRemainingUses = formula.remainingUses && formula.remainingUses > 0;
    var hasBeenUsed = formula.usageCount > 0;
    if (hasRemainingUses && hasBeenUsed) {
      return "\u5DF2\u4F7F\u7528".concat(formula.usageCount, "\u6B21 \xB7 \u5F85\u4F7F\u7528").concat(formula.remainingUses, "\u6B21");
    } else if (hasRemainingUses) {
      return "\u5F85\u4F7F\u7528".concat(formula.remainingUses, "\u6B21");
    } else if (hasBeenUsed) {
      return "\u5DF2\u4F7F\u7528".concat(formula.usageCount, "\u6B21");
    } else {
      return '尚未体验';
    }
  };

  // 判断是否显示体验按钮
  var shouldShowExperienceButton = function shouldShowExperienceButton(formula) {
    return formula.usageCount > 0 || !!formula.remainingUses && formula.remainingUses > 0;
  };

  // 获取体验按钮文本
  var getExperienceButtonText = function getExperienceButtonText(formula) {
    if (formula.usageCount > 0) {
      // 已使用过，显示整瓶购买
      return '整瓶购买';
    }
    if (formula.remainingUses && formula.remainingUses > 0) {
      // 未使用过但有剩余次数，显示去使用
      return '去使用';
    }
    return '';
  };

  // 加载状态
  if (error) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_components_layout__WEBPACK_IMPORTED_MODULE_2__.AppContainer, {
      showNavigation: true,
      showTabBar: true,
      navigationConfig: {
        title: "我的配方",
        showBack: false
      },
      backgroundColor: "#fafafa",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
        className: "flex flex-col items-center justify-center py-20 px-8",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-6 border border-slate-100",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
            className: "text-2xl text-slate-400",
            children: "\u26A0"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
          className: "text-slate-600 text-lg font-light mb-2",
          children: "\u52A0\u8F7D\u5931\u8D25"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
          className: "text-slate-400 text-sm text-center leading-relaxed mb-6",
          children: "\u8BF7\u68C0\u67E5\u7F51\u7EDC\u8FDE\u63A5\u540E\u91CD\u8BD5"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "flex flex-col items-center space-y-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            onClick: handleRefresh,
            className: "px-6 py-3 bg-slate-100 hovercbg-slate-200 activecbg-slate-300 rounded-xl border border-slate-200 transition-all duration-200 cursor-pointer",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
              className: "text-slate-700 text-sm font-medium",
              children: "\u91CD\u65B0\u52A0\u8F7D"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            className: "flex items-center space-x-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "w-3 h-3 border-2 border-slate-300 border-t-transparent rounded-full animate-spin"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
              className: "text-xs text-slate-400",
              children: "\u70B9\u51FB\u6309\u94AE\u91CD\u8BD5"
            })]
          })]
        })]
      })
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_2__.AppContainer, {
    showNavigation: false,
    showTabBar: true,
    className: "h-screen flex flex-col",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
      className: "px-4 py-4 bg-white border-b border-slate-100 flex-shrink-0",
      style: {
        paddingTop: "".concat(statusBarHeight + 12, "px")
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
        className: "flex items-center justify-between mb-4",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
          className: "text-lg font-bold text-slate-800",
          children: "\u914D\u65B9\u5206\u7C7B"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
        className: "flex flex-row w-full justify-between items-center gap-4",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "flex flex-row items-center gap-3",
          children: categories.map(function (category, index) {
            return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              onClick: function onClick() {
                return handleCategoryChange(category.id);
              },
              className: "cursor-pointer transform transition-all duration-300 ease-out",
              style: {
                animationDelay: "".concat(0.05 + index * 0.05, "s"),
                animationFillMode: 'both'
              },
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                className: "\n                      relative overflow-hidden transition-all duration-300 ease-out\n                      w-6 h-6 rounded-full border-2 flex items-center justify-center\n                      ".concat(selectedCategory === category.id ? category.activeColor + ' shadow-lg scale-110 border-white' : category.color + ' shadow-sm hovercshadow-md hovercscale-105 border-slate-200', "\n                    "),
                children: [selectedCategory === category.id && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                  className: "absolute inset-0 bg-gradient-to-r from-transparent via-whites30 to-transparent animate-pulse"
                }), selectedCategory === category.id && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                  className: "w-1d5 h-1d5 bg-white rounded-full animate-ping opacity-90"
                })]
              })
            }, category.id);
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "flex-shrink-0",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
            className: "text-xs text-slate-500 font-medium text-right px-3 py-1 bg-slate-50 rounded-full",
            children: [selectedCategory === 'all' && '显示所有配方', selectedCategory === 'pending' && '有剩余次数的配方', selectedCategory === 'used' && '已用完的配方', selectedCategory === 'unused' && '未使用的配方']
          })
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.ScrollView, {
      style: {
        height: scrollViewHeight
      },
      scrollY: true,
      scrollWithAnimation: true,
      refresherEnabled: true,
      refresherTriggered: pagination.isRefreshing,
      onRefresherRefresh: handleRefresh,
      onRefresherPulling: handleRefresherPulling,
      onRefresherRestore: handleRefresherRestore,
      onScrollToLower: handleScrollToLower,
      refresherBackground: "#fafafa",
      refresherDefaultStyle: "black",
      refresherThreshold: 80,
      className: "flex-1",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
        className: "px-4 py-6",
        children: [showRefreshHint && !pagination.isRefreshing && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "flex items-center justify-center py-3 mb-4 bg-emerald-50 rounded-xl border border-emerald-100",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            className: "flex items-center space-x-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "w-3d5 h-3d5 border-2 border-emerald-300 border-t-transparent rounded-full animate-spin"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
              className: "text-xs text-emerald-600 font-light",
              children: "\u4E0B\u62C9\u5237\u65B0\u914D\u65B9\u5217\u8868"
            })]
          })
        }), pagination.isRefreshing && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "flex items-center justify-center py-3 mb-4",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            className: "flex items-center space-x-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "w-3d5 h-3d5 border-2 border-emerald-300 border-t-transparent rounded-full animate-spin"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
              className: "text-xs text-emerald-600 font-light",
              children: "\u6B63\u5728\u5237\u65B0..."
            })]
          })
        }), showRefreshSuccess && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "flex items-center justify-center py-3 mb-4 bg-emerald-50 rounded-xl border border-emerald-100 animate-fade-in",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            className: "flex items-center space-x-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "w-3d5 h-3d5 bg-emerald-400 rounded-full flex items-center justify-center",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                className: "text-white text-xs",
                children: "\u2713"
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
              className: "text-xs text-emerald-600 font-light",
              children: ["\u5DF2\u66F4\u65B0 (", (filteredFormulas === null || filteredFormulas === void 0 ? void 0 : filteredFormulas.reduce(function (total, group) {
                return total + group.formulas.length;
              }, 0)) || 0, ")"]
            })]
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "mb-6 flex items-center justify-between",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
            className: "text-sm font-medium text-slate-700",
            children: ["\u5171 ", pagination.total, " \u4E2A\u914D\u65B9"]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
            className: "text-xs text-slate-400 font-light",
            children: selectedCategory === 'all' ? '全部配方' : selectedCategory === 'pending' ? '有剩余次数' : selectedCategory === 'used' ? '已用完配方' : '未使用配方'
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "grid grid-cols-1 gap-4",
          children: filteredFormulas.map(function (group, index) {
            return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "mb-6",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                className: "px-2 py-1 bg-slate-100 rounded-t-lg",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                  className: "text-sm font-medium text-slate-700",
                  children: group.displayDate
                })
              }), group.formulas.map(function (formula, formulaIndex) {
                return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                  className: "relative",
                  style: {
                    animationDelay: "".concat(0.1 + index * 0.05 + formulaIndex * 0.02, "s")
                  },
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                    className: "mb-2 flex flex-row items-center justify-end",
                    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                      className: "flex flex-row items-center",
                      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                        className: "text-xs text-slate-400 font-light",
                        children: getStatusText(formula)
                      })
                    })
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_components_business_FormulaCard__WEBPACK_IMPORTED_MODULE_3__.FormulaCard, {
                    formula: formula,
                    onExperience: handleExperience,
                    className: "w-full shadow-sm hovercshadow-md transition-all duration-300 border border-slate-100 rounded-xl overflow-hidden",
                    showExperienceButton: shouldShowExperienceButton(formula),
                    experienceButtonText: getExperienceButtonText(formula)
                  })]
                }, formula.id);
              })]
            }, group.date);
          })
        }), pagination.isLoading && !pagination.isRefreshing && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "flex items-center justify-center py-6",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            className: "flex items-center space-x-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "w-4 h-4 border-2 border-slate-300 border-t-transparent rounded-full animate-spin"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
              className: "text-sm text-slate-500",
              children: "\u52A0\u8F7D\u66F4\u591A\u914D\u65B9..."
            })]
          })
        }), !pagination.hasMore && recipes && recipes.length > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "flex items-center justify-center py-6",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
            className: "text-sm text-slate-400",
            children: "\u5DF2\u52A0\u8F7D\u5168\u90E8\u914D\u65B9"
          })
        }), filteredFormulas.length === 0 && !pagination.isLoading && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "flex flex-col items-center justify-center py-16",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            className: "w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6 border border-slate-100",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
              className: "text-3xl text-slate-300",
              children: "\uD83D\uDCDD"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
            className: "text-slate-600 text-lg font-light mb-2",
            children: "\u6682\u65E0\u914D\u65B9"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
            className: "text-slate-400 text-sm text-center leading-relaxed",
            children: selectedCategory === 'all' ? '您还没有任何配方' : selectedCategory === 'pending' ? '暂无有剩余次数的配方' : selectedCategory === 'used' ? '暂无已用完的配方' : '暂无未使用的配方'
          })]
        })]
      }), filteredFormulas.length > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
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