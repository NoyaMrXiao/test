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
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components */ "./src/components/index.ts");
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../actions/api */ "./src/actions/api.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../data/route */ "./src/data/route.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__);













function Edit() {
  var user = _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().getStorageSync('userInfo');
  console.log('从存储获取的用户信息:', user);
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({
      name: (user === null || user === void 0 ? void 0 : user.name) || '',
      avatarUrl: (user === null || user === void 0 ? void 0 : user.avatar) || (user === null || user === void 0 ? void 0 : user.avatarUrl) || '',
      phone: (user === null || user === void 0 ? void 0 : user.phone) || '',
      signature: (user === null || user === void 0 ? void 0 : user.signature) || ''
    }),
    _useState2 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState, 2),
    userInfo = _useState2[0],
    setUserInfo = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState4 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_7__["default"])(_useState3, 2),
    isEditing = _useState4[0],
    setIsEditing = _useState4[1];
  var handleInputChange = function handleInputChange(field, value) {
    setUserInfo(function (prev) {
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_8__["default"])((0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_8__["default"])({}, prev), {}, (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_9__["default"])({}, field, value));
    });
    setIsEditing(true);
  };
  var handleAvatarClick = function handleAvatarClick() {
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: function () {
        var _success = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])().m(function _callee(res) {
          var tempFilePath, _uploadData$data, uploadRes, uploadData, _t;
          return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])().w(function (_context) {
            while (1) switch (_context.n) {
              case 0:
                tempFilePath = res.tempFilePaths[0];
                _context.p = 1;
                _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showLoading({
                  title: '上传中...'
                });

                // 使用新的上传图片接口
                _context.n = 2;
                return _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().uploadFile({
                  url: _data_route__WEBPACK_IMPORTED_MODULE_5__.BASE_URL_DEV + _data_route__WEBPACK_IMPORTED_MODULE_5__.routes.launched.uploadImage.path,
                  filePath: tempFilePath,
                  name: 'image',
                  // 使用新的字段名
                  header: {
                    'Authorization': "Bearer ".concat(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().getStorageSync('token'))
                  }
                });
              case 2:
                uploadRes = _context.v;
                console.log('uploadRes', uploadRes);
                uploadData = JSON.parse(uploadRes.data);
                if (!(uploadData.success && (_uploadData$data = uploadData.data) !== null && _uploadData$data !== void 0 && _uploadData$data.url)) {
                  _context.n = 3;
                  break;
                }
                setUserInfo(function (prev) {
                  return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_8__["default"])((0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_8__["default"])({}, prev), {}, {
                    avatarUrl: uploadData.data.url
                  });
                });
                setIsEditing(true);
                _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
                  title: '头像上传成功',
                  icon: 'success'
                });
                _context.n = 4;
                break;
              case 3:
                throw new Error(uploadData.message || '上传失败');
              case 4:
                _context.n = 6;
                break;
              case 5:
                _context.p = 5;
                _t = _context.v;
                console.error('头像上传失败:', _t);
                _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
                  title: '头像上传失败',
                  icon: 'error'
                });
              case 6:
                _context.p = 6;
                _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().hideLoading();
                return _context.f(6);
              case 7:
                return _context.a(2);
            }
          }, _callee, null, [[1, 5, 6, 7]]);
        }));
        function success(_x) {
          return _success.apply(this, arguments);
        }
        return success;
      }()
    });
  };
  var handleSave = /*#__PURE__*/function () {
    var _ref = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])().m(function _callee2() {
      var updateData, response, updatedUserInfo, _t2;
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_11__["default"])().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.p = 0;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showLoading({
              title: '保存中...'
            });

            // 构建更新请求参数
            updateData = {}; // 只包含有变化的字段
            if (userInfo.name !== (user === null || user === void 0 ? void 0 : user.name)) {
              updateData.name = userInfo.name;
            }
            if (userInfo.avatarUrl !== (user === null || user === void 0 ? void 0 : user.avatar)) {
              updateData.avatar = userInfo.avatarUrl;
            }
            if (!(userInfo.phone !== (user === null || user === void 0 ? void 0 : user.phone))) {
              _context2.n = 2;
              break;
            }
            if (!(userInfo.phone && !/^1[3-9]\d{9}$/.test(userInfo.phone))) {
              _context2.n = 1;
              break;
            }
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().hideLoading();
            (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.showToast)({
              title: '请输入正确的手机号格式',
              icon: 'none'
            });
            return _context2.a(2);
          case 1:
            updateData.phone = userInfo.phone;
          case 2:
            if (userInfo.signature !== (user === null || user === void 0 ? void 0 : user.signature)) {
              updateData.signature = userInfo.signature;
            }

            // 如果没有变化，直接返回
            if (!(Object.keys(updateData).length === 0)) {
              _context2.n = 3;
              break;
            }
            (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.showToast)({
              title: '没有需要保存的更改',
              icon: 'none',
              duration: 1000
            });
            return _context2.a(2);
          case 3:
            console.log('提交的用户信息更新数据:', updateData);

            // 调用API保存用户信息
            _context2.n = 4;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_4__.request)({
              url: _data_route__WEBPACK_IMPORTED_MODULE_5__.routes.launched.updateUserInfo.path,
              isAuthRequired: true,
              options: {
                method: _data_route__WEBPACK_IMPORTED_MODULE_5__.routes.launched.updateUserInfo.method,
                data: updateData
              }
            });
          case 4:
            response = _context2.v;
            console.log('response', response);
            if (!response) {
              _context2.n = 5;
              break;
            }
            // 更新本地存储的用户信息
            updatedUserInfo = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_8__["default"])((0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_8__["default"])((0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_8__["default"])({}, user), updateData), {}, {
              // 确保字段名称一致
              avatar: updateData.avatar || (user === null || user === void 0 ? void 0 : user.avatar),
              avatarUrl: updateData.avatar || (user === null || user === void 0 ? void 0 : user.avatarUrl) || (user === null || user === void 0 ? void 0 : user.avatar)
            });
            console.log('更新前的用户信息:', user);
            console.log('更新数据:', updateData);
            console.log('更新后的用户信息:', updatedUserInfo);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().setStorageSync('userInfo', updatedUserInfo);
            (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.showToast)({
              title: '保存成功',
              icon: 'success',
              duration: 1000
            });
            setIsEditing(false);

            // 延迟返回上一页
            setTimeout(function () {
              (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.navigateBack)();
            }, 1000);
            _context2.n = 6;
            break;
          case 5:
            throw new Error('保存失败');
          case 6:
            _context2.n = 8;
            break;
          case 7:
            _context2.p = 7;
            _t2 = _context2.v;
            console.error('保存用户信息失败:', _t2);

            // 处理手机号重复错误
            if (_t2 instanceof Error && _t2.message.includes('phone')) {
              (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.showToast)({
                title: '该手机号已被其他用户使用',
                icon: 'none',
                duration: 2000
              });
            } else if (_t2 instanceof Error && _t2.message.includes('Unique constraint')) {
              (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.showToast)({
                title: '手机号已存在，请使用其他手机号',
                icon: 'none',
                duration: 2000
              });
            } else {
              (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.showToast)({
                title: _t2 instanceof Error ? _t2.message : '保存失败',
                icon: 'error'
              });
            }
          case 8:
            _context2.p = 8;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().hideLoading();
            return _context2.f(8);
          case 9:
            return _context2.a(2);
        }
      }, _callee2, null, [[0, 7, 8, 9]]);
    }));
    return function handleSave() {
      return _ref.apply(this, arguments);
    };
  }();
  var handleCancel = function handleCancel() {
    (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.navigateBack)();
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_3__.AppContainer, {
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
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
      className: "flex justify-center pt-6 pb-4",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
        className: "w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center",
        onClick: handleAvatarClick,
        children: userInfo.avatarUrl && userInfo.avatarUrl.trim() ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Image, {
          src: userInfo.avatarUrl,
          className: "w-full h-full rounded-full",
          mode: "aspectFill",
          style: {
            objectFit: 'cover',
            width: '100%',
            height: '100%'
          }
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.Text, {
          className: "text-gray-400 text-xl font-light",
          children: userInfo.name.charAt(0)
        })
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
      className: "px-6 space-y-4",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components__WEBPACK_IMPORTED_MODULE_2__.Input, {
        label: "\u59D3\u540D",
        value: userInfo.name,
        onInput: function onInput(e) {
          return handleInputChange('name', e.detail.value);
        },
        placeholder: "\u8BF7\u8F93\u5165\u59D3\u540D",
        maxlength: 20
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components__WEBPACK_IMPORTED_MODULE_2__.Input, {
        label: "\u624B\u673A\u53F7",
        value: userInfo.phone,
        onInput: function onInput(e) {
          return handleInputChange('phone', e.detail.value);
        },
        placeholder: "\u8BF7\u8F93\u5165\u624B\u673A\u53F7",
        type: "number",
        maxlength: 11
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components__WEBPACK_IMPORTED_MODULE_2__.Input, {
        label: "\u4E2A\u6027\u7B7E\u540D",
        value: userInfo.signature,
        onInput: function onInput(e) {
          return handleInputChange('signature', e.detail.value);
        },
        placeholder: "\u5199\u70B9\u4EC0\u4E48\u4ECB\u7ECD\u4E00\u4E0B\u81EA\u5DF1...",
        maxlength: 50
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
      className: "fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-6",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
        fullWidth: true,
        onClick: handleSave,
        disabled: !isEditing,
        children: "\u4FDD\u5B58"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_12__.View, {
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