"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["pages/products/index"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/products/index!./src/pages/products/index.tsx":
/*!*****************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/products/index!./src/pages/products/index.tsx ***!
  \*****************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ Products; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _components_footer__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./_components/footer */ "./src/pages/products/_components/footer.tsx");
/* harmony import */ var _components_layout_TabContain__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/components/layout/TabContain */ "./src/components/layout/TabContain.tsx");
/* harmony import */ var _hooks_useSystemInfo__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/hooks/useSystemInfo */ "./src/hooks/useSystemInfo.ts");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/actions/api */ "./src/actions/api.ts");
/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/data */ "./src/data/index.ts");
/* harmony import */ var _actions_qrcode__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/actions/qrcode */ "./src/actions/qrcode.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__);













var products = [{
  id: 1,
  name: '404号房',
  nameEn: 'Room 404',
  shortDescription: '烟草与威士忌，禁忌房间的秘密故事',
  price: 599,
  originalPrice: 1599,
  image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/images/product1.png',
  description: '这是一款带着秘密气息的香水。开场是烟草与黑胡椒的辛烈，仿佛推开一扇未知的门；随之而来的威士忌与木质调带来微醺和深邃，像夜晚的低语；最后由琥珀与皮革收尾，沉稳而冷酷。',
  top: ['威士忌', '干燥木质'],
  topEn: ['Whiskey', 'Dry Wood'],
  middle: ['烟草', '辛辣'],
  middleEn: ['Tobacco', 'Spicy'],
  bottom: ['皮革', '木质'],
  bottomEn: ['Leather', 'Wood']
}, {
  id: 2,
  name: '凌晨三点',
  nameEn: '3 a.m',
  shortDescription: '失眠人的过期爱情',
  price: 599,
  originalPrice: 1599,
  image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/images/product2.png',
  description: '像深夜的失眠，带着清醒与迷离的矛盾感。清新的柠檬与佛手柑先让心跳加速，随后玫瑰与茉莉的温柔涌入，像是过期的爱情里残留的温存。檀香与白麝香沉静收尾，宛如凌晨三点的空气，空旷又安静。',
  top: ['柠檬皮', '佛手柑'],
  topEn: ['Lemon Peel', 'Grapefruit'],
  middle: ['玫瑰花', '茉莉'],
  middleEn: ['Rose', 'Jasmine'],
  bottom: ['檀香', '白麝香'],
  bottomEn: ['Sandalwood', 'White Musk']
}, {
  id: 3,
  name: '无人区',
  nameEn: 'No Man\'s Land',
  shortDescription: '退隐江湖的寂寞',
  price: 599,
  originalPrice: 1599,
  image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/images/product3.png',
  description: '它像是一段退场的序曲。冷杉与松木的清冷开篇，仿佛风掠过荒芜的无人之境；中调的岩兰草与广藿香带来厚重草木气息，回荡着往日江湖的余音；最后由雪松与琥珀收尾，温润而孤独，如旧时光里的背影。',
  top: ['冷杉叶', '松木'],
  topEn: ['Cedarwood', 'Pine Wood'],
  middle: ['岩兰草', '广藿香'],
  middleEn: ['Lavender', 'Patchouli'],
  bottom: ['雪松', '焦糖琥珀'],
  bottomEn: ['Cedarwood', 'Caramel Amber']
}];
function Products() {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),
    _useState2 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_useState, 2),
    currentIndex = _useState2[0],
    setCurrentIndex = _useState2[1];
  var _useNavBarInfo = (0,_hooks_useSystemInfo__WEBPACK_IMPORTED_MODULE_3__.useNavBarInfo)(),
    statusBarHeight = _useNavBarInfo.statusBarHeight,
    navBarHeight = _useNavBarInfo.navBarHeight,
    menuButtonTop = _useNavBarInfo.menuButtonTop,
    totalHeight = _useNavBarInfo.totalHeight,
    menuButtonBottom = _useNavBarInfo.menuButtonBottom;
  var handleSwiperChange = function handleSwiperChange(e) {
    setCurrentIndex(e.detail.current);
  };
  var onPurchase = function onPurchase() {
    (0,_actions_api__WEBPACK_IMPORTED_MODULE_6__.trackEvent)('推荐页购买按钮点击', {
      pagePath: '/pages/dev/components/PromotionPage',
      elementId: 'click_purchase_experience_spray',
      eventProperties: {
        customName: products[currentIndex].name
      }
    });
    var orderBody = {
      recipeId: 1,
      perfumeName: products[currentIndex].name,
      price: products[currentIndex].price,
      qrCodeId: (0,_actions_qrcode__WEBPACK_IMPORTED_MODULE_8__.getCache)('qrCodeId'),
      imageUrl: products[currentIndex].image
    };
    console.log('orderBody', orderBody);
    (0,_actions_api__WEBPACK_IMPORTED_MODULE_6__.request)({
      url: _data__WEBPACK_IMPORTED_MODULE_7__.routes.launched.createOrder.path,
      options: {
        method: 'POST',
        data: orderBody
      },
      dev: true,
      isAuthRequired: true
    }).then(function (res) {
      console.log('res', res);
      if (res) {
        _tarojs_taro__WEBPACK_IMPORTED_MODULE_5___default().navigateTo({
          url: '/packageA/order-confirm/index?orderId=' + res.id + '&recipeId=' + '1'
        });
      }
    });
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.Fragment, {
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
        className: "fixed top-0 left-0 right-0 z-50",
        style: {
          backgroundColor: 'transparent'
        },
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
          style: {
            height: "".concat(statusBarHeight, "px")
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
          className: "relative flex items-center px-4",
          style: {
            height: "".concat(navBarHeight, "px")
          },
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
            className: "absolute left-4 z-10 flex items-center",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
              className: "w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm",
              style: {
                backgroundColor: 'rgba(255, 255, 255, 0.5)',
                border: '1px solid rgba(255, 255, 255, 0.3)'
              },
              onClick: function onClick() {
                _tarojs_taro__WEBPACK_IMPORTED_MODULE_5___default().vibrateShort();
                _tarojs_taro__WEBPACK_IMPORTED_MODULE_5___default().switchTab({
                  url: '/pages/index/index'
                });
              },
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Image, {
                src: _assets__WEBPACK_IMPORTED_MODULE_4__.navHome,
                className: "w-6 h-6"
              })
            })
          })
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Swiper, {
      className: "w-full",
      style: {
        height: '100vh'
      },
      autoplay: true,
      interval: 5000,
      circular: true,
      onChange: handleSwiperChange,
      children: products.map(function (product) {
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.SwiperItem, {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
            className: "relative -z-10 w-full h-full",
            style: {
              backgroundImage: "url(".concat(product.image, ")"),
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
            className: "absolute inset-0 -z-10",
            style: {
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.6) 100%)'
            }
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
            className: "px-8 absolute inset-0 w-full h-full pb-32",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
              style: {
                height: "".concat(totalHeight, "px")
              },
              className: ""
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
              className: "flex  mt-16 items-center w-full flex-col",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Text, {
                className: "text-white block text-3xl font-bold",
                children: product.name
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Text, {
                className: "text-whites40 text-lg font-normal",
                children: product.nameEn
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
              className: "mt-16  flex justify-center items-center",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Text, {
                className: "text-white text-sm font-normal leading-_22px_ tracking-_0d4px_ text-center",
                children: "“" + product.shortDescription + "”"
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
              className: "mt-16 grid grid-cols-3",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
                className: "flex  gap-1  text-white text-sm text-center flex-col",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
                  className: "text-sm  text-whites70 font-medium ",
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Text, {
                    children: "Top"
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
                  className: "text-sm border-r border-white text-white flex flex-col font-bold ",
                  children: product.top.map(function (item, index) {
                    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Text, {
                      children: item
                    }, index);
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
                  className: " text-white  flex flex-col font-bold ",
                  children: product.topEn.map(function (item, index) {
                    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Text, {
                      style: {
                        fontSize: '10px',
                        lineHeight: '12px'
                      },
                      children: item
                    }, index);
                  })
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
                className: "flex  gap-1  text-white text-sm text-center flex-col",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
                  className: "text-sm text-whites70 font-medium ",
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Text, {
                    children: "Middle"
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
                  className: "text-sm border-r border-white text-white flex flex-col font-bold ",
                  children: product.middle.map(function (item, index) {
                    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Text, {
                      children: item
                    }, index);
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
                  className: " text-white  flex flex-col font-bold ",
                  children: product.middleEn.map(function (item, index) {
                    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Text, {
                      style: {
                        fontSize: '10px',
                        lineHeight: '12px'
                      },
                      children: item
                    }, index);
                  })
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
                className: "flex  gap-1  text-white text-sm text-center flex-col",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
                  className: "text-sm text-whites70 font-medium ",
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Text, {
                    children: "Bottom"
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
                  className: "text-sm text-white flex flex-col font-bold ",
                  children: product.bottom.map(function (item, index) {
                    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Text, {
                      children: item
                    }, index);
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
                  className: " text-white  flex flex-col font-bold ",
                  children: product.bottomEn.map(function (item, index) {
                    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.Text, {
                      style: {
                        fontSize: '10px',
                        lineHeight: '12px'
                      },
                      children: item
                    }, index);
                  })
                })]
              })]
            })]
          })]
        }, product.id);
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_11__.View, {
      className: "absolute bottom-0 left-0 right-0 z-20",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_components_layout_TabContain__WEBPACK_IMPORTED_MODULE_2__.TabContain, {
        className: "px-8 bg-gradient-to-t from-black via-blacks70 to-transparent backdrop-blur-sm",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_components_footer__WEBPACK_IMPORTED_MODULE_1__["default"], {
          onPurchase: onPurchase,
          currentProductIndex: currentIndex,
          description: products[currentIndex].description,
          price: products[currentIndex].price,
          originalPrice: products[currentIndex].originalPrice
        })
      })
    })]
  });
}

