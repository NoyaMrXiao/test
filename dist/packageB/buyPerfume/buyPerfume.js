"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageB/buyPerfume/buyPerfume"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/buyPerfume/buyPerfume!./src/packageB/buyPerfume/buyPerfume.tsx":
/*!*************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/buyPerfume/buyPerfume!./src/packageB/buyPerfume/buyPerfume.tsx ***!
  \*************************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ BuyPerfume; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var _usehooks__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/usehooks */ "./src/usehooks/index.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__);









function BuyPerfume() {
  var _router$params;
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
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState, 2),
    selectedSize = _useState2[0],
    setSelectedSize = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(1),
    _useState4 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState3, 2),
    quantity = _useState4[0],
    setQuantity = _useState4[1];

  // 过滤出瓶装规格的价格配置
  var bottleSizes = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(function () {
    if (!productPrice) return [];
    return productPrice.filter(function (size) {
      return size.type === 'CUSTOM_BOTTLE_30ML' || size.type === 'CUSTOM_BOTTLE_50ML' || size.type === 'CUSTOM_BOTTLE_100ML';
    }).sort(function (a, b) {
      // 按容量大小排序：30ml -> 50ml -> 100ml
      var sizeOrder = {
        'CUSTOM_BOTTLE_30ML': 1,
        'CUSTOM_BOTTLE_50ML': 2,
        'CUSTOM_BOTTLE_100ML': 3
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

  // 获取规格显示名称
  var getSizeDisplayName = function getSizeDisplayName(type) {
    var sizeMap = {
      'CUSTOM_BOTTLE_30ML': '30ml',
      'CUSTOM_BOTTLE_50ML': '50ml',
      'CUSTOM_BOTTLE_100ML': '100ml'
    };
    return sizeMap[type] || type;
  };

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
    if (!selectedSizeInfo) return ['https://odefonts.oss-cn-shanghai.aliyuncs.com/static/perfume-bottle.jpg'];

    // 优先使用API返回的规格图片列表
    return selectedSizeInfo.imageUrls && selectedSizeInfo.imageUrls.length > 0 ? selectedSizeInfo.imageUrls : ['https://odefonts.oss-cn-shanghai.aliyuncs.com/static/perfume-bottle.jpg'];
  };

  // 跳转到确认订单页面
  var goToConfirmOrder = function goToConfirmOrder() {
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

    // 将订单信息传递到确认订单页面
    var orderInfo = {
      recipeId: perfumeData === null || perfumeData === void 0 ? void 0 : perfumeData.id,
      perfumeName: perfumeData === null || perfumeData === void 0 ? void 0 : perfumeData.name,
      price: price,
      imageUrl: getSelectedSizeImages()[0],
      description: "\u8D2D\u4E70".concat(perfumeData === null || perfumeData === void 0 ? void 0 : perfumeData.name, " ").concat(getSizeDisplayName(selectedSizeInfo.type), "\u89C4\u683C"),
      quantity: quantity,
      volume: getSizeDisplayName(selectedSizeInfo.type),
      sizeId: selectedSizeInfo.id,
      sizeType: selectedSizeInfo.type
    };

    // 将订单信息存储到本地，供确认订单页面使用
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().setStorageSync('currentOrderInfo', orderInfo);

    // 跳转到确认订单页面
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().navigateTo({
      url: '/packageB/buyPerfume/confimeOrder'
    });
  };

  // 增加数量
  var increaseQuantity = function increaseQuantity() {
    if (quantity < 10) {
      setQuantity(function (prev) {
        return prev + 1;
      });
    } else {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_2___default().showToast({
        title: '最多可购买10件',
        icon: 'none'
      });
    }
  };

  // 减少数量
  var decreaseQuantity = function decreaseQuantity() {
    if (quantity > 1) {
      setQuantity(function (prev) {
        return prev - 1;
      });
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_0__.AppContainer, {
    navigationConfig: {
      title: '购买香水',
      showBack: true
    },
    showNavigation: true,
    showTabBar: false,
    backgroundColor: "#fafafa",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "px-3 py-3",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "bg-white rounded-2xl shadow-sm overflow-hidden mb-3",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "relative",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Swiper, {
            className: "w-full h-72",
            indicatorDots: true,
            indicatorColor: "rgba(255, 255, 255, 0.3)",
            indicatorActiveColor: "rgba(255, 255, 255, 0.8)",
            autoplay: false,
            circular: true,
            children: getSelectedSizeImages().map(function (imageUrl, index) {
              return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.SwiperItem, {
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                  className: "relative w-full h-72",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Image, {
                    src: imageUrl,
                    className: "w-full h-72 object-cover",
                    mode: "aspectFill",
                    lazyLoad: true
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                    className: "absolute top-3 right-3 bg-blacks20 backdrop-blur-sm rounded-full px-2 py-1",
                    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                      className: "text-white text-xs font-medium",
                      children: [index + 1, "/", getSelectedSizeImages().length]
                    })
                  })]
                })
              }, index);
            })
          })
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "bg-white rounded-2xl shadow-sm p-4 mb-3",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "mb-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "text-xl block font-bold text-gray-900 mb-1",
            children: perfumeData === null || perfumeData === void 0 ? void 0 : perfumeData.name
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "text-gray-500 text-sm leading-tight",
            children: perfumeData === null || perfumeData === void 0 ? void 0 : perfumeData.nameEn
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "flex flex-row gap-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "px-2d5 py-1d5 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200s50",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
              className: "text-blue-700 text-xs font-semibold",
              children: perfumeData === null || perfumeData === void 0 ? void 0 : perfumeData.type
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "px-2d5 py-1d5 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg border border-purple-200s50",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
              className: "text-purple-700 text-xs font-semibold",
              children: perfumeData === null || perfumeData === void 0 ? void 0 : perfumeData.lastingTime
            })
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "bg-white rounded-2xl shadow-sm p-4 mb-3",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "flex items-center justify-between mb-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "text-base font-semibold text-gray-900",
            children: "\u9009\u62E9\u89C4\u683C"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "text-xs text-gray-500",
            children: "\u63A8\u835050ml"
          })]
        }), priceError ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "flex items-center justify-center py-6",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "text-gray-500 text-sm",
            children: "\u4EF7\u683C\u4FE1\u606F\u52A0\u8F7D\u5931\u8D25"
          })
        }) : !productPrice ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "flex items-center justify-center py-6",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "flex items-center gap-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
              className: "text-gray-500 text-sm",
              children: "\u52A0\u8F7D\u4E2D..."
            })]
          })
        }) : bottleSizes.length === 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "flex items-center justify-center py-6",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "text-gray-500 text-sm",
            children: "\u6682\u65E0\u53EF\u7528\u89C4\u683C"
          })
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "grid grid-cols-3 gap-3",
          children: bottleSizes === null || bottleSizes === void 0 ? void 0 : bottleSizes.map(function (size) {
            var isSelected = selectedSize === size.id;
            var isRecommended = size.type === 'CUSTOM_BOTTLE_50ML';
            return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "relative p-4 border-2 rounded-xl transition-all duration-300 ".concat(isSelected ? 'border-red-500 bg-gradient-to-br from-red-50 to-red-100 shadow-lg scale-105' : 'border-gray-200 hovercborder-gray-300 hovercshadow-md'),
              onClick: function onClick() {
                return setSelectedSize(size.id);
              },
              children: [isRecommended && !isSelected && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                className: "absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                  className: "text-white text-xs font-bold",
                  children: "\u8350"
                })
              }), isSelected && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                className: "absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                  className: "text-white text-xs",
                  children: "\u2713"
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                className: "font-bold text-center text-base mb-2 ".concat(isSelected ? 'text-red-700' : 'text-gray-900'),
                children: getSizeDisplayName(size.type)
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                className: "text-center text-sm font-semibold ".concat(isSelected ? 'text-red-600' : 'text-gray-600'),
                children: ["\xA5", formatPrice(size.amount)]
              })]
            }, size.id);
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "bg-white flex items-center justify-between rounded-2xl shadow-sm p-3 mb-3",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "flex items-center justify-between mb-3",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "text-base font-semibold text-gray-900",
            children: "\u9009\u62E9\u6570\u91CF"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "flex items-center justify-center",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "flex items-center bg-gray-50 rounded-full overflow-hidden border border-gray-200",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "w-8 h-8 flex items-center justify-center transition-all duration-200 ".concat(quantity > 1 ? 'bg-white text-gray-700 hovercbg-red-50 hoverctext-red-600 activecbg-red-100' : 'bg-gray-100 text-gray-400'),
              onClick: quantity > 1 ? decreaseQuantity : undefined,
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                className: "text-sm font-medium",
                children: "\u2212"
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "w-10 h-8 flex items-center justify-center bg-white border-l border-r border-gray-200",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                className: "text-sm font-bold text-gray-900",
                children: quantity
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "w-8 h-8 flex items-center justify-center transition-all duration-200 ".concat(quantity < 10 ? 'bg-white text-gray-700 hovercbg-red-50 hoverctext-red-600 activecbg-red-100' : 'bg-gray-100 text-gray-400'),
              onClick: quantity < 10 ? increaseQuantity : undefined,
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                className: "text-sm font-medium",
                children: "+"
              })
            })]
          })
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-xl",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "flex items-center justify-between",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "flex flex-col",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "flex items-center gap-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
              className: "text-2xl font-bold text-red-600",
              children: ["\xA5", formatPrice(price)]
            }), selectedSizeInfo && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "px-2 py-1 bg-red-50 rounded-full",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                className: "text-red-600 text-xs font-medium",
                children: [getSizeDisplayName(selectedSizeInfo.type), " \xD7 ", quantity]
              })
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "text-xs text-gray-500 mt-1",
            children: selectedSizeInfo ? '含运费' : '请选择规格'
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "flex flex-col items-end",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
            variant: "primary",
            size: "lg",
            className: "h-12 rounded-full font-semibold text-base shadow-lg ".concat(!selectedSize ? 'bg-gray-300 text-gray-500' : 'bg-gradient-to-r from-red-500 to-red-600 hovercfrom-red-600 hovercto-red-700 text-white'),
            onClick: goToConfirmOrder,
            disabled: !selectedSize,
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
              children: "\u786E\u8BA4\u8BA2\u5355"
            })
          }), !selectedSize ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "text-xs text-gray-400 mt-1",
            children: "\u8BF7\u9009\u62E9\u89C4\u683C"
          }) : null]
        })]
      })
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