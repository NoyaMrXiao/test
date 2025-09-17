"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageA/my-orders/index"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/my-orders/index!./src/packageA/my-orders/index.tsx":
/*!*************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/my-orders/index!./src/packageA/my-orders/index.tsx ***!
  \*************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ MyOrders; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");
/* harmony import */ var _usehooks_usePageData__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/usehooks/usePageData */ "./src/usehooks/usePageData.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__);








// 根据新的订单类型重新定义 tabOptions
var tabOptions = [{
  key: 'all',
  label: '全部'
}, {
  key: 'experience',
  label: '喷香体验'
}, {
  key: 'purchase',
  label: '香水购买'
}, {
  key: 'completed',
  label: '已完成'
}, {
  key: 'cancelled',
  label: '已取消'
}];
function MyOrders() {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('all'),
    _useState2 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_6__["default"])(_useState, 2),
    activeTab = _useState2[0],
    _setActiveTab = _useState2[1];

  // 使用分页数据加载
  var _usePaginatedData = (0,_usehooks_usePageData__WEBPACK_IMPORTED_MODULE_4__.usePaginatedData)({
      url: _data_route__WEBPACK_IMPORTED_MODULE_3__.routes.launched.ordersAll.path,
      method: _data_route__WEBPACK_IMPORTED_MODULE_3__.routes.launched.ordersAll.method,
      pageSize: 20,
      initialPage: 1,
      pageName: 'my-orders',
      isAuthRequired: true,
      postData: {
        // 可以根据tab类型添加筛选参数
      }
    }),
    orders = _usePaginatedData.data,
    pagination = _usePaginatedData.pagination,
    error = _usePaginatedData.error,
    refresh = _usePaginatedData.refresh,
    loadMore = _usePaginatedData.loadMore;
  console.log('我的订单页面加载', {
    orders: orders,
    pagination: pagination,
    error: error
  });

  // 根据选中的 tab 筛选订单（客户端筛选，适用于小数据量）
  var filteredOrders = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(function () {
    if (!orders) return [];
    switch (activeTab) {
      case 'all':
        return orders;
      case 'experience':
        return orders.filter(function (order) {
          return order.type === 'experience';
        });
      case 'purchase':
        return orders.filter(function (order) {
          return order.type === 'purchase';
        });
      case 'completed':
        return orders.filter(function (order) {
          return order.status === 'completed' || order.status === 'delivered';
        });
      case 'cancelled':
        return orders.filter(function (order) {
          return order.status === 'cancelled' || order.status === 'refunded';
        });
      default:
        return orders;
    }
  }, [orders, activeTab]);
  var handleTabChange = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (tab) {
    _setActiveTab(tab);
    // 切换tab时重置分页并刷新数据
    refresh();
  }, [refresh]);

  // 处理滚动到底部加载更多
  var handleScrollToLower = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    if (pagination.hasMore && !pagination.isLoading) {
      console.log('滚动到底部，加载更多订单');
      loadMore();
    }
  }, [pagination.hasMore, pagination.isLoading, loadMore]);

  // 处理下拉刷新
  var handleRefresh = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    console.log('下拉刷新订单列表');
    refresh();
  }, [refresh]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_1__.AppContainer, {
    showNavigation: true,
    navigationConfig: {
      title: '我的订单',
      showBack: true,
      textColor: '#000000'
    },
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
      className: "bg-bg-secondary border-b border-gray-200",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
        className: "flex px-4",
        children: tabOptions.map(function (tab) {
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
            className: "relative flex-1 text-center py-4 cursor-pointer transition-all duration-200 ".concat(activeTab === tab.key ? '' : 'hovercbg-gray-50'),
            onClick: function onClick() {
              return handleTabChange(tab.key);
            },
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.Text, {
              className: "text-sm font-medium transition-colors duration-200 ".concat(activeTab === tab.key ? 'text-blue-600' : 'text-gray-600'),
              children: tab.label
            }), activeTab === tab.key && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
              className: "absolute bottom-0 left-1s2 transform -translate-x-1s2 w-8 h-0d5 bg-blue-600 rounded-full"
            })]
          }, tab.key);
        })
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.ScrollView, {
      className: "",
      style: {
        height: '80vh'
      },
      scrollY: true,
      enhanced: true,
      bounces: false,
      showScrollbar: false,
      enableBackToTop: true,
      onScrollToLower: handleScrollToLower,
      refresherEnabled: true,
      refresherTriggered: pagination.isRefreshing,
      onRefresherRefresh: handleRefresh,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
        className: "p-4",
        children: [filteredOrders && filteredOrders.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.Fragment, {
          children: [filteredOrders.map(function (order) {
            return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_components__WEBPACK_IMPORTED_MODULE_2__.OrderItem, {
              order: order
            }, order.id);
          }), pagination.isLoading && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
            className: "flex justify-center items-center py-4",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.Text, {
              className: "text-gray-500 text-sm",
              children: "\u52A0\u8F7D\u4E2D..."
            })
          }), !pagination.hasMore && filteredOrders.length > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
            className: "flex justify-center items-center py-4",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.Text, {
              className: "text-gray-400 text-sm",
              children: "\u6CA1\u6709\u66F4\u591A\u8BA2\u5355\u4E86"
            })
          })]
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_components__WEBPACK_IMPORTED_MODULE_2__.OrderEmptyState, {
          activeTab: activeTab,
          setActiveTab: function setActiveTab(tab) {
            return _setActiveTab(tab);
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_7__.View, {
          className: "h-20"
        })]
      })
    })]
  });
}

/***/ }),

/***/ "./src/packageA/my-orders/index.tsx":
/*!******************************************!*\
  !*** ./src/packageA/my-orders/index.tsx ***!
  \******************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_my_orders_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/my-orders/index!./index.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/my-orders/index!./src/packageA/my-orders/index.tsx");


var config = {"navigationBarTitleText":"我的订单","navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","navigationStyle":"custom","backgroundColor":"#ffffff"};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_my_orders_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'packageA/my-orders/index', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_my_orders_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/packageA/my-orders/index.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=index.js.map