"use strict";require("../sub-vendors.js");
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageB/address/addAddress"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/address/addAddress!./src/packageB/address/addAddress.tsx":
/*!*******************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/address/addAddress!./src/packageB/address/addAddress.tsx ***!
  \*******************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ AddAddress; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/toConsumableArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/toConsumableArray.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/actions/api */ "./src/actions/api.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var _data_areaData__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/data/areaData */ "./src/data/areaData.ts");
/* harmony import */ var _data_config__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/data/config */ "./src/data/config.ts");
/* harmony import */ var _components_business_AddressPickerModal__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/components/business/AddressPickerModal */ "./src/components/business/AddressPickerModal.tsx");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__);



















function AddAddress() {
  var router = (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_4__.useRouter)();
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)({
      receiverName: '',
      receiverPhone: '',
      province: '',
      city: '',
      district: '',
      detailAddress: '',
      isDefault: false
    }),
    _useState2 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_11__["default"])(_useState, 2),
    formData = _useState2[0],
    setFormData = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)([0, 0, 0]),
    _useState4 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_11__["default"])(_useState3, 2),
    selectedAreaIndex = _useState4[0],
    setSelectedAreaIndex = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState6 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_11__["default"])(_useState5, 2),
    isFromConfirmOrder = _useState6[0],
    setIsFromConfirmOrder = _useState6[1];

  // 地址选择弹窗相关状态
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState8 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_11__["default"])(_useState7, 2),
    showAddressPicker = _useState8[0],
    setShowAddressPicker = _useState8[1];
  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)([]),
    _useState0 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_11__["default"])(_useState9, 2),
    addressOptions = _useState0[0],
    setAddressOptions = _useState0[1];

  // 检查页面来源
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(function () {
    var _router$params;
    var from = (_router$params = router.params) === null || _router$params === void 0 ? void 0 : _router$params.from;
    if (from === 'confirmOrder') {
      setIsFromConfirmOrder(true);
    }
  }, [router.params]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(function () {
    // 页面加载时检查定位授权状态
    checkLocationAuth();
  }, []);

  // 检查定位授权状态
  var checkLocationAuth = /*#__PURE__*/function () {
    var _ref = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_12__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_13__["default"])().m(function _callee() {
      var authResult, _t;
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_13__["default"])().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.p = 0;
            _context.n = 1;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().getSetting();
          case 1:
            authResult = _context.v;
            if (authResult.authSetting['scope.userLocation'] === true) {
              // 用户已经授权，自动获取定位
              getCurrentLocation();
            } else if (authResult.authSetting['scope.userLocation'] === false) {
              // 用户已经拒绝授权，不自动定位
              console.log('用户已拒绝定位授权，不自动定位');
            } else {
              // 用户还未选择，不自动定位，等用户点击定位按钮时再请求授权
              console.log('用户未选择定位授权，不自动定位');
            }
            _context.n = 3;
            break;
          case 2:
            _context.p = 2;
            _t = _context.v;
            console.error('检查定位授权失败:', _t);
          case 3:
            return _context.a(2);
        }
      }, _callee, null, [[0, 2]]);
    }));
    return function checkLocationAuth() {
      return _ref.apply(this, arguments);
    };
  }();

  // 获取当前定位
  var getCurrentLocation = /*#__PURE__*/function () {
    var _ref2 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_12__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_13__["default"])().m(function _callee2() {
      var locationResult, _t2;
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_13__["default"])().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.p = 0;
            // 显示加载提示
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showLoading({
              title: '正在获取定位...',
              mask: true
            });

            // 获取当前位置
            _context2.n = 1;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().getLocation({
              type: 'gcj02',
              // 返回可以用于微信地图的坐标
              isHighAccuracy: true,
              highAccuracyExpireTime: 4000
            });
          case 1:
            locationResult = _context2.v;
            console.log('定位结果:', locationResult);

            // 逆地理编码获取详细地址
            _context2.n = 2;
            return reverseGeocode(locationResult.latitude, locationResult.longitude);
          case 2:
            _context2.n = 4;
            break;
          case 3:
            _context2.p = 3;
            _t2 = _context2.v;
            console.error('获取定位失败:', _t2);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().hideLoading();

            // 显示错误提示
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
              title: '获取定位失败，请手动选择地址',
              icon: 'none',
              duration: 3000
            });
          case 4:
            return _context2.a(2);
        }
      }, _callee2, null, [[0, 3]]);
    }));
    return function getCurrentLocation() {
      return _ref2.apply(this, arguments);
    };
  }();

  // 请求定位授权并获取定位
  var requestLocationAuth = /*#__PURE__*/function () {
    var _ref3 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_12__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_13__["default"])().m(function _callee3() {
      var auth, _t3;
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_13__["default"])().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            _context3.p = 0;
            _context3.n = 1;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().authorize({
              scope: 'scope.userLocation'
            });
          case 1:
            auth = _context3.v;
            if (auth) {
              _context3.n = 2;
              break;
            }
            throw new Error('用户拒绝授权定位');
          case 2:
            _context3.n = 3;
            return getCurrentLocation();
          case 3:
            _context3.n = 5;
            break;
          case 4:
            _context3.p = 4;
            _t3 = _context3.v;
            console.error('请求定位授权失败:', _t3);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
              title: '需要定位权限才能获取位置',
              icon: 'none',
              duration: 3000
            });
          case 5:
            return _context3.a(2);
        }
      }, _callee3, null, [[0, 4]]);
    }));
    return function requestLocationAuth() {
      return _ref3.apply(this, arguments);
    };
  }();

  // 逆地理编码 - 将经纬度转换为地址
  var reverseGeocode = /*#__PURE__*/function () {
    var _ref4 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_12__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_13__["default"])().m(function _callee4(latitude, longitude) {
      var _t4, _t5;
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_13__["default"])().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            _context4.p = 0;
            _context4.n = 1;
            return reverseGeocodeWithAmap(latitude, longitude);
          case 1:
            _context4.n = 6;
            break;
          case 2:
            _context4.p = 2;
            _t4 = _context4.v;
            console.error('高德地图逆地理编码失败:', _t4);

            // 尝试使用腾讯地图作为备用
            _context4.p = 3;
            _context4.n = 4;
            return reverseGeocodeWithTencent(latitude, longitude);
          case 4:
            _context4.n = 6;
            break;
          case 5:
            _context4.p = 5;
            _t5 = _context4.v;
            console.error('腾讯地图逆地理编码也失败:', _t5);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().hideLoading();

            // 如果所有逆地理编码都失败，至少显示经纬度信息
            setFormData(function (prev) {
              return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__["default"])((0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__["default"])({}, prev), {}, {
                detailAddress: "\u7ECF\u5EA6: ".concat(longitude, ", \u7EAC\u5EA6: ").concat(latitude)
              });
            });
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
              title: '获取地址详情失败，请手动输入',
              icon: 'none',
              duration: 3000
            });
          case 6:
            return _context4.a(2);
        }
      }, _callee4, null, [[3, 5], [0, 2]]);
    }));
    return function reverseGeocode(_x, _x2) {
      return _ref4.apply(this, arguments);
    };
  }();

  // 使用高德地图进行逆地理编码（主要方案）
  var reverseGeocodeWithAmap = /*#__PURE__*/function () {
    var _ref5 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_12__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_13__["default"])().m(function _callee5(latitude, longitude) {
      var response, result, addressComponent, options, provinceStr, cityStr, districtStr, _t6;
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_13__["default"])().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            _context5.p = 0;
            _context5.n = 1;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().request({
              url: _data_config__WEBPACK_IMPORTED_MODULE_7__.MAP_CONFIG.AMAP.REVERSE_GEOCODE_URL,
              method: 'GET',
              data: {
                location: "".concat(longitude, ",").concat(latitude),
                // 高德地图使用经度,纬度格式
                key: _data_config__WEBPACK_IMPORTED_MODULE_7__.MAP_CONFIG.AMAP.API_KEY,
                extensions: 'all'
              }
            });
          case 1:
            response = _context5.v;
            if (!(response.statusCode === 200 && response.data.status === '1')) {
              _context5.n = 2;
              break;
            }
            result = response.data.regeocode;
            addressComponent = result.addressComponent;
            console.log('高德地图逆地理编码结果:', result);

            // 构建地址选项列表
            options = []; // 添加主要地址
            if (result.formatted_address) {
              options.push({
                name: '当前位置',
                address: result.formatted_address,
                type: 'current',
                addressComponent: addressComponent
              });
            }

            // 添加POI地址（兴趣点）
            if (result.pois && result.pois.length > 0) {
              result.pois.forEach(function (poi) {
                options.push({
                  name: poi.name || '附近位置',
                  address: poi.address || poi.name,
                  distance: poi.distance ? "".concat(Math.round(poi.distance), "\u7C73") : undefined,
                  type: 'poi',
                  addressComponent: addressComponent // POI也使用相同的地址组件
                });
              });
            }

            // 添加周边地址
            if (result.aois && result.aois.length > 0) {
              result.aois.forEach(function (aoi) {
                options.push({
                  name: aoi.name || '周边位置',
                  address: aoi.address || aoi.name,
                  distance: aoi.distance ? "".concat(Math.round(aoi.distance), "\u7C73") : undefined,
                  type: 'aoi',
                  addressComponent: addressComponent // AOI也使用相同的地址组件
                });
              });
            }

            // 如果没有找到任何地址，至少添加一个基于坐标的地址
            if (options.length === 0) {
              options.push({
                name: '当前位置',
                address: "".concat(addressComponent.province || '').concat(addressComponent.city || '').concat(addressComponent.district || ''),
                type: 'current',
                addressComponent: addressComponent
              });
            }

            // 直接自动填充所在地区
            console.log('自动填充地区信息:', {
              province: addressComponent.province,
              city: addressComponent.city,
              district: addressComponent.district
            });
            setFormData(function (prev) {
              return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__["default"])((0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__["default"])({}, prev), {}, {
                province: Array.isArray(addressComponent.province) ? addressComponent.province[0] || '' : addressComponent.province || '',
                city: Array.isArray(addressComponent.city) ? addressComponent.city[0] || '' : addressComponent.city || '',
                district: Array.isArray(addressComponent.district) ? addressComponent.district[0] || '' : addressComponent.district || ''
              });
            });

            // 更新地区选择器索引
            provinceStr = Array.isArray(addressComponent.province) ? addressComponent.province[0] || '' : addressComponent.province || '';
            cityStr = Array.isArray(addressComponent.city) ? addressComponent.city[0] || '' : addressComponent.city || '';
            districtStr = Array.isArray(addressComponent.district) ? addressComponent.district[0] || '' : addressComponent.district || '';
            updateAreaIndexFromAddress(provinceStr, cityStr, districtStr);

            // 更新地址选项
            setAddressOptions(options);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().hideLoading();

            // 自动填充第一个地址作为默认选择
            if (options.length > 0) {
              setFormData(function (prev) {
                return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__["default"])((0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__["default"])({}, prev), {}, {
                  detailAddress: options[0].address
                });
              });
            }
            _context5.n = 3;
            break;
          case 2:
            throw new Error('高德地图逆地理编码失败');
          case 3:
            _context5.n = 5;
            break;
          case 4:
            _context5.p = 4;
            _t6 = _context5.v;
            console.error('高德地图逆地理编码失败:', _t6);
            throw _t6;
          case 5:
            return _context5.a(2);
        }
      }, _callee5, null, [[0, 4]]);
    }));
    return function reverseGeocodeWithAmap(_x3, _x4) {
      return _ref5.apply(this, arguments);
    };
  }();

  // 使用腾讯地图进行逆地理编码（备用方案）
  var reverseGeocodeWithTencent = /*#__PURE__*/function () {
    var _ref6 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_12__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_13__["default"])().m(function _callee6(latitude, longitude) {
      var response, result, addressComponent, options, provinceStr, cityStr, districtStr, _t7;
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_13__["default"])().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            _context6.p = 0;
            _context6.n = 1;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().request({
              url: _data_config__WEBPACK_IMPORTED_MODULE_7__.MAP_CONFIG.TENCENT_MAP.REVERSE_GEOCODE_URL,
              method: 'GET',
              data: {
                location: "".concat(latitude, ",").concat(longitude),
                key: _data_config__WEBPACK_IMPORTED_MODULE_7__.MAP_CONFIG.TENCENT_MAP.API_KEY,
                get_poi: 1
              }
            });
          case 1:
            response = _context6.v;
            if (!(response.statusCode === 200 && response.data.status === 0)) {
              _context6.n = 2;
              break;
            }
            result = response.data.result;
            addressComponent = result.address_component;
            console.log('腾讯地图逆地理编码结果:', result);

            // 构建地址选项
            options = [{
              name: '当前位置',
              address: result.address || '',
              type: 'current',
              addressComponent: addressComponent
            }]; // 更新地址选项
            setAddressOptions(options);

            // 更新表单数据
            provinceStr = Array.isArray(addressComponent.province) ? addressComponent.province[0] || '' : addressComponent.province || '';
            cityStr = Array.isArray(addressComponent.city) ? addressComponent.city[0] || '' : addressComponent.city || '';
            districtStr = Array.isArray(addressComponent.district) ? addressComponent.district[0] || '' : addressComponent.district || '';
            setFormData(function (prev) {
              return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__["default"])((0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__["default"])({}, prev), {}, {
                province: provinceStr,
                city: cityStr,
                district: districtStr,
                detailAddress: result.address || ''
              });
            });

            // 更新地区选择器的索引
            updateAreaIndexFromAddress(provinceStr, cityStr, districtStr);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().hideLoading();
            _context6.n = 3;
            break;
          case 2:
            throw new Error('腾讯地图逆地理编码失败');
          case 3:
            _context6.n = 5;
            break;
          case 4:
            _context6.p = 4;
            _t7 = _context6.v;
            console.error('腾讯地图逆地理编码失败:', _t7);
            throw _t7;
          case 5:
            return _context6.a(2);
        }
      }, _callee6, null, [[0, 4]]);
    }));
    return function reverseGeocodeWithTencent(_x5, _x6) {
      return _ref6.apply(this, arguments);
    };
  }();

  // 根据地址信息更新地区选择器索引
  var updateAreaIndexFromAddress = function updateAreaIndexFromAddress(province, city, district) {
    try {
      var _areaData$provinceInd2, _areaData$provinceInd3;
      console.log('更新地区索引:', {
        province: province,
        city: city,
        district: district
      });

      // 省份名称映射（处理高德地图和areaData的差异）
      var provinceMapping = {
        '上海市': '上海',
        '北京市': '北京',
        '天津市': '天津',
        '重庆市': '重庆',
        '内蒙古自治区': '内蒙古',
        '新疆维吾尔自治区': '新疆',
        '西藏自治区': '西藏',
        '宁夏回族自治区': '宁夏',
        '广西壮族自治区': '广西',
        '香港特别行政区': '香港',
        '澳门特别行政区': '澳门'
      };

      // 使用映射后的省份名称查找
      var mappedProvince = provinceMapping[province] || province;
      var provinceIndex = _data_areaData__WEBPACK_IMPORTED_MODULE_6__.areaData.findIndex(function (item) {
        return item.value === mappedProvince;
      });
      if (provinceIndex === -1) {
        console.log('未找到省份:', province, '映射后:', mappedProvince);
        return;
      }

      // 处理城市为空的情况，使用默认城市
      var actualCity = city;
      if (!city || city === '') {
        var _areaData$provinceInd;
        // 如果城市为空，使用该省份的第一个城市（通常是"市辖区"）
        actualCity = ((_areaData$provinceInd = _data_areaData__WEBPACK_IMPORTED_MODULE_6__.areaData[provinceIndex]) === null || _areaData$provinceInd === void 0 || (_areaData$provinceInd = _areaData$provinceInd.children) === null || _areaData$provinceInd === void 0 || (_areaData$provinceInd = _areaData$provinceInd[0]) === null || _areaData$provinceInd === void 0 ? void 0 : _areaData$provinceInd.value) || '';
        console.log('城市为空，使用默认城市:', actualCity);
      }

      // 查找城市索引
      var cityIndex = ((_areaData$provinceInd2 = _data_areaData__WEBPACK_IMPORTED_MODULE_6__.areaData[provinceIndex]) === null || _areaData$provinceInd2 === void 0 || (_areaData$provinceInd2 = _areaData$provinceInd2.children) === null || _areaData$provinceInd2 === void 0 ? void 0 : _areaData$provinceInd2.findIndex(function (item) {
        return item.value === actualCity;
      })) || 0;
      if (cityIndex === -1) {
        console.log('未找到城市:', actualCity);
        return;
      }

      // 查找区县索引（区县是字符串数组）
      var districtIndex = ((_areaData$provinceInd3 = _data_areaData__WEBPACK_IMPORTED_MODULE_6__.areaData[provinceIndex]) === null || _areaData$provinceInd3 === void 0 || (_areaData$provinceInd3 = _areaData$provinceInd3.children) === null || _areaData$provinceInd3 === void 0 || (_areaData$provinceInd3 = _areaData$provinceInd3[cityIndex]) === null || _areaData$provinceInd3 === void 0 || (_areaData$provinceInd3 = _areaData$provinceInd3.children) === null || _areaData$provinceInd3 === void 0 ? void 0 : _areaData$provinceInd3.findIndex(function (item) {
        return item === district;
      })) || 0;
      if (districtIndex === -1) {
        console.log('未找到区县:', district);
        return;
      }
      console.log('找到的索引:', [provinceIndex, cityIndex, districtIndex]);

      // 更新索引
      setSelectedAreaIndex([provinceIndex, cityIndex, districtIndex]);

      // 更新表单数据，使用映射后的省份名称和实际的城市名称
      setFormData(function (prev) {
        return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__["default"])((0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__["default"])({}, prev), {}, {
          province: mappedProvince,
          city: actualCity,
          district: district
        });
      });
    } catch (error) {
      console.error('更新地区索引失败:', error);
    }
  };

  // 选择地址
  var handleSelectAddress = function handleSelectAddress(selectedOption) {
    // 将选中的地址名称和地址拼接设置到详细地址字段
    var fullAddress = "".concat(selectedOption.name, " ").concat(selectedOption.address).trim();
    setFormData(function (prev) {
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__["default"])((0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__["default"])({}, prev), {}, {
        detailAddress: fullAddress
      });
    });

    // 关闭弹窗
    setShowAddressPicker(false);
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
      title: '地址已选择',
      icon: 'success',
      duration: 1500
    });
  };

  // 关闭地址选择弹窗
  var handleCloseAddressPicker = function handleCloseAddressPicker() {
    setShowAddressPicker(false);
  };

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

  // 表单验证
  var validateForm = function validateForm() {
    var _formData$receiverNam, _formData$receiverPho, _formData$detailAddre;
    if (!((_formData$receiverNam = formData.receiverName) !== null && _formData$receiverNam !== void 0 && _formData$receiverNam.trim())) {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
        title: '请输入收货人姓名',
        icon: 'none'
      });
      return false;
    }
    if (!((_formData$receiverPho = formData.receiverPhone) !== null && _formData$receiverPho !== void 0 && _formData$receiverPho.trim())) {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
        title: '请输入手机号码',
        icon: 'none'
      });
      return false;
    }

    // 简单的手机号验证
    var phoneRegex = /^1[3-9]\d{9}$/;
    if (!phoneRegex.test(formData.receiverPhone || '')) {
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
    if (!((_formData$detailAddre = formData.detailAddress) !== null && _formData$detailAddre !== void 0 && _formData$detailAddre.trim())) {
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
    var _ref7 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_12__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_13__["default"])().m(function _callee7() {
      var res, _t8;
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_13__["default"])().w(function (_context7) {
        while (1) switch (_context7.n) {
          case 0:
            if (validateForm()) {
              _context7.n = 1;
              break;
            }
            return _context7.a(2);
          case 1:
            _context7.p = 1;
            // 调试：打印提交的数据
            console.log('提交的地址数据:', formData);
            _context7.n = 2;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_2__.request)({
              url: _data_route__WEBPACK_IMPORTED_MODULE_3__.routes.launched.addAddress.path,
              isAuthRequired: true,
              options: {
                method: _data_route__WEBPACK_IMPORTED_MODULE_3__.routes.launched.addAddress.method,
                data: formData
              }
            });
          case 2:
            res = _context7.v;
            if (!res) {
              _context7.n = 3;
              break;
            }
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
              title: '添加成功',
              icon: 'success'
            });

            // 触发地址添加事件
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().eventCenter.trigger('addressAdded', res);

            // 如果是从确认订单页面来的，自动选择新地址并返回
            if (isFromConfirmOrder) {
              // 延迟一下，确保事件被触发
              setTimeout(function () {
                _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().navigateBack();
              }, 500);
            } else {
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().navigateBack();
            }
            _context7.n = 4;
            break;
          case 3:
            throw new Error('添加失败');
          case 4:
            _context7.n = 6;
            break;
          case 5:
            _context7.p = 5;
            _t8 = _context7.v;
            console.error('添加地址失败:', _t8);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
              title: '添加失败',
              icon: 'none'
            });
          case 6:
            return _context7.a(2);
        }
      }, _callee7, null, [[1, 5]]);
    }));
    return function handleSubmit() {
      return _ref7.apply(this, arguments);
    };
  }();

  // 更新表单数据
  var updateFormData = function updateFormData(key, value) {
    setFormData(function (prev) {
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__["default"])((0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__["default"])({}, prev), {}, (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_15__["default"])({}, key, value));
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
    console.log('地区选择器改变:', {
      province: province,
      city: city,
      district: district,
      value: value
    });
    updateFormData('province', province);
    updateFormData('city', city);
    updateFormData('district', district);
  };

  // 多级选择器列改变事件
  var handleAreaColumnChange = function handleAreaColumnChange(e) {
    var _areaData$newIndex$, _areaData$newIndex$2, _areaData$newIndex$3;
    var _e$detail = e.detail,
      column = _e$detail.column,
      value = _e$detail.value;
    var newIndex = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_16__["default"])(selectedAreaIndex);
    newIndex[column] = value;

    // 如果改变的是省份或城市，重置后面的选择
    if (column === 0) {
      newIndex[1] = 0;
      newIndex[2] = 0;
    } else if (column === 1) {
      newIndex[2] = 0;
    }
    setSelectedAreaIndex(newIndex);

    // 更新表单数据
    var province = ((_areaData$newIndex$ = _data_areaData__WEBPACK_IMPORTED_MODULE_6__.areaData[newIndex[0]]) === null || _areaData$newIndex$ === void 0 ? void 0 : _areaData$newIndex$.value) || '';
    var city = ((_areaData$newIndex$2 = _data_areaData__WEBPACK_IMPORTED_MODULE_6__.areaData[newIndex[0]]) === null || _areaData$newIndex$2 === void 0 || (_areaData$newIndex$2 = _areaData$newIndex$2.children) === null || _areaData$newIndex$2 === void 0 || (_areaData$newIndex$2 = _areaData$newIndex$2[newIndex[1]]) === null || _areaData$newIndex$2 === void 0 ? void 0 : _areaData$newIndex$2.value) || '';
    var district = ((_areaData$newIndex$3 = _data_areaData__WEBPACK_IMPORTED_MODULE_6__.areaData[newIndex[0]]) === null || _areaData$newIndex$3 === void 0 || (_areaData$newIndex$3 = _areaData$newIndex$3.children) === null || _areaData$newIndex$3 === void 0 || (_areaData$newIndex$3 = _areaData$newIndex$3[newIndex[1]]) === null || _areaData$newIndex$3 === void 0 || (_areaData$newIndex$3 = _areaData$newIndex$3.children) === null || _areaData$newIndex$3 === void 0 ? void 0 : _areaData$newIndex$3[newIndex[2]]) || '';
    console.log('列改变更新表单数据:', {
      province: province,
      city: city,
      district: district,
      newIndex: newIndex
    });
    updateFormData('province', province);
    updateFormData('city', city);
    updateFormData('district', district);
  };

  // 获取当前选中的地区显示文本
  var getSelectedAreaText = function getSelectedAreaText() {
    if (formData.province && formData.city && formData.district) {
      return "".concat(formData.province, " ").concat(formData.city, " ").concat(formData.district);
    }
    return '请选择省市区';
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_0__.AppContainer, {
    showNavigation: true,
    showTabBar: false,
    navigationConfig: {
      title: "添加地址",
      showBack: true,
      textColor: '#000'
    },
    backgroundColor: "#f8fafc",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.ScrollView, {
      scrollY: true,
      className: "h-full pb-24",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.View, {
        className: "px-4 py-4",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.View, {
          className: "bg-white rounded-xl shadow-sm border border-gray-50 overflow-hidden",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.View, {
            className: "p-4 border-b border-gray-50",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.View, {
              className: "space-y-3",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.View, {
                className: "flex items-center justify-between",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Text, {
                  className: "text-sm font-medium text-gray-700",
                  children: ["\u6536\u8D27\u4EBA ", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Text, {
                    className: "text-red-500",
                    children: "*"
                  })]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Input, {
                  value: formData.receiverName || '',
                  placeholder: "\u8BF7\u8F93\u5165\u6536\u8D27\u4EBA\u59D3\u540D",
                  className: "w-2s3 ml-3 px-3 py-2d5 bg-gray-50 rounded-lg text-gray-800 text-sm border-0 text-right",
                  style: {
                    fontFamily: "'sc-font', sans-serif"
                  },
                  onInput: function onInput(e) {
                    return updateFormData('receiverName', e.detail.value);
                  },
                  maxlength: 20
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.View, {
                className: "flex items-center justify-between",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Text, {
                  className: "text-sm font-medium text-gray-700",
                  children: ["\u624B\u673A\u53F7\u7801 ", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Text, {
                    className: "text-red-500",
                    children: "*"
                  })]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Input, {
                  value: formData.receiverPhone || '',
                  placeholder: "\u8BF7\u8F93\u5165\u624B\u673A\u53F7\u7801",
                  type: "number",
                  maxlength: 11,
                  className: "w-2s3 ml-3 px-3 py-2d5 bg-gray-50 rounded-lg text-gray-800 text-sm border-0 text-right",
                  style: {
                    fontFamily: "'sc-font', sans-serif"
                  },
                  onInput: function onInput(e) {
                    return updateFormData('receiverPhone', e.detail.value);
                  }
                })]
              })]
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.View, {
            className: "p-4 border-b border-gray-50",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.View, {
              className: "space-y-3",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.View, {
                className: "flex items-center justify-between",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Text, {
                  className: "text-sm font-medium text-gray-700",
                  children: ["\u6240\u5728\u5730\u533A ", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Text, {
                    className: "text-red-500",
                    children: "*"
                  })]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Picker, {
                  mode: "multiSelector",
                  range: getMultiSelectorData(),
                  value: selectedAreaIndex,
                  onChange: handleAreaChange,
                  onColumnChange: handleAreaColumnChange,
                  className: "w-2s3 ml-3 px-3 py-2d5 bg-gray-50 rounded-lg flex items-center justify-end",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Text, {
                    className: "text-sm flex-1 text-right ".concat(formData.province ? 'text-gray-800' : 'text-gray-400'),
                    children: getSelectedAreaText()
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Text, {
                    className: "text-gray-400 text-lg ml-2",
                    children: "\u203A"
                  })]
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.View, {
                className: "flex items-start justify-between",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Text, {
                  className: "text-sm flex-shrink-0 font-medium text-gray-700 mt-2",
                  children: ["\u8BE6\u7EC6\u5730\u5740 ", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Text, {
                    className: "text-red-500",
                    children: "*"
                  })]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.View, {
                  className: "w-2s3 ml-3 flex items-start gap-2",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Textarea, {
                    value: formData.detailAddress || '',
                    placeholder: "\u8BF7\u8F93\u5165\u8BE6\u7EC6\u5730\u5740",
                    className: "flex-1 w-full px-3 py-2d5 bg-gray-50 rounded-lg text-gray-800 text-sm border-0 resize-none",
                    style: {
                      fontFamily: "'sc-font', sans-serif"
                    },
                    onInput: function onInput(e) {
                      return updateFormData('detailAddress', e.detail.value);
                    },
                    maxlength: 100,
                    autoHeight: true,
                    showConfirmBar: false
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.View, {
                    onClick: function onClick() {
                      if (addressOptions.length > 0) {
                        setShowAddressPicker(true);
                      } else {
                        requestLocationAuth();
                      }
                    },
                    className: "flex flex-col items-center gap-1",
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.View, {
                      className: "w-6 h-6 rounded-full flex items-center justify-center ".concat(addressOptions.length > 0 ? 'bg-green-50' : 'bg-blue-50'),
                      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Image, {
                        src: _assets__WEBPACK_IMPORTED_MODULE_9__.map,
                        className: "w-4 h-4",
                        mode: "aspectFit"
                      })
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Text, {
                      className: "text-xs ".concat(addressOptions.length > 0 ? 'text-green-600' : 'text-gray-600'),
                      children: addressOptions.length > 0 ? '选择' : '定位'
                    })]
                  })]
                })]
              })]
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.View, {
            className: "p-4",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.View, {
              className: "flex items-center justify-between",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.View, {
                className: "flex items-center gap-2",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Text, {
                  className: "text-sm font-medium text-gray-700",
                  children: "\u8BBE\u4E3A\u9ED8\u8BA4\u5730\u5740"
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Switch, {
                checked: formData.isDefault,
                onChange: function onChange(e) {
                  return updateFormData('isDefault', e.detail.value);
                },
                color: "#3B82F6"
              })]
            })
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.View, {
          className: "mt-3 p-3 bg-blue-50 rounded-lg",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.View, {
            className: "flex items-start gap-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Text, {
              className: "text-blue-500 text-sm",
              children: "\uD83D\uDCA1"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.Text, {
              className: "text-blue-700 text-xs leading-relaxed",
              children: "\u8BF7\u786E\u4FDD\u6536\u8D27\u4EBA\u59D3\u540D\u4E0E\u8EAB\u4EFD\u8BC1\u4E00\u81F4\uFF0C\u624B\u673A\u53F7\u7801\u51C6\u786E\u65E0\u8BEF"
            })]
          })
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_17__.View, {
      className: "fixed w-full bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_components_layout__WEBPACK_IMPORTED_MODULE_0__.TabContain, {
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_components__WEBPACK_IMPORTED_MODULE_5__.Button, {
          variant: "primary",
          size: "lg",
          className: "w-full",
          onClick: handleSubmit,
          children: "\u4FDD\u5B58\u5730\u5740"
        })
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_components_business_AddressPickerModal__WEBPACK_IMPORTED_MODULE_8__.AddressPickerModal, {
      visible: showAddressPicker,
      addressOptions: addressOptions,
      onClose: handleCloseAddressPicker,
      onSelectAddress: handleSelectAddress
    })]
  });
}

