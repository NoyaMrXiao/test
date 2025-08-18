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
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../components */ "./src/components/index.ts");
/* harmony import */ var _hooks_useSystemInfo__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/hooks/useSystemInfo */ "./src/hooks/useSystemInfo.ts");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var _usehooks_usePageData__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/usehooks/usePageData */ "./src/usehooks/usePageData.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/actions/api */ "./src/actions/api.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__);














var EXPERIENCE_SPRAY = 'EXPERIENCE_SPRAY';
function FormulaDetail() {
  var _router$params, _formulaData$userPers, _formulaData$userPers2;
  var router = (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.useRouter)();
  var formulaId = ((_router$params = router.params) === null || _router$params === void 0 ? void 0 : _router$params.recipeId) || '1';
  var _useNavBarInfo = (0,_hooks_useSystemInfo__WEBPACK_IMPORTED_MODULE_4__.useNavBarInfo)(),
    statusBarHeight = _useNavBarInfo.statusBarHeight,
    navBarHeight = _useNavBarInfo.navBarHeight,
    totalHeight = _useNavBarInfo.totalHeight;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_useState, 2),
    scrollTop = _useState2[0],
    setScrollTop = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_useState3, 2),
    isFavorite = _useState4[0],
    setIsFavorite = _useState4[1]; // 默认未收藏

  var _usePageData = (0,_usehooks_usePageData__WEBPACK_IMPORTED_MODULE_6__.usePageData)({
      url: _data_route__WEBPACK_IMPORTED_MODULE_7__.routes.launched.pricesByType.path + '/' + EXPERIENCE_SPRAY,
      method: _data_route__WEBPACK_IMPORTED_MODULE_7__.routes.launched.pricesByType.method
    }),
    priceData = _usePageData.data,
    error = _usePageData.error;
  var _usePageData2 = (0,_usehooks_usePageData__WEBPACK_IMPORTED_MODULE_6__.usePageData)({
      url: _data_route__WEBPACK_IMPORTED_MODULE_7__.routes.launched.getPerfumeDetail.path + '/' + formulaId,
      method: _data_route__WEBPACK_IMPORTED_MODULE_7__.routes.launched.getPerfumeDetail.method
    }),
    formulaData = _usePageData2.data,
    formulaError = _usePageData2.error;
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    setIsFavorite((formulaData === null || formulaData === void 0 ? void 0 : formulaData.isFavorite) || false);
  }, [formulaData]);
  var createOrder = /*#__PURE__*/function () {
    var _ref = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_12__["default"])().m(function _callee() {
      var bodyData, res, _t;
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_12__["default"])().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            console.log('priceData:', priceData);
            console.log('priceData?.amount:', priceData === null || priceData === void 0 ? void 0 : priceData.amount);
            console.log('formulaData:', formulaData);
            bodyData = {
              recipeId: formulaId,
              perfumeName: formulaData.name,
              price: (priceData === null || priceData === void 0 ? void 0 : priceData.amount) || 0.1,
              imageUrl: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/julia-zolotova-M_xIaxQE3Ms-unsplash.jpg'
            };
            console.log('createOrder bodyData:', bodyData);
            _context.p = 1;
            _context.n = 2;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_8__.request)({
              url: _data_route__WEBPACK_IMPORTED_MODULE_7__.routes.launched.createOrder.path,
              options: {
                method: _data_route__WEBPACK_IMPORTED_MODULE_7__.routes.launched.createOrder.method,
                data: bodyData
              }
            });
          case 2:
            res = _context.v;
            console.log('res', res);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().navigateTo({
              url: "/packageA/order-confirm/index?orderId=".concat(res === null || res === void 0 ? void 0 : res.id, "&recipeId=").concat(res === null || res === void 0 ? void 0 : res.recipeId)
            });
            return _context.a(2, res);
          case 3:
            _context.p = 3;
            _t = _context.v;
            console.log('error', _t);
          case 4:
            return _context.a(2);
        }
      }, _callee, null, [[1, 3]]);
    }));
    return function createOrder() {
      return _ref.apply(this, arguments);
    };
  }();
  var handlePurchase = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    if (!formulaData) {
      (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.showToast)({
        title: '配方数据加载中，请稍后再试',
        icon: 'none'
      });
      return;
    }
    if (!priceData || !priceData.amount) {
      (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.showToast)({
        title: '价格信息加载中，请稍后再试',
        icon: 'none'
      });
      return;
    }
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().vibrateShort();
    // 创建订单
    createOrder();
  }, [formulaId, formulaData, priceData]);
  var handleUse = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    if (!formulaData) return;
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().vibrateShort();
    // 跳转到喷香页面
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().navigateTo({
      url: "/packageA/spray/index?recipeId=".concat(formulaId)
    });
  }, [formulaId, formulaData]);
  var handleBuyBottle = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    if (!formulaData) return;
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().vibrateShort();
    // 跳转到整瓶购买页面
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().navigateTo({
      url: "/packageB/buyPerfume/buyPerfume?recipeId=".concat(formulaData.id)
    });
  }, [formulaId, formulaData]);
  var handleFavorite = /*#__PURE__*/function () {
    var _ref2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_12__["default"])().m(function _callee2() {
      var newFavoriteStatus, _t2;
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_12__["default"])().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.p = 0;
            newFavoriteStatus = !isFavorite; // 立即更新UI状态，提供即时反馈
            setIsFavorite(newFavoriteStatus);

            // 显示操作提示
            (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.showToast)({
              title: newFavoriteStatus ? '收藏中...' : '取消收藏中...',
              icon: 'loading'
            });

            // 调用API
            if (!newFavoriteStatus) {
              _context2.n = 2;
              break;
            }
            _context2.n = 1;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_8__.request)({
              url: _data_route__WEBPACK_IMPORTED_MODULE_7__.routes.launched.addFavorite.path.replace(':id', formulaId),
              options: {
                method: _data_route__WEBPACK_IMPORTED_MODULE_7__.routes.launched.addFavorite.method
              }
            });
          case 1:
            _context2.n = 3;
            break;
          case 2:
            _context2.n = 3;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_8__.request)({
              url: _data_route__WEBPACK_IMPORTED_MODULE_7__.routes.launched.removeFavorite.path.replace(':id', formulaId),
              options: {
                method: _data_route__WEBPACK_IMPORTED_MODULE_7__.routes.launched.removeFavorite.method
              }
            });
          case 3:
            // 操作成功提示
            (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.showToast)({
              title: newFavoriteStatus ? '已收藏到我的配方' : '已取消收藏',
              icon: 'success'
            });
            _context2.n = 5;
            break;
          case 4:
            _context2.p = 4;
            _t2 = _context2.v;
            // 操作失败，回滚UI状态
            setIsFavorite(isFavorite);
            (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.showToast)({
              title: '操作失败，请重试',
              icon: 'error'
            });
            console.error('收藏操作失败:', _t2);
          case 5:
            return _context2.a(2);
        }
      }, _callee2, null, [[0, 4]]);
    }));
    return function handleFavorite() {
      return _ref2.apply(this, arguments);
    };
  }();
  var handleScroll = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (e) {
    var currentScrollTop = e.detail.scrollTop;
    setScrollTop(currentScrollTop);
  }, []);

  // 计算导航栏透明度，当滚动超过100px时开始变化
  var getNavBarOpacity = function getNavBarOpacity() {
    var threshold = 100;
    if (scrollTop <= threshold) {
      return 0;
    } else if (scrollTop >= threshold + 50) {
      return 1;
    } else {
      return (scrollTop - threshold) / 50;
    }
  };
  var navBarOpacity = getNavBarOpacity();

  // 根据背景透明度动态选择图标样式
  var getIconStyle = function getIconStyle() {
    if (navBarOpacity > 0.5) {
      // 背景较白时，使用深色图标
      return {
        backButtonVariant: 'default',
        favoriteButtonStyle: {
          backgroundColor: 'white',
          border: '1px solid rgba(119, 222, 224, 0.2)',
          // border-primary-20
          boxShadow: '0 4px 20px rgba(119, 222, 224, 0.15)' // shadow-glass
        },
        iconStyle: {
          filter: 'brightness(0) opacity(0.7)'
        }
      };
    } else {
      // 背景透明时，使用浅色图标
      return {
        backButtonVariant: 'glass',
        favoriteButtonStyle: {
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          border: '1px solid rgba(119, 222, 224, 0.3)',
          // border-primary-30
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 32px rgba(119, 222, 224, 0.15)' // shadow-glass
        },
        iconStyle: {
          filter: 'brightness(0) invert(1) opacity(0.9)'
        }
      };
    }
  };
  var iconStyle = getIconStyle();

  // 如果数据还在加载中，显示加载状态
  if (!formulaData) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_components_layout__WEBPACK_IMPORTED_MODULE_2__.AppContainer, {
      showTabBar: false,
      backgroundColor: "bg-bg-secondary",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.View, {
        className: "flex items-center justify-center h-screen",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.Text, {
          className: "text-neutral-60",
          children: "\u52A0\u8F7D\u4E2D..."
        })
      })
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_2__.AppContainer, {
    showTabBar: false,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.View, {
      className: "fixed top-0 left-0 right-0 bg-glass-bg z-50 transition-all duration-300",
      style: {
        paddingTop: statusBarHeight + 'px',
        height: totalHeight + 'px',
        opacity: navBarOpacity,
        backdropFilter: navBarOpacity > 0 ? 'blur(10px)' : 'none'
      },
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.View, {
        className: "flex items-center justify-between",
        style: {
          height: "".concat(navBarHeight, "px")
        },
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.View, {
          className: "flex items-center",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.BackButton, {
            className: "ml-4",
            variant: iconStyle.backButtonVariant,
            size: "md"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.View, {
            className: "flex items-center justify-center rounded-full w-8 h-8 ml-4 transition-all duration-300 cursor-pointer shadow-glass",
            style: iconStyle.favoriteButtonStyle,
            onClick: handleFavorite,
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.Image, {
              src: isFavorite ? _assets__WEBPACK_IMPORTED_MODULE_5__.starFilled : _assets__WEBPACK_IMPORTED_MODULE_5__.star,
              className: "w-5 h-5",
              style: isFavorite ? {} : iconStyle.iconStyle
            })
          })]
        }), navBarOpacity > 0.5 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.View, {
          className: "absolute left-1s2 transform -translate-x-1s2",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.Text, {
            className: "text-neutral text-lg font-bold truncate px-4",
            style: {
              opacity: navBarOpacity
            },
            children: formulaData.name
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.View, {
          className: "w-20"
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.ScrollView, {
      className: "h-screen bg-bg-primary",
      scrollY: true,
      onScroll: handleScroll,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.FormulaHeader, {
        name: formulaData.name,
        code: formulaData.code,
        description: "".concat(formulaData.nameEn || '', " \xB7 ").concat(formulaData.type),
        imageUrl: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/julia-zolotova-M_xIaxQE3Ms-unsplash.jpg",
        textGradient: "premium"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.View, {
        className: "flex justify-center -translate-y-16",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.Image, {
          src: _assets__WEBPACK_IMPORTED_MODULE_5__.triangle,
          className: "w-16 h-full",
          mode: "widthFix"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.View, {
        className: "bg-bg-primary -translate-y-20 rounded-t-3xl",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.View, {
          className: "mx-4 mb-8 pt-4",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.View, {
            className: "bg-gradient-to-br from-primary-10 via-accent-10 to-primary-20 rounded-2xl p-5 border border-primary-20 text-center shadow-glass",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.View, {
              className: "bg-gradient-primary mx-auto rounded-full px-4 py-2 mb-3 w-fit shadow-primary",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.Text, {
                className: "text-sm font-semibold text-white",
                children: ((_formulaData$userPers = formulaData.userPersona) === null || _formulaData$userPers === void 0 ? void 0 : _formulaData$userPers.title) || '经典型'
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.Text, {
              className: "text-neutral-80 leading-6 text-sm text-center",
              children: ((_formulaData$userPers2 = formulaData.userPersona) === null || _formulaData$userPers2 === void 0 ? void 0 : _formulaData$userPers2.description) || '追求品质与经典的香水爱好者，喜欢传统而优雅的香调。'
            })]
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.View, {
          className: "mb-4",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.FormulaComposition, {
            notes: formulaData.notes || {
              top: '',
              middle: '',
              base: ''
            }
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.View, {
          className: "relative",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_13__.View, {
            className: "absolute inset-0 bg-gradient-to-b from-primary-10 via-accent-10 to-primary-20"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.PurchaseSection, {
            price: (priceData === null || priceData === void 0 ? void 0 : priceData.amount) || 0,
            totalDuration: formulaData.lastingTime,
            remainingUses: formulaData.remainingUses,
            usageCount: formulaData.usageCount,
            onPurchase: handlePurchase,
            onUse: handleUse,
            onBuyBottle: handleBuyBottle
          })]
        })]
      })]
    })]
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


var config = {"navigationBarTitleText":"香氛详情","navigationBarBackgroundColor":"#161122","navigationBarTextStyle":"black","navigationStyle":"custom","backgroundColor":"#161122"};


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