/***/ }),

/***/ "./src/hooks/useProgress.ts":
/*!**********************************!*\
  !*** ./src/hooks/useProgress.ts ***!
  \**********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useProductIndicator": function() { return /* binding */ useProductIndicator; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);


var useProductIndicator = function useProductIndicator() {
  var initialIndex = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(initialIndex),
    _useState2 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(_useState, 2),
    currentIndex = _useState2[0],
    setCurrentIndex = _useState2[1];

  // 当外部传入的 initialIndex 改变时，同步更新内部状态
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);
  var setProductIndex = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (index) {
    setCurrentIndex(index);
  }, []);
  var getIndicatorPosition = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    switch (currentIndex) {
      case 0:
        return 'w-1s3';
      case 1:
        return 'w-2s3';
      case 2:
        return 'w-full';
      default:
        return 'w-1s3';
    }
  }, [currentIndex]);
  var getIndicatorLeft = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    switch (currentIndex) {
      case 0:
        return 'left-0';
      case 1:
        return 'left-1s3';
      case 2:
        return 'left-2s3';
      default:
        return 'left-0';
    }
  }, [currentIndex]);
  return {
    currentIndex: currentIndex,
    setProductIndex: setProductIndex,
    getIndicatorPosition: getIndicatorPosition,
    getIndicatorLeft: getIndicatorLeft
  };
};

