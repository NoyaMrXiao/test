"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageA/order-confirm/index"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/order-confirm/index!./src/packageA/order-confirm/index.tsx":
/*!*********************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/order-confirm/index!./src/packageA/order-confirm/index.tsx ***!
  \*********************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ OrderConfirm; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var _assets_wechat_svg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/assets/wechat.svg */ "./src/assets/wechat.svg");
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/actions/api */ "./src/actions/api.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");
/* harmony import */ var _usehooks_usePageData__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/usehooks/usePageData */ "./src/usehooks/usePageData.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__);













function OrderConfirm() {
  var _router$params, _orderData$recipe2;
  var router = (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.useRouter)();
  var _usePageData = (0,_usehooks_usePageData__WEBPACK_IMPORTED_MODULE_7__.usePageData)({
      url: _data_route__WEBPACK_IMPORTED_MODULE_6__.routes.launched.getExperienceOrderDetail.path.replace(':id', (_router$params = router.params) === null || _router$params === void 0 ? void 0 : _router$params.orderId),
      method: _data_route__WEBPACK_IMPORTED_MODULE_6__.routes.launched.getExperienceOrderDetail.method
    }),
    orderData = _usePageData.data;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState2 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_9__["default"])(_useState, 2),
    payData = _useState2[0],
    setPayData = _useState2[1];
  console.log('orderData', orderData);
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(14 * 60 + 25),
    _useState4 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_9__["default"])(_useState3, 2),
    countdown = _useState4[0],
    setCountdown = _useState4[1]; // 14分25秒

  // 获取微信支付参数
  var getWechatPayParamsAndHandlePayment = /*#__PURE__*/function () {
    var _ref = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])().m(function _callee() {
      var _orderData$user, _orderData$recipe;
      var bodyData, res;
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            bodyData = {
              "orderId": orderData === null || orderData === void 0 ? void 0 : orderData.orderNumber,
              "body": orderData === null || orderData === void 0 ? void 0 : orderData.perfumeName,
              "totalFee": orderData === null || orderData === void 0 ? void 0 : orderData.price,
              "openid": orderData === null || orderData === void 0 || (_orderData$user = orderData.user) === null || _orderData$user === void 0 ? void 0 : _orderData$user.openID,
              "attach": {
                "userId": orderData === null || orderData === void 0 ? void 0 : orderData.userId,
                "orderType": "EXPERIENCE_SPRAY"
              },
              "product_id": orderData === null || orderData === void 0 || (_orderData$recipe = orderData.recipe) === null || _orderData$recipe === void 0 ? void 0 : _orderData$recipe.id
            };
            console.log('正在发送请求获取微信支付参数', bodyData);
            _context.n = 1;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_5__.request)({
              url: _data_route__WEBPACK_IMPORTED_MODULE_6__.routes.launched.wepay.path,
              options: {
                method: _data_route__WEBPACK_IMPORTED_MODULE_6__.routes.launched.wepay.method,
                data: bodyData
              }
            });
          case 1:
            res = _context.v;
            console.log('res', res);
            if (res) {
              setPayData(res);
              handlePayment(res);
            }
          case 2:
            return _context.a(2);
        }
      }, _callee);
    }));
    return function getWechatPayParamsAndHandlePayment() {
      return _ref.apply(this, arguments);
    };
  }();
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(function () {
    var fetchData = /*#__PURE__*/function () {
      var _ref2 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])().m(function _callee2() {
        return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              if (!orderData) {
                _context2.n = 1;
                break;
              }
              console.log('正在发送请求获取微信支付参数', orderData);
              _context2.n = 1;
              return getWechatPayParamsAndHandlePayment();
            case 1:
              return _context2.a(2);
          }
        }, _callee2);
      }));
      return function fetchData() {
        return _ref2.apply(this, arguments);
      };
    }();
    fetchData();
  }, [orderData]);

  // 格式化倒计时显示
  var formatCountdown = function formatCountdown(seconds) {
    var minutes = Math.floor(seconds / 60);
    var secs = seconds % 60;
    return "".concat(minutes.toString().padStart(2, '0'), ":").concat(secs.toString().padStart(2, '0'));
  };
  var handlePayment = /*#__PURE__*/function () {
    var _ref3 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])().m(function _callee3(payData) {
      var res;
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            _context3.n = 1;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().requestPayment({
              timeStamp: payData.timeStamp.toString(),
              nonceStr: payData.nonceStr,
              package: payData.package,
              paySign: payData.paySign,
              signType: payData.signType
            });
          case 1:
            res = _context3.v;
            console.log('res', res);
            if (res.errMsg === 'requestPayment:ok') {
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
                title: '支付成功',
                icon: 'success'
              });
              setTimeout(function () {
                var _router$params2;
                _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().navigateTo({
                  url: "/packageA/spray/index?recipeId=".concat((_router$params2 = router.params) === null || _router$params2 === void 0 ? void 0 : _router$params2.recipeId)
                });
              }, 1000);
            } else {
              console.log('支付失败');
            }
          case 2:
            return _context3.a(2);
        }
      }, _callee3);
    }));
    return function handlePayment(_x) {
      return _ref3.apply(this, arguments);
    };
  }();
  var navigationConfig = {
    title: '支付订单',
    showBack: true,
    backgroundColor: '#ffffff',
    textColor: 'text-black',
    onBack: function onBack() {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().navigateBack();
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_2__.AppContainer, {
    showNavigation: true,
    navigationConfig: navigationConfig,
    backgroundColor: "#f5f5f5",
    className: "flex relative bg-white flex-col h-screen",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
      className: "px-4 py-8 text-center",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
        className: "text-gray-500 text-sm mb-4",
        children: ["\u652F\u4ED8\u5269\u4F59\u65F6\u95F4 ", formatCountdown(countdown)]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
        className: "text-black block text-4xl font-light mb-4",
        children: ["\xA5", (orderData !== null && orderData !== void 0 && orderData.price ? (orderData === null || orderData === void 0 ? void 0 : orderData.price) / 100 : 0).toFixed(2)]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
        className: "text-gray-500 text-sm",
        children: ["DIODE\u9999\u6C1B\u5B9A\u5236\xB7", orderData === null || orderData === void 0 ? void 0 : orderData.perfumeName, "(", orderData === null || orderData === void 0 || (_orderData$recipe2 = orderData.recipe) === null || _orderData$recipe2 === void 0 ? void 0 : _orderData$recipe2.type, ")-", orderData === null || orderData === void 0 ? void 0 : orderData.orderNumber]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
      className: "h-4 bg-gray-50"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
      className: "bg-white mx-4 rounded-full",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
        className: "flex items-center justify-between px-4 py-4 border-b border-gray-100",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "flex items-center gap-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Image, {
            src: _assets_wechat_svg__WEBPACK_IMPORTED_MODULE_4__,
            className: "w-6 h-6"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
            className: "text-black text-base",
            children: "\u5FAE\u4FE1\u652F\u4ED8"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
            className: "text-white text-sm",
            children: "\u2713"
          })
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
      className: "absolute bottom-5 left-0 right-0",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
        className: "p-4 ",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
          size: "lg",
          variant: "primary",
          onClick: function onClick() {
            return handlePayment(payData);
          },
          children: "\u786E\u8BA4\u652F\u4ED8"
        })
      })
    })]
  });
}

/***/ }),

/***/ "./src/packageA/order-confirm/index.tsx":
/*!**********************************************!*\
  !*** ./src/packageA/order-confirm/index.tsx ***!
  \**********************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_order_confirm_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/order-confirm/index!./index.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/order-confirm/index!./src/packageA/order-confirm/index.tsx");


var config = {"navigationBarTitleText":"支付订单","navigationBarBackgroundColor":"#131118","navigationBarTextStyle":"black"};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_order_confirm_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'packageA/order-confirm/index', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_order_confirm_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/packageA/order-confirm/index.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=index.js.map