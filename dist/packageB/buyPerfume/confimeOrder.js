"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageB/buyPerfume/confimeOrder"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/buyPerfume/confimeOrder!./src/packageB/buyPerfume/confimeOrder.tsx":
/*!*****************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/buyPerfume/confimeOrder!./src/packageB/buyPerfume/confimeOrder.tsx ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ ConfimeOrder; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var _usehooks__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/usehooks */ "./src/usehooks/index.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/actions/api */ "./src/actions/api.ts");
/* harmony import */ var _components_ui_AddressSelectModal__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/components/ui/AddressSelectModal */ "./src/components/ui/AddressSelectModal.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__);













// 订单信息接口

function ConfimeOrder() {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_9__["default"])(_useState, 2),
    selectedAddress = _useState2[0],
    setSelectedAddress = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(''),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_9__["default"])(_useState3, 2),
    remark = _useState4[0],
    setRemark = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_9__["default"])(_useState5, 2),
    isProcessing = _useState6[0],
    setIsProcessing = _useState6[1];
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState8 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_9__["default"])(_useState7, 2),
    orderInfo = _useState8[0],
    setOrderInfo = _useState8[1];
  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(1),
    _useState0 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_9__["default"])(_useState9, 2),
    quantity = _useState0[0],
    setQuantity = _useState0[1];
  var _useState1 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState10 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_9__["default"])(_useState1, 2),
    showAddressModal = _useState10[0],
    setShowAddressModal = _useState10[1];

  // 获取用户地址列表
  var _usePageData = (0,_usehooks__WEBPACK_IMPORTED_MODULE_4__.usePageData)({
      url: _data_route__WEBPACK_IMPORTED_MODULE_5__.routes.launched.getAddressList.path,
      method: _data_route__WEBPACK_IMPORTED_MODULE_5__.routes.launched.getAddressList.method,
      pageName: 'UserAddresses'
    }),
    addressList = _usePageData.data;

  // 页面加载时获取订单信息
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(function () {
    var storedOrderInfo = _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().getStorageSync('currentOrderInfo');
    if (storedOrderInfo) {
      setOrderInfo(storedOrderInfo);
      if (storedOrderInfo.quantity && storedOrderInfo.quantity > 0) {
        setQuantity(storedOrderInfo.quantity);
      }
    } else {
      // 如果没有订单信息，返回上一页
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().showToast({
        title: '订单信息丢失',
        icon: 'none'
      });
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().navigateBack();
    }
  }, []);

  // 处理地址列表，设置默认地址
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(function () {
    if (addressList && addressList.length > 0) {
      // 优先选择默认地址
      var defaultAddress = addressList.find(function (addr) {
        return addr.isDefault;
      });
      if (defaultAddress) {
        setSelectedAddress(defaultAddress);
      } else {
        // 如果没有默认地址，选择第一个地址
        setSelectedAddress(addressList[0]);
      }
    }
  }, [addressList]);

  // 选择地址
  var selectAddress = function selectAddress() {
    setShowAddressModal(true);
  };

  // 管理地址
  var manageAddress = function manageAddress() {
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().navigateTo({
      url: '/packageB/address/addressList'
    });
  };

  // 添加地址
  var addAddress = function addAddress() {
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().navigateTo({
      url: '/packageB/address/addAddress'
    });
  };

  // 处理地址选择
  var handleAddressSelect = function handleAddressSelect(address) {
    setSelectedAddress(address);
    setShowAddressModal(false);
  };

  // 数量加减（1-10）
  var increaseQuantity = function increaseQuantity() {
    setQuantity(function (prev) {
      return prev < 10 ? prev + 1 : prev;
    });
  };
  var decreaseQuantity = function decreaseQuantity() {
    setQuantity(function (prev) {
      return prev > 1 ? prev - 1 : prev;
    });
  };

  // 处理微信支付
  var handlePayment = /*#__PURE__*/function () {
    var _ref = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])().m(function _callee(payData) {
      var res, errorMsg, orderNumber, _errorMsg, _orderNumber, _t;
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.p = 0;
            _context.n = 1;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().requestPayment({
              timeStamp: payData.timeStamp.toString(),
              nonceStr: payData.nonceStr,
              package: payData.package,
              paySign: payData.paySign,
              signType: payData.signType
            });
          case 1:
            res = _context.v;
            console.log('支付结果:', res);
            if (res.errMsg === 'requestPayment:ok') {
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().showToast({
                title: '支付成功',
                icon: 'success'
              });
              // 清除本地存储的订单信息
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().removeStorageSync('currentOrderInfo');
              // 跳转到支付成功页面
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().navigateTo({
                url: '/packageB/buyPerfume/paySuccess?status=1'
              });
            } else {
              // 支付失败，跳转到支付失败页面
              errorMsg = '支付被取消或失败';
              orderNumber = _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().getStorageSync('currentOrderNumber') || '';
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().navigateTo({
                url: "/packageB/buyPerfume/payFailed?status=0&errorMsg=".concat(encodeURIComponent(errorMsg), "&orderNumber=").concat(orderNumber)
              });
            }
            _context.n = 3;
            break;
          case 2:
            _context.p = 2;
            _t = _context.v;
            console.error('支付异常:', _t);
            // 支付异常，跳转到支付失败页面
            _errorMsg = '支付异常，请重试';
            _orderNumber = _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().getStorageSync('currentOrderNumber') || '';
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().navigateTo({
              url: "/packageB/buyPerfume/payFailed?status=0&errorMsg=".concat(encodeURIComponent(_errorMsg), "&orderNumber=").concat(_orderNumber)
            });
          case 3:
            return _context.a(2);
        }
      }, _callee, null, [[0, 2]]);
    }));
    return function handlePayment(_x) {
      return _ref.apply(this, arguments);
    };
  }();

  // 创建订单并支付
  var createOrderAndPay = /*#__PURE__*/function () {
    var _ref2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])().m(function _callee2() {
      var unitPrice, totalPrice, orderPayload, res, bodyData, wxPayParams, _t2;
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (orderInfo) {
              _context2.n = 1;
              break;
            }
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().showToast({
              title: '订单信息异常',
              icon: 'none'
            });
            return _context2.a(2);
          case 1:
            if (selectedAddress) {
              _context2.n = 2;
              break;
            }
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().showToast({
              title: '请选择收货地址',
              icon: 'none'
            });
            return _context2.a(2);
          case 2:
            setIsProcessing(true);
            _context2.p = 3;
            unitPrice = orderInfo.quantity ? orderInfo.price / orderInfo.quantity : orderInfo.price;
            totalPrice = unitPrice * quantity; // 创建订单数据
            orderPayload = {
              recipeId: orderInfo.recipeId,
              perfumeName: orderInfo.perfumeName,
              price: totalPrice,
              imageUrl: orderInfo.imageUrl,
              description: orderInfo.description,
              quantity: quantity,
              volume: orderInfo.volume,
              giftWrap: false,
              addressId: selectedAddress.id,
              receiverName: selectedAddress.receiverName,
              receiverPhone: selectedAddress.receiverPhone,
              province: selectedAddress.province,
              city: selectedAddress.city,
              district: selectedAddress.district,
              detailAddress: selectedAddress.detailAddress,
              postalCode: selectedAddress.postalCode,
              remark: remark
            };
            console.log('创建订单数据:', orderPayload);

            // 调用创建订单API
            _context2.n = 4;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_6__.request)({
              url: _data_route__WEBPACK_IMPORTED_MODULE_5__.routes.launched.ordersPurchase.path,
              options: {
                method: _data_route__WEBPACK_IMPORTED_MODULE_5__.routes.launched.ordersPurchase.method,
                data: orderPayload
              }
            });
          case 4:
            res = _context2.v;
            if (res) {
              _context2.n = 5;
              break;
            }
            throw new Error('创建订单失败');
          case 5:
            // 保存订单号到本地存储，用于支付失败时显示
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().setStorageSync('currentOrderNumber', res.orderNumber);

            // 准备微信支付参数
            bodyData = {
              "orderId": res.orderNumber,
              "body": res.perfumeName,
              "totalFee": res.price * 100,
              "openid": "oiZQE7UjAYhJBP4A_zBVbGkJ6Ie4",
              "attach": {
                "userId": res.userId,
                "orderType": "PURCHASE_PERFUME"
              },
              "product_id": res.recipeId
            }; // 获取微信支付参数
            _context2.n = 6;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_6__.request)({
              url: _data_route__WEBPACK_IMPORTED_MODULE_5__.routes.launched.wepay.path,
              options: {
                method: _data_route__WEBPACK_IMPORTED_MODULE_5__.routes.launched.wepay.method,
                data: bodyData
              }
            });
          case 6:
            wxPayParams = _context2.v;
            if (wxPayParams) {
              _context2.n = 7;
              break;
            }
            throw new Error('获取微信支付参数失败');
          case 7:
            console.log('创建订单成功:', res);
            console.log('微信支付参数:', wxPayParams);

            // 调用支付
            _context2.n = 8;
            return handlePayment(wxPayParams);
          case 8:
            _context2.n = 10;
            break;
          case 9:
            _context2.p = 9;
            _t2 = _context2.v;
            console.error('订单创建失败:', _t2);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().showToast({
              title: '创建订单失败',
              icon: 'none'
            });
          case 10:
            _context2.p = 10;
            setIsProcessing(false);
            return _context2.f(10);
          case 11:
            return _context2.a(2);
        }
      }, _callee2, null, [[3, 9, 10, 11]]);
    }));
    return function createOrderAndPay() {
      return _ref2.apply(this, arguments);
    };
  }();

  // 格式化价格显示
  var formatPrice = function formatPrice(price) {
    return price.toString().includes('.') ? price.toFixed(2) : price.toString();
  };
  var getUnitPrice = function getUnitPrice() {
    if (!orderInfo) return 0;
    return orderInfo.quantity ? orderInfo.price / orderInfo.quantity : orderInfo.price;
  };
  var getTotalPrice = function getTotalPrice() {
    return getUnitPrice() * quantity;
  };

  // 处理编辑地址
  var handleEditAddress = function handleEditAddress(address) {
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().navigateTo({
      url: "/packageB/address/editAddress?id=".concat(address.id)
    });
  };

  // 处理获取微信地址
  var handleGetWechatAddress = function handleGetWechatAddress() {
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().showToast({
      title: '获取微信地址功能开发中',
      icon: 'none'
    });
  };
  if (!orderInfo) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_components_layout__WEBPACK_IMPORTED_MODULE_0__.AppContainer, {
      navigationConfig: {
        title: '确认订单',
        showHome: false,
        showHomeAndBack: true
      },
      showNavigation: true,
      showTabBar: false,
      backgroundColor: "#fafafa",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
        className: "flex items-center justify-center h-96",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
          className: "text-gray-500",
          children: "\u52A0\u8F7D\u4E2D..."
        })
      })
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_0__.AppContainer, {
    navigationConfig: {
      title: '确认订单',
      showBack: true
    },
    showNavigation: true,
    showTabBar: false,
    backgroundColor: "#fafafa",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.ScrollView, {
      scrollY: true,
      className: "h-full pb-20",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
        className: "px-3 py-3 space-y-3",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "bg-white rounded-2xl shadow-sm p-3 mb-3",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            className: "rounded-xl p-4 bg-white border border-gray-200 activecbg-gray-50",
            onClick: selectedAddress ? selectAddress : addAddress,
            children: selectedAddress ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "flex items-start justify-between",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                className: "flex-1",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                  className: "flex items-center gap-2 mb-1",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                    className: "font-semibold text-gray-900 text-base",
                    children: selectedAddress.receiverName
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                    className: "text-gray-700 text-sm",
                    children: selectedAddress.receiverPhone
                  }), selectedAddress.isDefault && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                    className: "px-2 py-0d5 bg-red-50 rounded-full border border-red-200",
                    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                      className: "text-xs text-red-600",
                      children: "\u9ED8\u8BA4"
                    })
                  })]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                  className: "text-gray-600 text-sm leading-relaxed",
                  children: [selectedAddress.province, " ", selectedAddress.city, " ", selectedAddress.district, " ", selectedAddress.detailAddress]
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                className: "text-gray-400 text-xl",
                children: "\u203A"
              })]
            }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "flex items-center justify-between",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                  className: "block text-gray-400 text-sm",
                  children: "\u6682\u672A\u83B7\u53D6\u5230\u6536\u8D27\u5730\u5740"
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                  className: "block text-gray-900 font-semibold mt-1",
                  children: "\u8BF7\u65B0\u5EFA\u6536\u8D27\u5730\u5740"
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                className: "text-gray-400 text-xl",
                children: "\u203A"
              })]
            })
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "bg-white rounded-2xl shadow-sm p-4 mb-3",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            className: "flex items-center gap-3",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Image, {
              src: orderInfo.imageUrl,
              className: "w-20 h-20 rounded-xl object-cover",
              mode: "aspectFill"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "flex-1",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                className: "text-lg font-semibold text-gray-900 mb-1",
                children: orderInfo.perfumeName
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                className: "flex items-center justify-between mt-1",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                  className: "text-gray-500 text-xs",
                  children: ["\u89C4\u683C\uFF1A", orderInfo.volume, " \xD7 ", quantity]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                  className: "text-gray-900 text-sm",
                  children: ["\xA5", formatPrice(getUnitPrice())]
                })]
              })]
            })]
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "bg-white rounded-2xl shadow-sm p-4 mb-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            className: "flex text-sm items-center justify-between mb-3",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
              className: " text-font1 font-medium",
              children: ["\u5546\u54C1\u603B\u4EF7 \u5171", quantity, "\u4EF6\u5546\u54C1"]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
              className: "text-font1",
              children: ["\xA5", formatPrice(getTotalPrice())]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            className: "border-t border-gray-200 pt-2 mt-2",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "flex items-center justify-between",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                className: "text-lg font-semibold text-gray-900",
                children: "\u5408\u8BA1\uFF1A"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                className: "text-2xl font-bold text-red-600",
                children: ["\xA5", formatPrice(getTotalPrice())]
              })]
            })
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "bg-white rounded-2xl shadow-sm p-4 mb-3",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
            className: "flex items-center justify-between mb-3",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
              className: "text-base  font-semibold text-gray-900",
              children: "\u8BA2\u5355\u5907\u6CE8"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Input, {
              className: "border-2 border-gray-200 rounded-xl resize-none focuscborder-red-500 focuscoutline-none transition-all duration-200 text-gray-900 text-sm leading-relaxed",
              placeholder: "\u5907\u6CE8\u5EFA\u8BAE\u63D0\u524D\u534F\u5546\uFF08250\u5B57\u4EE5\u5185\uFF09",
              value: remark,
              onInput: function onInput(e) {
                return setRemark(e.detail.value);
              },
              maxlength: 250
            })]
          })
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
      className: "fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-xl",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
        className: "flex items-center justify-between",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "flex flex-col",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
            className: "text-xs text-gray-500",
            children: "\u5E94\u4ED8\uFF1A"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
            className: "text-2xl font-bold text-green-600",
            children: ["\xA5", formatPrice(getTotalPrice())]
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
          className: "flex flex-col items-end",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
            variant: "primary",
            size: "lg",
            className: "w-32 h-12 rounded-full font-semibold text-base shadow-lg ".concat(isProcessing || !selectedAddress ? 'bg-gray-300 text-gray-500' : 'bg-gradient-to-r from-red-500 to-red-600 hovercfrom-red-600 hovercto-red-700 text-white'),
            onClick: createOrderAndPay,
            disabled: isProcessing || !selectedAddress,
            children: isProcessing ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
              className: "flex items-center gap-2",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
                className: "w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
                children: "\u5904\u7406\u4E2D..."
              })]
            }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
              children: "\u63D0\u4EA4\u8BA2\u5355"
            })
          }), !selectedAddress ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
            className: "text-xs text-gray-400 mt-1",
            children: "\u8BF7\u9009\u62E9\u6536\u8D27\u5730\u5740"
          }) : null]
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_components_ui_AddressSelectModal__WEBPACK_IMPORTED_MODULE_7__.AddressSelectModal, {
      visible: showAddressModal,
      addresses: addressList || [],
      selectedAddressId: selectedAddress === null || selectedAddress === void 0 ? void 0 : selectedAddress.id,
      onSelect: handleAddressSelect,
      onClose: function onClose() {
        return setShowAddressModal(false);
      },
      onAddAddress: addAddress,
      onEditAddress: handleEditAddress,
      onGetWechatAddress: handleGetWechatAddress
    })]
  });
}

/***/ }),

/***/ "./src/packageB/buyPerfume/confimeOrder.tsx":
/*!**************************************************!*\
  !*** ./src/packageB/buyPerfume/confimeOrder.tsx ***!
  \**************************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_buyPerfume_confimeOrder_confimeOrder_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/buyPerfume/confimeOrder!./confimeOrder.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/buyPerfume/confimeOrder!./src/packageB/buyPerfume/confimeOrder.tsx");


var config = {};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_buyPerfume_confimeOrder_confimeOrder_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'packageB/buyPerfume/confimeOrder', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_buyPerfume_confimeOrder_confimeOrder_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/packageB/buyPerfume/confimeOrder.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=confimeOrder.js.map