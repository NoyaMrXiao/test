"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageA/my-orders/order-detail"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/my-orders/order-detail!./src/packageA/my-orders/order-detail.tsx":
/*!***************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/my-orders/order-detail!./src/packageA/my-orders/order-detail.tsx ***!
  \***************************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ OrderDetail; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/actions/api */ "./src/actions/api.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__);












function OrderDetail() {
  var _router$params, _order$shippingSteps;
  var router = (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.useRouter)();
  var orderId = ((_router$params = router.params) === null || _router$params === void 0 ? void 0 : _router$params.id) || '1';
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState, 2),
    order = _useState2[0],
    setOrder = _useState2[1];
  (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.useLoad)(function () {
    var fetchOrderDetail = /*#__PURE__*/function () {
      var _ref = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_8__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])().m(function _callee() {
        var _router$params2, res, _t;
        return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              _context.p = 0;
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showLoading({
                title: '加载中...',
                mask: true
              });
              _context.n = 1;
              return (0,_actions_api__WEBPACK_IMPORTED_MODULE_3__.request)({
                url: ((_router$params2 = router.params) === null || _router$params2 === void 0 ? void 0 : _router$params2.type) === 'experience' ? _data_route__WEBPACK_IMPORTED_MODULE_4__.routes.launched.getExperienceOrderDetail.path.replace(':id', orderId) : _data_route__WEBPACK_IMPORTED_MODULE_4__.routes.launched.getOrderDetail.path.replace(':id', orderId),
                isAuthRequired: true,
                options: {
                  method: 'GET'
                }
              });
            case 1:
              res = _context.v;
              console.log('res', res);
              if (res) {
                setOrder(res);
              }
              _context.n = 3;
              break;
            case 2:
              _context.p = 2;
              _t = _context.v;
              console.error('获取订单详情失败', _t);
            case 3:
              _context.p = 3;
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().hideLoading();
              return _context.f(3);
            case 4:
              return _context.a(2);
          }
        }, _callee, null, [[0, 2, 3, 4]]);
      }));
      return function fetchOrderDetail() {
        return _ref.apply(this, arguments);
      };
    }();
    fetchOrderDetail();
  });

  // 判断是否为购买订单
  var isPurchaseOrder = function isPurchaseOrder(order) {
    return order !== null && 'quantity' in order;
  };

  // 获取订单类型文本
  var getOrderTypeText = function getOrderTypeText(order) {
    if (!order) return '';
    return isPurchaseOrder(order) ? '香水购买' : '喷香体验';
  };

  // 获取状态文本
  var getStatusText = function getStatusText(status) {
    var statusMap = {
      // 体验订单状态
      pending: '待支付',
      confirmed: '已确认',
      inProgress: '进行中',
      completed: '已完成',
      cancelled: '已取消',
      // 购买订单状态
      paid: '已支付',
      processing: '处理中',
      shipped: '已发货',
      delivered: '已送达',
      refunded: '已退款'
    };
    return statusMap[status] || status;
  };

  // 格式化时间
  var formatTime = function formatTime(timeString) {
    try {
      var date = new Date(timeString);
      var year = date.getFullYear();
      var month = String(date.getMonth() + 1).padStart(2, '0');
      var day = String(date.getDate()).padStart(2, '0');
      var hours = String(date.getHours()).padStart(2, '0');
      var minutes = String(date.getMinutes()).padStart(2, '0');
      return "".concat(year, "-").concat(month, "-").concat(day, " ").concat(hours, ":").concat(minutes);
    } catch (error) {
      return timeString;
    }
  };

  // 格式化价格
  var formatPrice = function formatPrice(price) {
    return price.toString().includes('.') ? price.toFixed(2) : price.toString();
  };

  // 获取收货地址文本
  var getAddressText = function getAddressText(order) {
    if (!order || !isPurchaseOrder(order)) return '';
    var parts = [order.receiverName, order.receiverPhone, order.province, order.city, order.district, order.detailAddress, order.postalCode, order.addressTag].filter(Boolean);
    return parts.join(' ');
  };
  var getStatusColor = function getStatusColor(status) {
    switch (status) {
      case 'completed':
      case 'delivered':
        return 'text-green-600';
      case 'shipped':
        return 'text-blue-600';
      case 'pending':
      case 'confirmed':
      case 'paid':
        return 'text-orange-600';
      case 'cancelled':
      case 'refunded':
        return 'text-gray-500';
      case 'inProgress':
      case 'processing':
        return 'text-purple-600';
      default:
        return 'text-gray-600';
    }
  };
  var getStepStatus = function getStepStatus(status) {
    switch (status) {
      case 'completed':
        return 'bg-green-500';
      case 'current':
        return 'bg-blue-500';
      default:
        return 'bg-gray-300';
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components_layout__WEBPACK_IMPORTED_MODULE_2__.AppContainer, {
    showNavigation: true,
    navigationConfig: {
      title: '订单详情',
      showHomeAndBack: true,
      textColor: '#000000'
    },
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
      className: "",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
        className: "p-4",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
          className: "bg-bg-secondary rounded-xl p-4 border border-gray-200 shadow-sm",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
            className: "flex items-center justify-between mb-4",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
              className: "text-black text-lg font-bold",
              children: "\u8BA2\u5355\u4FE1\u606F"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
              className: "px-3 py-1 rounded-full text-xs font-medium ".concat(isPurchaseOrder(order) ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'),
              children: getOrderTypeText(order)
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
            className: "flex gap-4 mb-4 p-3 bg-gray-50 rounded-lg",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
              className: "w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Image, {
                src: (order === null || order === void 0 ? void 0 : order.imageUrl) || '',
                className: "w-full h-full object-cover",
                mode: "aspectFill",
                onError: function onError() {
                  console.log('香水图片加载失败');
                }
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
              className: "flex-1",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-black text-base font-bold mb-1",
                children: order === null || order === void 0 ? void 0 : order.perfumeName
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-gray-600 text-sm",
                children: order === null || order === void 0 ? void 0 : order.description
              })]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
            className: "space-y-3",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
              className: "flex justify-between",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-gray-500 text-sm",
                children: "\u8BA2\u5355\u7F16\u53F7"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-black text-sm",
                children: order === null || order === void 0 ? void 0 : order.orderNumber
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
              className: "flex justify-between",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-gray-500 text-sm",
                children: "\u521B\u5EFA\u65F6\u95F4"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-black text-sm",
                children: formatTime((order === null || order === void 0 ? void 0 : order.createTime) || '')
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
              className: "flex justify-between",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-gray-500 text-sm",
                children: "\u8BA2\u5355\u91D1\u989D"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-blue-600 text-sm font-bold",
                children: ["\xA5", formatPrice(((order === null || order === void 0 ? void 0 : order.price) || 0) / 100)]
              })]
            }), isPurchaseOrder(order) && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
              className: "flex justify-between",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-gray-500 text-sm",
                children: "\u8D2D\u4E70\u4FE1\u606F"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-black text-sm",
                children: [order.quantity, " \u74F6", order.volume ? " \xB7 ".concat(order.volume) : '']
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
              className: "flex justify-between items-center",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-gray-500 text-sm",
                children: "\u8BA2\u5355\u72B6\u6001"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-sm font-bold ".concat(getStatusColor((order === null || order === void 0 ? void 0 : order.status) || '')),
                children: getStatusText((order === null || order === void 0 ? void 0 : order.status) || '')
              })]
            }), isPurchaseOrder(order) && order.receiverName && order.receiverPhone && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
              className: "flex justify-between",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-gray-500 text-sm",
                children: "\u6536\u8D27\u4EBA"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-black text-sm",
                children: [order.receiverName, " \xB7 ", order.receiverPhone]
              })]
            }), isPurchaseOrder(order) && order.province && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
              className: "flex justify-between",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-gray-500 text-sm",
                children: "\u6536\u8D27\u5730\u5740"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-black text-sm text-right max-w-48",
                children: [order.province, order.city, order.district, order.detailAddress].filter(Boolean).join(' ')
              })]
            }), isPurchaseOrder(order) && order.trackingNumber && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
              className: "flex justify-between",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-gray-500 text-sm",
                children: "\u7269\u6D41\u5355\u53F7"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-black text-sm",
                children: order.trackingNumber
              })]
            })]
          })]
        })
      }), isPurchaseOrder(order) && (order === null || order === void 0 ? void 0 : order.status) === 'shipped' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
        className: "p-4",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
          className: "bg-bg-secondary rounded-xl p-4 border border-gray-200 shadow-sm",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
            className: "text-black text-lg font-bold mb-3",
            children: "\u7269\u6D41\u4FE1\u606F"
          }), order === null || order === void 0 || (_order$shippingSteps = order.shippingSteps) === null || _order$shippingSteps === void 0 ? void 0 : _order$shippingSteps.map(function (step, index) {
            return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
              className: "flex items-center gap-3 mb-3 lastcmb-0",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
                className: "w-3 h-3 rounded-full ".concat(getStepStatus(step.status))
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
                className: "flex-1",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                  className: "text-black text-sm font-medium",
                  children: step.step
                }), step.time && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                  className: "text-gray-500 text-xs",
                  children: step.time
                })]
              })]
            }, index);
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
        className: "p-4",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
          className: "bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100 shadow-sm",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
            className: "flex items-center gap-3 mb-3",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
              className: "w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-white text-sm",
                children: "\uD83D\uDCAC"
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
              className: "text-black text-base font-bold",
              children: "\u6709\u95EE\u9898\uFF1F\u8054\u7CFB\u5BA2\u670D"
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
            className: "text-gray-600 text-sm mb-4 leading-relaxed",
            children: "\u5982\u679C\u60A8\u5BF9\u8BA2\u5355\u6709\u4EFB\u4F55\u7591\u95EE\u6216\u9700\u8981\u5E2E\u52A9\uFF0C\u6211\u4EEC\u7684\u5BA2\u670D\u56E2\u961F\u968F\u65F6\u4E3A\u60A8\u670D\u52A1"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
            className: "flex gap-3",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components__WEBPACK_IMPORTED_MODULE_5__.Button, {
              className: "flex-1 h-10 bg-blue-600 text-white text-sm font-bold rounded-lg border-none hovercbg-blue-700 activecscale-95 transition-all duration-200",
              openType: "contact",
              children: "\u5728\u7EBF\u5BA2\u670D"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components__WEBPACK_IMPORTED_MODULE_5__.Button, {
              className: "flex-1 h-10 bg-gray-200 text-gray-800 text-sm font-bold rounded-lg border-none hovercbg-gray-300 activecscale-95 transition-all duration-200",
              onClick: function onClick() {
                _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
                  title: '客服电话：400-123-4567',
                  icon: 'none',
                  duration: 3000
                });
              },
              children: "\u7535\u8BDD\u5BA2\u670D"
            })]
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
        className: "h-20"
      })]
    })
  });
}

/***/ }),

/***/ "./src/packageA/my-orders/order-detail.tsx":
/*!*************************************************!*\
  !*** ./src/packageA/my-orders/order-detail.tsx ***!
  \*************************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_my_orders_order_detail_order_detail_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/my-orders/order-detail!./order-detail.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/my-orders/order-detail!./src/packageA/my-orders/order-detail.tsx");


var config = {};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_my_orders_order_detail_order_detail_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'packageA/my-orders/order-detail', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_my_orders_order_detail_order_detail_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/packageA/my-orders/order-detail.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=order-detail.js.map