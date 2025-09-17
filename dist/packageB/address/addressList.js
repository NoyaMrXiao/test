"use strict";require("../sub-vendors.js");
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageB/address/addressList"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/address/addressList!./src/packageB/address/addressList.tsx":
/*!*********************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/address/addressList!./src/packageB/address/addressList.tsx ***!
  \*********************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ AddressList; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _actions_api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/actions/api */ "./src/actions/api.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var _usehooks__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/usehooks */ "./src/usehooks/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__);











function AddressList() {
  var _usePageData = (0,_usehooks__WEBPACK_IMPORTED_MODULE_6__.usePageData)({
      url: _data_route__WEBPACK_IMPORTED_MODULE_3__.routes.launched.getAddressList.path,
      method: _data_route__WEBPACK_IMPORTED_MODULE_3__.routes.launched.getAddressList.method,
      pageName: 'AddressList'
    }),
    addressList = _usePageData.data,
    error = _usePageData.error,
    refresh = _usePageData.refresh;
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(function () {
    // 监听地址添加事件
    var handleAddressAdded = function handleAddressAdded() {
      // 重新获取地址列表
      refresh();
    };

    // 监听地址编辑事件
    var handleAddressEdited = function handleAddressEdited() {
      // 重新获取地址列表
      refresh();
    };

    // 监听地址删除事件
    var handleAddressDeleted = function handleAddressDeleted() {
      // 重新获取地址列表
      refresh();
    };

    // 添加事件监听
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().eventCenter.on('addressAdded', handleAddressAdded);
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().eventCenter.on('addressEdited', handleAddressEdited);
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().eventCenter.on('addressDeleted', handleAddressDeleted);
    return function () {
      // 清理事件监听
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().eventCenter.off('addressAdded', handleAddressAdded);
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().eventCenter.off('addressEdited', handleAddressEdited);
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().eventCenter.off('addressDeleted', handleAddressDeleted);
    };
  }, [refresh]);

  // 选择地址
  var selectAddress = function selectAddress(address) {
    // 使用事件系统传递选中的地址
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().eventCenter.trigger('addressSelected', address);
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().navigateBack();
  };

  // 编辑地址
  var editAddress = function editAddress(address) {
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().navigateTo({
      url: "/packageB/address/editAddress?addressId=".concat(address.id)
    });
  };

  // 删除地址
  var deleteAddress = /*#__PURE__*/function () {
    var _ref = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_8__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])().m(function _callee(addressId) {
      var result, res, _t;
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.p = 0;
            _context.n = 1;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showModal({
              title: '确认删除',
              content: '确定要删除这个地址吗？'
            });
          case 1:
            result = _context.v;
            if (!result.confirm) {
              _context.n = 4;
              break;
            }
            _context.n = 2;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_2__.request)({
              url: _data_route__WEBPACK_IMPORTED_MODULE_3__.routes.launched.deleteAddress.path.replace(':id', addressId),
              isAuthRequired: true,
              options: {
                method: _data_route__WEBPACK_IMPORTED_MODULE_3__.routes.launched.deleteAddress.method
              }
            });
          case 2:
            res = _context.v;
            if (!res) {
              _context.n = 3;
              break;
            }
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
              title: '删除成功',
              icon: 'success'
            });

            // 重新获取地址列表
            refresh();
            _context.n = 4;
            break;
          case 3:
            throw new Error('删除失败');
          case 4:
            _context.n = 6;
            break;
          case 5:
            _context.p = 5;
            _t = _context.v;
            console.error('删除地址失败:', _t);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
              title: '删除失败',
              icon: 'none'
            });
          case 6:
            _context.p = 6;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().hideLoading();
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().hideToast();
            return _context.f(6);
          case 7:
            return _context.a(2);
        }
      }, _callee, null, [[0, 5, 6, 7]]);
    }));
    return function deleteAddress(_x) {
      return _ref.apply(this, arguments);
    };
  }();

  // 设置默认地址
  var setDefaultAddress = /*#__PURE__*/function () {
    var _ref2 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_8__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])().m(function _callee2(addressId) {
      var res, _t2;
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_9__["default"])().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.p = 0;
            _context2.n = 1;
            return (0,_actions_api__WEBPACK_IMPORTED_MODULE_2__.request)({
              url: _data_route__WEBPACK_IMPORTED_MODULE_3__.routes.launched.setDefaultAddress.path.replace(':id', addressId),
              isAuthRequired: true,
              options: {
                method: _data_route__WEBPACK_IMPORTED_MODULE_3__.routes.launched.setDefaultAddress.method
              }
            });
          case 1:
            res = _context2.v;
            if (!res) {
              _context2.n = 2;
              break;
            }
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
              title: '设置成功',
              icon: 'success'
            });
            // 重新获取地址列表
            refresh();
            _context2.n = 3;
            break;
          case 2:
            throw new Error('设置失败');
          case 3:
            _context2.n = 5;
            break;
          case 4:
            _context2.p = 4;
            _t2 = _context2.v;
            console.error('设置默认地址失败:', _t2);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().showToast({
              title: '设置失败',
              icon: 'none'
            });
          case 5:
            return _context2.a(2);
        }
      }, _callee2, null, [[0, 4]]);
    }));
    return function setDefaultAddress(_x2) {
      return _ref2.apply(this, arguments);
    };
  }();

  // 添加新地址
  var addAddress = function addAddress() {
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_4___default().navigateTo({
      url: '/packageB/address/addAddress'
    });
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_0__.AppContainer, {
    showNavigation: true,
    showTabBar: false,
    navigationConfig: {
      title: "地址管理",
      showBack: true,
      textColor: '#000'
    },
    backgroundColor: "#f8fafc",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.ScrollView, {
      scrollY: true,
      className: "h-full pb-24",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
        className: "px-4 py-4",
        children: error ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
          className: "flex flex-col items-center justify-center py-16",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
            className: "w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
              className: "text-2xl",
              children: "\u26A0\uFE0F"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
            className: "text-gray-600 text-lg mb-2",
            children: "\u52A0\u8F7D\u5931\u8D25"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
            className: "text-gray-400 text-sm",
            children: "\u8BF7\u68C0\u67E5\u7F51\u7EDC\u8FDE\u63A5\u540E\u91CD\u8BD5"
          })]
        }) : !addressList ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
          className: "flex flex-col items-center justify-center py-16",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
            className: "w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
              className: "text-2xl",
              children: "\u23F3"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
            className: "text-gray-600 text-lg mb-2",
            children: "\u52A0\u8F7D\u4E2D..."
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
            className: "text-gray-400 text-sm",
            children: "\u6B63\u5728\u83B7\u53D6\u60A8\u7684\u5730\u5740\u4FE1\u606F"
          })]
        }) : addressList.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
          className: "space-y-3",
          children: addressList.map(function (address) {
            return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
              className: "bg-white rounded-xl shadow-sm border border-gray-50 overflow-hidden",
              onClick: function onClick() {
                return selectAddress(address);
              },
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
                className: "p-4",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
                  className: "flex items-center justify-between mb-3",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
                    className: "flex items-center gap-3",
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                      className: "text-lg font-semibold text-gray-800",
                      children: address.receiverName
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                      className: "text-gray-600 text-base",
                      children: address.receiverPhone
                    })]
                  }), address.isDefault && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
                    className: "px-2 py-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full",
                    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                      className: "text-white text-xs font-medium",
                      children: "\u9ED8\u8BA4"
                    })
                  })]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
                  className: "mb-3",
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                    className: "text-gray-700 text-sm leading-relaxed",
                    children: [address.province, " ", address.city, " ", address.district, " ", address.detailAddress]
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
                  className: "flex items-center justify-between pt-3 border-t border-gray-50",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
                    className: "flex items-center gap-4",
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
                      className: "flex items-center gap-1d5 cursor-pointer",
                      onClick: function onClick(e) {
                        e.stopPropagation();
                        editAddress(address);
                      },
                      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                        className: "text-blue-600 text-sm font-medium",
                        children: "\u7F16\u8F91"
                      })
                    }), !address.isDefault && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
                      className: "flex items-center gap-1d5 cursor-pointer",
                      onClick: function onClick(e) {
                        e.stopPropagation();
                        setDefaultAddress(address.id);
                      },
                      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                        className: "text-green-600 text-sm font-medium",
                        children: "\u8BBE\u4E3A\u9ED8\u8BA4"
                      })
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
                      className: "flex items-center gap-1d5 cursor-pointer",
                      onClick: function onClick(e) {
                        e.stopPropagation();
                        deleteAddress(address.id);
                      },
                      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                        className: "text-red-600 text-sm font-medium",
                        children: "\u5220\u9664"
                      })
                    })]
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
                    className: "flex items-center gap-1",
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                      className: "text-gray-400 text-xs",
                      children: "\u70B9\u51FB\u9009\u62E9"
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                      className: "text-gray-400",
                      children: "\u203A"
                    })]
                  })]
                })]
              })
            }, address.id);
          })
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
          className: "flex flex-col items-center justify-center py-16",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
            className: "w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
              className: "text-3xl",
              children: "\uD83D\uDCCD"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
            className: "text-gray-600 text-lg mb-2",
            children: "\u8FD8\u6CA1\u6709\u6536\u8D27\u5730\u5740"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
            className: "text-gray-400 text-sm text-center mb-6",
            children: ["\u6DFB\u52A0\u60A8\u7684\u7B2C\u4E00\u4E2A\u6536\u8D27\u5730\u5740\uFF0C", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("br", {}), "\u4EAB\u53D7\u4FBF\u6377\u7684\u8D2D\u7269\u4F53\u9A8C"]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components__WEBPACK_IMPORTED_MODULE_5__.Button, {
            variant: "primary",
            size: "lg",
            onClick: addAddress,
            className: "w-48",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
              className: "flex items-center gap-2",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                className: "text-lg",
                children: "+"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
                children: "\u6DFB\u52A0\u65B0\u5730\u5740"
              })]
            })
          })]
        })
      })
    }), addressList && addressList.length > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
      className: "fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components__WEBPACK_IMPORTED_MODULE_5__.Button, {
        variant: "primary",
        size: "lg",
        className: "w-full",
        onClick: addAddress,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.View, {
          className: "flex items-center justify-center gap-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
            className: "text-lg",
            children: "+"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_10__.Text, {
            children: "\u6DFB\u52A0\u65B0\u5730\u5740"
          })]
        })
      })
    })]
  });
}

/***/ }),

/***/ "./src/packageB/address/addressList.tsx":
/*!**********************************************!*\
  !*** ./src/packageB/address/addressList.tsx ***!
  \**********************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_address_addressList_addressList_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/address/addressList!./addressList.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageB/address/addressList!./src/packageB/address/addressList.tsx");


var config = {"navigationBarTitleText":"地址管理","navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","navigationStyle":"custom","enablePullDownRefresh":true,"onReachBottomDistance":50};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_address_addressList_addressList_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'packageB/address/addressList', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageB_address_addressList_addressList_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/packageB/address/addressList.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=addressList.js.map