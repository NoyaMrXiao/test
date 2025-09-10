"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["pages/index/index"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/index/index!./src/pages/index/index.tsx":
/*!***********************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/index/index!./src/pages/index/index.tsx ***!
  \***********************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _hooks_useSystemInfo__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../hooks/useSystemInfo */ "./src/hooks/useSystemInfo.ts");
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/actions/api */ "./src/actions/api.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__);










// 我的页面入口按钮

var MyPageButton = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.memo)(function () {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState, 2),
    isVisible = _useState2[0],
    setIsVisible = _useState2[1];
  var _useNavBarInfo = (0,_hooks_useSystemInfo__WEBPACK_IMPORTED_MODULE_5__.useNavBarInfo)(),
    navBarHeight = _useNavBarInfo.navBarHeight;
  var safeTopDistance = navBarHeight + 10; // 导航栏 + 额外间距

  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    var timer = setTimeout(function () {
      setIsVisible(true);
    }, 300); // 延迟300ms开始动画

    return function () {
      return clearTimeout(timer);
    };
  }, []);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
    className: "absolute left-6 z-30 transition-all duration-1000 ".concat(isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'),
    style: {
      top: "".concat(safeTopDistance, "px")
    },
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
      className: "w-10 h-10 bg-whites20 backdrop-blur-sm rounded-full flex items-center justify-center border border-whites30 hovercbg-whites30 transition-all duration-300",
      onClick: function onClick() {
        _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().vibrateShort();
        _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().navigateTo({
          url: '/packageA/my/index'
        });
      },
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Image, {
        src: _assets__WEBPACK_IMPORTED_MODULE_2__.profile,
        className: "w-6 h-6",
        style: {
          filter: 'brightness(0) invert(1)' // 将图标变为白色
        }
      })
    })
  });
});

// 推荐商品入口按钮
var ProductsButton = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.memo)(function () {
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState3, 2),
    isVisible = _useState4[0],
    setIsVisible = _useState4[1];
  var _useNavBarInfo2 = (0,_hooks_useSystemInfo__WEBPACK_IMPORTED_MODULE_5__.useNavBarInfo)(),
    navBarHeight = _useNavBarInfo2.navBarHeight;
  var safeTopDistance = navBarHeight + 10; // 导航栏 + 额外间距

  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    var timer = setTimeout(function () {
      setIsVisible(true);
    }, 400); // 延迟400ms开始动画，比我的页面按钮稍晚

    return function () {
      return clearTimeout(timer);
    };
  }, []);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
    className: "absolute right-6 z-30 transition-all duration-1000 ".concat(isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'),
    style: {
      top: "".concat(safeTopDistance, "px")
    },
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
      className: "w-10 h-10 bg-whites20 backdrop-blur-sm rounded-full flex items-center justify-center border border-whites30 hovercbg-whites30 transition-all duration-300",
      onClick: function onClick() {
        _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().vibrateShort();
        (0,_actions_api__WEBPACK_IMPORTED_MODULE_6__.trackEvent)('点击推荐商品入口', {
          pagePath: '/pages/index/index',
          eventProperties: {
            entry_method: 'top_button'
          }
        });
        _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().navigateTo({
          url: '/pages/products/index'
        });
      },
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
        className: "text-white text-sm font-bold",
        children: "\u9999"
      })
    })
  });
});