/***/ }),

/***/ "./src/pages/products/_components/footer.tsx":
/*!***************************************************!*\
  !*** ./src/pages/products/_components/footer.tsx ***!
  \***************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _hooks_useProgress__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../hooks/useProgress */ "./src/hooks/useProgress.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);



var Footer = function Footer(_ref) {
  var _ref$currentProductIn = _ref.currentProductIndex,
    currentProductIndex = _ref$currentProductIn === void 0 ? 0 : _ref$currentProductIn,
    description = _ref.description,
    price = _ref.price,
    originalPrice = _ref.originalPrice,
    onPurchase = _ref.onPurchase;
  var _useProductIndicator = (0,_hooks_useProgress__WEBPACK_IMPORTED_MODULE_0__.useProductIndicator)(currentProductIndex),
    getIndicatorLeft = _useProductIndicator.getIndicatorLeft;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
    className: "w-full z-20 pt-12",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "flex w-full justify-center",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
        style: {
          letterSpacing: '0.4px',
          lineHeight: '22px'
        },
        className: "text-whites70 text-xs font-normal",
        children: description
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "relative mt-7 w-full",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        style: {
          height: "1px"
        },
        className: "bg-_hD9D9D9_s30"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        style: {
          height: "1px"
        },
        className: "absolute top-0 bg-_hD9D9D9_ w-1s3 ".concat(getIndicatorLeft())
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "w-full mt-7 flex items-center",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        className: "flex-1",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
          className: "text-white block text-xl font-bold",
          children: ["\xA5 ", price / 100]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
          className: "text-whites40 text-sm font-normal",
          children: ["\u539F\u4EF7 \xA5", originalPrice / 100]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
        onClick: onPurchase,
        className: "px-12 text-base font-bold py-3 rounded-sm bg-white",
        children: "\u7ACB\u5373\u4F53\u9A8C"
      })]
    })]
  });
};
/* harmony default export */ __webpack_exports__["default"] = (Footer);

/***/ }),

/***/ "./src/pages/products/index.tsx":
/*!**************************************!*\
  !*** ./src/pages/products/index.tsx ***!
  \**************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_products_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/products/index!./index.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/products/index!./src/pages/products/index.tsx");


var config = {"navigationBarTitleText":"香水商城","navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","navigationStyle":"custom","backgroundColor":"#ffffff","disableScroll":true};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_products_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'pages/products/index', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_products_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/pages/products/index.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=index.js.map