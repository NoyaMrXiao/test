"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageA/share/index"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/share/index!./src/packageA/share/index.tsx":
/*!*****************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/share/index!./src/packageA/share/index.tsx ***!
  \*****************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ Share; }
/* harmony export */ });
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);









function Share() {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(''),
    _useState2 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState, 2),
    shareLink = _useState2[0],
    setShareLink = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState4 = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState3, 2),
    isGenerating = _useState4[0],
    setIsGenerating = _useState4[1];

  // 模拟配方数据
  var formula = {
    id: 1,
    name: '夜幕魅影',
    description: '神秘性感，适合夜店氛围',
    type: '木质调',
    notes: ['黑胡椒', '雪松', '琥珀'],
    rating: 4.8,
    usageCount: 12,
    imageUrl: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/julia-zolotova-M_xIaxQE3Ms-unsplash.jpg',
    userExpression: '我希望在重要场合展现出成熟稳重的气质，让人印象深刻',
    personalityMatch: '适合追求品质生活、注重细节的你',
    qrCodeUrl: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/share-qr-code.png',
    experienceTime: '2024年1月15日 晚上8:30',
    experienceLocation: '上海静安寺DIODE旗舰店',
    userAvatar: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/user-avatar.jpg',
    userName: 'DIODE用户',
    // 备用数据
    fallbackQrCode: true,
    // 使用绘制的二维码替代
    fallbackAvatar: true,
    // 使用绘制的头像替代
    fallbackImage: true // 使用绘制的配方图片替代
  };
  (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.useLoad)(function () {
    console.log('分享页面加载');
  });
  var _handleShare = /*#__PURE__*/function () {
    var _ref = (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])(/*#__PURE__*/(0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().m(function _callee() {
      var query, res, canvas, ctx, dpr, canvasWidth, canvasHeight, gradient, cardX, cardY, cardWidth, cardHeight, radius, imgHeight, imgGradient, bottleX, bottleY, contentY, userY, expressionY, expression, maxWidth, words, line, currentY, i, testLine, metrics, timeLocationY, qrSize, qrX, qrY, positions, row, col, tempFilePath, errorMsg, _t;
      return (0,_Users_ode_xiao_Desktop_ode_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            setIsGenerating(true);
            _context.p = 1;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showLoading({
              title: '生成中...'
            });

            // 加载字体
            _context.n = 2;
            return new Promise(function (resolve) {
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().loadFontFace({
                global: true,
                family: 'MiSans-Medium',
                source: "url(\"https://odefonts.oss-cn-shanghai.aliyuncs.com/static/MiSans-Medium.otf\")",
                success: function success() {
                  console.log('Canvas字体加载成功');
                  resolve();
                },
                fail: function fail(err) {
                  console.error('Canvas字体加载失败', err);
                  resolve(); // 即使失败也继续，使用默认字体
                }
              });
            });
          case 2:
            _context.n = 3;
            return new Promise(function (resolve) {
              return setTimeout(resolve, 100);
            });
          case 3:
            // 使用Canvas 2D接口
            query = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().createSelectorQuery();
            _context.n = 4;
            return new Promise(function (resolve, reject) {
              query.select('#shareCanvas').node(function (res) {
                if (res && res.node) {
                  resolve(res);
                } else {
                  reject(new Error('Canvas节点获取失败'));
                }
              }).exec();
            });
          case 4:
            res = _context.v;
            canvas = res.node;
            ctx = canvas.getContext('2d');
            if (!(!canvas || !ctx)) {
              _context.n = 5;
              break;
            }
            throw new Error('Canvas上下文获取失败');
          case 5:
            // 设置画布尺寸
            dpr = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getSystemInfoSync().pixelRatio;
            canvasWidth = 375;
            canvasHeight = 600;
            canvas.width = canvasWidth * dpr;
            canvas.height = canvasHeight * dpr;
            ctx.scale(dpr, dpr);

            // 清空画布
            ctx.clearRect(0, 0, canvasWidth, canvasHeight);

            // 绘制背景渐变
            gradient = ctx.createLinearGradient(0, 0, canvasWidth, canvasHeight);
            gradient.addColorStop(0, 'rgba(42, 97, 252, 0.1)');
            gradient.addColorStop(1, 'rgba(2, 223, 139, 0.1)');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvasWidth, canvasHeight);

            // 绘制卡片背景
            cardX = 20;
            cardY = 40;
            cardWidth = canvasWidth - 40;
            cardHeight = canvasHeight - 80;
            radius = 16;
            ctx.fillStyle = '#ffffff';
            ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
            ctx.shadowBlur = 10;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 5;

            // 绘制圆角矩形 - 使用路径绘制兼容性更好
            ctx.beginPath();
            ctx.moveTo(cardX + radius, cardY);
            ctx.lineTo(cardX + cardWidth - radius, cardY);
            ctx.quadraticCurveTo(cardX + cardWidth, cardY, cardX + cardWidth, cardY + radius);
            ctx.lineTo(cardX + cardWidth, cardY + cardHeight - radius);
            ctx.quadraticCurveTo(cardX + cardWidth, cardY + cardHeight, cardX + cardWidth - radius, cardY + cardHeight);
            ctx.lineTo(cardX + radius, cardY + cardHeight);
            ctx.quadraticCurveTo(cardX, cardY + cardHeight, cardX, cardY + cardHeight - radius);
            ctx.lineTo(cardX, cardY + radius);
            ctx.quadraticCurveTo(cardX, cardY, cardX + radius, cardY);
            ctx.closePath();
            ctx.fill();
            ctx.shadowColor = 'transparent'; // 清除阴影

            // 绘制配方图片区域 - 上方圆角
            imgHeight = 200;
            imgGradient = ctx.createLinearGradient(cardX, cardY, cardX, cardY + imgHeight);
            imgGradient.addColorStop(0, 'rgba(42, 97, 252, 0.2)');
            imgGradient.addColorStop(1, 'rgba(2, 223, 139, 0.2)');
            ctx.fillStyle = imgGradient;
            ctx.beginPath();
            ctx.moveTo(cardX + radius, cardY);
            ctx.lineTo(cardX + cardWidth - radius, cardY);
            ctx.quadraticCurveTo(cardX + cardWidth, cardY, cardX + cardWidth, cardY + radius);
            ctx.lineTo(cardX + cardWidth, cardY + imgHeight);
            ctx.lineTo(cardX, cardY + imgHeight);
            ctx.lineTo(cardX, cardY + radius);
            ctx.quadraticCurveTo(cardX, cardY, cardX + radius, cardY);
            ctx.closePath();
            ctx.fill();

            // 绘制香水瓶图标
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            bottleX = cardX + cardWidth / 2 - 15;
            bottleY = cardY + imgHeight / 2 - 20;
            ctx.fillRect(bottleX, bottleY, 30, 40);
            ctx.fillRect(bottleX + 10, bottleY - 8, 10, 12);

            // 绘制配方信息
            contentY = cardY + imgHeight + 20; // 配方名称
            ctx.font = 'bold 20px MiSans-Medium, sans-serif';
            ctx.fillStyle = '#000000';
            ctx.textAlign = 'center';
            ctx.fillText(formula.name, canvasWidth / 2, contentY);

            // 配方描述
            ctx.font = '14px MiSans-Medium, sans-serif';
            ctx.fillStyle = '#666666';
            ctx.fillText(formula.description, canvasWidth / 2, contentY + 25);

            // 绘制用户信息
            userY = contentY + 50; // 用户头像
            ctx.fillStyle = '#2A61FC';
            ctx.beginPath();
            ctx.arc(cardX + 20, userY, 15, 0, 2 * Math.PI);
            ctx.fill();

            // 用户图标
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(cardX + 20, userY - 3, 5, 0, 2 * Math.PI);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(cardX + 20, userY + 6, 8, 0, Math.PI);
            ctx.fill();

            // 在线状态
            ctx.fillStyle = '#02DF8B';
            ctx.beginPath();
            ctx.arc(cardX + 30, userY + 10, 3, 0, 2 * Math.PI);
            ctx.fill();

            // 用户名
            ctx.font = 'bold 14px MiSans-Medium, sans-serif';
            ctx.fillStyle = '#000000';
            ctx.textAlign = 'left';
            ctx.fillText(formula.userName, cardX + 45, userY + 5);

            // 用户表达
            expressionY = userY + 35;
            ctx.font = '12px MiSans-Medium, sans-serif';
            ctx.fillStyle = '#333333';
            ctx.textAlign = 'center';

            // 文字换行处理
            expression = "\"".concat(formula.userExpression, "\"");
            maxWidth = cardWidth - 40;
            words = expression.split('');
            line = '';
            currentY = expressionY;
            for (i = 0; i < words.length; i++) {
              testLine = line + words[i];
              metrics = ctx.measureText(testLine);
              if (metrics.width > maxWidth && i > 0) {
                ctx.fillText(line, canvasWidth / 2, currentY);
                line = words[i];
                currentY += 18;
              } else {
                line = testLine;
              }
            }
            ctx.fillText(line, canvasWidth / 2, currentY);

            // 个性匹配
            ctx.font = '11px MiSans-Medium, sans-serif';
            ctx.fillStyle = '#2A61FC';
            ctx.fillText("\u2728 ".concat(formula.personalityMatch), canvasWidth / 2, currentY + 20);

            // 时间地点
            timeLocationY = currentY + 45;
            ctx.font = '10px MiSans-Medium, sans-serif';
            ctx.fillStyle = '#666666';
            ctx.textAlign = 'left';

            // 时间
            ctx.fillStyle = '#2A61FC';
            ctx.beginPath();
            ctx.arc(cardX + 20, timeLocationY, 2, 0, 2 * Math.PI);
            ctx.fill();
            ctx.fillStyle = '#666666';
            ctx.fillText(formula.experienceTime, cardX + 30, timeLocationY + 3);

            // 地点
            ctx.fillStyle = '#02DF8B';
            ctx.beginPath();
            ctx.arc(cardX + 20, timeLocationY + 15, 2, 0, 2 * Math.PI);
            ctx.fill();
            ctx.fillStyle = '#666666';
            ctx.fillText(formula.experienceLocation, cardX + 30, timeLocationY + 18);

            // 绘制二维码
            qrSize = 50;
            qrX = cardX + cardWidth - qrSize - 20;
            qrY = timeLocationY - 10; // 二维码背景
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(qrX, qrY, qrSize, qrSize);
            ctx.strokeStyle = '#2A61FC';
            ctx.lineWidth = 1;
            ctx.strokeRect(qrX, qrY, qrSize, qrSize);

            // 二维码图案
            ctx.fillStyle = '#000000';
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 1;

            // 三个角的定位框
            positions = [{
              x: qrX + 3,
              y: qrY + 3
            }, {
              x: qrX + qrSize - 15,
              y: qrY + 3
            }, {
              x: qrX + 3,
              y: qrY + qrSize - 15
            }];
            positions.forEach(function (pos) {
              // 外框
              ctx.beginPath();
              ctx.rect(pos.x, pos.y, 12, 12);
              ctx.stroke();

              // 内部实心方块
              ctx.fillRect(pos.x + 3, pos.y + 3, 6, 6);
            });

            // 随机点阵
            row = 0;
          case 6:
            if (!(row < 8)) {
              _context.n = 11;
              break;
            }
            col = 0;
          case 7:
            if (!(col < 8)) {
              _context.n = 10;
              break;
            }
            if (!(row < 3 && col < 3 || row < 3 && col > 4 || row > 4 && col < 3)) {
              _context.n = 8;
              break;
            }
            return _context.a(3, 9);
          case 8:
            if (Math.random() > 0.5) {
              ctx.fillRect(qrX + 5 + col * 5, qrY + 5 + row * 5, 2, 2);
            }
          case 9:
            col++;
            _context.n = 7;
            break;
          case 10:
            row++;
            _context.n = 6;
            break;
          case 11:
            // 扫码文字
            ctx.font = '9px MiSans-Medium, sans-serif';
            ctx.fillStyle = '#666666';
            ctx.textAlign = 'center';
            ctx.fillText('扫码免费领取', qrX + qrSize / 2, qrY + qrSize + 15);
            console.log('Canvas绘制完成，开始导出图片');

            // 导出图片
            _context.n = 12;
            return new Promise(function (resolve, reject) {
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().canvasToTempFilePath({
                canvas: canvas,
                fileType: 'png',
                quality: 1,
                success: function success(res) {
                  console.log('图片导出成功:', res.tempFilePath);
                  resolve(res.tempFilePath);
                },
                fail: function fail(err) {
                  console.error('图片导出失败:', err);
                  reject(new Error("\u56FE\u7247\u5BFC\u51FA\u5931\u8D25: ".concat(err.errMsg || '未知错误')));
                }
              });
            });
          case 12:
            tempFilePath = _context.v;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().hideLoading();
            setIsGenerating(false);

            // 直接显示分享菜单
            _context.n = 13;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showShareImageMenu({
              path: tempFilePath
            });
          case 13:
            _context.n = 15;
            break;
          case 14:
            _context.p = 14;
            _t = _context.v;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().hideLoading();
            setIsGenerating(false);
            console.error('生成分享图片失败:', _t);
            errorMsg = _t instanceof Error ? _t.message : '未知错误';
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showModal({
              title: '生成失败',
              content: "\u9519\u8BEF\u4FE1\u606F: ".concat(errorMsg),
              showCancel: true,
              confirmText: '重试',
              cancelText: '取消',
              success: function success(res) {
                if (res.confirm) {
                  setTimeout(function () {
                    return _handleShare();
                  }, 1000);
                }
              }
            });
          case 15:
            return _context.a(2);
        }
      }, _callee, null, [[1, 14]]);
    }));
    return function handleShare() {
      return _ref.apply(this, arguments);
    };
  }();
  var navigationConfig = {
    title: '分享配方',
    showBack: true,
    backgroundColor: '#ffffff',
    textColor: 'text-gray-900',
    onBack: function onBack() {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().navigateBack();
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_components_layout__WEBPACK_IMPORTED_MODULE_2__.AppContainer, {
    showNavigation: true,
    navigationConfig: navigationConfig,
    backgroundColor: "transparent",
    className: "flex relative flex-col h-screen bg-gray-100",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "relative z-10 flex flex-col h-full p-4",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "mx-0 mb-6 mt-6 rounded-3xl overflow-hidden bg-gradient-to-br from-accent-blue-20 to-accent-green-20 border border-accent-blue/10 backdrop-blur-sm",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "relative mb-6",
          children: [formula.fallbackImage ?
          /*#__PURE__*/
          // 使用渐变背景替代图片
          (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "w-full h-40 bg-gradient-to-br from-accent-blue-30 to-accent-green-30 relative",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "absolute inset-0 bg-gradient-to-t from-accent-blue-20 to-transparent"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "absolute top-4 right-4 w-16 h-16 bg-whites20 rounded-full"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "absolute bottom-8 left-8 w-12 h-12 bg-whites10 rounded-full"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "absolute inset-0 flex items-center justify-center",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                className: "w-12 h-16 bg-whites30 rounded-lg relative",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                  className: "w-6 h-4 bg-whites50 rounded-t-lg mx-auto -mt-2"
                })
              })
            })]
          }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Image, {
            src: formula.imageUrl,
            className: "w-full h-40 object-cover",
            onError: function onError() {
              console.log('配方图片加载失败，使用备用方案');
            }
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "absolute bottom-4 left-4 right-4",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "flex items-center justify-between",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                  className: "text-xl block font-bold text-white mb-1",
                  children: formula.name
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                  className: "text-sm text-whites90",
                  children: formula.description
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.Badge, {
                variant: "primary",
                className: "bg-accent-blue text-white border-accent-blue-30",
                children: formula.type
              })]
            })
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "px-5 pb-4",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "flex flex-row items-center gap-3",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "relative",
              children: [formula.fallbackAvatar ?
              /*#__PURE__*/
              // 使用CSS绘制的头像替代
              (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                className: "w-10 h-10 bg-accent-blue rounded-full flex items-center justify-center",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                  className: "relative",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                    className: "w-3 h-3 bg-white rounded-full mx-auto mb-1"
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                    className: "w-5 h-3 bg-white rounded-t-full"
                  })]
                })
              }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Image, {
                src: formula.userAvatar,
                className: "w-10 h-10 bg-accent-blue rounded-full",
                mode: "aspectFill",
                onError: function onError() {
                  // 图片加载失败时的处理
                  console.log('用户头像加载失败，使用备用方案');
                }
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                className: "absolute -bottom-1 -right-1 w-4 h-4 bg-accent-green rounded-full border-2 border-white"
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                className: "text-sm block font-medium text-black",
                children: formula.userName
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                className: "text-xs text-gray-600",
                children: "\u5206\u4EAB\u4E86\u4E13\u5C5E\u9999\u6C1B"
              })]
            })]
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "mb-6 px-5",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "text-sm block text-black leading-relaxed mb-3 text-center",
            children: ["\"", formula.userExpression, "\""]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "text-xs text-accent-blue font-medium text-center",
            children: ["\u2728 ", formula.personalityMatch]
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "mb-4 px-5",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "flex flex-row items-center justify-between",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "flex items-center gap-1d5",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                className: "w-1d5 h-1d5 bg-accent-blue rounded-full"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                className: "text-xs font-medium text-black",
                children: formula.experienceTime
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "flex items-center gap-1d5",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                className: "w-1d5 h-1d5 bg-accent-green rounded-full"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                className: "text-xs font-medium text-black",
                children: formula.experienceLocation
              })]
            })]
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "p-5",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "flex flex-row items-center justify-center gap-4",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "bg-white p-2 rounded-xl shadow-sm border-2 border-accent-blue-20",
              children: formula.fallbackQrCode ?
              /*#__PURE__*/
              // 使用CSS绘制的二维码图案替代
              (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                className: "w-16 h-16 bg-gray-100 relative rounded-lg border border-gray-200",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                  className: "absolute top-1 left-1 w-3 h-3 border-2 border-black",
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                    className: "w-1 h-1 bg-black m-0d5"
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                  className: "absolute top-1 right-1 w-3 h-3 border-2 border-black",
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                    className: "w-1 h-1 bg-black m-0d5"
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                  className: "absolute bottom-1 left-1 w-3 h-3 border-2 border-black",
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                    className: "w-1 h-1 bg-black m-0d5"
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                  className: "absolute inset-2 flex flex-wrap",
                  children: Array.from({
                    length: 100
                  }, function (_, i) {
                    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                      className: "w-0d5 h-0d5 ".concat(Math.random() > 0.5 ? 'bg-black' : 'bg-transparent')
                    }, i);
                  })
                })]
              }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Image, {
                src: formula.qrCodeUrl,
                className: "w-16 h-16",
                mode: "aspectFit",
                onError: function onError() {
                  // 图片加载失败时的处理
                  console.log('二维码图片加载失败，使用备用方案');
                }
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "flex-1",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                className: "text-base font-semibold text-black text-center",
                children: "\uD83D\uDCF1 \u626B\u7801\u514D\u8D39\u9886\u53D6\u540C\u6B3E\u9999\u6C1B"
              })
            })]
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "mt-auto mb-6",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
          variant: "primary",
          size: "lg",
          className: "w-full bg-gradient-to-r from-teal-400 to-blue-500 text-white",
          onClick: _handleShare,
          disabled: isGenerating,
          children: isGenerating ? '正在分享中...' : '立即分享'
        })
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Canvas, {
      canvasId: "shareCanvas",
      style: {
        position: 'fixed',
        top: '-9999px',
        left: '-9999px',
        width: '375px',
        height: '600px'
      }
    })]
  });
}

/***/ }),

/***/ "./src/packageA/share/index.tsx":
/*!**************************************!*\
  !*** ./src/packageA/share/index.tsx ***!
  \**************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_share_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/share/index!./index.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/share/index!./src/packageA/share/index.tsx");


var config = {"navigationBarTitleText":"分享配方"};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_share_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'packageA/share/index', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_share_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/packageA/share/index.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=index.js.map