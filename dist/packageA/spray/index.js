"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageA/spray/index"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/spray/index!./src/packageA/spray/index.tsx":
/*!*****************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/spray/index!./src/packageA/spray/index.tsx ***!
  \*****************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ Spray; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/actions/api */ "./src/actions/api.ts");
/* harmony import */ var _actions_qrcode__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/actions/qrcode */ "./src/actions/qrcode.ts");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var _usehooks_useNavHeight__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/usehooks/useNavHeight */ "./src/usehooks/useNavHeight.ts");
/* harmony import */ var _data_config__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @/data/config */ "./src/data/config.ts");
/* harmony import */ var _actions_util__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @/actions/util */ "./src/actions/util.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__);

















function Spray() {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('idle'),
    _useState2 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_12__["default"])(_useState, 2),
    sprayStage = _useState2[0],
    setSprayStage = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(0),
    _useState4 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_12__["default"])(_useState3, 2),
    countdown = _useState4[0],
    setCountdown = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState6 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_12__["default"])(_useState5, 2),
    isProcessing = _useState6[0],
    setIsProcessing = _useState6[1];
  var router = (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.useRouter)();
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)((0,_actions_qrcode__WEBPACK_IMPORTED_MODULE_6__.getCache)('qrCodeId')),
    _useState8 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_12__["default"])(_useState7, 2),
    qrcodeId = _useState8[0],
    setQrcodeId = _useState8[1];
  var _useNavBarInfo = (0,_usehooks_useNavHeight__WEBPACK_IMPORTED_MODULE_8__.useNavBarInfo)(),
    statusBarHeight = _useNavBarInfo.statusBarHeight,
    navBarHeight = _useNavBarInfo.navBarHeight;

  // useLoad(() => {
  //   console.log('喷香页面加载，配方ID:', formulaId)

  //   // 追踪页面访问
  //   trackPageView('spray', {
  //     formulaId: formulaId || 'unknown',
  //     sprayType: 'single_spray',
  //     timestamp: Date.now()
  //   })
  // })

  // // 倒计时效果
  // useEffect(() => {
  //   let timer: NodeJS.Timeout
  //   if (countdown > 0) {
  //     timer = setTimeout(() => {
  //       setCountdown(countdown - 1)
  //     }, 1000)
  //   }
  //   return () => clearTimeout(timer)
  // }, [countdown])

  // 监听喷香状态变化，管理处理状态
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(function () {
    (0,_actions_api__WEBPACK_IMPORTED_MODULE_5__.trackEvent)('进入到喷香页');
    if (sprayStage === 'idle') {
      setIsProcessing(false);
    }
  }, [sprayStage]);

  // 倒计时效果
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(function () {
    var timer;
    if (sprayStage === 'preparing' && countdown > 0) {
      timer = setTimeout(function () {
        setCountdown(countdown - 1);
        if (countdown === 1) {
          // 调香完成，进入喷香阶段
          setSprayStage('spraying');
          setCountdown(_data_config__WEBPACK_IMPORTED_MODULE_9__.DEFAULT_COUNTDOWN); // 喷香阶段15秒
        }
      }, 1000);
    } else if (sprayStage === 'spraying' && countdown > 0) {
      timer = setTimeout(function () {
        setCountdown(countdown - 1);
        if (countdown === 1) {
          // 喷香完成
          setSprayStage('completed');
          setCountdown(0);
          // 延迟跳转到成功页面s
          setTimeout(function () {
            var urlParams = "?recipeId=".concat(router.params.recipeId);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().navigateTo({
              url: "/packageA/spray/spray-success".concat(urlParams)
            });
          }, 2000); // 显示完成状态2秒后跳转
        }
      }, 1000);
    }
    return function () {
      if (timer) clearTimeout(timer);
    };
  }, [sprayStage, countdown, router.params.recipeId]);
  var handleClickSpray = /*#__PURE__*/function () {
    var _ref = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_13__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_14__["default"])().m(function _callee() {
      var res, _t;
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_14__["default"])().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (!isProcessing) {
              _context.n = 1;
              break;
            }
            return _context.a(2);
          case 1:
            // 防止重复点击

            setIsProcessing(true);
            (0,_actions_api__WEBPACK_IMPORTED_MODULE_5__.trackEvent)('点击喷香', {
              pagePath: '/packageA/spray/index',
              eventProperties: {
                recipeId: router.params.recipeId
              }
            });
            _context.p = 2;
            _context.n = 3;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_5__.request)({
              url: _data_route__WEBPACK_IMPORTED_MODULE_3__.routes.launched.clickSpray.path,
              options: {
                method: _data_route__WEBPACK_IMPORTED_MODULE_3__.routes.launched.clickSpray.method,
                data: {
                  recipeId: router.params.recipeId,
                  machineId: qrcodeId
                }
              }
            });
          case 3:
            res = _context.v;
            console.log('res', res);
            if (res) {
              setSprayStage('preparing');
              setCountdown(2); // 调香阶段10秒
              // 不再立即跳转，让倒计时和状态管理处理
            }
            _context.n = 5;
            break;
          case 4:
            _context.p = 4;
            _t = _context.v;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
              title: '机器正在使用中，请稍后再试',
              icon: 'none'
            });
            console.error(_t);
            setIsProcessing(false); // 错误时重置状态
          case 5:
            return _context.a(2);
        }
      }, _callee, null, [[2, 4]]);
    }));
    return function handleClickSpray() {
      return _ref.apply(this, arguments);
    };
  }();
  var onScanDevice = function onScanDevice() {
    if (isProcessing) return; // 防止重复点击

    setIsProcessing(true);
    // 扫码绑定设备
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().scanCode({
      success: function success(res) {
        console.log('扫码结果:', res);
        // 处理扫码结果，可能需要调用API绑定设备
        // 获取结果result: "https://app.leeloong.cn/wx/?id=72"
        // 获取id
        var id = res.result.split('?id=')[1];
        console.log('id', id);
        // 调用绑定设备接口
        (0,_actions_qrcode__WEBPACK_IMPORTED_MODULE_6__.setCache)('qrCodeId', id);
        setQrcodeId(id);
        setTimeout(function () {
          handleClickSpray();
        }, _data_config__WEBPACK_IMPORTED_MODULE_9__.CLICK_SPRAY_DELAY);
      },
      fail: function fail(err) {
        console.error('扫码失败:', err);
        _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
          title: '扫码失败',
          icon: 'none'
        });
        setIsProcessing(false); // 扫码失败时重置状态
      }
    });
  };
  var handleSpray = function handleSpray() {
    if (isProcessing) return; // 防止重复点击

    if (!qrcodeId) {
      onScanDevice();
      return;
    }
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().vibrateShort();
    handleClickSpray();
  };
  var navigationConfig = {
    title: '点击喷香',
    backgroundColor: '#ffffff',
    textColor: 'text-black',
    showHomeAndBack: true
  };

  // 获取当前阶段的显示信息
  var getStageInfo = function getStageInfo() {
    switch (sprayStage) {
      case 'preparing':
        return {
          title: '机器正在调香',
          subtitle: "\u8BF7\u5C06\u624B\u4F38\u8FDB\u55B7\u9999\u53E3\u51C6\u5907 (".concat(countdown, "s)"),
          buttonText: "\u8C03\u9999\u4E2D... ".concat(countdown, "s"),
          tipText: '🤖 正在为您调制专属香氛，请耐心等待'
        };
      case 'spraying':
        return {
          title: '机器正在喷香',
          subtitle: "\u8BF7\u4FDD\u6301\u624B\u90E8\u7A33\u5B9A (".concat(countdown, "s)"),
          buttonText: "\u55B7\u9999\u4E2D... ".concat(countdown, "s"),
          tipText: '💨 香氛正在喷洒，请勿移动手部，保持稳定'
        };
      case 'completed':
        return {
          title: '喷香完成',
          subtitle: '请享受您的专属香氛',
          buttonText: '已完成',
          tipText: '✨ 喷香完成，即将跳转到订单详情'
        };
      default:
        return {
          title: '准备喷香',
          subtitle: '点击下方按钮开始',
          buttonText: '点击喷香',
          tipText: '💡 轻触按钮即可开始喷香体验'
        };
    }
  };
  var stageInfo = getStageInfo();
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_components_layout__WEBPACK_IMPORTED_MODULE_2__.AppContainer, {
    showNavigation: true,
    navigationConfig: navigationConfig,
    backgroundColor: "#f5f5f5",
    className: "flex relative bg-white flex-col h-screen",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.View, {
      className: "flex flex-col h-full",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.View, {
        className: "fixed right-4 z-50",
        style: {
          top: "".concat(statusBarHeight + navBarHeight + 16, "px")
        },
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.View, {
          className: "flex flex-col items-end",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.View, {
            className: "bg-blacks70 text-white text-xs px-2 py-1 rounded-lg mb-2 mr-1",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.Text, {
              children: "\u9047\u5230\u95EE\u9898\uFF0C\u8054\u7CFB\u5BA2\u670D"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
            variant: "ghost",
            size: "sm",
            onClick: _actions_util__WEBPACK_IMPORTED_MODULE_10__.handleCallCustomerService,
            className: "w-12 h-12 p-0 bg-whites90 backdrop-blur-sm border border-gray-200 rounded-full shadow-lg",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.Image, {
              src: _assets__WEBPACK_IMPORTED_MODULE_7__.contact,
              className: "w-6 h-6",
              mode: "aspectFit"
            })
          })]
        })
      }), sprayStage !== 'idle' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.View, {
        className: "mx-4 mb-4",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.View, {
          className: "border rounded-2xl p-4 ".concat(sprayStage === 'preparing' ? 'bg-orange-50 border-orange-200' : sprayStage === 'spraying' ? 'bg-blue-50 border-blue-200' : 'bg-green-50 border-green-200'),
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.View, {
            className: "text-center",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.Text, {
              className: "text-lg block font-semibold mb-2 ".concat(sprayStage === 'preparing' ? 'text-orange-800' : sprayStage === 'spraying' ? 'text-blue-800' : 'text-green-800'),
              children: stageInfo.title
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.Text, {
              className: "text-sm block ".concat(sprayStage === 'preparing' ? 'text-orange-600' : sprayStage === 'spraying' ? 'text-blue-600' : 'text-green-600'),
              children: stageInfo.subtitle
            }), countdown > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.Text, {
              className: "text-2xl block font-bold mt-2 ".concat(sprayStage === 'preparing' ? 'text-orange-700' : 'text-blue-700'),
              children: [countdown, "s"]
            })]
          })
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.View, {
        className: "flex-1 flex items-center justify-center relative px-4",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.View, {
          className: "flex items-center justify-center w-full h-full transition-transform duration-500 ".concat(sprayStage === 'spraying' ? 'scale-95' : 'scale-100'),
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.Image, {
            src: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/spraystart.png",
            className: "w-80 h-80 object-contain",
            mode: "aspectFit"
          })
        }), sprayStage === 'spraying' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.View, {
          className: "absolute top-1s2 left-1s2 transform -translate-x-1s2 -translate-y-1s2",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.View, {
            className: "animate-spray w-24 h-24 bg-gradient-to-r from-blue-300s40 to-transparent rounded-full"
          })
        }), sprayStage === 'preparing' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.View, {
          className: "absolute top-1s3 left-1s2 transform -translate-x-1s2 -translate-y-1s2",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.View, {
            className: "animate-pulse w-16 h-16 bg-gradient-to-r from-orange-300/40 to-transparent rounded-full"
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.View, {
        className: "w-full space-y-4 mb-4 px-4",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
          size: "lg",
          onClick: handleSpray,
          className: "w-full transition-all duration-200 ".concat(isProcessing || sprayStage !== 'idle' ? 'opacity-60 cursor-not-allowed' : 'hovercscale-105 activecscale-95'),
          variant: "primary",
          disabled: isProcessing || sprayStage !== 'idle',
          children: isProcessing ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.View, {
            className: "flex items-center justify-center gap-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.View, {
              className: "w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.Text, {
              children: "\u5904\u7406\u4E2D..."
            })]
          }) : sprayStage === 'preparing' ? '调香中...' : sprayStage === 'spraying' ? '喷香中...' : sprayStage === 'completed' ? '已完成' : '点击喷香'
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.View, {
          className: "text-center mt-3",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_15__.Text, {
            className: "text-gray-400 text-xs",
            children: stageInfo.tipText
          })
        })]
      })]
    })
  });
}

/***/ }),

/***/ "./src/packageA/spray/index.tsx":
/*!**************************************!*\
  !*** ./src/packageA/spray/index.tsx ***!
  \**************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_spray_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/spray/index!./index.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/spray/index!./src/packageA/spray/index.tsx");


var config = {"navigationBarTitleText":"喷香成功","navigationBarBackgroundColor":"#161122","navigationBarTextStyle":"black","navigationStyle":"custom","backgroundColor":"#161122"};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_spray_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'packageA/spray/index', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_spray_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/packageA/spray/index.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=index.js.map