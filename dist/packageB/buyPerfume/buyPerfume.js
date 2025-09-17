"use strict";require("../sub-vendors.js");
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageB/buyPerfume/buyPerfume"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/buyPerfume/buyPerfume!./src/packageB/buyPerfume/buyPerfume.tsx":
/*!*************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/buyPerfume/buyPerfume!./src/packageB/buyPerfume/buyPerfume.tsx ***!
  \*************************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ BuyPerfume; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var _usehooks__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/usehooks */ "./src/usehooks/index.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/actions/api */ "./src/actions/api.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__);











function BuyPerfume() {
  var _router$params, _perfumeData$formula, _perfumeData$formula2, _perfumeData$formula3, _perfumeData$formula4, _perfumeData$formula5, _perfumeData$formula6, _perfumeData$formula7, _perfumeData$formula8;
  var router = (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_2__.useRouter)();
  var recipeId = (_router$params = router.params) === null || _router$params === void 0 ? void 0 : _router$params.recipeId;

  // 获取价格配置
  var _usePageData = (0,_usehooks__WEBPACK_IMPORTED_MODULE_4__.usePageData)({
      url: _data_route__WEBPACK_IMPORTED_MODULE_5__.routes.launched.getPerfumeSize.path,
      method: _data_route__WEBPACK_IMPORTED_MODULE_5__.routes.launched.getPerfumeSize.method,
      pageName: 'ProductPrice'
    }),
    productPrice = _usePageData.data,
    priceError = _usePageData.error;

  // 获取香水详情
  var _usePageData2 = (0,_usehooks__WEBPACK_IMPORTED_MODULE_4__.usePageData)({
      url: _data_route__WEBPACK_IMPORTED_MODULE_5__.routes.launched.recipesDetail.path.replace(':id', recipeId || ''),
      method: _data_route__WEBPACK_IMPORTED_MODULE_5__.routes.launched.recipesDetail.method,
      pageName: 'PerfumeDetail'
    }),
    perfumeData = _usePageData2.data,
    perfumeError = _usePageData2.error;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(''),
    _useState2 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState, 2),
    selectedSize = _useState2[0],
    setSelectedSize = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(1),
    _useState4 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState3, 2),
    quantity = _useState4[0],
    setQuantity = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(''),
    _useState6 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState5, 2),
    blessing = _useState6[0],
    setBlessing = _useState6[1];
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState8 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState7, 2),
    showFormulaModal = _useState8[0],
    setShowFormulaModal = _useState8[1];

  // 过滤出瓶装规格的价格配置
  var bottleSizes = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(function () {
    if (!productPrice) return [];
    return productPrice.filter(function (size) {
      return size.type === 'CUSTOM_BOTTLE_30ML' || size.type === 'CUSTOM_BOTTLE_50ML';
    }).sort(function (a, b) {
      // 按容量大小排序：30ml -> 50ml
      var sizeOrder = {
        'CUSTOM_BOTTLE_30ML': 1,
        'CUSTOM_BOTTLE_50ML': 2
      };
      return sizeOrder[a.type] - sizeOrder[b.type];
    });
  }, [productPrice]);

  // 获取当前选中的规格信息
  var selectedSizeInfo = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(function () {
    return bottleSizes.find(function (size) {
      return size.id === selectedSize;
    });
  }, [selectedSize, bottleSizes]);

  // 计算价格 - 基于API价格数据
  var price = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(function () {
    if (selectedSizeInfo) {
      return selectedSizeInfo.amount * quantity;
    }
    return 0;
  }, [selectedSizeInfo, quantity]);

  // 格式化价格显示
  var formatPrice = function formatPrice(price) {
    return price.toString().includes('.') ? price.toFixed(2) : price.toString();
  };

  // 当价格数据加载完成后，设置默认规格
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(function () {
    if (bottleSizes.length > 0 && !selectedSize) {
      // 默认选择50ml规格，如果没有则选择第一个
      var defaultSize = bottleSizes.find(function (size) {
        return size.type === 'CUSTOM_BOTTLE_50ML';
      }) || bottleSizes[0];
      setSelectedSize(defaultSize.id);
    }
  }, [bottleSizes, selectedSize]);

  // 获取当前选中规格的图片列表
  var getSelectedSizeImages = function getSelectedSizeImages() {
    if (!selectedSizeInfo) return ['https://odefonts.oss-cn-shanghai.aliyuncs.com/static/%E5%9B%BE%E7%89%87%20%281%29/S7.png'];

    // 优先使用API返回的规格图片列表
    return selectedSizeInfo.imageUrls && selectedSizeInfo.imageUrls.length > 0 ? selectedSizeInfo.imageUrls : ['https://odefonts.oss-cn-shanghai.aliyuncs.com/static/%E5%9B%BE%E7%89%87%20%281%29/S7.png'];
  };

  // 处理规格选择
  var handleSizeSelect = function handleSizeSelect(sizeId) {
    setSelectedSize(sizeId);
  };

  // 处理数量变化
  var increaseQuantity = function increaseQuantity() {
    if (quantity < 50) {
      setQuantity(function (prev) {
        return prev + 1;
      });
    }
  };
  var decreaseQuantity = function decreaseQuantity() {
    if (quantity > 1) {
      setQuantity(function (prev) {
        return prev - 1;
      });
    }
  };

  // 处理立即购买点击
  var handleBuyNow = function handleBuyNow() {
    if (!selectedSize) {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().showToast({
        title: '请选择规格',
        icon: 'none'
      });
      return;
    }
    if (!selectedSizeInfo) {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().showToast({
        title: '规格信息异常',
        icon: 'none'
      });
      return;
    }
    (0,_actions_api__WEBPACK_IMPORTED_MODULE_6__.trackEvent)('点击立即购买', {
      pagePath: '/packageB/buyPerfume/buyPerfume',
      eventProperties: {
        recipeId: perfumeData === null || perfumeData === void 0 ? void 0 : perfumeData.id,
        perfumeName: perfumeData === null || perfumeData === void 0 ? void 0 : perfumeData.name
      }
    });
    // 生成订单信息
    var orderInfo = {
      recipeId: perfumeData === null || perfumeData === void 0 ? void 0 : perfumeData.id,
      perfumeName: perfumeData === null || perfumeData === void 0 ? void 0 : perfumeData.name,
      price: selectedSizeInfo.amount * quantity / 100,
      imageUrl: getSelectedSizeImages()[0],
      description: "\u8D2D\u4E70".concat(perfumeData === null || perfumeData === void 0 ? void 0 : perfumeData.name, " ").concat(selectedSizeInfo.name, "\u89C4\u683C"),
      quantity: quantity,
      volume: selectedSizeInfo.name,
      sizeId: selectedSize,
      sizeType: selectedSize,
      blessing: blessing
    };

    // 将订单信息编码为URL参数
    var orderParams = encodeURIComponent(JSON.stringify(orderInfo));

    // 跳转到支付页面，通过URL参数传递订单信息
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().navigateTo({
      url: "/packageB/buyPerfume/confimeOrder?orderInfo=".concat(orderParams)
    });
  };

  // 打开香调信息弹窗
  var openFormulaModal = function openFormulaModal() {
    setShowFormulaModal(true);
  };

  // 关闭香调信息弹窗
  var closeFormulaModal = function closeFormulaModal() {
    setShowFormulaModal(false);
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_0__.AppContainer, {
    navigationConfig: {
      title: '购买香水',
      showBack: true
    },
    showNavigation: true,
    showTabBar: false
    // backgroundColor="#fafafa"
    ,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.ScrollView, {
      className: "py-2 pb-28",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
        className: "bg-white mb-2",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "relative",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Swiper, {
            className: "w-full",
            style: {
              height: '100vw'
            },
            indicatorDots: true,
            indicatorColor: "rgba(255, 255, 255, 0.3)",
            indicatorActiveColor: "rgba(255, 255, 255, 0.8)",
            autoplay: false,
            circular: true,
            children: getSelectedSizeImages().map(function (imageUrl, index) {
              return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.SwiperItem, {
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                  className: "relative w-full h-full",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Image, {
                    src: imageUrl,
                    className: "w-full h-full",
                    mode: "aspectFill",
                    lazyLoad: true
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                    className: "absolute top-3 right-3 bg-blacks20 backdrop-blur-sm rounded-full px-2 py-1",
                    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                      className: "text-white text-xs font-medium",
                      children: [index + 1, "/", getSelectedSizeImages().length]
                    })
                  })]
                })
              }, index);
            })
          })
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
        className: "bg-white p-3 mb-2 mx-3 rounded-lg",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "mb-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-lg block font-bold text-gray-900 mb-1",
            children: perfumeData === null || perfumeData === void 0 ? void 0 : perfumeData.name
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-gray-500 text-xs leading-tight",
            children: perfumeData === null || perfumeData === void 0 ? void 0 : perfumeData.nameEn
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "flex items-center justify-between",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
            className: "flex items-center gap-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
              className: "text-sm text-gray-600",
              children: "\u9999\u8C03\u7C7B\u578B"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
              className: "text-sm font-medium text-gray-800",
              children: (perfumeData === null || perfumeData === void 0 || (_perfumeData$formula = perfumeData.formula) === null || _perfumeData$formula === void 0 ? void 0 : _perfumeData$formula.type) || '未知香调'
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
            variant: "secondary",
            size: "sm",
            onClick: openFormulaModal,
            className: "px-3 py-1d5 bg-gray-100 text-gray-700 border-gray-200 hovercbg-gray-200 rounded-md",
            children: "\u67E5\u770B\u8BE6\u60C5"
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
        className: "bg-white p-3 mb-2 mx-3 rounded-lg",
        children: priceError ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "flex items-center justify-center py-4",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-gray-500 text-sm",
            children: "\u4EF7\u683C\u4FE1\u606F\u52A0\u8F7D\u5931\u8D25"
          })
        }) : !productPrice ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "flex items-center justify-center py-4",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
            className: "flex items-center gap-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
              className: "w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
              className: "text-gray-500 text-sm",
              children: "\u52A0\u8F7D\u4E2D..."
            })]
          })
        }) : bottleSizes.length === 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "flex items-center justify-center py-4",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-gray-500 text-sm",
            children: "\u6682\u65E0\u53EF\u7528\u89C4\u683C"
          })
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-sm font-semibold text-gray-900 mb-2",
            children: "\u9009\u62E9\u89C4\u683C"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
            className: "flex flex-wrap gap-2",
            children: bottleSizes.map(function (size) {
              var isSelected = selectedSize === size.id;
              return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                className: "px-3 py-1d5 transition-all duration-200 rounded-md ".concat(isSelected ? 'bg-gray-100 border border-gray-300' : 'bg-gray-50 border border-gray-200 activecbg-gray-100'),
                onClick: function onClick() {
                  return handleSizeSelect(size.id);
                },
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                  className: "flex items-center gap-2",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                    className: "font-semibold text-xs ".concat(isSelected ? 'text-gray-800' : 'text-gray-900'),
                    children: size.name
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                    className: "text-xs ".concat(isSelected ? 'text-gray-700' : 'text-gray-500'),
                    children: ["\xA5", formatPrice(size.amount / 100)]
                  }), size.type === 'CUSTOM_BOTTLE_50ML' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                    className: "px-1d5 py-0d5 bg-gray-100 border border-gray-200 rounded-md",
                    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                      className: "text-gray-600 text-xs font-semibold",
                      children: "\u63A8\u8350"
                    })
                  })]
                })
              }, size.id);
            })
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
        className: "bg-white p-3 mb-2 mx-3 rounded-lg",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "flex items-center justify-between",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-sm font-semibold text-gray-900",
            children: "\u6570\u91CF"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
            className: "flex items-center justify-center",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
              className: "flex items-center bg-gray-50 overflow-hidden border border-gray-200 rounded-md",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                className: "w-7 h-7 flex items-center justify-center transition-colors ".concat(quantity > 1 ? 'bg-white text-gray-700 activecbg-gray-100' : 'bg-gray-100 text-gray-400'),
                onClick: decreaseQuantity,
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                  className: "text-base font-bold",
                  children: "\u2212"
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                className: "w-10 h-7 flex items-center justify-center bg-white border-l border-r border-gray-200",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                  className: "text-base font-bold text-gray-900",
                  children: quantity
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                className: "w-7 h-7 flex items-center justify-center transition-colors ".concat(quantity < 50 ? 'bg-white text-gray-700 activecbg-gray-100' : 'bg-gray-100 text-gray-400'),
                onClick: increaseQuantity,
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                  className: "text-base font-bold",
                  children: "+"
                })
              })]
            })
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
        className: "bg-white p-3 mb-2 mx-3 rounded-lg",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "flex items-center justify-between mb-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-sm font-semibold text-gray-900",
            children: "@\u795D\u798F\u8BED"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md",
            children: "\u8BF7\u586B\u5199\u7559\u8A00"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Input, {
          className: "w-full text-sm px-3 py-2 border border-gray-200 bg-white focuscborder-gray-400 transition-colors rounded-md",
          placeholder: "\u8BF7\u8F93\u5165\u795D\u798F\u8BED\uFF08\u53EF\u9009\uFF09",
          value: blessing,
          onInput: function onInput(e) {
            return setBlessing(e.detail.value);
          },
          maxlength: 50
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
      className: "fixed z-50 bottom-0 left-0 right-0 pt-3 px-3 bg-white border-t border-gray-200 rounded-t-2xl",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_layout__WEBPACK_IMPORTED_MODULE_0__.TabContain, {
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "flex items-center justify-between",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
            className: "flex flex-col",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
              className: "flex items-center gap-2",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                className: "text-xl font-bold text-gray-900",
                children: ["\xA5", formatPrice(price / 100)]
              }), selectedSizeInfo && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                className: "px-2 py-1 bg-gray-100 border border-gray-200 rounded-md",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                  className: "text-gray-700 text-xs font-semibold",
                  children: [selectedSizeInfo.name, " \xD7 ", quantity]
                })
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
              className: "text-xs text-gray-500 mt-1",
              children: selectedSizeInfo ? '含运费' : '请选择规格'
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
            className: "flex flex-col items-end",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
              variant: "primary",
              size: "md",
              onClick: handleBuyNow,
              disabled: !selectedSize,
              className: "bg-gray-800 hovercbg-gray-700 activecbg-gray-900 shadow-lg hovercshadow-xl transform hovercscale-105 transition-all duration-200 rounded-full",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                children: "\u7ACB\u5373\u8D2D\u4E70"
              })
            }), !selectedSize ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
              className: "text-xs text-gray-400 mt-1",
              children: "\u8BF7\u9009\u62E9\u89C4\u683C"
            }) : null]
          })]
        })
      })
    }), showFormulaModal && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
      className: "fixed inset-0 z-50 flex items-end",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
        className: "absolute inset-0 bg-blacks50",
        onClick: closeFormulaModal
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
        className: "relative w-full bg-white rounded-t-3xl p-6 max-h-_80vh_ overflow-y-auto",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "flex items-center justify-between mb-6",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-xl font-bold text-gray-900",
            children: "\u9999\u8C03\u914D\u65B9\u8BE6\u60C5"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
            className: "w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full cursor-pointer",
            onClick: closeFormulaModal,
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
              className: "text-gray-500 text-lg",
              children: "\xD7"
            })
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "mb-6",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-lg block font-semibold text-gray-900 mb-2",
            children: perfumeData === null || perfumeData === void 0 ? void 0 : perfumeData.name
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-sm block text-gray-600 mb-3",
            children: perfumeData === null || perfumeData === void 0 ? void 0 : perfumeData.nameEn
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-sm text-gray-700 leading-relaxed",
            children: (perfumeData === null || perfumeData === void 0 ? void 0 : perfumeData.personalityDescription) || '暂无描述'
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "space-y-4",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
            className: "bg-gray-50 p-4 rounded-xl",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
              className: "flex items-center gap-2 mb-2",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                className: "w-3 h-3 bg-gray-400 rounded-full"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                className: "text-sm font-semibold text-gray-800",
                children: "\u524D\u8C03"
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
              className: "text-sm font-medium text-gray-700 mb-1",
              children: (perfumeData === null || perfumeData === void 0 || (_perfumeData$formula2 = perfumeData.formula) === null || _perfumeData$formula2 === void 0 ? void 0 : _perfumeData$formula2.topNotes) || '暂无信息'
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
              className: "text-xs text-gray-600 leading-relaxed",
              children: (perfumeData === null || perfumeData === void 0 || (_perfumeData$formula3 = perfumeData.formula) === null || _perfumeData$formula3 === void 0 ? void 0 : _perfumeData$formula3.topNotesDescription) || '前调是香水的第一印象，通常持续15-30分钟'
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
            className: "bg-gray-50 p-4 rounded-xl",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
              className: "flex items-center gap-2 mb-2",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                className: "w-3 h-3 bg-gray-400 rounded-full"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                className: "text-sm font-semibold text-gray-800",
                children: "\u4E2D\u8C03"
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
              className: "text-sm font-medium text-gray-700 mb-1",
              children: (perfumeData === null || perfumeData === void 0 || (_perfumeData$formula4 = perfumeData.formula) === null || _perfumeData$formula4 === void 0 ? void 0 : _perfumeData$formula4.middleNotes) || '暂无信息'
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
              className: "text-xs text-gray-600 leading-relaxed",
              children: (perfumeData === null || perfumeData === void 0 || (_perfumeData$formula5 = perfumeData.formula) === null || _perfumeData$formula5 === void 0 ? void 0 : _perfumeData$formula5.middleNotesDescription) || '中调是香水的核心，通常持续2-4小时'
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
            className: "bg-gray-50 p-4 rounded-xl",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
              className: "flex items-center gap-2 mb-2",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                className: "w-3 h-3 bg-gray-400 rounded-full"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                className: "text-sm font-semibold text-gray-800",
                children: "\u540E\u8C03"
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
              className: "text-sm font-medium text-gray-700 mb-1",
              children: (perfumeData === null || perfumeData === void 0 || (_perfumeData$formula6 = perfumeData.formula) === null || _perfumeData$formula6 === void 0 ? void 0 : _perfumeData$formula6.baseNotes) || '暂无信息'
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
              className: "text-xs text-gray-600 leading-relaxed",
              children: (perfumeData === null || perfumeData === void 0 || (_perfumeData$formula7 = perfumeData.formula) === null || _perfumeData$formula7 === void 0 ? void 0 : _perfumeData$formula7.baseNotesDescription) || '后调是香水的余韵，通常持续4-8小时'
            })]
          })]
        }), (perfumeData === null || perfumeData === void 0 || (_perfumeData$formula8 = perfumeData.formula) === null || _perfumeData$formula8 === void 0 ? void 0 : _perfumeData$formula8.type) && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "mt-6 p-4 bg-gray-50 rounded-xl",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-sm font-semibold text-gray-800 mb-2",
            children: "\u9999\u8C03\u7279\u5F81"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-sm text-gray-700 leading-relaxed",
            children: perfumeData.formula.type
          })]
        }), (perfumeData === null || perfumeData === void 0 ? void 0 : perfumeData.lastingTime) && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "mt-4 p-4 bg-gray-50 rounded-xl",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-sm font-semibold text-gray-800 mb-2",
            children: "\u6301\u4E45\u5EA6"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
            className: "text-sm text-gray-700 leading-relaxed",
            children: perfumeData.lastingTime
          })]
        })]
      })]
    })]
  });
}

/***/ }),

/***/ "./src/packageB/buyPerfume/buyPerfume.tsx":
/*!************************************************!*\
  !*** ./src/packageB/buyPerfume/buyPerfume.tsx ***!
  \************************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_buyPerfume_buyPerfume_buyPerfume_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/buyPerfume/buyPerfume!./buyPerfume.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/buyPerfume/buyPerfume!./src/packageB/buyPerfume/buyPerfume.tsx");


var config = {"navigationBarTitleText":"香水商城","enablePullDownRefresh":true,"backgroundColor":"#FDFFF3"};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_buyPerfume_buyPerfume_buyPerfume_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'packageB/buyPerfume/buyPerfume', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_buyPerfume_buyPerfume_buyPerfume_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/packageB/buyPerfume/buyPerfume.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=buyPerfume.js.map