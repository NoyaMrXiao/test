"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["sub-common/8791da068e92853704a0c7773d721450"],{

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
    customName = _ref.customName;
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
      resultData: resultData,
      customName: customName,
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
                    '--target-height': "".concat(resultData.warmth, "%"),
                    height: "".concat(resultData.warmth, "%")
                  }
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                  className: "absolute inset-0 bg-gradient-to-t from-transparent to-white opacity-20"
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                className: "text-xs text-gray-600 tracking-wide group-hover:text-orange-600 transition-colors duration-300",
                children: "\u6E29\u6696\u5EA6"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                className: "text-xs text-gray-400 mt-1 group-hover:text-orange-500 transition-colors duration-300",
                children: resultData.warmth
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
              className: "flex flex-col items-center group cursor-pointer transition-transform duration-300 hovercscale-110",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                className: "w-10 h-16 bg-gray-200 rounded-t-sm flex items-end justify-center mb-3 overflow-hidden relative",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                  className: "w-full bg-gradient-to-t from-purple-400 to-purple-300 rounded-t-sm transition-all duration-1000 ease-out animate-bar-fill-delay-1",
                  style: {
                    '--target-height': "".concat(resultData.mystery, "%"),
                    height: "".concat(resultData.mystery, "%")
                  }
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                  className: "absolute inset-0 bg-gradient-to-t from-transparent to-white opacity-20"
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                className: "text-xs text-gray-600 tracking-wide group-hoverctext-purple-600 transition-colors duration-300",
                children: "\u795E\u79D8\u611F"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                className: "text-xs text-gray-400 mt-1 group-hoverctext-purple-500 transition-colors duration-300",
                children: resultData.mystery
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
              className: "flex flex-col items-center group cursor-pointer transition-transform duration-300 hovercscale-110",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                className: "w-10 h-16 bg-gray-200 rounded-t-sm flex items-end justify-center mb-3 overflow-hidden relative",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                  className: "w-full bg-gradient-to-t from-green-400 to-green-300 rounded-t-sm transition-all duration-1000 ease-out animate-bar-fill-delay-2",
                  style: {
                    '--target-height': "".concat(resultData.vitality, "%"),
                    height: "".concat(resultData.vitality, "%")
                  }
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                  className: "absolute inset-0 bg-gradient-to-t from-transparent to-white opacity-20"
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                className: "text-xs text-gray-600 tracking-wide group-hoverctext-green-600 transition-colors duration-300",
                children: "\u6D3B\u529B\u503C"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                className: "text-xs text-gray-400 mt-1 group-hoverctext-green-500 transition-colors duration-300",
                children: resultData.vitality
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
              className: "flex flex-col items-center group cursor-pointer transition-transform duration-300 hovercscale-110",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                className: "w-10 h-16 bg-gray-200 rounded-t-sm flex items-end justify-center mb-3 overflow-hidden relative",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                  className: "w-full bg-gradient-to-t from-blue-400 to-blue-300 rounded-t-sm transition-all duration-1000 ease-out animate-bar-fill-delay-3",
                  style: {
                    '--target-height': "".concat(resultData.healing, "%"),
                    height: "".concat(resultData.healing, "%")
                  }
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
                  className: "absolute inset-0 bg-gradient-to-t from-transparent to-white opacity-20"
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                className: "text-xs text-gray-600 tracking-wide group-hoverctext-blue-600 transition-colors duration-300",
                children: "\u6CBB\u6108\u529B"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
                className: "text-xs text-gray-400 mt-1 group-hoverctext-blue-500 transition-colors duration-300",
                children: resultData.healing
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
              className: "text-sm block text-gray-600 leading-relaxed text-center animate-fade-in-delay-6",
              children: resultData.personality
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
              className: "text-xs text-gray-400 mt-4 text-center leading-relaxed animate-fade-in-delay-7",
              children: resultData.personalityDescription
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
            className: "w-2 h-2 border-t-2 border-r-2 border-gray-400 transform rotate-_45deg_"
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

/***/ })

}]);
//# sourceMappingURL=8791da068e92853704a0c7773d721450.js.map