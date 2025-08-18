"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["pages/onboarding/index"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/onboarding/index!./src/pages/onboarding/index.tsx":
/*!*********************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/onboarding/index!./src/pages/onboarding/index.tsx ***!
  \*********************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ Onboarding; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var _hooks_useTypewriter__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../hooks/useTypewriter */ "./src/hooks/useTypewriter.ts");
/* harmony import */ var _data_imgUrl__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../data/imgUrl */ "./src/data/imgUrl.ts");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../assets */ "./src/assets/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__);









// 自定义动画样式

var customStyles = "\n  @keyframes fadeInUp {\n    from {\n      opacity: 0;\n      transform: translateY(20px);\n    }\n    to {\n      opacity: 1;\n      transform: translateY(0);\n    }\n  }\n  \n  @keyframes fadeInScale {\n    from {\n      opacity: 0;\n      transform: scale(0.8);\n    }\n    to {\n      opacity: 1;\n      transform: scale(1);\n    }\n  }\n  \n  @keyframes breathe {\n    0%, 100% {\n      transform: scale(1);\n    }\n    50% {\n      transform: scale(1.05);\n    }\n  }\n  \n  @keyframes float {\n    0%, 100% {\n      transform: translateY(0px);\n    }\n    50% {\n      transform: translateY(-10px);\n    }\n  }\n  \n  @keyframes pulse {\n    0%, 100% {\n      opacity: 0.6;\n    }\n    50% {\n      opacity: 1;\n    }\n  }\n  \n  .animate-fade-in-up {\n    animation: fadeInUp 0.8s ease-out forwards;\n  }\n  \n  .animate-fade-in-scale {\n    animation: fadeInScale 0.8s ease-out forwards;\n  }\n  \n  .animate-breathe {\n    animation: breathe 3s ease-in-out infinite;\n  }\n  \n  .animate-float {\n    animation: float 3s ease-in-out infinite;\n  }\n  \n  .animate-pulse {\n    animation: pulse 2s ease-in-out infinite;\n  }\n";
function Onboarding() {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState, 2),
    progress = _useState2[0],
    setProgress = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState3, 2),
    showContent = _useState4[0],
    setShowContent = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState5, 2),
    showGreeting = _useState6[0],
    setShowGreeting = _useState6[1];
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState8 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState7, 2),
    showLogo = _useState8[0],
    setShowLogo = _useState8[1];
  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState0 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState9, 2),
    showDecorations = _useState0[0],
    setShowDecorations = _useState0[1];
  var title = (0,_hooks_useTypewriter__WEBPACK_IMPORTED_MODULE_3__.useTypewriter)({
    texts: ['ODE AI 香氛师'],
    speed: 80,
    loop: false
  });
  (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.useLoad)(function () {
    console.log('引导页面加载');

    // 启动进度条动画
    var progressInterval = setInterval(function () {
      setProgress(function (prev) {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1.5; // 降低速度，让动画更平滑
      });
    }, 30);

    // 显示Logo动画
    setTimeout(function () {
      setShowLogo(true);
    }, 300);

    // 显示装饰元素
    setTimeout(function () {
      setShowDecorations(true);
    }, 600);

    // 显示内容动画
    setTimeout(function () {
      setShowContent(true);
    }, 800);

    // IP打招呼动画
    setTimeout(function () {
      setShowGreeting(true);
    }, 2000);

    // 4秒后跳转到AI对话页面，确保动画完整播放
    setTimeout(function () {
      (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.navigateTo)({
        url: '/pages/ai-chat/index'
      });
    }, 6000);
    return function () {
      clearInterval(progressInterval);
    };
  });
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_2__.AppContainer, {
    backgroundColor: "#ffffff",
    className: "relative overflow-hidden h-screen flex flex-col",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("style", {
      children: customStyles
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-blue-50 to-transparent"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "absolute top-16 right-12 w-20 h-20 bg-accent-blue-20 rounded-full transition-all duration-1200 ease-out ".concat(showDecorations ? 'opacity-60 scale-100' : 'opacity-0 scale-0'),
      style: {
        transitionDelay: '0.1s'
      },
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "w-full h-full rounded-full animate-pulse"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "absolute top-32 left-8 w-16 h-16 bg-accent-green-20 rounded-full transition-all duration-1200 ease-out ".concat(showDecorations ? 'opacity-50 scale-100' : 'opacity-0 scale-0'),
      style: {
        transitionDelay: '0.4s'
      },
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "w-full h-full rounded-full animate-float"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "absolute bottom-32 right-8 w-12 h-12 bg-accent-blue-30 rounded-full transition-all duration-1200 ease-out ".concat(showDecorations ? 'opacity-40 scale-100' : 'opacity-0 scale-0'),
      style: {
        transitionDelay: '0.7s'
      },
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "w-full h-full rounded-full animate-pulse"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "absolute top-48 right-1s4 w-8 h-8 bg-accent-green-30 rounded-full transition-all duration-1000 ease-out ".concat(showDecorations ? 'opacity-30 scale-100' : 'opacity-0 scale-0'),
      style: {
        transitionDelay: '0.9s'
      },
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "w-full h-full rounded-full animate-float"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "absolute bottom-48 left-1s4 w-6 h-6 bg-accent-blue-20 rounded-full transition-all duration-1000 ease-out ".concat(showDecorations ? 'opacity-25 scale-100' : 'opacity-0 scale-0'),
      style: {
        transitionDelay: '1.1s'
      },
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "w-full h-full rounded-full animate-pulse"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "absolute top-12 left-1s2 transform -translate-x-1s2 transition-all duration-1200 ease-out ".concat(showLogo ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-6 scale-95'),
      style: {
        transitionDelay: '0.2s'
      },
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "flex items-center justify-center",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Image, {
          src: _assets__WEBPACK_IMPORTED_MODULE_5__.logo,
          className: "w-16 h-12 object-contain opacity-80 drop-shadow-sm"
        })
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "flex-1 flex items-center justify-center px-8 min-h-screen",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "flex flex-col items-center justify-center text-center w-full max-w-sm mx-auto",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "transition-all duration-1200 ease-out ".concat(showContent ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-90'),
          style: {
            transitionDelay: '0.3s'
          },
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "relative",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "w-40 h-40 flex items-center justify-center mx-auto animate-breathe",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Image, {
                src: _data_imgUrl__WEBPACK_IMPORTED_MODULE_4__.imgUrl.xiangXiaoShi,
                className: "w-full h-full object-contain drop-shadow-2xl"
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "absolute -top-6 -right-6 transition-all duration-800 ease-out ".concat(showGreeting ? 'opacity-100 scale-100 translate-y-0 rotate-0' : 'opacity-0 scale-0 translate-y-4 rotate-12'),
              style: {
                transitionDelay: '0.5s'
              },
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                className: "relative",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                  className: "bg-accent-blue text-white px-4 py-3 rounded-2xl rounded-br-sm shadow-lg",
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                    className: "flex flex-col items-center",
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                      className: "text-xs font-medium text-white mb-1",
                      children: "\u6211\u662F\u9999\u5C0F\u5E08"
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                      className: "text-xs font-medium text-white",
                      children: "\u55E8\uFF01\uD83D\uDC4B"
                    })]
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                  className: "absolute bottom-0 right-2 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-accent-blue transform translate-y-1"
                })]
              })
            })]
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "flex flex-col items-center justify-center text-center w-full",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "mb-4 transition-all duration-1200 ease-out ".concat(showContent ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-90'),
            style: {
              transitionDelay: '0.4s'
            },
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
              className: "text-3xl font-bold text-bg-secondary tracking-wider",
              children: "\u7528\u5076\u7684"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "mb-4 transition-all duration-1000 ease-out ".concat(showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-0'),
            style: {
              transitionDelay: '0.7s'
            },
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "w-16 h-0d5 bg-gradient-to-r from-accent-blue via-accent-green to-accent-blue rounded-full mx-auto animate-pulse"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "mb-6 transition-all duration-1200 ease-out ".concat(showContent ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-90'),
            style: {
              transitionDelay: '0.9s'
            },
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
              className: "text-xl font-medium text-text-secondary leading-relaxed mb-2",
              children: "\u53D1\u73B0\u4F60\u7684"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
              className: "text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-green to-accent-blue tracking-wide",
              children: "\u4ECA\u65E5\u9999\u6C1B"
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "mb-8 transition-all duration-1200 ease-out ".concat(showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'),
            style: {
              transitionDelay: '1.2s'
            },
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
              className: "text-base block text-bg-secondary leading-relaxed text-center px-4 font-medium",
              children: "AI \u4E3A\u4F60\u7CBE\u5FC3\u63A8\u8350"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
              className: "text-sm text-text-secondary leading-relaxed text-center px-4 mt-2",
              children: "\u6BCF\u4E00\u5929\u90FD\u662F\u72EC\u7279\u7684\u9999\u6C14\u4E4B\u65C5"
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "flex items-center justify-center space-x-2 transition-all duration-1000 ease-out ".concat(showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-0'),
            style: {
              transitionDelay: '1.5s'
            },
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "w-2 h-2 bg-accent-blue rounded-full animate-bounce"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "w-2 h-2 bg-accent-green rounded-full animate-bounce",
              style: {
                animationDelay: '0.2s'
              }
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "w-2 h-2 bg-accent-blue rounded-full animate-bounce",
              style: {
                animationDelay: '0.4s'
              }
            })]
          })]
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-slate-100s50 to-transparent"
    })]
  });
}