/***/ }),

/***/ "./src/components/business/AddressPickerModal.tsx":
/*!********************************************************!*\
  !*** ./src/components/business/AddressPickerModal.tsx ***!
  \********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AddressPickerModal": function() { return /* binding */ AddressPickerModal; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _ui_BottomSheet__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../ui/BottomSheet */ "./src/components/ui/BottomSheet.tsx");
/* harmony import */ var _ui_Button__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../ui/Button */ "./src/components/ui/Button.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);




function AddressPickerModal(_ref) {
  var visible = _ref.visible,
    addressOptions = _ref.addressOptions,
    onClose = _ref.onClose,
    onSelectAddress = _ref.onSelectAddress;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_ui_BottomSheet__WEBPACK_IMPORTED_MODULE_0__.CommonBottomSheet, {
    visible: visible,
    title: "\u9009\u62E9\u5730\u5740",
    onClose: onClose,
    maskClosable: true,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.ScrollView, {
      scrollY: true,
      className: "max-h-80",
      children: addressOptions.map(function (option, index) {
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
          className: "py-4 border-b border-gray-100 activecbg-gray-50",
          onClick: function onClick() {
            return onSelectAddress(option);
          },
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "flex items-start justify-between",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
              className: "flex-1",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                className: "text-sm block font-medium text-gray-900 mb-1",
                children: option.name
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
                className: "text-xs text-gray-600 leading-relaxed",
                children: option.address
              })]
            }), option.distance && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "text-xs text-gray-400 ml-2",
              children: option.distance
            })]
          }), option.type === 'current' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "mt-2",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              className: "text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded",
              children: "\u5F53\u524D\u4F4D\u7F6E"
            })
          })]
        }, index);
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "pt-4 border-t border-gray-200 mt-4",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_ui_Button__WEBPACK_IMPORTED_MODULE_1__.Button, {
        size: "lg",
        className: "w-full",
        onClick: onClose,
        children: "\u53D6\u6D88"
      })
    })]
  });
}

/***/ }),

/***/ "./src/packageB/address/addAddress.tsx":
/*!*********************************************!*\
  !*** ./src/packageB/address/addAddress.tsx ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_address_addAddress_addAddress_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/address/addAddress!./addAddress.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/address/addAddress!./src/packageB/address/addAddress.tsx");


var config = {"navigationBarTitleText":"添加地址","navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","navigationStyle":"custom","enablePullDownRefresh":false,"backgroundColor":"#f5f5f5","onReachBottomDistance":50};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_address_addAddress_addAddress_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'packageB/address/addAddress', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_address_addAddress_addAddress_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/packageB/address/addAddress.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=addAddress.js.map