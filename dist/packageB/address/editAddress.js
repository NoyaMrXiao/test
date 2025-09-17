"use strict";require("../sub-vendors.js");
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageB/address/editAddress"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/address/editAddress!./src/packageB/address/editAddress.tsx":
/*!*********************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/address/editAddress!./src/packageB/address/editAddress.tsx ***!
  \*********************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ EditAddress; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/toConsumableArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/toConsumableArray.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/actions/api */ "./src/actions/api.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var _data_areaData__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/data/areaData */ "./src/data/areaData.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__);















function EditAddress() {
  var router = (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_4__.useRouter)();
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)({
      id: '',
      userId: '',
      receiverName: '',
      receiverPhone: '',
      province: '',
      city: '',
      district: '',
      detailAddress: '',
      postalCode: '',
      addressTag: '',
      isDefault: false,
      isActive: true,
      createdAt: '',
      updatedAt: ''
    }),
    _useState2 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState, 2),
    formData = _useState2[0],
    setFormData = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)([0, 0, 0]),
    _useState4 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState3, 2),
    selectedAreaIndex = _useState4[0],
    setSelectedAreaIndex = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState6 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_8__["default"])(_useState5, 2),
    loading = _useState6[0],
    setLoading = _useState6[1];
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(function () {
    var _router$params, _router$params2;
    // 获取地址ID
    var addressId = ((_router$params = router.params) === null || _router$params === void 0 ? void 0 : _router$params.id) || ((_router$params2 = router.params) === null || _router$params2 === void 0 ? void 0 : _router$params2.addressId);
    if (addressId) {
      fetchAddressDetail(addressId);
    } else {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
        title: '地址ID不存在',
        icon: 'none'
      });
      setTimeout(function () {
        _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().navigateBack();
      }, 1500);
    }
  }, [router.params]);

  // 构建多级选择器的数据结构
  var getMultiSelectorData = function getMultiSelectorData() {
    var _areaData$selectedAre, _areaData$selectedAre2;
    var provinces = _data_areaData__WEBPACK_IMPORTED_MODULE_6__.areaData.map(function (item) {
      return item.value;
    });
    var cities = ((_areaData$selectedAre = _data_areaData__WEBPACK_IMPORTED_MODULE_6__.areaData[selectedAreaIndex[0]]) === null || _areaData$selectedAre === void 0 || (_areaData$selectedAre = _areaData$selectedAre.children) === null || _areaData$selectedAre === void 0 ? void 0 : _areaData$selectedAre.map(function (item) {
      return item.value;
    })) || [];
    var districts = ((_areaData$selectedAre2 = _data_areaData__WEBPACK_IMPORTED_MODULE_6__.areaData[selectedAreaIndex[0]]) === null || _areaData$selectedAre2 === void 0 || (_areaData$selectedAre2 = _areaData$selectedAre2.children) === null || _areaData$selectedAre2 === void 0 || (_areaData$selectedAre2 = _areaData$selectedAre2[selectedAreaIndex[1]]) === null || _areaData$selectedAre2 === void 0 ? void 0 : _areaData$selectedAre2.children) || [];
    return [provinces, cities, districts];
  };

  // 根据地址信息设置选择器索引
  var setAreaIndexByAddress = function setAreaIndexByAddress(province, city, district) {
    console.log('查找地区索引:', province, city, district);
    var provinceIndex = _data_areaData__WEBPACK_IMPORTED_MODULE_6__.areaData.findIndex(function (item) {
      return item.value === province;
    });
    console.log('省份索引:', provinceIndex);
    if (provinceIndex !== -1) {
      var _areaData$provinceInd, _areaData$provinceInd2;
      var cityIndex = ((_areaData$provinceInd = _data_areaData__WEBPACK_IMPORTED_MODULE_6__.areaData[provinceIndex].children) === null || _areaData$provinceInd === void 0 ? void 0 : _areaData$provinceInd.findIndex(function (item) {
        return item.value === city;
      })) || 0;
      console.log('城市索引:', cityIndex);

      // 修复district查找逻辑 - district是字符串数组中的元素
      var districtIndex = ((_areaData$provinceInd2 = _data_areaData__WEBPACK_IMPORTED_MODULE_6__.areaData[provinceIndex].children) === null || _areaData$provinceInd2 === void 0 || (_areaData$provinceInd2 = _areaData$provinceInd2[cityIndex]) === null || _areaData$provinceInd2 === void 0 || (_areaData$provinceInd2 = _areaData$provinceInd2.children) === null || _areaData$provinceInd2 === void 0 ? void 0 : _areaData$provinceInd2.findIndex(function (item) {
        return item === district;
      })) || 0;
      console.log('区县索引:', districtIndex);
      var newIndex = [provinceIndex, cityIndex, districtIndex];
      console.log('设置选择器索引:', newIndex);
      setSelectedAreaIndex(newIndex);
    }
  };

  // 获取地址详情
  var fetchAddressDetail = /*#__PURE__*/function () {
    var _ref = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().m(function _callee(id) {
      var res, address, _t;
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            setLoading(true);
            _context.p = 1;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showLoading({
              title: '加载中...'
            });
            _context.n = 2;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_2__.request)({
              url: _data_route__WEBPACK_IMPORTED_MODULE_3__.routes.launched.getAddressDetail.path.replace(':id', id),
              isAuthRequired: true,
              options: {
                method: _data_route__WEBPACK_IMPORTED_MODULE_3__.routes.launched.getAddressDetail.method
              }
            });
          case 2:
            res = _context.v;
            if (!res) {
              _context.n = 3;
              break;
            }
            address = res;
            console.log('获取到的地址信息:', address);
            setFormData({
              id: address.id,
              userId: address.userId,
              receiverName: address.receiverName,
              receiverPhone: address.receiverPhone,
              province: address.province,
              city: address.city,
              district: address.district || '',
              detailAddress: address.detailAddress,
              postalCode: address.postalCode || '',
              addressTag: address.addressTag || '',
              isDefault: address.isDefault,
              isActive: address.isActive,
              createdAt: address.createdAt,
              updatedAt: address.updatedAt
            });

            // 设置选择器的索引
            if (address.province && address.city && address.district) {
              console.log('设置地区索引:', address.province, address.city, address.district);
              setAreaIndexByAddress(address.province, address.city, address.district);
            }
            _context.n = 4;
            break;
          case 3:
            throw new Error('地址不存在');
          case 4:
            _context.n = 6;
            break;
          case 5:
            _context.p = 5;
            _t = _context.v;
            console.error('获取地址详情失败:', _t);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
              title: _t instanceof Error ? _t.message : '获取地址详情失败',
              icon: 'none'
            });
            setTimeout(function () {
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().navigateBack();
            }, 1500);
          case 6:
            _context.p = 6;
            setLoading(false);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().hideLoading();
            return _context.f(6);
          case 7:
            return _context.a(2);
        }
      }, _callee, null, [[1, 5, 6, 7]]);
    }));
    return function fetchAddressDetail(_x) {
      return _ref.apply(this, arguments);
    };
  }();

  // 表单验证
  var validateForm = function validateForm() {
    if (!formData.receiverName.trim()) {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
        title: '请输入收货人姓名',
        icon: 'none'
      });
      return false;
    }
    if (!formData.receiverPhone.trim()) {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
        title: '请输入手机号码',
        icon: 'none'
      });
      return false;
    }

    // 简单的手机号验证
    var phoneRegex = /^1[3-9]\d{9}$/;
    if (!phoneRegex.test(formData.receiverPhone)) {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
        title: '请输入正确的手机号码',
        icon: 'none'
      });
      return false;
    }
    if (!formData.province) {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
        title: '请选择省份',
        icon: 'none'
      });
      return false;
    }
    if (!formData.city) {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
        title: '请选择城市',
        icon: 'none'
      });
      return false;
    }
    if (!formData.district) {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
        title: '请选择区县',
        icon: 'none'
      });
      return false;
    }
    if (!formData.detailAddress.trim()) {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
        title: '请输入详细地址',
        icon: 'none'
      });
      return false;
    }
    return true;
  };

  // 提交表单
  var handleSubmit = /*#__PURE__*/function () {
    var _ref2 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().m(function _callee2() {
      var updateData, res, _t2;
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (!(!validateForm() || loading)) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2);
          case 1:
            setLoading(true);
            _context2.p = 2;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showLoading({
              title: '保存中...'
            });

            // 构建更新数据，只包含需要更新的字段
            updateData = {
              receiverName: formData.receiverName,
              receiverPhone: formData.receiverPhone,
              province: formData.province,
              city: formData.city,
              district: formData.district,
              detailAddress: formData.detailAddress,
              postalCode: formData.postalCode,
              addressTag: formData.addressTag,
              isDefault: formData.isDefault
            };
            console.log('提交的更新数据:', updateData);
            _context2.n = 3;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_2__.request)({
              url: _data_route__WEBPACK_IMPORTED_MODULE_3__.routes.launched.editAddress.path.replace(':id', formData.id),
              isAuthRequired: true,
              options: {
                method: _data_route__WEBPACK_IMPORTED_MODULE_3__.routes.launched.editAddress.method,
                data: updateData
              }
            });
          case 3:
            res = _context2.v;
            if (!res) {
              _context2.n = 4;
              break;
            }
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
              title: '编辑成功',
              icon: 'success'
            });

            // 触发地址编辑事件，传递更新后的地址信息
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().eventCenter.trigger('addressEdited', res);
            setTimeout(function () {
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().navigateBack();
            }, 1500);
            _context2.n = 5;
            break;
          case 4:
            throw new Error('编辑失败');
          case 5:
            _context2.n = 7;
            break;
          case 6:
            _context2.p = 6;
            _t2 = _context2.v;
            console.error('编辑地址失败:', _t2);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
              title: _t2 instanceof Error ? _t2.message : '编辑失败',
              icon: 'none'
            });
          case 7:
            _context2.p = 7;
            setLoading(false);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().hideLoading();
            return _context2.f(7);
          case 8:
            return _context2.a(2);
        }
      }, _callee2, null, [[2, 6, 7, 8]]);
    }));
    return function handleSubmit() {
      return _ref2.apply(this, arguments);
    };
  }();

  // 删除地址
  var handleDelete = /*#__PURE__*/function () {
    var _ref3 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().m(function _callee3() {
      var result, res, _t3;
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_10__["default"])().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            _context3.n = 1;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showModal({
              title: '确认删除',
              content: '确定要删除这个地址吗？删除后无法恢复。',
              confirmText: '删除',
              confirmColor: '#EF4444',
              cancelText: '取消'
            });
          case 1:
            result = _context3.v;
            if (result.confirm) {
              _context3.n = 2;
              break;
            }
            return _context3.a(2);
          case 2:
            setLoading(true);
            _context3.p = 3;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showLoading({
              title: '删除中...'
            });
            _context3.n = 4;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_2__.request)({
              url: _data_route__WEBPACK_IMPORTED_MODULE_3__.routes.launched.deleteAddress.path.replace(':id', formData.id),
              isAuthRequired: true,
              options: {
                method: _data_route__WEBPACK_IMPORTED_MODULE_3__.routes.launched.deleteAddress.method
              }
            });
          case 4:
            res = _context3.v;
            if (!res) {
              _context3.n = 5;
              break;
            }
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
              title: '删除成功',
              icon: 'success'
            });

            // 触发地址删除事件
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().eventCenter.trigger('addressDeleted', formData.id);
            setTimeout(function () {
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().navigateBack();
            }, 1500);
            _context3.n = 6;
            break;
          case 5:
            throw new Error('删除失败');
          case 6:
            _context3.n = 8;
            break;
          case 7:
            _context3.p = 7;
            _t3 = _context3.v;
            console.error('删除地址失败:', _t3);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
              title: _t3 instanceof Error ? _t3.message : '删除失败',
              icon: 'none'
            });
          case 8:
            _context3.p = 8;
            setLoading(false);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().hideLoading();
            return _context3.f(8);
          case 9:
            return _context3.a(2);
        }
      }, _callee3, null, [[3, 7, 8, 9]]);
    }));
    return function handleDelete() {
      return _ref3.apply(this, arguments);
    };
  }();

  // 更新表单数据
  var updateFormData = function updateFormData(key, value) {
    setFormData(function (prev) {
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_11__["default"])((0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_11__["default"])({}, prev), {}, (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_12__["default"])({}, key, value));
    });
  };

  // 多级选择器改变事件
  var handleAreaChange = function handleAreaChange(e) {
    var _areaData$value$, _areaData$value$2, _areaData$value$3;
    var value = e.detail.value;
    setSelectedAreaIndex(value);
    var province = ((_areaData$value$ = _data_areaData__WEBPACK_IMPORTED_MODULE_6__.areaData[value[0]]) === null || _areaData$value$ === void 0 ? void 0 : _areaData$value$.value) || '';
    var city = ((_areaData$value$2 = _data_areaData__WEBPACK_IMPORTED_MODULE_6__.areaData[value[0]]) === null || _areaData$value$2 === void 0 || (_areaData$value$2 = _areaData$value$2.children) === null || _areaData$value$2 === void 0 || (_areaData$value$2 = _areaData$value$2[value[1]]) === null || _areaData$value$2 === void 0 ? void 0 : _areaData$value$2.value) || '';
    var district = ((_areaData$value$3 = _data_areaData__WEBPACK_IMPORTED_MODULE_6__.areaData[value[0]]) === null || _areaData$value$3 === void 0 || (_areaData$value$3 = _areaData$value$3.children) === null || _areaData$value$3 === void 0 || (_areaData$value$3 = _areaData$value$3[value[1]]) === null || _areaData$value$3 === void 0 || (_areaData$value$3 = _areaData$value$3.children) === null || _areaData$value$3 === void 0 ? void 0 : _areaData$value$3[value[2]]) || '';
    console.log('选择器改变:', {
      province: province,
      city: city,
      district: district
    });
    updateFormData('province', province);
    updateFormData('city', city);
    updateFormData('district', district);
  };

  // 多级选择器列改变事件
  var handleAreaColumnChange = function handleAreaColumnChange(e) {
    var _e$detail = e.detail,
      column = _e$detail.column,
      value = _e$detail.value;
    var newIndex = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_13__["default"])(selectedAreaIndex);
    newIndex[column] = value;

    // 如果改变的是省份或城市，重置后面的选择
    if (column === 0) {
      newIndex[1] = 0;
      newIndex[2] = 0;
    } else if (column === 1) {
      newIndex[2] = 0;
    }
    setSelectedAreaIndex(newIndex);
  };

  // 获取当前选中的地区显示文本
  var getSelectedAreaText = function getSelectedAreaText() {
    if (formData.province && formData.city && formData.district) {
      return "".concat(formData.province, " ").concat(formData.city, " ").concat(formData.district);
    }
    return '请选择省市区';
  };
  if (loading && !formData.id) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_layout__WEBPACK_IMPORTED_MODULE_0__.AppContainer, {
      showNavigation: true,
      showTabBar: false,
      navigationConfig: {
        title: "编辑地址",
        showBack: true,
        textColor: '#000'
      },
      backgroundColor: "#f8fafc",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
        className: "flex items-center justify-center h-full",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
          className: "text-gray-500",
          children: "\u52A0\u8F7D\u4E2D..."
        })
      })
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_0__.AppContainer, {
    showNavigation: true,
    showTabBar: false,
    navigationConfig: {
      title: "编辑地址",
      showBack: true,
      textColor: '#000'
    },
    backgroundColor: "#f8fafc",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.ScrollView, {
      scrollY: true,
      className: "h-full pb-24",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
        className: "px-4 py-4",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
          className: "bg-white rounded-xl shadow-sm border border-gray-50 overflow-hidden",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
            className: "p-4 border-b border-gray-50",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
              className: "space-y-3",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
                  className: "text-sm font-medium text-gray-700 mb-2 block",
                  children: ["\u6536\u8D27\u4EBA ", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
                    className: "text-red-500",
                    children: "*"
                  })]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Input, {
                  value: formData.receiverName,
                  placeholder: "\u8BF7\u8F93\u5165\u6536\u8D27\u4EBA\u59D3\u540D",
                  className: "w-full px-3 py-2d5 bg-gray-50 rounded-lg text-gray-800 text-base border-0",
                  style: {
                    fontFamily: "'sc-font', sans-serif"
                  },
                  onInput: function onInput(e) {
                    return updateFormData('receiverName', e.detail.value);
                  },
                  maxlength: 20
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
                  className: "text-sm font-medium text-gray-700 mb-2 block",
                  children: ["\u624B\u673A\u53F7\u7801 ", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
                    className: "text-red-500",
                    children: "*"
                  })]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Input, {
                  value: formData.receiverPhone,
                  placeholder: "\u8BF7\u8F93\u5165\u624B\u673A\u53F7\u7801",
                  type: "number",
                  maxlength: 11,
                  className: "w-full px-3 py-2d5 bg-gray-50 rounded-lg text-gray-800 text-base border-0",
                  style: {
                    fontFamily: "'sc-font', sans-serif"
                  },
                  onInput: function onInput(e) {
                    return updateFormData('receiverPhone', e.detail.value);
                  }
                })]
              })]
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
            className: "p-4 border-b border-gray-50",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
              className: "space-y-3",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
                  className: "text-sm font-medium text-gray-700 mb-2 block",
                  children: ["\u6240\u5728\u5730\u533A ", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
                    className: "text-red-500",
                    children: "*"
                  })]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Picker, {
                  mode: "multiSelector",
                  range: getMultiSelectorData(),
                  value: selectedAreaIndex,
                  onChange: handleAreaChange,
                  onColumnChange: handleAreaColumnChange,
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                    className: "w-full px-3 py-2d5 bg-gray-50 rounded-lg flex items-center justify-between",
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
                      className: "text-base ".concat(formData.province ? 'text-gray-800' : 'text-gray-400'),
                      children: getSelectedAreaText()
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
                      className: "text-gray-400",
                      children: "\u203A"
                    })]
                  })
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
                  className: "text-sm font-medium text-gray-700 mb-2 block",
                  children: ["\u8BE6\u7EC6\u5730\u5740 ", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
                    className: "text-red-500",
                    children: "*"
                  })]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Input, {
                  value: formData.detailAddress,
                  placeholder: "\u8BF7\u8F93\u5165\u8BE6\u7EC6\u5730\u5740\uFF0C\u5982\u8857\u9053\u3001\u95E8\u724C\u53F7\u7B49",
                  className: "w-full px-3 py-2d5 bg-gray-50 rounded-lg text-gray-800 text-base border-0",
                  style: {
                    fontFamily: "'sc-font', sans-serif"
                  },
                  onInput: function onInput(e) {
                    return updateFormData('detailAddress', e.detail.value);
                  },
                  maxlength: 100
                })]
              })]
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
            className: "p-4",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
              className: "flex items-center justify-between",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
                className: "flex items-center gap-2",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
                  className: "text-sm font-medium text-gray-700",
                  children: "\u8BBE\u4E3A\u9ED8\u8BA4\u5730\u5740"
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Switch, {
                checked: formData.isDefault,
                onChange: function onChange(e) {
                  return updateFormData('isDefault', e.detail.value);
                },
                color: "#3B82F6"
              })]
            })
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
          className: "mt-3 p-3 bg-blue-50 rounded-lg",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
            className: "flex items-start gap-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
              className: "text-blue-500 text-sm",
              children: "\uD83D\uDCA1"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
              className: "text-blue-700 text-xs leading-relaxed",
              children: "\u8BF7\u786E\u4FDD\u6536\u8D27\u4EBA\u59D3\u540D\u4E0E\u8EAB\u4EFD\u8BC1\u4E00\u81F4\uFF0C\u624B\u673A\u53F7\u7801\u51C6\u786E\u65E0\u8BEF"
            })]
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
          className: "mt-3 p-3 bg-red-50 rounded-lg",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
            className: "flex items-start gap-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
              className: "text-red-500 text-sm",
              children: "\u26A0\uFE0F"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.Text, {
              className: "text-red-700 text-xs leading-relaxed",
              children: "\u5220\u9664\u5730\u5740\u540E\u5C06\u65E0\u6CD5\u6062\u590D\uFF0C\u8BF7\u8C28\u614E\u64CD\u4F5C"
            })]
          })
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
      className: "fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_layout__WEBPACK_IMPORTED_MODULE_0__.TabContain, {
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_14__.View, {
          className: "flex gap-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components__WEBPACK_IMPORTED_MODULE_5__.Button, {
            variant: "secondary",
            size: "lg",
            className: "flex-1 bg-red-500 hovercbg-red-600 text-white",
            onClick: handleDelete,
            disabled: loading,
            children: "\u5220\u9664\u5730\u5740"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components__WEBPACK_IMPORTED_MODULE_5__.Button, {
            variant: "primary",
            size: "lg",
            className: "flex-1",
            onClick: handleSubmit,
            disabled: loading,
            children: loading ? '保存中...' : '保存地址'
          })]
        })
      })
    })]
  });
}

/***/ }),

/***/ "./src/packageB/address/editAddress.tsx":
/*!**********************************************!*\
  !*** ./src/packageB/address/editAddress.tsx ***!
  \**********************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_address_editAddress_editAddress_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/address/editAddress!./editAddress.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/address/editAddress!./src/packageB/address/editAddress.tsx");


var config = {"navigationBarTitleText":"编辑地址","navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","navigationStyle":"custom"};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_address_editAddress_editAddress_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'packageB/address/editAddress', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_address_editAddress_editAddress_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/packageB/address/editAddress.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=editAddress.js.map