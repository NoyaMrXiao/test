"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageA/spray/spray-success"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/spray/spray-success!./src/packageA/spray/spray-success.tsx":
/*!*********************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/spray/spray-success!./src/packageA/spray/spray-success.tsx ***!
  \*********************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ SpraySuccess; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../actions/api */ "./src/actions/api.ts");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var _components_business_PurchaseSection__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/components/business/PurchaseSection */ "./src/components/business/PurchaseSection.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__);













function SpraySuccess() {
  var router = (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.useRouter)();
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)({
      orderId: '',
      recipeName: '午夜花开',
      recipeId: ''
    }),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState, 2),
    sprayInfo = _useState2[0],
    setSprayInfo = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState3, 2),
    showPurchaseModal = _useState4[0],
    setShowPurchaseModal = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState5, 2),
    showShareModal = _useState6[0],
    setShowShareModal = _useState6[1];
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState8 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState7, 2),
    isGeneratingImage = _useState8[0],
    setIsGeneratingImage = _useState8[1];
  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(''),
    _useState0 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState9, 2),
    shareImageUrl = _useState0[0],
    setShareImageUrl = _useState0[1];
  (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.useLoad)(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().m(function _callee() {
    var urlData, _t;
    return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          console.log('spray-success 页面加载');
          console.log('URL参数:', router.params);

          // 从URL参数读取数据作为备用方案
          if (router.params) {
            urlData = {
              orderId: router.params.orderId || '',
              recipeName: decodeURIComponent(router.params.recipeName || '午夜花开'),
              recipeId: router.params.recipeId || ''
            };
            console.log('从URL参数读取的数据:', urlData);
            setSprayInfo(urlData);
          }

          // 追踪页面访问
          _context.p = 1;
          _context.n = 2;
          return (0,_actions_api__WEBPACK_IMPORTED_MODULE_3__.trackPageView)('/packageA/spray/spray-success', {
            recipeName: sprayInfo.recipeName,
            timestamp: Date.now()
          });
        case 2:
          _context.n = 4;
          break;
        case 3:
          _context.p = 3;
          _t = _context.v;
          console.error('页面访问追踪失败:', _t);
        case 4:
          // 自动显示购买弹窗
          setTimeout(function () {
            setShowPurchaseModal(true);
          }, 800);
        case 5:
          return _context.a(2);
      }
    }, _callee, null, [[1, 3]]);
  })));
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(function () {
    console.log('设置 spray 事件监听');
    var handleSpray = function handleSpray(data) {
      console.log('接收到 spray 事件数据:', data);

      // 更新 sprayInfo 状态
      if (data) {
        setSprayInfo({
          recipeName: data.recipeName || sprayInfo.recipeName,
          orderId: data.orderId || sprayInfo.orderId,
          recipeId: data.recipeId || sprayInfo.recipeId
        });
      }
    };

    // 立即监听事件
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().eventCenter.on('spray', handleSpray);

    // 清理事件监听
    return function () {
      console.log('清理 spray 事件监听');
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().eventCenter.off('spray', handleSpray);
    };
  }, [sprayInfo.recipeName]);
  var handleClose = /*#__PURE__*/function () {
    var _ref2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().m(function _callee2() {
      var _t2;
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.p = 0;
            _context2.n = 1;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_3__.trackButtonClick)('close_button', '关闭', '/packageA/spray/spray-success', {
              action: 'close_success_page'
            });
          case 1:
            _context2.n = 3;
            break;
          case 2:
            _context2.p = 2;
            _t2 = _context2.v;
            console.error('关闭按钮追踪失败:', _t2);
          case 3:
            (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.navigateTo)({
              url: '/pages/index/index'
            });
          case 4:
            return _context2.a(2);
        }
      }, _callee2, null, [[0, 2]]);
    }));
    return function handleClose() {
      return _ref2.apply(this, arguments);
    };
  }();
  var handlePurchase = /*#__PURE__*/function () {
    var _ref3 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().m(function _callee3() {
      var _t3;
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            _context3.p = 0;
            _context3.n = 1;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_3__.trackButtonClick)('purchase_button', '购买同款配方', '/packageA/spray/spray-success', {
              recipeName: sprayInfo.recipeName,
              action: 'show_purchase_modal'
            });
          case 1:
            _context3.n = 3;
            break;
          case 2:
            _context3.p = 2;
            _t3 = _context3.v;
            console.error('购买按钮追踪失败:', _t3);
          case 3:
            (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.navigateTo)({
              url: "/packageB/buyPerfume/buyPerfume?recipeId=".concat(sprayInfo.recipeId)
            });
          case 4:
            return _context3.a(2);
        }
      }, _callee3, null, [[0, 2]]);
    }));
    return function handlePurchase() {
      return _ref3.apply(this, arguments);
    };
  }();
  var handleConfirmPurchase = /*#__PURE__*/function () {
    var _ref4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().m(function _callee4() {
      var _t4;
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            _context4.p = 0;
            _context4.n = 1;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_3__.trackButtonClick)('confirm_purchase', '去购买', '/packageA/spray/spray-success', {
              recipeName: sprayInfo.recipeName,
              action: 'confirm_purchase'
            });
          case 1:
            _context4.n = 3;
            break;
          case 2:
            _context4.p = 2;
            _t4 = _context4.v;
            console.error('确认购买追踪失败:', _t4);
          case 3:
            setShowPurchaseModal(false);
            (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.navigateTo)({
              url: "/packageB/buyPerfume/buyPerfume?recipeId=".concat(sprayInfo.recipeId)
            });
          case 4:
            return _context4.a(2);
        }
      }, _callee4, null, [[0, 2]]);
    }));
    return function handleConfirmPurchase() {
      return _ref4.apply(this, arguments);
    };
  }();
  var handleClosePurchaseModal = function handleClosePurchaseModal() {
    setShowPurchaseModal(false);
  };
  var handleShare = /*#__PURE__*/function () {
    var _ref5 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().m(function _callee5() {
      var _t5;
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            _context5.p = 0;
            _context5.n = 1;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_3__.trackButtonClick)('share_button', '立即分享', '/packageA/spray/spray-success', {
              recipeName: sprayInfo.recipeName,
              action: 'show_share_modal'
            });
          case 1:
            _context5.n = 3;
            break;
          case 2:
            _context5.p = 2;
            _t5 = _context5.v;
            console.error('分享按钮追踪失败:', _t5);
          case 3:
            setShowShareModal(true);
          case 4:
            return _context5.a(2);
        }
      }, _callee5, null, [[0, 2]]);
    }));
    return function handleShare() {
      return _ref5.apply(this, arguments);
    };
  }();
  var handleGenerateShareImage = /*#__PURE__*/function () {
    var _ref6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().m(function _callee6() {
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            setIsGeneratingImage(true);

            // 模拟生成分享图片
            setTimeout(function () {
              var imageUrl = 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/share-card-sample.jpg';
              setShareImageUrl(imageUrl);
              setIsGeneratingImage(false);
              (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.showToast)({
                title: '分享图片已生成',
                icon: 'success'
              });
            }, 2000);
          case 1:
            return _context6.a(2);
        }
      }, _callee6);
    }));
    return function handleGenerateShareImage() {
      return _ref6.apply(this, arguments);
    };
  }();
  var handleSaveToAlbum = /*#__PURE__*/function () {
    var _ref7 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().m(function _callee7() {
      var _t6;
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().w(function (_context7) {
        while (1) switch (_context7.n) {
          case 0:
            // 保存图片到相册
            (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.showToast)({
              title: '已保存到相册',
              icon: 'success'
            });
            _context7.p = 1;
            _context7.n = 2;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_3__.trackButtonClick)('save_to_album', '保存相册', '/packageA/spray/spray-success', {
              recipeName: sprayInfo.recipeName,
              action: 'save_share_image'
            });
          case 2:
            _context7.n = 4;
            break;
          case 3:
            _context7.p = 3;
            _t6 = _context7.v;
            console.error('保存相册追踪失败:', _t6);
          case 4:
            return _context7.a(2);
        }
      }, _callee7, null, [[1, 3]]);
    }));
    return function handleSaveToAlbum() {
      return _ref7.apply(this, arguments);
    };
  }();
  var handleShareToWechat = /*#__PURE__*/function () {
    var _ref8 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().m(function _callee8() {
      var _t7;
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().w(function (_context8) {
        while (1) switch (_context8.n) {
          case 0:
            // 分享到微信
            (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.showToast)({
              title: '正在打开微信分享',
              icon: 'success'
            });
            _context8.p = 1;
            _context8.n = 2;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_3__.trackButtonClick)('share_to_wechat', '微信分享', '/packageA/spray/spray-success', {
              recipeName: sprayInfo.recipeName,
              action: 'share_to_wechat'
            });
          case 2:
            _context8.n = 4;
            break;
          case 3:
            _context8.p = 3;
            _t7 = _context8.v;
            console.error('微信分享追踪失败:', _t7);
          case 4:
            return _context8.a(2);
        }
      }, _callee8, null, [[1, 3]]);
    }));
    return function handleShareToWechat() {
      return _ref8.apply(this, arguments);
    };
  }();
  var handleCloseShareModal = function handleCloseShareModal() {
    setShowShareModal(false);
    setShareImageUrl('');
  };
  var navigationConfig = {
    title: '体验成功',
    showBack: false,
    showHome: true,
    backgroundColor: '#ffffff',
    textColor: 'text-gray-800',
    rightButton: {
      text: '✕',
      onClick: handleClose
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_2__.AppContainer, {
    showNavigation: true,
    navigationConfig: navigationConfig,
    backgroundColor: "#f8fafc",
    className: "flex relative bg-gradient-to-b from-blue-50 to-white flex-col h-screen",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
      className: "flex flex-col h-full px-6 py-4",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Image, {
        src: _assets__WEBPACK_IMPORTED_MODULE_5__.TopIcon,
        className: "w-full mt-10",
        mode: "widthFix"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
        className: "mt-auto mb-6 space-y-4",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_business_PurchaseSection__WEBPACK_IMPORTED_MODULE_6__.BuyBottleCard, {
          onBuyBottle: handlePurchase
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
          className: "bg-gradient-to-br from-orange-10 via-orange-20 to-orange-30 rounded-3xl p-5 border border-orange-20 shadow-md",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
            className: "flex items-center justify-between mb-4",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
              className: "flex items-center gap-3",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
                className: "w-12 h-12 bg-gradient-to-br from-orange to-orange-dark rounded-2xl flex items-center justify-center shadow-md",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Text, {
                  className: "text-white text-base",
                  children: "\uD83D\uDCE4"
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Text, {
                  className: "text-base font-bold block text-neutral",
                  children: "\u5206\u4EAB\u7ED9\u597D\u53CB"
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Text, {
                  className: "text-sm text-neutral-60",
                  children: "\u597D\u53CB\u53EF\u83B7\u5F97\u514D\u8D39\u55B7\u9999\u4F53\u9A8C"
                })]
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
              className: "text-right",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Text, {
                className: "text-sm block text-orange font-medium",
                children: "\u514D\u8D39\u4F53\u9A8C"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Text, {
                className: "text-xs block text-orange-60",
                children: "\u9650\u65F6\u6D3B\u52A8"
              })]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
            onClick: handleShare,
            variant: "secondary",
            className: "w-full bg-gradient-to-r from-orange to-orange-dark hovercfrom-orange-dark hovercto-orange shadow-lg",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
              className: "relative z-10 flex items-center justify-center gap-2",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Text, {
                className: "text-base font-bold text-white",
                children: "\u7ACB\u5373\u5206\u4EAB"
              })
            })
          })]
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components__WEBPACK_IMPORTED_MODULE_4__.PurchaseModal, {
      visible: showPurchaseModal,
      sprayInfo: sprayInfo,
      onClose: handleClosePurchaseModal,
      onConfirmPurchase: handleConfirmPurchase
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components__WEBPACK_IMPORTED_MODULE_4__.ShareModal, {
      visible: showShareModal,
      recipeName: sprayInfo.recipeName,
      onClose: handleCloseShareModal,
      onGenerateImage: handleGenerateShareImage,
      onSaveToAlbum: handleSaveToAlbum,
      onShareToWechat: handleShareToWechat,
      shareImageUrl: shareImageUrl,
      isGeneratingImage: isGeneratingImage
    })]
  });
}

/***/ }),

/***/ "./src/packageA/spray/spray-success.tsx":
/*!**********************************************!*\
  !*** ./src/packageA/spray/spray-success.tsx ***!
  \**********************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_spray_spray_success_spray_success_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/spray/spray-success!./spray-success.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/spray/spray-success!./src/packageA/spray/spray-success.tsx");


var config = {};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_spray_spray_success_spray_success_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'packageA/spray/spray-success', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_spray_spray_success_spray_success_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/packageA/spray/spray-success.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=spray-success.js.map