// 使用memo优化组件渲染
var BrandLogo = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.memo)(function () {
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState5, 2),
    isVisible = _useState6[0],
    setIsVisible = _useState6[1];
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    var timer = setTimeout(function () {
      setIsVisible(true);
    }, 200); // 延迟200ms开始动画

    return function () {
      return clearTimeout(timer);
    };
  }, []);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
    className: "flex flex-col items-center justify-center mb-32 transition-all duration-1000 ".concat(isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Image, {
      src: _assets__WEBPACK_IMPORTED_MODULE_2__.logo,
      className: "w-20 h-20 object-contain transition-all duration-1000 ".concat(isVisible ? 'scale-100 rotate-0' : 'scale-75 rotate-12'),
      style: {
        filter: 'brightness(0) invert(1)' // 将logo变为白色
      }
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
      className: "text-lg text-white font-medium mt-3 transition-all duration-1000 ".concat(isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'),
      children: "ODE"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
      className: "text-sm text-whites80 mt-1 transition-all duration-1000 ".concat(isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'),
      children: "AI\u4E2A\u6027\u5316\u9999\u6C34\u5B9A\u5236"
    })]
  });
});
var CoreValue = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.memo)(function () {
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState8 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState7, 2),
    isVisible = _useState8[0],
    setIsVisible = _useState8[1];
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    var timer = setTimeout(function () {
      setIsVisible(true);
    }, 500); // 延迟500ms开始动画

    return function () {
      return clearTimeout(timer);
    };
  }, []);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
    className: "flex-1 flex flex-col justify-center items-center transition-all duration-1000 ".concat(isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
      className: "text-2xl font-bold text-white mb-4 text-center transition-all duration-1000 ".concat(isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'),
      children: "AI\u7CBE\u51C6\u5339\u914D \xB7 \u7ACB\u5373\u55B7\u9999\u4F53\u9A8C"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
      className: "text-whites90 text-center text-base leading-relaxed mb-8 px-4 transition-all duration-1000 ".concat(isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'),
      children: ["\u667A\u80FD\u7B97\u6CD5\u5206\u6790\u559C\u597D\uFF0C", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
        className: "font-semibold",
        children: "2\u5206\u949F"
      }), "\u751F\u6210\u4E13\u5C5E\u914D\u65B9"]
    })]
  });
});
var BottomSection = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.memo)(function (_ref) {
  var onStartTest = _ref.onStartTest;
  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState0 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState9, 2),
    isPressed = _useState0[0],
    setIsPressed = _useState0[1];
  var _useState1 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState10 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState1, 2),
    isProductsPressed = _useState10[0],
    setIsProductsPressed = _useState10[1];
  var _useState11 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState12 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState11, 2),
    isVisible = _useState12[0],
    setIsVisible = _useState12[1];

  // 页面载入时触发动画
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    var timer = setTimeout(function () {
      setIsVisible(true);
    }, 800); // 延迟800ms开始动画

    return function () {
      return clearTimeout(timer);
    };
  }, []);
  var handlePressIn = function handlePressIn() {
    setIsPressed(true);
  };
  var handlePressOut = function handlePressOut() {
    setIsPressed(false);
  };
  var handleProductsPressIn = function handleProductsPressIn() {
    setIsProductsPressed(true);
  };
  var handleProductsPressOut = function handleProductsPressOut() {
    setIsProductsPressed(false);
  };
  var handleClick = function handleClick() {
    // 添加点击反馈
    setIsPressed(true);
    setTimeout(function () {
      setIsPressed(false);
      onStartTest();
    }, 150);
  };
  var handleProductsClick = function handleProductsClick() {
    // 添加点击反馈
    setIsProductsPressed(true);
    setTimeout(function () {
      setIsProductsPressed(false);
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().vibrateShort();
      (0,_actions_api__WEBPACK_IMPORTED_MODULE_6__.trackEvent)('点击推荐商品入口', {
        pagePath: '/pages/index/index',
        eventProperties: {
          entry_method: 'bottom_button'
        }
      });
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().navigateTo({
        url: '/pages/products/index'
      });
    }, 150);
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
    className: "flex mt-10 flex-col items-center",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
      className: "pb-12 w-full flex justify-center gap-4 relative transition-all duration-1000 ".concat(isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
        variant: "secondary",
        className: "w-32 h-12 shadow-lg flex items-center justify-center relative z-10 transition-all duration-500 ".concat(isProductsPressed ? 'scale-95 shadow-xl' : 'scale-100 hovercscale-105'),
        onClick: handleProductsClick,
        onTouchStart: handleProductsPressIn,
        onTouchEnd: handleProductsPressOut,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
          className: "text-white text-base font-bold text-center transition-all duration-200 ".concat(isProductsPressed ? 'scale-95' : 'scale-100'),
          children: "\u63A8\u8350\u5546\u54C1"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
        variant: "primary",
        className: "w-32 h-12 shadow-lg flex items-center justify-center relative z-10 transition-all duration-500 ".concat(isPressed ? 'scale-95 shadow-xl' : 'scale-100 hovercscale-105'),
        onClick: handleClick,
        onTouchStart: handlePressIn,
        onTouchEnd: handlePressOut,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
          className: "text-white text-base font-bold text-center transition-all duration-200 ".concat(isPressed ? 'scale-95' : 'scale-100'),
          children: "\u5F00\u59CB\u5B9A\u5236"
        })
      }), isProductsPressed && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
        className: "absolute left-0 top-0 w-32 h-12 flex items-center justify-center pointer-events-none",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "w-32 h-12 bg-whites20 animate-ping"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "absolute w-40 h-16 bg-whites10 animate-ping",
          style: {
            animationDelay: '0.2s'
          }
        })]
      }), isPressed && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
        className: "absolute right-0 top-0 w-32 h-12 flex items-center justify-center pointer-events-none",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "w-32 h-12 bg-whites20 animate-ping"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "absolute w-40 h-16 bg-whites10 animate-ping",
          style: {
            animationDelay: '0.2s'
          }
        })]
      })]
    })
  });
});
var Index = function Index() {
  var _useNavBarInfo3 = (0,_hooks_useSystemInfo__WEBPACK_IMPORTED_MODULE_5__.useNavBarInfo)(),
    statusBarHeight = _useNavBarInfo3.statusBarHeight,
    navBarHeight = _useNavBarInfo3.navBarHeight;
  var safeTopDistance = statusBarHeight + navBarHeight + 20;
  var _useState13 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState14 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState13, 2),
    imageLoaded = _useState14[0],
    setImageLoaded = _useState14[1];
  var _useState15 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState16 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState15, 2),
    imageError = _useState16[0],
    setImageError = _useState16[1];
  (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_4__.useShareAppMessage)(function () {
    return {
      title: 'ODE - AI个性化香水定制',
      path: '/pages/index/index',
      imageUrl: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/%E5%88%86%E4%BA%AB%E5%B0%81%E9%9D%A2/%E6%88%AA%E5%B1%8F2025-08-19%2011.51.06.png'
    };
  });
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    (0,_actions_api__WEBPACK_IMPORTED_MODULE_6__.trackEvent)('进入到首页');
  }, []);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_1__.AppContainer, {
    showTabBar: true,
    className: "h-screen flex flex-col",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Image, {
      src: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/images/22.gif",
      className: "w-full h-full object-cover absolute top-0 left-0 z-0 transition-opacity duration-500 ".concat(imageLoaded ? 'opacity-100' : 'opacity-0'),
      mode: "aspectFill",
      onLoad: function onLoad() {
        return setImageLoaded(true);
      },
      onError: function onError() {
        return setImageError(true);
      },
      lazyLoad: true,
      showMenuByLongpress: false
    }), !imageLoaded && !imageError && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
      className: "w-full h-full absolute top-0 left-0 z-0",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Image, {
        src: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/images/221.png",
        className: "w-full h-full object-cover",
        mode: "aspectFill"
      })
    }), imageError && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
      className: "w-full h-full absolute top-0 left-0 z-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
      className: "absolute top-0 left-0 w-full h-full bg-blacks10 z-0"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(MyPageButton, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(ProductsButton, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
      className: "flex-1 flex justify-between flex-col px-6 relative z-20",
      style: {
        paddingTop: "".concat(safeTopDistance, "px"),
        paddingBottom: '32px'
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(BrandLogo, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(CoreValue, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(BottomSection, {
        onStartTest: function onStartTest() {
          (0,_actions_api__WEBPACK_IMPORTED_MODULE_6__.trackEvent)('点击开始定制', {
            pagePath: '/pages/index/index',
            eventProperties: {
              entry_method: 'direct'
            }
          });
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().navigateTo({
            url: '/pages/dev/index'
          });
        }
      })]
    })]
  });
};
/* harmony default export */ __webpack_exports__["default"] = (/*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.memo)(Index));

/***/ }),

/***/ "./src/pages/index/index.tsx":
/*!***********************************!*\
  !*** ./src/pages/index/index.tsx ***!
  \***********************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_index_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/index/index!./index.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/index/index!./src/pages/index/index.tsx");


var config = {"navigationBarTitleText":"香氛","navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","navigationStyle":"custom","backgroundColor":"#ffffff","disableScroll":true,"enableShareTimeline":true,"enableShareAppMessage":true};
_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_index_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"].enableShareTimeline = true
_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_index_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"].enableShareAppMessage = true
var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_index_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'pages/index/index', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_index_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/pages/index/index.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=index.js.map