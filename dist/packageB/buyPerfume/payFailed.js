"use strict";require("../sub-vendors.js");
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageB/buyPerfume/payFailed"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/buyPerfume/payFailed!./src/packageB/buyPerfume/payFailed.tsx":
/*!***********************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/buyPerfume/payFailed!./src/packageB/buyPerfume/payFailed.tsx ***!
  \***********************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ PayFailedPage; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/actions/api */ "./src/actions/api.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__);










// 订单信息接口

function PayFailedPage() {
  var _router$params, _router$params2;
  var router = (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.useRouter)();
  var orderNumber = (_router$params = router.params) === null || _router$params === void 0 ? void 0 : _router$params.orderNumber;
  var errorMsg = ((_router$params2 = router.params) === null || _router$params2 === void 0 ? void 0 : _router$params2.errorMsg) || '支付失败';

  // 页面加载时的基本处理
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    // 记录支付失败信息，用于日志或分析
    if (orderNumber) {
      console.log('支付失败:', {
        orderNumber: orderNumber,
        errorMsg: errorMsg
      });
    }
  }, [orderNumber, errorMsg]);

  // 重新支付
  var handleRetryOrder = /*#__PURE__*/function () {
    var _ref = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_8__["default"])().m(function _callee() {
      var orderInfo, retryOrderInfo, encodedOrderInfo, _t;
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_8__["default"])().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (orderNumber) {
              _context.n = 1;
              break;
            }
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
              title: '订单号不存在',
              icon: 'none'
            });
            return _context.a(2);
          case 1:
            _context.p = 1;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showLoading({
              title: '获取订单信息中...'
            });

            // 调用接口获取订单基本信息
            _context.n = 2;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_4__.request)({
              url: _data_route__WEBPACK_IMPORTED_MODULE_5__.routes.launched.getOrderDetail.path.replace(':id', orderNumber),
              isAuthRequired: true,
              options: {
                method: _data_route__WEBPACK_IMPORTED_MODULE_5__.routes.launched.getOrderDetail.method
              }
            });
          case 2:
            orderInfo = _context.v;
            if (!orderInfo) {
              _context.n = 3;
              break;
            }
            // 构建重新下单所需的订单信息
            retryOrderInfo = {
              recipeId: orderInfo.recipeId,
              type: orderInfo.type || 'PURCHASE_PERFUME',
              perfumeName: orderInfo.perfumeName,
              price: orderInfo.price,
              imageUrl: orderInfo.imageUrl,
              description: orderInfo.description,
              quantity: orderInfo.quantity || 1,
              volume: orderInfo.volume,
              sizeId: orderInfo.sizeId,
              sizeType: orderInfo.sizeType,
              blessing: orderInfo.blessing || ''
            }; // 跳转到确认订单页面，通过URL参数传递订单信息
            encodedOrderInfo = encodeURIComponent(JSON.stringify(retryOrderInfo));
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().navigateTo({
              url: "/packageB/buyPerfume/confimeOrder?orderInfo=".concat(encodedOrderInfo)
            });
            _context.n = 4;
            break;
          case 3:
            throw new Error('获取订单信息失败');
          case 4:
            _context.n = 6;
            break;
          case 5:
            _context.p = 5;
            _t = _context.v;
            console.error('获取订单信息失败:', _t);

            // 显示错误提示，提供联系客服选项
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showModal({
              title: '获取订单信息失败',
              content: '无法获取订单信息，建议联系客服处理或重新下单',
              confirmText: '联系客服',
              cancelText: '返回首页',
              success: function success(res) {
                if (res.confirm) {
                  // 打开客服聊天
                  _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().openCustomerServiceChat({
                    extInfo: {
                      url: 'https://work.weixin.qq.com/kfid/kfc1b12e7fb6ffd5ee8'
                    },
                    corpId: 'ww2e4638e826d39495',
                    success: function success(res) {
                      console.log('客服聊天打开成功:', res);
                    },
                    fail: function fail(err) {
                      console.error('客服聊天打开失败:', err);
                      _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
                        title: '客服暂时不可用',
                        icon: 'none'
                      });
                    }
                  });
                } else {
                  _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().switchTab({
                    url: '/pages/index/index'
                  });
                }
              }
            });
          case 6:
            _context.p = 6;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().hideLoading();
            return _context.f(6);
          case 7:
            return _context.a(2);
        }
      }, _callee, null, [[1, 5, 6, 7]]);
    }));
    return function handleRetryOrder() {
      return _ref.apply(this, arguments);
    };
  }();

  // 返回首页
  var handleGoHome = function handleGoHome() {
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().switchTab({
      url: '/pages/index/index'
    });
  };

  // 查看订单
  var handleViewOrders = function handleViewOrders() {
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().switchTab({
      url: '/packageA/my-orders/index'
    });
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components_layout__WEBPACK_IMPORTED_MODULE_2__.AppContainer, {
    showNavigation: true,
    showTabBar: false,
    navigationConfig: {
      title: "支付失败",
      showBack: true
    },
    className: "h-screen bg-gray-50",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
      className: "flex flex-col px-4 py-6",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
        className: "flex flex-col items-center justify-center mb-8",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "relative mb-6",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
            className: "w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
              className: "w-10 h-10 bg-red-50 rounded-full flex items-center justify-center",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                className: "text-xl text-red-600 font-light",
                children: "\u2715"
              })
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
            className: "absolute inset-0 w-16 h-16 border border-red-100 rounded-full animate-pulse"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "text-center mb-1",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-xl font-light text-gray-900 tracking-wide",
            children: "\u652F\u4ED8\u5931\u8D25"
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
        className: "space-y-4 flex-1",
        children: [orderNumber && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "bg-white rounded-xl p-4 shadow-sm border border-gray-100",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
            className: "flex items-center justify-between mb-3",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
              className: "text-base font-light text-gray-900 tracking-wide",
              children: "\u8BA2\u5355\u4FE1\u606F"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
              className: "text-xs text-gray-400 font-light tracking-wider",
              children: ["#", orderNumber]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-xs text-gray-600 font-light leading-relaxed",
            children: "\u60A8\u53EF\u4EE5\u70B9\u51FB\u4E0B\u65B9\"\u91CD\u65B0\u652F\u4ED8\"\u6309\u94AE\uFF0C\u6211\u4EEC\u5C06\u4E3A\u60A8\u91CD\u65B0\u83B7\u53D6\u8BA2\u5355\u4FE1\u606F\u5E76\u5B8C\u6210\u652F\u4ED8\u3002"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "bg-red-50 rounded-xl p-4 border border-red-100",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
            className: "flex items-start",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
              className: "w-5 h-5 bg-red-100 rounded-full flex items-center justify-center mr-2 mt-0d5",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                className: "text-xs text-red-600",
                children: "\uD83D\uDCA1"
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
              className: "flex-1",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                className: "text-xs font-light text-red-900 mb-1 block",
                children: "\u5FEB\u901F\u89E3\u51B3"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                className: "text-xs text-red-700 font-light leading-relaxed tracking-wide",
                children: "\u7F51\u7EDC\u95EE\u9898\u6216\u4F59\u989D\u4E0D\u8DB3\u662F\u5E38\u89C1\u539F\u56E0\uFF0C\u5EFA\u8BAE\u68C0\u67E5\u7F51\u7EDC\u8FDE\u63A5\u548C\u5FAE\u4FE1\u652F\u4ED8\u4F59\u989D\u540E\u91CD\u65B0\u5C1D\u8BD5\u3002"
              })]
            })]
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "bg-white rounded-xl p-4 shadow-sm border border-gray-100",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
            className: "flex items-center justify-between",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
              className: "flex items-center flex-1",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                className: "w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center mr-2",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                  className: "text-xs text-gray-600",
                  children: "\uD83D\uDCAC"
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                  className: "text-xs font-light text-gray-900 block",
                  children: "\u8054\u7CFB\u5BA2\u670D"
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                  className: "text-xs text-gray-500 font-light",
                  children: "\u5982\u6709\u7591\u95EE\uFF0C\u8BF7\u8054\u7CFB\u5BA2\u670D"
                })]
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
              variant: "secondary",
              size: "sm",
              onClick: function onClick() {
                _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().openCustomerServiceChat({
                  extInfo: {
                    url: 'https://work.weixin.qq.com/kfid/kfc1b12e7fb6ffd5ee8'
                  },
                  corpId: 'ww2e4638e826d39495',
                  success: function success(res) {
                    console.log('客服聊天打开成功:', res);
                  },
                  fail: function fail(err) {
                    console.error('客服聊天打开失败:', err);
                    _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
                      title: '客服暂时不可用',
                      icon: 'none'
                    });
                  }
                });
              },
              className: "px-3 py-1d5 bg-gray-50 text-gray-700 border-gray-200 hovercbg-gray-100 rounded-lg text-xs font-light flex-shrink-0",
              children: "\u8054\u7CFB\u5BA2\u670D"
            })]
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
        className: "mt-6 space-y-2",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
          variant: "primary",
          className: "w-full mb-2 py-3 bg-red-600 hovercbg-red-700 text-white rounded-xl text-sm font-light tracking-wide shadow-sm",
          onClick: handleRetryOrder,
          children: "\u91CD\u65B0\u652F\u4ED8"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
          variant: "secondary",
          className: "w-full py-3 bg-white text-gray-700 border border-gray-200 hovercbg-gray-50 rounded-xl text-sm font-light tracking-wide",
          onClick: handleViewOrders,
          children: "\u67E5\u770B\u8BA2\u5355"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
          variant: "outline",
          className: "w-full py-3 border-gray-300 text-gray-600 hovercbg-gray-50 rounded-xl text-sm font-light tracking-wide",
          onClick: handleGoHome,
          children: "\u8FD4\u56DE\u9996\u9875"
        })]
      })]
    })
  });
}

/***/ }),

/***/ "./src/packageB/buyPerfume/payFailed.tsx":
/*!***********************************************!*\
  !*** ./src/packageB/buyPerfume/payFailed.tsx ***!
  \***********************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_buyPerfume_payFailed_payFailed_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/buyPerfume/payFailed!./payFailed.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/buyPerfume/payFailed!./src/packageB/buyPerfume/payFailed.tsx");


var config = {"navigationBarTitleText":"支付失败","navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","backgroundColor":"#fafafa","enablePullDownRefresh":false,"disableScroll":false};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_buyPerfume_payFailed_payFailed_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'packageB/buyPerfume/payFailed', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_buyPerfume_payFailed_payFailed_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/packageB/buyPerfume/payFailed.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=payFailed.js.map