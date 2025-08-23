"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageB/sub-vendors"],{

/***/ "./src/components/ui/AddressSelectModal.tsx":
/*!**************************************************!*\
  !*** ./src/components/ui/AddressSelectModal.tsx ***!
  \**************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AddressSelectModal": function() { return /* binding */ AddressSelectModal; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _BottomSheet__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BottomSheet */ "./src/components/ui/BottomSheet.tsx");
/* harmony import */ var _Button__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Button */ "./src/components/ui/Button.tsx");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);





function AddressSelectModal(_ref) {
  var visible = _ref.visible,
    addresses = _ref.addresses,
    selectedAddressId = _ref.selectedAddressId,
    onSelect = _ref.onSelect,
    _onClose = _ref.onClose,
    onAddAddress = _ref.onAddAddress,
    onEditAddress = _ref.onEditAddress,
    onGetWechatAddress = _ref.onGetWechatAddress;
  // 调试：组件渲染
  console.log('AddressSelectModal render:', {
    visible: visible,
    addressesCount: addresses.length,
    selectedAddressId: selectedAddressId
  });
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_BottomSheet__WEBPACK_IMPORTED_MODULE_0__.CommonBottomSheet, {
    visible: visible,
    onClose: function onClose() {
      console.log('AddressSelectModal: onClose called');
      _onClose();
    },
    maskClosable: true,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "flex justify-end mb-4",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 activecbg-gray-200",
        onClick: function onClick() {
          console.log('AddressSelectModal: 关闭按钮被点击');
          _onClose();
        },
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
          className: "text-gray-600 text-sm",
          children: "\xD7"
        })
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "text-start text-lg font-bold mb-4",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
        children: "\u9009\u62E9\u6536\u8D27\u5730\u5740"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "mb-4",
      children: addresses.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "space-y-2",
        children: addresses.map(function (address) {
          var isSelected = selectedAddressId === address.id;
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
            className: "p-3 rounded-lg transition-all duration-200 ".concat(isSelected ? 'bg-green-50' : 'bg-white'),
            onClick: function onClick() {
              console.log('AddressSelectModal: 地址项被点击', {
                addressId: address.id,
                isSelected: isSelected
              });
              onSelect(address);
            },
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
              className: "flex items-center justify-between",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
                className: "flex items-center gap-2 flex-1",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
                  className: "w-4 h-4 rounded-full border-2 flex items-center justify-center mt-0d5 ".concat(isSelected ? 'border-green-500 bg-green-500' : 'border-gray-300'),
                  children: isSelected && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
                    className: "text-white text-xs",
                    children: "\u2713"
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
                  className: "flex-1",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
                    className: "text-sm font-medium text-gray-900 mb-1",
                    children: [address.province, " ", address.city, " ", address.district, " ", address.detailAddress]
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
                    className: "flex items-center gap-2",
                    children: [address.isDefault && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
                      className: "px-1d5 py-0d5 bg-green-100 rounded-full",
                      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
                        className: "text-xs text-green-600",
                        children: "\u9ED8\u8BA4"
                      })
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
                      className: "text-xs text-gray-600",
                      children: [address.receiverName, " ", address.receiverPhone]
                    })]
                  })]
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
                className: "w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 activecbg-gray-200",
                onClick: function onClick() {
                  console.log('AddressSelectModal: 编辑按钮被点击', {
                    addressId: address.id
                  });
                  onEditAddress(address);
                },
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Image, {
                  src: _assets__WEBPACK_IMPORTED_MODULE_2__.edit,
                  className: "w-4 h-4"
                })
              })]
            })
          }, address.id);
        })
      }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "text-center py-6",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
          className: "text-sm text-gray-500",
          children: "\u6682\u65E0\u6536\u8D27\u5730\u5740"
        })
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "pb-3",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_Button__WEBPACK_IMPORTED_MODULE_1__.Button, {
        onClick: function onClick() {
          console.log('AddressSelectModal: 新增地址按钮被点击');
          onAddAddress();
        },
        variant: "primary",
        children: "\u65B0\u589E\u5730\u5740"
      })
    })]
  });
}

/***/ })

}]);
//# sourceMappingURL=sub-vendors.js.map