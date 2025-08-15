"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageB/dev/index"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/dev/index!./src/packageB/dev/index.tsx":
/*!*************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/dev/index!./src/packageB/dev/index.tsx ***!
  \*************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ Dev; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components */ "./src/packageB/dev/components/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);





function Dev() {
  // 状态管理
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('test-entry'),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState, 2),
    currentStep = _useState2[0],
    setCurrentStep = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState4 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState3, 2),
    testData = _useState4[0],
    setTestData = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState6 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState5, 2),
    resultData = _useState6[0],
    setResultData = _useState6[1];
  var handleTestComplete = function handleTestComplete() {
    console.log('测试流程完成');
    // 这里可以添加完成后的逻辑，比如跳转到其他页面
  };
  var handleStepChange = function handleStepChange(step, data) {
    setCurrentStep(step);
    if (data) {
      if (step === 'test-chapters') {
        setTestData(data);
      } else if (step === 'result-display') {
        setResultData(data);
      }
    }
  };
  var renderCurrentStep = function renderCurrentStep() {
    switch (currentStep) {
      case 'scan-loading':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.ScanLoading, {
          onComplete: function onComplete() {
            return handleStepChange('test-entry');
          }
        });
      case 'test-entry':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.TestEntry, {
          onStart: function onStart() {
            return handleStepChange('test-chapters');
          }
        });
      case 'test-chapters':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.TestChapters, {
          testData: testData,
          onComplete: function onComplete(data) {
            return handleStepChange('result-loading', data);
          }
        });
      case 'result-loading':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.ResultLoading, {
          testData: testData,
          onComplete: function onComplete(data) {
            return handleStepChange('result-display', data);
          }
        });
      case 'result-display':
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.ResultDisplay, {
          resultData: resultData
          // onRestart={() => handleStepChange('scan-loading')}
          ,
          onComplete: handleTestComplete
        });
      default:
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.ScanLoading, {
          onComplete: function onComplete() {
            return handleStepChange('test-entry');
          }
        });
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
    className: "dev-page min-h-screen relative",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "min-h-screen bg-gradient-to-br from-purple-50 to-pink-50",
      children: renderCurrentStep()
    })
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/ResultDisplay.tsx":
/*!*******************************************************!*\
  !*** ./src/packageB/dev/components/ResultDisplay.tsx ***!
  \*******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ ResultDisplay; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);




function ResultDisplay(_ref) {
  var resultData = _ref.resultData,
    onComplete = _ref.onComplete;
  var _ref2 = resultData || {},
    formula = _ref2.formula;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState, 2),
    currentSlide = _useState2[0],
    setCurrentSlide = _useState2[1];
  var handleComplete = function handleComplete() {
    if (onComplete) {
      onComplete();
    }
  };
  var handleSlideChange = function handleSlideChange(e) {
    setCurrentSlide(e.detail.current);
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    className: "min-h-screen bg-gradient-to-b from-gray-50 to-white",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "py-20 px-6 flex flex-col items-center text-center bg-gradient-to-b from-white to-gray-50 rounded-b-3xl",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
        className: "text-5xl font-light text-gray-900 mb-6 tracking-wider",
        children: (formula === null || formula === void 0 ? void 0 : formula.name) || '破曉之森'
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "text-lg text-gray-600 max-w-md leading-relaxed",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          children: "\u4E13\u5C5E\u4E8E\u4F60\u7684\u9999\u6C34\u914D\u65B9"
        })
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "flex justify-center items-center py-4",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "flex space-x-2",
        children: [0, 1, 2].map(function (index) {
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "w-3 h-3 rounded-full transition-all duration-300 ".concat(currentSlide === index ? 'bg-purple-600' : 'bg-gray-300')
          }, index);
        })
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "flex-1 px-4",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Swiper, {
        className: "h-full",
        indicatorDots: false,
        autoplay: false,
        onChange: handleSlideChange,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.SwiperItem, {
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "py-8 px-6 bg-white rounded-2xl shadow-sm h-full",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "text-2xl text-gray-900 pb-3 mb-6 border-b border-gray-200 font-semibold",
              children: "\u4F60\u7684\u9999\u6C34\u7279\u8D28"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
              className: "space-y-6",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                className: "text-gray-700 leading-relaxed text-base",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                  children: "\u8FD9\u6B3E\u9999\u6C34\u5B8C\u7F8E\u5951\u5408\u4F60\u7684\u4E2A\u6027\uFF0C\u8BA9\u4F60\u5728\u4EBA\u7FA4\u4E2D\u8131\u9896\u800C\u51FA\u3002"
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                className: "bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl border-l-4 border-blue-300",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                  className: "text-gray-800 font-medium leading-relaxed text-base",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                    children: "\u5F53\u4F60\u4F7F\u7528\u8FD9\u6B3E\u9999\u6C34\u65F6\uFF0C\u4F60\u4F1A\u611F\u53D7\u5230\uFF1A"
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                    className: "mt-4 space-y-3",
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                      className: "text-blue-700 text-lg",
                      children: "\u2022 \u5185\u5FC3\u7684\u5E73\u9759\u4E0E\u5B89\u5B81"
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                      className: "text-blue-700 text-lg",
                      children: "\u2022 \u81EA\u4FE1\u4E0E\u4ECE\u5BB9\u7684\u6C14\u8D28"
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                      className: "text-blue-700 text-lg",
                      children: "\u2022 \u72EC\u7279\u7684\u4E2A\u4EBA\u9B45\u529B"
                    })]
                  })]
                })
              })]
            })]
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.SwiperItem, {
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "py-8 px-6 bg-white rounded-2xl shadow-sm h-full",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "text-2xl text-gray-900 pb-3 mb-6 border-b border-gray-200 font-semibold",
              children: "\u4F60\u7684\u4E13\u5C5E\u914D\u65B9"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
              className: "space-y-6",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                  className: "text-lg text-gray-800 font-semibold mb-4",
                  children: "\u9999\u8C03\u5C42\u7EA7"
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                  className: "space-y-4",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                    className: "bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border-l-4 border-green-400",
                    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                      className: "text-gray-700 leading-relaxed text-base",
                      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                        className: "text-gray-900 font-bold",
                        children: "\u524D\u8C03\uFF1A"
                      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                        children: " \u4F5B\u624B\u67D1\u3001\u67E0\u6AAC\u3001\u8584\u8377"
                      })]
                    })
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                    className: "bg-gradient-to-r from-pink-50 to-rose-50 p-4 rounded-xl border-l-4 border-pink-400",
                    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                      className: "text-gray-700 leading-relaxed text-base",
                      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                        className: "text-gray-900 font-bold",
                        children: "\u4E2D\u8C03\uFF1A"
                      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                        children: " \u73AB\u7470\u3001\u8309\u8389\u3001\u8336\u53F6"
                      })]
                    })
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                    className: "bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-xl border-l-4 border-amber-400",
                    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                      className: "text-gray-700 leading-relaxed text-base",
                      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                        className: "text-gray-900 font-bold",
                        children: "\u540E\u8C03\uFF1A"
                      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                        children: " \u6A80\u9999\u3001\u96EA\u677E\u3001\u9E9D\u9999"
                      })]
                    })
                  })]
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                className: "bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-xl border border-gray-200",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                  className: "text-lg text-gray-800 font-semibold mb-2",
                  children: "\u9999\u8C03\u7C7B\u578B"
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                  className: "text-gray-700 leading-relaxed text-base",
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                    children: "\u6728\u8D28\u82B1\u9999\u8C03\uFF0C\u6DE1\u9999\u7CBE (EDP)\uFF0C\u6301\u9999\u65F6\u95F4 5-6 \u5C0F\u65F6"
                  })
                })]
              })]
            })]
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.SwiperItem, {
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "py-8 px-6 bg-white rounded-2xl shadow-sm h-full",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
              className: "space-y-8",
              children: [(formula === null || formula === void 0 ? void 0 : formula.ingredients) && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                  className: "text-2xl text-gray-900 pb-3 mb-6 border-b border-gray-200 font-semibold",
                  children: "\u4F60\u7684\u914D\u65B9\u6210\u5206"
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                  className: "space-y-4",
                  children: formula.ingredients.map(function (ingredient, index) {
                    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                      className: "space-y-2",
                      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                        className: "flex justify-between items-center",
                        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                          className: "text-base font-semibold text-gray-800",
                          children: ingredient.name
                        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                          className: "text-base font-bold text-gray-900",
                          children: [ingredient.percentage, "%"]
                        })]
                      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                        className: "w-full bg-gray-100 rounded-full h-3 overflow-hidden",
                        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                          className: "h-full bg-gradient-to-r from-green-400 to-blue-500 rounded-full transition-all duration-700",
                          style: {
                            width: "".concat(ingredient.percentage, "%")
                          }
                        })
                      })]
                    }, index);
                  })
                })]
              }), (formula === null || formula === void 0 ? void 0 : formula.characteristics) && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                  className: "text-2xl text-gray-900 pb-3 mb-6 border-b border-gray-200 font-semibold",
                  children: "\u4F60\u7684\u9999\u6C34\u7279\u70B9"
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                  className: "flex flex-wrap gap-3",
                  children: formula.characteristics.map(function (_char, index) {
                    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                      className: "bg-gradient-to-r from-purple-50 to-indigo-50 px-4 py-2 rounded-full border border-purple-200",
                      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                        className: "text-sm font-medium text-purple-700",
                        children: _char
                      })
                    }, index);
                  })
                })]
              }), (formula === null || formula === void 0 ? void 0 : formula.recommendation) && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                  className: "text-2xl text-gray-900 pb-3 mb-6 border-b border-gray-200 font-semibold",
                  children: "\u4E3A\u4F60\u63A8\u8350\u7684\u4F7F\u7528\u65B9\u5F0F"
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                  className: "bg-gradient-to-r from-teal-50 to-cyan-50 p-4 rounded-xl border-l-4 border-teal-300",
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
                    className: "text-gray-700 leading-relaxed text-base",
                    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                      children: formula.recommendation
                    })
                  })
                })]
              })]
            })
          })
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "py-8 px-6",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
        className: "w-full py-5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl shadow-lg font-semibold tracking-wider text-lg",
        onClick: handleComplete,
        children: "\u7ACB\u5373\u62E5\u6709\u4F60\u7684\u4E13\u5C5E\u9999\u6C34"
      })
    })]
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/ResultLoading.tsx":
/*!*******************************************************!*\
  !*** ./src/packageB/dev/components/ResultLoading.tsx ***!
  \*******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ ResultLoading; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);




function ResultLoading(_ref) {
  var testData = _ref.testData,
    onComplete = _ref.onComplete;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState, 2),
    visibleSteps = _useState2[0],
    setVisibleSteps = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState4 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState3, 2),
    showPersonalInfo = _useState4[0],
    setShowPersonalInfo = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState6 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState5, 2),
    showMBTI = _useState6[0],
    setShowMBTI = _useState6[1];
  var analysisSteps = ['你停下脚步，气味在你身边停留。', '你触碰旧信，记忆从纸页升起。', '你会等人，也更容易让人想念。', '你不想听见什么，你只想「听见静」。', '你还愿意再读一遍，就像香气从未走远。'];
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    // 连贯的流程：个人信息 → 分析过程 → 结果展示
    var timeline = [{
      action: function action() {
        return setShowPersonalInfo(true);
      },
      delay: 300
    }, {
      action: function action() {
        return setVisibleSteps([0]);
      },
      delay: 1000
    }, {
      action: function action() {
        return setVisibleSteps([0, 1]);
      },
      delay: 2000
    }, {
      action: function action() {
        return setVisibleSteps([0, 1, 2]);
      },
      delay: 3000
    }, {
      action: function action() {
        return setVisibleSteps([0, 1, 2, 3]);
      },
      delay: 4000
    }, {
      action: function action() {
        return setVisibleSteps([0, 1, 2, 3, 4]);
      },
      delay: 5000
    }, {
      action: function action() {
        setShowMBTI(true);
      },
      delay: 6000
    },
    // 分析完成后直接显示结果
    {
      action: function action() {
        // 停留3秒后进入下一步
        var resultData = {
          formula: {
            name: '专属香氛配方',
            description: '基于您的测试结果，我们为您定制了这款专属香氛',
            ingredients: [{
              name: '玫瑰精油',
              percentage: 30
            }, {
              name: '茉莉精油',
              percentage: 25
            }, {
              name: '柑橘精油',
              percentage: 20
            }, {
              name: '檀香精油',
              percentage: 15
            }, {
              name: '麝香精油',
              percentage: 10
            }],
            characteristics: ['清新淡雅', '持久舒适', '适合日常使用'],
            recommendation: '这款配方特别适合您的个人偏好和使用场景'
          },
          testData: testData
        };
        onComplete(resultData);
      },
      delay: 9000
    }];

    // 执行连贯的时间轴
    timeline.forEach(function (_ref2) {
      var action = _ref2.action,
        delay = _ref2.delay;
      setTimeout(action, delay);
    });
    return function () {
      // 清理定时器
    };
  }, [testData, onComplete]);

  // 计算每句话的透明度和层次感
  var getStepOpacity = function getStepOpacity(stepIndex) {
    if (!visibleSteps.includes(stepIndex)) return 0;
    var stepOrder = visibleSteps.indexOf(stepIndex);
    var totalVisible = visibleSteps.length;

    // 营造层次感：越早出现的文字越淡，最新出现的文字最清晰
    if (stepOrder === totalVisible - 1) return 1; // 最新文字
    if (stepOrder === totalVisible - 2) return 0.7; // 第二新文字
    if (stepOrder === totalVisible - 3) return 0.5; // 第三新文字
    if (stepOrder === totalVisible - 4) return 0.4; // 第四新文字
    return 0.2; // 最早的文字
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    className: "flex min-h-screen items-center justify-center bg-white px-6 py-12",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "w-full max-w-md space-y-10",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "text-center space-y-4 transition-all duration-1000 ease-in-out ".concat(showPersonalInfo ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "block text-2xl font-light text-gray-900 tracking-wide",
          children: "@\u5F20\u4E09"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "block text-base text-gray-600 tracking-wide",
          children: "\u6B63\u5728\u63A8\u6F14\u4F60\u7684\u7ED3\u679C"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "space-y-3",
        children: analysisSteps.map(function (step, index) {
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "transition-all duration-800 ease-in-out ".concat(visibleSteps.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'),
            style: {
              opacity: getStepOpacity(index),
              transform: visibleSteps.includes(index) ? 'translateY(0)' : 'translateY(8px)'
            },
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "block text-center text-lg leading-relaxed tracking-wide text-gray-900",
              children: step
            })
          }, index);
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "text-center space-y-4 transition-all duration-1000 ease-in-out ".concat(showMBTI ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "block text-lg text-gray-800 tracking-wide",
          children: "\u6240\u4EE5"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "block text-lg text-gray-800 tracking-wide",
          children: "\u4F60\u7684\u4E2D\u56FD\u7248MBTI"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "block text-3xl font-light text-gray-900 tracking-wider",
          children: "\u662F"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "text-center transition-all duration-1000 ease-in-out ".concat(showMBTI ? 'opacity-0' : 'opacity-100'),
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "text-xs text-gray-400 tracking-wider",
          children: "\u63A2\u7D22\u4E2D..."
        })
      })]
    })
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/ScanLoading.tsx":
/*!*****************************************************!*\
  !*** ./src/packageB/dev/components/ScanLoading.tsx ***!
  \*****************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ ScanLoading; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);




function ScanLoading(_ref) {
  var _phases$currentPhase, _phases$currentPhase2, _phases$currentPhase3;
  var onComplete = _ref.onComplete;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState, 2),
    progress = _useState2[0],
    setProgress = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),
    _useState4 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState3, 2),
    currentPhase = _useState4[0],
    setCurrentPhase = _useState4[1];

  // 极简阶段配置
  var phases = [{
    duration: 2000,
    color: '#3b82f6'
  },
  // 蓝色
  {
    duration: 2000,
    color: '#10b981'
  },
  // 绿色
  {
    duration: 2000,
    color: '#f59e0b'
  },
  // 橙色
  {
    duration: 1000,
    color: '#8b5cf6'
  } // 紫色
  ];
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    var progressTimer;
    var _startPhase = function startPhase(phaseIndex) {
      if (phaseIndex >= phases.length) {
        setTimeout(function () {
          onComplete();
        }, 500);
        return;
      }
      setCurrentPhase(phaseIndex);

      // 阶段进度动画
      var phaseProgress = setInterval(function () {
        setProgress(function (prev) {
          var targetProgress = (phaseIndex + 1) / phases.length * 100;
          var increment = (targetProgress - prev) / 20;
          if (prev >= targetProgress) {
            clearInterval(phaseProgress);
            setTimeout(function () {
              return _startPhase(phaseIndex + 1);
            }, 200);
            return targetProgress;
          }
          return Math.min(prev + increment, targetProgress);
        });
      }, 100);
      progressTimer = phaseProgress;
    };

    // 开始第一个阶段
    _startPhase(0);
    return function () {
      clearInterval(progressTimer);
    };
  }, [onComplete]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    className: "min-h-screen bg-white flex items-center justify-center",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "w-32 space-y-8",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "relative w-32 h-32",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "absolute inset-0 border-2 border-gray-100 rounded-full"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "absolute inset-0 border-2 border-transparent rounded-full",
          style: {
            borderTopColor: (_phases$currentPhase = phases[currentPhase]) === null || _phases$currentPhase === void 0 ? void 0 : _phases$currentPhase.color,
            transform: "rotate(".concat(progress / 100 * 360 - 90, "deg)"),
            transition: 'transform 0.3s ease-out'
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "absolute inset-0 flex items-center justify-center",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "w-3 h-3 rounded-full",
            style: {
              backgroundColor: (_phases$currentPhase2 = phases[currentPhase]) === null || _phases$currentPhase2 === void 0 ? void 0 : _phases$currentPhase2.color
            }
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
        className: "w-full h-1 bg-gray-100 rounded-full overflow-hidden",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "h-full rounded-full transition-all duration-300 ease-out",
          style: {
            width: "".concat(progress, "%"),
            backgroundColor: (_phases$currentPhase3 = phases[currentPhase]) === null || _phases$currentPhase3 === void 0 ? void 0 : _phases$currentPhase3.color
          }
        })
      })]
    })
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/TestChapters.tsx":
/*!******************************************************!*\
  !*** ./src/packageB/dev/components/TestChapters.tsx ***!
  \******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ TestChapters; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _chapters_Chapter1__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./chapters/Chapter1 */ "./src/packageB/dev/components/chapters/Chapter1.tsx");
