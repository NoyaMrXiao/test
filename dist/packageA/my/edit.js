"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageA/my/edit"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/my/edit!./src/packageA/my/edit.tsx":
/*!*********************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/my/edit!./src/packageA/my/edit.tsx ***!
  \*********************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ Edit; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components */ "./src/components/index.ts");
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);











function Edit() {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({
      name: 'Sophia',
      status: '今日已使用香氛 ✅',
      avatarUrl: '/assets/images/user-avatar.jpg',
      phone: '138****8888',
      email: 'sophia@example.com',
      bio: '热爱香氛的生活美学家'
    }),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState, 2),
    userInfo = _useState2[0],
    setUserInfo = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState3, 2),
    isEditing = _useState4[0],
    setIsEditing = _useState4[1];
  (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.useLoad)(function () {
    console.log('编辑页面加载');
  });
  var handleInputChange = function handleInputChange(field, value) {
    setUserInfo(function (prev) {
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_6__["default"])((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_6__["default"])({}, prev), {}, (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_7__["default"])({}, field, value));
    });
    setIsEditing(true);
  };
  var handleAvatarClick = function handleAvatarClick() {
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: function success(res) {
        var tempFilePath = res.tempFilePaths[0];
        setUserInfo(function (prev) {
          return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_6__["default"])((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_6__["default"])({}, prev), {}, {
            avatarUrl: tempFilePath
          });
        });
        setIsEditing(true);
      }
    });
  };
  var handleSave = /*#__PURE__*/function () {
    var _ref = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_8__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])().m(function _callee() {
      var _t;
      return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.p = 0;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showLoading({
              title: '保存中...'
            });

            // 这里应该调用API保存用户信息
            // await saveUserInfo(userInfo)

            // 模拟保存过程
            _context.n = 1;
            return new Promise(function (resolve) {
              return setTimeout(resolve, 800);
            });
          case 1:
            (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.showToast)({
              title: '已保存',
              icon: 'success',
              duration: 1000
            });
            setIsEditing(false);

            // 延迟返回上一页
            setTimeout(function () {
              (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.navigateBack)();
            }, 1000);
            _context.n = 3;
            break;
          case 2:
            _context.p = 2;
            _t = _context.v;
            (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.showToast)({
              title: '保存失败',
              icon: 'error'
            });
          case 3:
            _context.p = 3;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().hideLoading();
            return _context.f(3);
          case 4:
            return _context.a(2);
        }
      }, _callee, null, [[0, 2, 3, 4]]);
    }));
    return function handleSave() {
      return _ref.apply(this, arguments);
    };
  }();
  var handleCancel = function handleCancel() {
    (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.navigateBack)();
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_3__.AppContainer, {
    showNavigation: true,
    navigationConfig: {
      title: '编辑资料',
      showBack: true,
      backgroundColor: '#ffffff',
      textColor: '#000000',
      onBack: handleCancel
    },
    backgroundColor: "#ffffff",
    className: "h-screen",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
      className: "flex justify-center pt-6 pb-4",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
        className: "w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center",
        onClick: handleAvatarClick,
        children: userInfo.avatarUrl && userInfo.avatarUrl.trim() ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Image, {
          src: userInfo.avatarUrl,
          className: "w-full h-full rounded-full object-cover"
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
          className: "text-gray-400 text-xl font-light",
          children: userInfo.name.charAt(0)
        })
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
      className: "px-6 space-y-4",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components__WEBPACK_IMPORTED_MODULE_2__.Input, {
        label: "\u7528\u6237\u540D",
        value: userInfo.name,
        onInput: function onInput(e) {
          return handleInputChange('name', e.detail.value);
        },
        placeholder: "\u8BF7\u8F93\u5165\u7528\u6237\u540D",
        maxlength: 20
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components__WEBPACK_IMPORTED_MODULE_2__.Input, {
        label: "\u4E2A\u6027\u7B7E\u540D",
        value: userInfo.status,
        onInput: function onInput(e) {
          return handleInputChange('status', e.detail.value);
        },
        placeholder: "\u5199\u70B9\u4EC0\u4E48\u4ECB\u7ECD\u4E00\u4E0B\u81EA\u5DF1...",
        maxlength: 50
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components__WEBPACK_IMPORTED_MODULE_2__.Input, {
        label: "\u4E2A\u4EBA\u7B80\u4ECB",
        value: userInfo.bio,
        onInput: function onInput(e) {
          return handleInputChange('bio', e.detail.value);
        },
        placeholder: "\u5206\u4EAB\u4F60\u7684\u9999\u6C1B\u6545\u4E8B...",
        maxlength: 100
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components__WEBPACK_IMPORTED_MODULE_2__.Input, {
        label: "\u624B\u673A\u53F7",
        value: userInfo.phone,
        onInput: function onInput(e) {
          return handleInputChange('phone', e.detail.value);
        },
        placeholder: "\u8BF7\u8F93\u5165\u624B\u673A\u53F7",
        type: "number",
        maxlength: 11
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components__WEBPACK_IMPORTED_MODULE_2__.Input, {
        label: "\u90AE\u7BB1",
        value: userInfo.email,
        onInput: function onInput(e) {
          return handleInputChange('email', e.detail.value);
        },
        placeholder: "\u8BF7\u8F93\u5165\u90AE\u7BB1\u5730\u5740",
        maxlength: 50
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
      className: "fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-6",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
        fullWidth: true,
        onClick: handleSave,
        disabled: !isEditing,
        children: "\u4FDD\u5B58"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
      className: "h-24"
    })]
  });
}

/***/ }),

/***/ "./src/packageA/my/edit.tsx":
/*!**********************************!*\
  !*** ./src/packageA/my/edit.tsx ***!
  \**********************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_my_edit_edit_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/my/edit!./edit.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/my/edit!./src/packageA/my/edit.tsx");


var config = {};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_my_edit_edit_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'packageA/my/edit', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_my_edit_edit_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/packageA/my/edit.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=edit.js.map