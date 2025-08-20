"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["sub-common/4a30524ba5c276accf0603b11c05dab7"],{

/***/ "./src/packageB/dev/components/PromotionPage.tsx":
/*!*******************************************************!*\
  !*** ./src/packageB/dev/components/PromotionPage.tsx ***!
  \*******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ PromotionPage; }
/* harmony export */ });
/* unused harmony exports PriceType, Currency, MachineStatus */
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/data */ "./src/data/index.ts");
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/actions/api */ "./src/actions/api.ts");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__);








// 价格配置类型

// 机器信息类型

// 价格配置项类型

// 价格类型枚举
var PriceType = /*#__PURE__*/function (PriceType) {
  PriceType["EXPERIENCE_SPRAY"] = "PRICE_EXPERIENCE_SPRAY";
  PriceType["CUSTOM_BOTTLE_30ML"] = "CUSTOM_BOTTLE_30ML";
  PriceType["CUSTOM_BOTTLE_50ML"] = "CUSTOM_BOTTLE_50ML";
  PriceType["CUSTOM_BOTTLE_100ML"] = "CUSTOM_BOTTLE_100ML";
  PriceType["GIFT_WRAP"] = "GIFT_WRAP";
  PriceType["EXPRESS_SHIPPING"] = "EXPRESS_SHIPPING";
  return PriceType;
}({});

// 货币类型枚举
var Currency = /*#__PURE__*/function (Currency) {
  Currency["CNY"] = "CNY";
  Currency["USD"] = "USD";
  Currency["EUR"] = "EUR";
  return Currency;
}({});