/* harmony import */ var _chapters_Chapter2__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./chapters/Chapter2 */ "./src/packageB/dev/components/chapters/Chapter2.tsx");
/* harmony import */ var _chapters_Chapter3__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./chapters/Chapter3 */ "./src/packageB/dev/components/chapters/Chapter3.tsx");
/* harmony import */ var _chapters_Chapter4__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./chapters/Chapter4 */ "./src/packageB/dev/components/chapters/Chapter4.tsx");
/* harmony import */ var _chapters_Chapter5__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./chapters/Chapter5 */ "./src/packageB/dev/components/chapters/Chapter5.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__);










function TestChapters(_ref) {
  var testData = _ref.testData,
    onComplete = _ref.onComplete;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(1),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState, 2),
    currentChapter = _useState2[0],
    setCurrentChapter = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(testData || {}),
    _useState4 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState3, 2),
    chapterData = _useState4[0],
    setChapterData = _useState4[1];
  // 动画相关状态
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState6 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState5, 2),
    isTransitioning = _useState6[0],
    setIsTransitioning = _useState6[1];
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('up'),
    _useState8 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState7, 2),
    transitionDirection = _useState8[0],
    setTransitionDirection = _useState8[1];
  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState0 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState9, 2),
    nextChapter = _useState0[0],
    setNextChapter = _useState0[1];
  var _useState1 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState10 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState1, 2),
    enterActive = _useState10[0],
    setEnterActive = _useState10[1];
  var chapterNames = ['个人偏好', '使用场景', '香调喜好', '强度偏好', '个性特征'];
  var startTransition = function startTransition(direction, target) {
    if (isTransitioning) return;
    setTransitionDirection(direction);
    setNextChapter(target);
    setIsTransitioning(true);
    // 下一帧启动进入动画
    setTimeout(function () {
      return setEnterActive(true);
    }, 20);
    // 动画结束后切换实际章节
    setTimeout(function () {
      setCurrentChapter(target);
      setIsTransitioning(false);
      setEnterActive(false);
      setNextChapter(null);
    }, 320);
  };
  var handleChapterComplete = function handleChapterComplete(chapterNumber, data) {
    var newData = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_8__["default"])({}, chapterData);
    newData["chapter".concat(chapterNumber)] = data;
    setChapterData(newData);
    if (chapterNumber < 5) {
      startTransition('up', chapterNumber + 1);
    } else {
      // 所有章节完成
      onComplete(newData);
    }
  };
  var handleChapterBack = function handleChapterBack() {
    if (currentChapter > 1 && !isTransitioning) {
      startTransition('down', currentChapter - 1);
    }
  };
  var renderChapterByIndex = function renderChapterByIndex(index) {
    var commonProps = {
      onComplete: function onComplete(data) {
        return handleChapterComplete(index, data);
      },
      onBack: index > 1 ? handleChapterBack : undefined,
      data: chapterData["chapter".concat(index)]
    };
    switch (index) {
      case 1:
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_chapters_Chapter1__WEBPACK_IMPORTED_MODULE_1__["default"], (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_8__["default"])({}, commonProps));
      case 2:
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_chapters_Chapter2__WEBPACK_IMPORTED_MODULE_2__["default"], (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_8__["default"])({}, commonProps));
      case 3:
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_chapters_Chapter3__WEBPACK_IMPORTED_MODULE_3__["default"], (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_8__["default"])({}, commonProps));
      case 4:
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_chapters_Chapter4__WEBPACK_IMPORTED_MODULE_4__["default"], (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_8__["default"])({}, commonProps));
      case 5:
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_chapters_Chapter5__WEBPACK_IMPORTED_MODULE_5__["default"], (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_8__["default"])({}, commonProps));
      default:
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_chapters_Chapter1__WEBPACK_IMPORTED_MODULE_1__["default"], (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_8__["default"])({}, commonProps));
    }
  };
  var renderPanelByIndex = function renderPanelByIndex(index) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
      className: "h-screen flex flex-col",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
        className: "bg-white shadow-sm px-6 py-4",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "max-w-md mx-auto space-y-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
            className: "w-full bg-gray-200 rounded-full h-2 overflow-hidden",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
              className: "h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500 ease-out rounded-full",
              style: {
                width: "".concat(index / 5 * 100, "%")
              }
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-center text-sm font-medium text-gray-600",
            children: [index, " / 5"]
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
        className: "bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-6",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "max-w-md mx-auto",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-center text-xl font-bold text-white",
            children: ["\u7B2C", index, "\u7AE0\uFF1A", chapterNames[index - 1]]
          })
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
        className: "flex-1 px-6 py-6",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "max-w-md mx-auto h-full",
          children: renderChapterByIndex(index)
        })
      })]
    });
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
    className: "relative h-screen overflow-hidden",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
      className: "h-screen w-full transition-transform duration-300 ease-out transform ".concat(isTransitioning ? transitionDirection === 'up' ? '-translate-y-full' : 'translate-y-full' : 'translate-y-0'),
      children: renderPanelByIndex(currentChapter)
    }), isTransitioning && nextChapter !== null && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
      className: "absolute inset-0 h-screen w-full transition-transform duration-300 ease-out transform ".concat(enterActive ? 'translate-y-0' : transitionDirection === 'up' ? 'translate-y-full' : '-translate-y-full'),
      children: renderPanelByIndex(nextChapter)
    })]
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/TestEntry.tsx":
/*!***************************************************!*\
  !*** ./src/packageB/dev/components/TestEntry.tsx ***!
  \***************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ TestEntry; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);





function TestEntry(_ref) {
  var onStart = _ref.onStart;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_3__["default"])(_useState, 2),
    isStarting = _useState2[0],
    setIsStarting = _useState2[1];
  var handleStart = function handleStart() {
    setIsStarting(true);
    setTimeout(function () {
      onStart();
    }, 300);
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
    className: "h-screen relative overflow-hidden",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "absolute inset-0",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-400 via-pink-400 to-rose-400 rounded-full blur-3xl opacity-30 animate-pulse"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "absolute top-1s4 right-0 w-80 h-80 bg-gradient-to-bl from-blue-400 via-cyan-400 to-teal-400 rounded-full blur-3xl opacity-30 animate-pulse",
        style: {
          animationDelay: '1s'
        }
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "absolute bottom-1s4 left-1s3 w-72 h-72 bg-gradient-to-tr from-yellow-400 via-orange-400 to-red-400 rounded-full blur-3xl opacity-30 animate-pulse",
        style: {
          animationDelay: '2s'
        }
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "relative z-10 flex-1 px-6 py-16",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "max-w-md mx-auto w-full",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "mb-16",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "block text-6xl font-black tracking-tighter text-gray-900 mb-2 transform -rotate-2",
            children: "\u5B9A\u5236"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "block text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-2 transform rotate-1",
            children: "\u6211\u7684\u4E13\u5C5E"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "block text-7xl font-black tracking-tighter text-gray-900 transform -rotate-1",
            children: "\u9999\u6C1B"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
          className: "block text-xl text-gray-600 mb-12 leading-relaxed transform rotate-1 font-medium",
          children: "AI \u5B9A\u5236\u4F60\u7684\u4E13\u5C5E\u9999\u6C34"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "space-y-4 mb-16",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
            className: "flex items-center space-x-3 bg-whites80 rounded-2xl px-6 py-4 border border-whites40  transform rotate-1",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
              className: "text-2xl",
              children: "\u26A1"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
              className: "text-lg font-semibold text-gray-800",
              children: "30s\u5FEB\u901F\u6D4B\u8BD5"
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
            className: "flex items-center space-x-3 bg-whites80 rounded-2xl px-6 py-4 border border-whites40  transform -rotate-1 ml-8",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
              className: "text-2xl",
              children: "\uD83C\uDFAF"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
              className: "text-lg font-semibold text-gray-800",
              children: "\u7EBF\u4E0B\u5FEB\u901F\u4F53\u9A8C\u55B7\u9999"
            })]
          })]
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "relative z-10 px-6 py-10 bg-whites60 backdrop-blur-md border-t border-whites30",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "max-w-md mx-auto w-full",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "relative",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
            className: "relative w-full h-16 rounded-3xl font-black text-xl tracking-wide transition-all duration-500 shadow-2xl transform hovercscale-105 activecscale-95 border-2 border-whites20 ".concat(isStarting ? 'bg-gray-300 text-gray-700 shadow-none border-gray-300' : 'bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white shadow-_0_10px_30px_rgbay168b85b247b0d3y_ hovercshadow-_0_15px_40px_rgbay168b85b247b0d5y_ hovercfrom-purple-500 hovercvia-pink-500 hovercto-rose-500 activecfrom-purple-700 activecvia-pink-700 activecto-rose-700'),
            onClick: handleStart,
            disabled: isStarting,
            children: isStarting ? '启动中…' : '🚀 开始定制'
          }), !isStarting && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
            className: "absolute -bottom-2 left-1s2 transform -translate-x-1s2 w-16 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse opacity-70"
          })]
        })
      })
    })]
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/chapters/Chapter1.tsx":
/*!***********************************************************!*\
  !*** ./src/packageB/dev/components/chapters/Chapter1.tsx ***!
  \***********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ Chapter1; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);





var question = {
  id: 1,
  title: '您更喜欢哪种类型的香氛？',
  options: ['清新淡雅', '浓郁持久', '甜美可爱', '成熟稳重']
};
function Chapter1(_ref) {
  var onComplete = _ref.onComplete,
    onBack = _ref.onBack,
    data = _ref.data;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(data || null),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState, 2),
    selectedAnswer = _useState2[0],
    setSelectedAnswer = _useState2[1];
  var handleAnswer = function handleAnswer(optionIndex) {
    setSelectedAnswer(optionIndex);
    // 直接完成章节
    onComplete((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_3__["default"])({}, question.id, optionIndex));
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
    className: "space-y-8",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "space-y-4",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
        className: "text-center text-sm font-medium text-purple-600 bg-purple-50 px-4 py-2 rounded-full inline-block mx-auto",
        children: "\u95EE\u9898 1 / 1"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
        className: "text-center text-xl font-bold text-gray-800 leading-relaxed",
        children: question.title
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "space-y-4",
      children: question.options.map(function (option, index) {
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
          className: "w-full p-4 rounded-2xl border-2 transition-all duration-300 text-left ".concat(selectedAnswer === index ? 'border-purple-500 bg-purple-50 shadow-lg' : 'border-gray-200 bg-white hovercborder-purple-300 hovercshadow-md'),
          onClick: function onClick() {
            return handleAnswer(index);
          },
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-lg font-medium ".concat(selectedAnswer === index ? 'text-purple-700' : 'text-gray-700'),
            children: option
          })
        }, index);
      })
    }), onBack && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "flex justify-center pt-4",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
        className: "px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hovercbg-gray-200 transition-colors",
        onClick: onBack,
        children: "\u8FD4\u56DE"
      })
    })]
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/chapters/Chapter2.tsx":
/*!***********************************************************!*\
  !*** ./src/packageB/dev/components/chapters/Chapter2.tsx ***!
  \***********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ Chapter2; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);





var question = {
  id: 1,
  title: '您最常使用香氛的场景是？',
  options: ['办公室工作', '约会社交', '运动健身', '居家休闲']
};
function Chapter2(_ref) {
  var onComplete = _ref.onComplete,
    onBack = _ref.onBack,
    data = _ref.data;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(data || null),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState, 2),
    selectedAnswer = _useState2[0],
    setSelectedAnswer = _useState2[1];
  var handleAnswer = function handleAnswer(optionIndex) {
    setSelectedAnswer(optionIndex);
    // 直接完成章节
    onComplete((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_3__["default"])({}, question.id, optionIndex));
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
    className: "space-y-8",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "space-y-4",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
        className: "text-center text-sm font-medium text-purple-600 bg-purple-50 px-4 py-2 rounded-full inline-block mx-auto",
        children: "\u95EE\u9898 1 / 1"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
        className: "text-center text-xl font-bold text-gray-800 leading-relaxed",
        children: question.title
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "space-y-4",
      children: question.options.map(function (option, index) {
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
          className: "w-full p-4 rounded-2xl border-2 transition-all duration-300 text-left ".concat(selectedAnswer === index ? 'border-purple-500 bg-purple-50 shadow-lg' : 'border-gray-200 bg-white hovercborder-purple-300 hovercshadow-md'),
          onClick: function onClick() {
            return handleAnswer(index);
          },
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-lg font-medium ".concat(selectedAnswer === index ? 'text-purple-700' : 'text-gray-700'),
            children: option
          })
        }, index);
      })
    }), onBack && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "flex justify-center pt-4",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
        className: "px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hovercbg-gray-200 transition-colors",
        onClick: onBack,
        children: "\u8FD4\u56DE"
      })
    })]
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/chapters/Chapter3.tsx":
/*!***********************************************************!*\
  !*** ./src/packageB/dev/components/chapters/Chapter3.tsx ***!
  \***********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ Chapter3; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);





var question = {
  id: 1,
  title: '您最喜欢哪种香调？',
  options: ['花香调', '果香调', '木质调', '海洋调']
};
function Chapter3(_ref) {
  var onComplete = _ref.onComplete,
    onBack = _ref.onBack,
    data = _ref.data;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(data || null),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState, 2),
    selectedAnswer = _useState2[0],
    setSelectedAnswer = _useState2[1];
  var handleAnswer = function handleAnswer(optionIndex) {
    setSelectedAnswer(optionIndex);
    // 直接完成章节
    onComplete((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_3__["default"])({}, question.id, optionIndex));
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
    className: "space-y-8",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "space-y-4",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
        className: "text-center text-sm font-medium text-purple-600 bg-purple-50 px-4 py-2 rounded-full inline-block mx-auto",
        children: "\u95EE\u9898 1 / 1"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
        className: "text-center text-xl font-bold text-gray-800 leading-relaxed",
        children: question.title
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "space-y-4",
      children: question.options.map(function (option, index) {
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
          className: "w-full p-4 rounded-2xl border-2 transition-all duration-300 text-left ".concat(selectedAnswer === index ? 'border-purple-500 bg-purple-50 shadow-lg' : 'border-gray-200 bg-white hovercborder-purple-300 hovercshadow-md'),
          onClick: function onClick() {
            return handleAnswer(index);
          },
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-lg font-medium ".concat(selectedAnswer === index ? 'text-purple-700' : 'text-gray-700'),
            children: option
          })
        }, index);
      })
    }), onBack && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "flex justify-center pt-4",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
        className: "px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hovercbg-gray-200 transition-colors",
        onClick: onBack,
        children: "\u8FD4\u56DE"
      })
    })]
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/chapters/Chapter4.tsx":
/*!***********************************************************!*\
  !*** ./src/packageB/dev/components/chapters/Chapter4.tsx ***!
  \***********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ Chapter4; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);





var question = {
  id: 1,
  title: '您希望香氛的强度如何？',
  options: ['清淡自然', '适中舒适', '明显持久', '浓郁强烈']
};
function Chapter4(_ref) {
  var onComplete = _ref.onComplete,
    onBack = _ref.onBack,
    data = _ref.data;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(data || null),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState, 2),
    selectedAnswer = _useState2[0],
    setSelectedAnswer = _useState2[1];
  var handleAnswer = function handleAnswer(optionIndex) {
    setSelectedAnswer(optionIndex);
    // 直接完成章节
    onComplete((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_3__["default"])({}, question.id, optionIndex));
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
    className: "space-y-8",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "space-y-4",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
        className: "text-center text-sm font-medium text-purple-600 bg-purple-50 px-4 py-2 rounded-full inline-block mx-auto",
        children: "\u95EE\u9898 1 / 1"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
        className: "text-center text-xl font-bold text-gray-800 leading-relaxed",
        children: question.title
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "space-y-4",
      children: question.options.map(function (option, index) {
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
          className: "w-full p-4 rounded-2xl border-2 transition-all duration-300 text-left ".concat(selectedAnswer === index ? 'border-purple-500 bg-purple-50 shadow-lg' : 'border-gray-200 bg-white hovercborder-purple-300 hovercshadow-md'),
          onClick: function onClick() {
            return handleAnswer(index);
          },
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-lg font-medium ".concat(selectedAnswer === index ? 'text-purple-700' : 'text-gray-700'),
            children: option
          })
        }, index);
      })
    }), onBack && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "flex justify-center pt-4",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
        className: "px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hovercbg-gray-200 transition-colors",
        onClick: onBack,
        children: "\u8FD4\u56DE"
      })
    })]
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/chapters/Chapter5.tsx":
/*!***********************************************************!*\
  !*** ./src/packageB/dev/components/chapters/Chapter5.tsx ***!
  \***********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ Chapter5; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);





var question = {
  id: 1,
  title: '您认为自己的性格更偏向？',
  options: ['内向安静', '外向活泼', '理性冷静', '感性浪漫']
};
function Chapter5(_ref) {
  var onComplete = _ref.onComplete,
    onBack = _ref.onBack,
    data = _ref.data;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(data || null),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_useState, 2),
    selectedAnswer = _useState2[0],
    setSelectedAnswer = _useState2[1];
  var handleAnswer = function handleAnswer(optionIndex) {
    setSelectedAnswer(optionIndex);
    // 直接完成章节
    onComplete((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_3__["default"])({}, question.id, optionIndex));
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
    className: "space-y-8",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "space-y-4",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
        className: "text-center text-sm font-medium text-purple-600 bg-purple-50 px-4 py-2 rounded-full inline-block mx-auto",
        children: "\u95EE\u9898 1 / 1"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
        className: "text-center text-xl font-bold text-gray-800 leading-relaxed",
        children: question.title
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "space-y-4",
      children: question.options.map(function (option, index) {
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
          className: "w-full p-4 rounded-2xl border-2 transition-all duration-300 text-left ".concat(selectedAnswer === index ? 'border-purple-500 bg-purple-50 shadow-lg' : 'border-gray-200 bg-white hovercborder-purple-300 hovercshadow-md'),
          onClick: function onClick() {
            return handleAnswer(index);
          },
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-lg font-medium ".concat(selectedAnswer === index ? 'text-purple-700' : 'text-gray-700'),
            children: option
          })
        }, index);
      })
    }), onBack && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "flex justify-center pt-4",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
        className: "px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hovercbg-gray-200 transition-colors",
        onClick: onBack,
        children: "\u8FD4\u56DE"
      })
    })]
  });
}

/***/ }),

