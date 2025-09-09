"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageA/my/index"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/my/index!./src/packageA/my/index.tsx":
/*!***********************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/my/index!./src/packageA/my/index.tsx ***!
  \***********************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ My; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components */ "./src/components/index.ts");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../assets */ "./src/assets/index.ts");
/* harmony import */ var _usehooks__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/usehooks */ "./src/usehooks/index.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");
/* harmony import */ var _data_myPageData__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/data/myPageData */ "./src/data/myPageData.ts");
/* harmony import */ var _usehooks_useUser__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/usehooks/useUser */ "./src/usehooks/useUser.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__);










function My() {
  var _usePageData = (0,_usehooks__WEBPACK_IMPORTED_MODULE_4__.usePageData)({
      url: _data_route__WEBPACK_IMPORTED_MODULE_5__.routes.launched.ordersStats.path,
      method: _data_route__WEBPACK_IMPORTED_MODULE_5__.routes.launched.ordersStats.method,
      pageName: 'my'
    }),
    orderStats = _usePageData.data;
  console.log('orderStats', orderStats);

  // 使用本地存储的用户数据
  var _useUserInfo = (0,_usehooks_useUser__WEBPACK_IMPORTED_MODULE_7__.useUserInfo)(),
    user = _useUserInfo.user,
    refreshUser = _useUserInfo.refreshUser;

  // 页面显示时刷新用户信息（从其他页面返回时）
  (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.useDidShow)(function () {
    refreshUser();
    console.log('页面显示，刷新用户信息', user);
  });

  // 跳转到订单页面
  var handleOrderNavigation = function handleOrderNavigation() {
    (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.navigateTo)({
      url: '/packageA/my-orders/index'
    });
  };

  // 根据订单状态跳转
  var handleOrderStatusNavigation = function handleOrderStatusNavigation(status) {
    (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.navigateTo)({
      url: "/packageA/my-orders/index?status=".concat(status)
    });
  };
  if (!orderStats) {
    return null;
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_components_layout__WEBPACK_IMPORTED_MODULE_1__.AppContainer, {
    showNavigation: true,
    navigationConfig: {
      title: '我的',
      showBack: true,
      textColor: '#000000'
    },
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
      className: "flex flex-col h-screen",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
        className: "space-y-6 pt-6 pr-4 pb-6 pl-4",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_components__WEBPACK_IMPORTED_MODULE_2__.UserProfileCard, {
          userInfo: {
            name: (user === null || user === void 0 ? void 0 : user.name) || '',
            signature: (user === null || user === void 0 ? void 0 : user.signature) || '',
            avatarUrl: (user === null || user === void 0 ? void 0 : user.avatar) || '',
            level: (user === null || user === void 0 ? void 0 : user.level) || 1
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_components__WEBPACK_IMPORTED_MODULE_2__.OrderSummaryCard, {
          orderStats: orderStats,
          onViewAll: handleOrderNavigation,
          onOrderClick: handleOrderStatusNavigation
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "bg-bg-secondary rounded-xl border border-gray-200 overflow-hidden shadow-sm",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
            className: "px-4 py-3 border-b border-gray-100",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
              className: "text-gray-600 text-sm font-medium",
              children: "\u670D\u52A1\u4E0E\u8BBE\u7F6E"
            })
          }), _data_myPageData__WEBPACK_IMPORTED_MODULE_6__.settingItems.map(function (item, index) {
            return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
              className: "relative ".concat(index < _data_myPageData__WEBPACK_IMPORTED_MODULE_6__.settingItems.length - 1 ? 'border-b border-gray-100' : ''),
              children: item.openType === 'contact' ?
              /*#__PURE__*/
              // 联系客服使用 Button 组件
              (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Button, {
                openType: "contact",
                className: "flex items-center justify-between w-full px-0 py-0 bg-transparent border-none text-left",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                  className: "flex items-center justify-between w-full px-4 py-4 activecbg-gray-50 transition-colors duration-200",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                    className: "flex items-center gap-3",
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                      className: "w-10 h-10 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center shadow-sm",
                      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Image, {
                        src: item.icon,
                        className: "w-5 h-5"
                      })
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                      className: "flex-1",
                      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                        className: "text-gray-900 text-base font-medium",
                        children: item.title
                      }), item.description && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                        className: "text-gray-500 text-sm mt-1",
                        children: item.description
                      })]
                    })]
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                    className: "w-6 h-6 flex items-center justify-center",
                    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Image, {
                      src: _assets__WEBPACK_IMPORTED_MODULE_3__.checkRight,
                      className: "w-4 h-4 opacity-60"
                    })
                  })]
                })
              }) :
              /*#__PURE__*/
              // 其他项目使用 View 组件
              (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                className: "flex items-center justify-between w-full px-4 py-4 activecbg-gray-50 transition-colors duration-200 cursor-pointer",
                onClick: function onClick() {},
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                  className: "flex items-center gap-3",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                    className: "w-10 h-10 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center shadow-sm",
                    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Image, {
                      src: item.icon,
                      className: "w-5 h-5"
                    })
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                    className: "flex-1",
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                      className: "text-gray-900 text-base font-medium",
                      children: item.title
                    }), item.description && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Text, {
                      className: "text-gray-500 text-sm mt-1",
                      children: item.description
                    })]
                  })]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
                  className: "w-6 h-6 flex items-center justify-center",
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.Image, {
                    src: _assets__WEBPACK_IMPORTED_MODULE_3__.checkRight,
                    className: "w-4 h-4 opacity-60"
                  })
                })]
              })
            }, item.id);
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_9__.View, {
          className: "h-4"
        })]
      })
    })
  });
}

/***/ }),

/***/ "./src/packageA/my/index.tsx":
/*!***********************************!*\
  !*** ./src/packageA/my/index.tsx ***!
  \***********************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_my_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/my/index!./index.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/my/index!./src/packageA/my/index.tsx");


var config = {"navigationBarTitleText":"我的","navigationBarBackgroundColor":"#0f172a","navigationBarTextStyle":"white","navigationStyle":"custom","backgroundColor":"#0f172a","disableScroll":true};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_my_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'packageA/my/index', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_my_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/packageA/my/index.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=index.js.map