/***/ }),

/***/ "./src/hooks/useTypewriter.ts":
/*!************************************!*\
  !*** ./src/hooks/useTypewriter.ts ***!
  \************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useTypewriter": function() { return /* binding */ useTypewriter; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);


function useTypewriter(_ref) {
  var texts = _ref.texts,
    _ref$speed = _ref.speed,
    speed = _ref$speed === void 0 ? 100 : _ref$speed,
    _ref$deleteSpeed = _ref.deleteSpeed,
    deleteSpeed = _ref$deleteSpeed === void 0 ? 50 : _ref$deleteSpeed,
    _ref$pauseTime = _ref.pauseTime,
    pauseTime = _ref$pauseTime === void 0 ? 2000 : _ref$pauseTime,
    _ref$loop = _ref.loop,
    loop = _ref$loop === void 0 ? true : _ref$loop;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(''),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(_useState, 2),
    currentText = _useState2[0],
    setCurrentText = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(_useState3, 2),
    currentIndex = _useState4[0],
    setCurrentIndex = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(_useState5, 2),
    currentCharIndex = _useState6[0],
    setCurrentCharIndex = _useState6[1];
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState8 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(_useState7, 2),
    isDeleting = _useState8[0],
    setIsDeleting = _useState8[1];
  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState0 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(_useState9, 2),
    isPaused = _useState0[0],
    setIsPaused = _useState0[1];
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    if (!texts.length) return;
    var timeout;
    var _typewriterEffect = function typewriterEffect() {
      var currentTextToShow = texts[currentIndex];
      if (!isDeleting && currentCharIndex <= currentTextToShow.length) {
        // 正在打字
        setCurrentText(currentTextToShow.substring(0, currentCharIndex));
        setCurrentCharIndex(function (prev) {
          return prev + 1;
        });
        if (currentCharIndex >= currentTextToShow.length) {
          // 打字完成，暂停
          setIsPaused(true);
          timeout = setTimeout(function () {
            setIsPaused(false);
            setIsDeleting(true);
          }, pauseTime);
          return;
        }
      } else if (isDeleting && currentCharIndex >= 0) {
        // 正在删除
        setCurrentText(currentTextToShow.substring(0, currentCharIndex));
        setCurrentCharIndex(function (prev) {
          return prev - 1;
        });
        if (currentCharIndex < 0) {
          // 删除完成，切换到下一个文本
          setIsDeleting(false);
          setCurrentIndex(function (prev) {
            return (prev + 1) % texts.length;
          });
          setCurrentCharIndex(0);
          if (!loop && currentIndex >= texts.length - 1) {
            return;
          }
          timeout = setTimeout(_typewriterEffect, 500);
          return;
        }
      }
      if (!isPaused) {
        var currentSpeed = isDeleting ? deleteSpeed : speed;
        timeout = setTimeout(_typewriterEffect, currentSpeed);
      }
    };
    timeout = setTimeout(_typewriterEffect, 1000);
    return function () {
      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [texts, currentIndex, currentCharIndex, isDeleting, isPaused, speed, deleteSpeed, pauseTime, loop]);
  return currentText;
}

/***/ }),

/***/ "./src/pages/onboarding/index.tsx":
/*!****************************************!*\
  !*** ./src/pages/onboarding/index.tsx ***!
  \****************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_onboarding_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/onboarding/index!./index.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/onboarding/index!./src/pages/onboarding/index.tsx");


var config = {"navigationBarTitleText":"欢迎来到ODE","navigationBarBackgroundColor":"#191122","navigationBarTextStyle":"white","navigationStyle":"custom","backgroundColor":"#191122","disableScroll":true};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_onboarding_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'pages/onboarding/index', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_onboarding_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/pages/onboarding/index.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=index.js.map