/***/ "./src/packageB/dev/components/index.ts":
/*!**********************************************!*\
  !*** ./src/packageB/dev/components/index.ts ***!
  \**********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ResultDisplay": function() { return /* reexport safe */ _ResultDisplay__WEBPACK_IMPORTED_MODULE_4__["default"]; },
/* harmony export */   "ResultLoading": function() { return /* reexport safe */ _ResultLoading__WEBPACK_IMPORTED_MODULE_3__["default"]; },
/* harmony export */   "ScanLoading": function() { return /* reexport safe */ _ScanLoading__WEBPACK_IMPORTED_MODULE_0__["default"]; },
/* harmony export */   "TestChapters": function() { return /* reexport safe */ _TestChapters__WEBPACK_IMPORTED_MODULE_2__["default"]; },
/* harmony export */   "TestEntry": function() { return /* reexport safe */ _TestEntry__WEBPACK_IMPORTED_MODULE_1__["default"]; }
/* harmony export */ });
/* harmony import */ var _ScanLoading__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ScanLoading */ "./src/packageB/dev/components/ScanLoading.tsx");
/* harmony import */ var _TestEntry__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./TestEntry */ "./src/packageB/dev/components/TestEntry.tsx");
/* harmony import */ var _TestChapters__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./TestChapters */ "./src/packageB/dev/components/TestChapters.tsx");
/* harmony import */ var _ResultLoading__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./ResultLoading */ "./src/packageB/dev/components/ResultLoading.tsx");
/* harmony import */ var _ResultDisplay__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./ResultDisplay */ "./src/packageB/dev/components/ResultDisplay.tsx");
/* harmony import */ var _chapters_Chapter1__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./chapters/Chapter1 */ "./src/packageB/dev/components/chapters/Chapter1.tsx");
/* harmony import */ var _chapters_Chapter2__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./chapters/Chapter2 */ "./src/packageB/dev/components/chapters/Chapter2.tsx");
/* harmony import */ var _chapters_Chapter3__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./chapters/Chapter3 */ "./src/packageB/dev/components/chapters/Chapter3.tsx");
/* harmony import */ var _chapters_Chapter4__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./chapters/Chapter4 */ "./src/packageB/dev/components/chapters/Chapter4.tsx");
/* harmony import */ var _chapters_Chapter5__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./chapters/Chapter5 */ "./src/packageB/dev/components/chapters/Chapter5.tsx");






// 章节组件






// 类型导出

/***/ }),

/***/ "./src/packageB/dev/index.tsx":
/*!************************************!*\
  !*** ./src/packageB/dev/index.tsx ***!
  \************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_dev_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/dev/index!./index.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/dev/index!./src/packageB/dev/index.tsx");


var config = {};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_dev_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'packageB/dev/index', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_dev_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/packageB/dev/index.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=index.js.map