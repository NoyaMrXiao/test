"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["pages/index/index"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/index/index!./src/pages/index/index.tsx":
/*!***********************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/index/index!./src/pages/index/index.tsx ***!
  \***********************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ Index; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../actions/api */ "./src/actions/api.ts");
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../components */ "./src/components/index.ts");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var _usehooks_usePageData__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/usehooks/usePageData */ "./src/usehooks/usePageData.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__);













function Index() {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(''),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_9__["default"])(_useState, 2),
    inputValue = _useState2[0],
    setInputValue = _useState2[1];
  var _usePageData = (0,_usehooks_usePageData__WEBPACK_IMPORTED_MODULE_6__.usePageData)({
      url: _data_route__WEBPACK_IMPORTED_MODULE_7__.routes.launched.recommend.path,
      method: _data_route__WEBPACK_IMPORTED_MODULE_7__.routes.launched.recommend.method
    }),
    data = _usePageData.data,
    error = _usePageData.error;
  console.log('加载的数据', data);

  // 打字机效果的提示文本
  var placeholderTexts = ['告诉我您今天的心情...', '描述您喜欢的香调偏好...', '想要营造什么样的氛围？', '说说您的个性和喜好...', '您偏爱清新还是浓郁的香氛？', '分享一下您今天的状态...', '想要什么场景的香氛体验？'];

  // const placeholderText = useTypewriter({
  //   texts: placeholderTexts,
  //   speed: 40,
  //   deleteSpeed: 20,
  //   pauseTime: 1000,
  //   loop: true
  // })

  // useLoad(async () => {
  //   console.log('首页加载')

  //   // 📊 追踪页面访问
  //   try {
  //     await trackPageView('/pages/index/index', { user_name: userName })
  //   } catch (error) {
  //     console.error('页面访问追踪失败:', error)
  //   }

  //   // 🔍 打印当前会话信息（开发调试用）
  //   const sessionInfo = getCurrentSessionInfo()
  //   console.log('当前会话信息:', sessionInfo)

  //   request({
  //     url: '/wxApi/user/get_user_info',
  //     options: {
  //       method: 'GET',
  //       tracking: {
  //         page_name: 'index',
  //         event_type: '点击按钮',
  //       }
  //     },
  //     isAuthRequired: false,
  //   }).then(res => {
  //     console.log(res)
  //   })
  // })

  var handleInputChange = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (e) {
    setInputValue(e.detail.value);
  }, []);
  var handleInputConfirm = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])().m(function _callee() {
    var _t;
    return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          // 先提供震动反馈，无论是否有内容
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().vibrateShort();
          if (!inputValue.trim()) {
            _context.n = 5;
            break;
          }
          _context.p = 1;
          _context.n = 2;
          return (0,_actions_api__WEBPACK_IMPORTED_MODULE_2__.trackButtonClick)('ai_chat_input', '发送消息', '/pages/index/index', {
            input_value: inputValue.trim(),
            input_length: inputValue.trim().length
          });
        case 2:
          _context.n = 4;
          break;
        case 3:
          _context.p = 3;
          _t = _context.v;
          console.error('AI聊天输入追踪失败:', _t);
        case 4:
          _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().navigateTo({
            url: "/pages/ai-chat/index?message=".concat(encodeURIComponent(inputValue))
          });
        case 5:
          return _context.a(2);
      }
    }, _callee, null, [[1, 3]]);
  })), [inputValue]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_3__.AppContainer, {
    showTabBar: true,
    backgroundColor: "#f8f9fa",
    className: "h-screen bg-bg-primary flex flex-col",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
      className: "fixed top-0 left-0 right-0 h-32 bg-gradient-to-b from-emerald-50 to-transparent animate-fade-in",
      style: {
        animationDelay: '0.1s'
      }
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
      className: "fixed top-8 right-8 w-16 h-16 bg-emerald-100s30 rounded-full animate-pulse animate-fade-in-scale",
      style: {
        animationDelay: '0.8s'
      }
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
      className: "fixed top-16 left-8 w-12 h-12 bg-cyan-100s40 rounded-full animate-float animate-fade-in-scale",
      style: {
        animationDelay: '1s'
      }
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
      className: "flex flex-col justify-between h-full pt-20 relative",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
        className: "px-4 mt-auto pt-4 pb-6 animate-fade-in-up",
        style: {
          animationDelay: '0.2s'
        },
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "flex flex-row items-center justify-center gap-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            className: "h-64 flex items-center justify-center animate-fade-in-left",
            style: {
              animationDelay: '0.4s'
            },
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Image, {
              mode: "heightFix",
              src: _assets__WEBPACK_IMPORTED_MODULE_5__.ipIcon,
              className: "w-full h-full object-contain drop-shadow-xl animate-float"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            className: "flex gap-6 flex-col justify-between items-end animate-fade-in-right",
            style: {
              animationDelay: '0.6s'
            },
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "flex p-3 border bg-white rounded-2xl rounded-bl-none flex-col items-start justify-center animate-fade-in-scale",
              style: {
                animationDelay: '0.8s'
              },
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                className: "font-bold text-lg",
                children: ["\u665A\u4E0A\u597D\uFF0C", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                  onClick: function onClick() {
                    _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().vibrateShort();
                    (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.navigateTo)({
                      url: '/packageA/my/index'
                    });
                  },
                  className: "text-accent-blue activecopacity-70 transition-opacity duration-200",
                  children: "@DIODE"
                }), "\uFF01"]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                className: "text-sm text-gray-500",
                children: "\u6211\u662F\u65F6\u5149\uFF0C\u60A8\u7684\u4E13\u5C5E\u9999\u6C1B\u987E\u95EE"
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              onClick: function onClick() {
                _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().vibrateShort();
                (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.navigateTo)({
                  url: '/packageA/my/index'
                });
              },
              className: "w-12 h-12 bg-bg-secondary rounded-full flex items-center justify-center activecscale-95 transition-transform duration-200 animate-fade-in-scale",
              style: {
                animationDelay: '1s'
              },
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Image, {
                src: _assets__WEBPACK_IMPORTED_MODULE_5__.userIcon,
                className: "w-8 h-8"
              })
            })]
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "bg-white border border-black rounded-2xl shadow-lg overflow-hidden hovercshadow-xl transition-all duration-300 animate-fade-in-up",
          style: {
            animationDelay: '1.2s'
          },
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            className: "p-4 flex flex-row items-center gap-3",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Textarea, {
              value: inputValue,
              onInput: handleInputChange,
              onConfirm: handleInputConfirm,
              placeholder: placeholderTexts[0],
              placeholderClass: "text-slate-400",
              className: "flex-1 bg-transparent outline-none text-slate-800 text-base leading-relaxed resize-none",
              maxlength: 200,
              autoHeight: false,
              style: {
                height: '48px',
                lineHeight: '24px'
              },
              confirmType: "send"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "w-10 h-10 bg-accent-blue rounded-full flex items-center justify-center transition-all duration-200 activecscale-95 activecbg-blue-600 animate-fade-in-scale",
              onClick: handleInputConfirm,
              style: {
                animationDelay: '1.4s'
              },
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Image, {
                src: _assets__WEBPACK_IMPORTED_MODULE_5__.send,
                className: "w-8 h-8"
              })
            })]
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
        className: "min-h-0 mb-8 animate-fade-in-up",
        style: {
          animationDelay: '1.6s'
        },
        children: data && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_components__WEBPACK_IMPORTED_MODULE_4__.RecommendedFormulas, {
          data: data
        })
      })]
    })]
  });
}

/***/ }),

/***/ "./src/pages/index/index.tsx":
/*!***********************************!*\
  !*** ./src/pages/index/index.tsx ***!
  \***********************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_index_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/index/index!./index.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/index/index!./src/pages/index/index.tsx");


var config = {"navigationBarTitleText":"香氛","navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","navigationStyle":"custom","backgroundColor":"#ffffff","disableScroll":false};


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