// 机器状态枚举
var MachineStatus = /*#__PURE__*/function (MachineStatus) {
  MachineStatus["ACTIVE"] = "active";
  MachineStatus["INACTIVE"] = "inactive";
  MachineStatus["MAINTENANCE"] = "maintenance";
  return MachineStatus;
}({});
function PromotionPage(_ref) {
  var resultData = _ref.resultData,
    customName = _ref.customName,
    onBack = _ref.onBack;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_6__["default"])(_useState, 2),
    isVisible = _useState2[0],
    setIsVisible = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_6__["default"])(_useState3, 2),
    showContent = _useState4[0],
    setShowContent = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_6__["default"])(_useState5, 2),
    showFormula = _useState6[0],
    setShowFormula = _useState6[1];
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState8 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_6__["default"])(_useState7, 2),
    showButtons = _useState8[0],
    setShowButtons = _useState8[1];
  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState0 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_6__["default"])(_useState9, 2),
    price = _useState0[0],
    setPrice = _useState0[1];
  var _useState1 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState10 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_6__["default"])(_useState1, 2),
    bottlePrice = _useState10[0],
    setBottlePrice = _useState10[1];
  var formulaData = resultData.formula;
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(function () {
    // 页面加载时的动画序列
    setIsVisible(true);
    (0,_actions_api__WEBPACK_IMPORTED_MODULE_3__.request)({
      url: _data__WEBPACK_IMPORTED_MODULE_2__.routes.launched.pricesMachine.path.replace(':id', "/1"),
      isAuthRequired: true,
      dev: true
    }).then(function (res) {
      // 找到体验价格
      console.log('res', res);
      var experiencePrice = res === null || res === void 0 ? void 0 : res.find(function (item) {
        return item.priceConfigId === PriceType.EXPERIENCE_SPRAY;
      });
      console.log('experiencePrice', experiencePrice);
      setPrice((experiencePrice === null || experiencePrice === void 0 ? void 0 : experiencePrice.customAmount) || 0);

      // 找到30ml整瓶价格
      var bottlePrice = res === null || res === void 0 ? void 0 : res.find(function (item) {
        return item.priceConfigId === PriceType.CUSTOM_BOTTLE_30ML;
      });
      setBottlePrice((bottlePrice === null || bottlePrice === void 0 ? void 0 : bottlePrice.customAmount) || 0);
    });
    var timer1 = setTimeout(function () {
      setShowContent(true);
    }, 300);
    var timer2 = setTimeout(function () {
      setShowFormula(true);
    }, 600);
    var timer3 = setTimeout(function () {
      setShowButtons(true);
    }, 900);
    return function () {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);
  var onPurchase = function onPurchase() {
    var orderBody = {
      recipeId: resultData.id,
      perfumeName: resultData.formula.name,
      price: price
    };
    console.log('orderBody', orderBody);
    (0,_actions_api__WEBPACK_IMPORTED_MODULE_3__.request)({
      url: _data__WEBPACK_IMPORTED_MODULE_2__.routes.launched.createOrder.path,
      options: {
        method: 'POST',
        data: orderBody
      },
      dev: true,
      isAuthRequired: true
    }).then(function (res) {
      console.log('res', res);
      if (res) {
        _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().navigateTo({
          url: '/packageA/order-confirm/index?orderId=' + res.id
        });
      }
    });
  };
  var onUseExperience = function onUseExperience() {
    // 跳转到喷香页面
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().navigateTo({
      url: "/packageA/spray/index?id=".concat(resultData.id)
    });
  };
  var onBuyBottle = function onBuyBottle() {
    // 跳转到整瓶购买页面
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().navigateTo({
      url: "/packageB/buyPerfume/buyPerfume?recipeId=".concat(resultData.id)
    });
  };

  // 判断按钮显示逻辑
  var hasRemainingUses = Boolean(resultData.remainingUses && resultData.remainingUses > 0);
  var hasUsageCount = Boolean(resultData.usageCount && resultData.usageCount > 0);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
    className: "h-screen bg-white flex flex-col transition-all duration-1000 ease-out ".concat(isVisible ? 'opacity-100' : 'opacity-0'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
      className: "flex-1 flex items-center justify-center px-6",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
        className: "w-full max-w-md p-8 transition-all duration-700 ease-out ".concat(showContent ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
          className: "text-center mb-8",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.Text, {
            className: "text-2xl block font-light text-gray-900 mb-4 tracking-wide transition-all duration-800 ease-out ".concat(isVisible ? 'opacity-100' : 'opacity-0'),
            children: (formulaData === null || formulaData === void 0 ? void 0 : formulaData.name) || '破曉之森'
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
            className: "inline-block border-b border-gray-300 pb-1 transition-all duration-600 ease-out delay-400 ".concat(isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.Text, {
              className: "text-sm text-gray-500 tracking-widest uppercase",
              children: (formulaData === null || formulaData === void 0 ? void 0 : formulaData.type) || '花香木质调'
            })
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
          className: "text-center mb-8 transition-all duration-800 ease-out delay-200 ".concat(isVisible ? 'opacity-100' : 'opacity-0'),
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.Text, {
            className: "text-sm block text-gray-600 leading-relaxed text-center mb-4",
            children: (formulaData === null || formulaData === void 0 ? void 0 : formulaData.description) || '基于你的INFP性格特征，花香木质调完美契合你的理想主义特质。花香调体现你的浪漫情怀和敏感内心，木质调则展现你的深度思考和内在力量。'
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
          className: "mb-8 transition-all duration-700 ease-out ".concat(showFormula ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.Text, {
            className: "text-xl font-light text-gray-900 mb-6 text-center tracking-wide",
            children: "\u9999\u8C03\u914D\u65B9"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
            className: "space-y-4",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
              className: "flex items-start space-x-4 transition-all duration-600 ease-out delay-600 ".concat(showFormula ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'),
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
                className: "w-12 flex-shrink-0",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.Text, {
                  className: "text-xs text-gray-400 tracking-widest uppercase",
                  children: "\u524D\u8C03"
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
                className: "flex-1",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.Text, {
                  className: "text-sm block font-light text-gray-900 mb-1",
                  children: (formulaData === null || formulaData === void 0 ? void 0 : formulaData.topNotes) || '玫瑰、茉莉、铃兰'
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.Text, {
                  className: "text-xs text-gray-500 leading-relaxed",
                  children: (formulaData === null || formulaData === void 0 ? void 0 : formulaData.topNotesDescription) || '清新浪漫的花香，让你在初次相遇时留下深刻印象'
                })]
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
              className: "flex items-start space-x-4 transition-all duration-600 ease-out delay-800 ".concat(showFormula ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'),
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
                className: "w-12 flex-shrink-0",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.Text, {
                  className: "text-xs text-gray-400 tracking-widest uppercase",
                  children: "\u4E2D\u8C03"
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
                className: "flex-1",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.Text, {
                  className: "text-sm block font-light text-gray-900 mb-1",
                  children: (formulaData === null || formulaData === void 0 ? void 0 : formulaData.middleNotes) || '鸢尾花、依兰'
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.Text, {
                  className: "text-xs text-gray-500 leading-relaxed",
                  children: (formulaData === null || formulaData === void 0 ? void 0 : formulaData.middleNotesDescription) || '温暖丰富的层次，展现你内心的深度与优雅'
                })]
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
              className: "flex items-start space-x-4 transition-all duration-600 ease-out delay-1000 ".concat(showFormula ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'),
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
                className: "w-12 flex-shrink-0",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.Text, {
                  className: "text-xs text-gray-400 tracking-widest uppercase",
                  children: "\u540E\u8C03"
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
                className: "flex-1",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.Text, {
                  className: "text-sm block font-light text-gray-900 mb-1",
                  children: (formulaData === null || formulaData === void 0 ? void 0 : formulaData.baseNotes) || '檀香、雪松'
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.Text, {
                  className: "text-xs text-gray-500 leading-relaxed",
                  children: (formulaData === null || formulaData === void 0 ? void 0 : formulaData.baseNotesDescription) || '沉稳深度的木质调，体现你的成熟与智慧'
                })]
              })]
            })]
          })]
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
      className: "px-6 py-8 flex flex-col items-center space-y-4 transition-all duration-700 ease-out ".concat(showButtons ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'),
      children: [hasRemainingUses ?
      /*#__PURE__*/
      // 还有剩余次数，显示"去使用"按钮
      (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_components__WEBPACK_IMPORTED_MODULE_0__.Button, {
        className: "px-8 py-3 bg-emerald-600 text-white rounded-none font-light text-sm tracking-wide transform transition-all duration-300 hovercscale-105 hovercbg-emerald-700 activecscale-95",
        onClick: onUseExperience,
        children: ["\u53BB\u4F7F\u7528 (\u5269\u4F59", resultData.remainingUses, "\u6B21)"]
      }) :
      /*#__PURE__*/
      // 没有剩余次数，显示"立即体验喷香"按钮
      (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_components__WEBPACK_IMPORTED_MODULE_0__.Button, {
        className: "px-8 py-3 bg-gray-900 text-white rounded-none font-light text-sm tracking-wide transform transition-all duration-300 hovercscale-105 hovercbg-gray-800 activecscale-95",
        onClick: onPurchase,
        children: ["\xA5", price, " \u7ACB\u5373\u4F53\u9A8C\u55B7\u9999"]
      }), hasUsageCount && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_components__WEBPACK_IMPORTED_MODULE_0__.Button, {
        className: "px-8 mt-2 py-3 bg-amber-600 text-white rounded-none font-light text-sm tracking-wide transform transition-all duration-300 hovercscale-105 hovercbg-amber-700 activecscale-95",
        onClick: onBuyBottle,
        children: "\u6574\u74F6\u8D2D\u4E70"
      }), onBack && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_components__WEBPACK_IMPORTED_MODULE_0__.Button, {
        className: "px-8 py-3 mt-2 bg-gray-100 text-gray-600 rounded-none font-light text-sm tracking-wide transform transition-all duration-300 hovercscale-105 hovercbg-gray-200 activecscale-95",
        onClick: onBack,
        children: "\u67E5\u770B\u4E0A\u4E00\u9875"
      })]
    })]
  });
}

/***/ })

}]);
//# sourceMappingURL=4a30524ba5c276accf0603b11c05dab7.js.map