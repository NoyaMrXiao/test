"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["packageA/test-questions/test"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/test-questions/test!./src/packageA/test-questions/test.tsx":
/*!*********************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/test-questions/test!./src/packageA/test-questions/test.tsx ***!
  \*********************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components */ "./src/packageA/test-questions/components/index.ts");
/* harmony import */ var _data_pageData__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./data/pageData */ "./src/packageA/test-questions/data/pageData.ts");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);







var AniPage = function AniPage() {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState2 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState, 2),
    showResult = _useState2[0],
    setShowResult = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(true),
    _useState4 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState3, 2),
    showOnboarding = _useState4[0],
    setShowOnboarding = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('enter'),
    _useState6 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState5, 2),
    onboardingPhase = _useState6[0],
    setOnboardingPhase = _useState6[1];
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(''),
    _useState8 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState7, 2),
    userInput = _useState8[0],
    setUserInput = _useState8[1];
  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    _useState0 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState9, 2),
    selectedOption = _useState0[0],
    setSelectedOption = _useState0[1];
  var _useState1 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState10 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState1, 2),
    animateSelected = _useState10[0],
    setAnimateSelected = _useState10[1];
  var _useState11 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),
    _useState12 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState11, 2),
    swiperCurrent = _useState12[0],
    setSwiperCurrent = _useState12[1];
  var _useState13 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(true),
    _useState14 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState13, 2),
    showOptions = _useState14[0],
    setShowOptions = _useState14[1];
  var _useState15 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(''),
    _useState16 = (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState15, 2),
    customAnswer = _useState16[0],
    setCustomAnswer = _useState16[1];

  // 使用ref来保存选中的选项，确保在setTimeout中能正确访问
  var selectedOptionRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  var swiperRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);

  // 获取当前可用的问题列表（只包含已经确定的问题）
  var getAvailableQuestions = function getAvailableQuestions() {
    // 获取问题流程管理器内部的questions数组
    return _data_pageData__WEBPACK_IMPORTED_MODULE_2__.questionFlowManager.questions || [];
  };
  var availableQuestions = getAvailableQuestions();

  // 监听问题流程管理器的状态变化
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    console.log('当前问题:', _data_pageData__WEBPACK_IMPORTED_MODULE_2__.questionFlowManager.getCurrentQuestion());
    console.log('当前索引:', _data_pageData__WEBPACK_IMPORTED_MODULE_2__.questionFlowManager.getCurrentIndex());
    console.log('问题总数:', _data_pageData__WEBPACK_IMPORTED_MODULE_2__.questionFlowManager.getTotalQuestions());
  }, []);

  // 同步swiper当前索引与问题管理器索引
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    var managerIndex = _data_pageData__WEBPACK_IMPORTED_MODULE_2__.questionFlowManager.getCurrentIndex();
    if (managerIndex !== swiperCurrent) {
      setSwiperCurrent(managerIndex);
    }
  }, [availableQuestions.length, swiperCurrent]);

  // Onboarding进入动画
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    if (showOnboarding) {
      setOnboardingPhase('enter');
      setTimeout(function () {
        setOnboardingPhase('idle');
      }, 1000);
    }
  }, [showOnboarding]);
  var handleOnboardingClick = function handleOnboardingClick() {
    setOnboardingPhase('exit');
    setTimeout(function () {
      setShowOnboarding(false);
    }, 800);
  };
  var handleOptionSelect = function handleOptionSelect(optionIndex) {
    console.log('选项被点击:', optionIndex);
    // 记录选择的选项
    setSelectedOption(optionIndex);
    selectedOptionRef.current = optionIndex;

    // 隐藏选项列表
    setShowOptions(false);

    // 显示选中选项的放大动画
    setTimeout(function () {
      setAnimateSelected(true);
    }, 200); // 短暂延迟让选项消失动画完成

    // 延迟自动跳转到下一题
    setTimeout(function () {
      console.log('开始自动跳转到下一题, 选中的选项:', selectedOptionRef.current);
      handleNextQuestion();
    }, 2000); // 2秒后自动跳转，给用户更多时间看到选择效果
  };
  var handleCustomAnswerSubmit = function handleCustomAnswerSubmit() {
    var trimmedInput = userInput.trim();
    console.log('handleCustomAnswerSubmit 被调用');
    console.log('userInput:', userInput);
    console.log('customAnswer:', customAnswer);
    console.log('trimmedInput:', trimmedInput);
    if (!trimmedInput) {
      console.log('输入为空，不提交');
      return;
    }
    console.log('提交自定义答案:', trimmedInput);
    // 将自定义答案设置为选中项（使用-1作为标识）
    setSelectedOption(-1);
    selectedOptionRef.current = -1;

    // 隐藏选项列表
    setShowOptions(false);

    // 显示选中答案的放大动画
    setTimeout(function () {
      console.log('开始显示放大动画');
      setAnimateSelected(true);
    }, 200);

    // 延迟自动跳转到下一题
    setTimeout(function () {
      console.log('开始自动跳转到下一题, 自定义答案:', trimmedInput);
      handleNextQuestion();
    }, 2000);
  };
  var handleNextQuestion = function handleNextQuestion() {
    var currentSelectedOption = selectedOptionRef.current;
    console.log('handleNextQuestion 被调用, selectedOption:', currentSelectedOption);
    if (currentSelectedOption === null) {
      console.log('selectedOption 为 null，返回');
      return;
    }

    // 使用问题流程管理器处理用户选择
    // 如果是自定义答案（-1），使用0作为默认选择传递给管理器，实际答案在customAnswer中
    var choiceForManager = currentSelectedOption === -1 ? 0 : currentSelectedOption;
    _data_pageData__WEBPACK_IMPORTED_MODULE_2__.questionFlowManager.handleUserChoice(choiceForManager);

    // 如果是自定义答案，记录到用户输入中
    if (currentSelectedOption === -1) {
      console.log('记录自定义答案:', userInput);
      // 这里可以将自定义答案添加到用户选择记录中
    }

    // 检查是否完成
    if (_data_pageData__WEBPACK_IMPORTED_MODULE_2__.questionFlowManager.isCompleted()) {
      console.log('测试完成，显示结果');
      setShowResult(true);
      return;
    }

    // 获取新的当前索引，然后通过swiper切换
    var newCurrentIndex = _data_pageData__WEBPACK_IMPORTED_MODULE_2__.questionFlowManager.getCurrentIndex();
    console.log('新的当前索引:', newCurrentIndex);
    setSwiperCurrent(newCurrentIndex);

    // 重置选择状态
    setTimeout(function () {
      setSelectedOption(null);
      selectedOptionRef.current = null;
      setAnimateSelected(false);
      setShowOptions(true); // 重新显示选项
      setCustomAnswer(''); // 重置自定义答案
      setUserInput(''); // 重置用户输入
    }, 300); // 短暂延迟以显示切换效果
  };
  var handleRestart = function handleRestart() {
    setShowResult(false);
    setShowOnboarding(true);
    _data_pageData__WEBPACK_IMPORTED_MODULE_2__.questionFlowManager.reset();
    setUserInput('');
    setSelectedOption(null);
    selectedOptionRef.current = null;
    setAnimateSelected(false);
    setSwiperCurrent(0);
    setShowOptions(true);
    setCustomAnswer('');
  };
  var handleFinish = function handleFinish() {
    // 这里可以添加跳转到其他页面的逻辑
    console.log('测试完成，用户偏好:', _data_pageData__WEBPACK_IMPORTED_MODULE_2__.questionFlowManager.getUserChoices());
    console.log('用户输入:', userInput);
    console.log('跳转到香水配方生成页面');
  };

  // Onboarding页面
  if (showOnboarding) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
      className: "w-screen h-screen bg-black flex items-center justify-center relative cursor-pointer",
      onClick: handleOnboardingClick,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
        className: "absolute inset-0 bg-black"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
        className: "relative z-10 text-center px-8 transition-all duration-800 ease-out ".concat(onboardingPhase === 'enter' ? 'opacity-0 transform translate-y-8' : onboardingPhase === 'exit' ? 'opacity-0 transform -translate-y-8 scale-95' : 'opacity-100 transform translate-y-0 scale-100'),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
          className: "mb-16",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
            className: "text-whites90 text-5xl font-extralight tracking-widest",
            children: "\u9999\u6C34"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
          className: "mb-24",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
            className: "text-whites40 text-lg font-light tracking-widest",
            children: "\u504F\u597D\u6D4B\u8BD5"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
          className: "opacity-60",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
            className: "text-whites30 text-sm font-light tracking-widest",
            children: "\u70B9\u51FB\u5F00\u59CB"
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
        className: "absolute inset-0 opacity-5",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
          className: "absolute top-1s4 left-1s4 w-32 h-32 border border-whites10"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
          className: "absolute bottom-1s4 right-1s4 w-24 h-24 border border-whites10"
        })]
      })]
    });
  }
  if (showResult) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
      className: "w-screen h-screen bg-black flex items-center justify-center",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components__WEBPACK_IMPORTED_MODULE_1__.TestResult, {
        preferences: _data_pageData__WEBPACK_IMPORTED_MODULE_2__.questionFlowManager.getUserChoices(),
        totalQuestions: _data_pageData__WEBPACK_IMPORTED_MODULE_2__.questionFlowManager.getTotalQuestions(),
        onRestart: handleRestart,
        onFinish: handleFinish
      })
    });
  }
  var totalQuestions = _data_pageData__WEBPACK_IMPORTED_MODULE_2__.questionFlowManager.getTotalQuestions();
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
    className: "w-screen h-screen bg-black overflow-hidden relative",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
      className: "absolute inset-0 bg-gradient-to-b from-black via-black/98 to-blacks95"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
      className: "absolute inset-0 opacity-3",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
        className: "absolute top-1s3 left-1s4 w-48 h-px bg-gradient-to-r from-transparent via-whites10 to-transparent"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
        className: "absolute bottom-1s3 right-1s4 w-32 h-px bg-gradient-to-r from-transparent via-whites5 to-transparent"
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
      className: "absolute top-12 left-8 z-20",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
        className: "text-whites40 text-sm font-light tracking-widest",
        children: [String(swiperCurrent + 1).padStart(2, '0'), " / ", String(totalQuestions).padStart(2, '0')]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
      className: "absolute top-32 left-0 right-0 bottom-32 z-10",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Swiper, {
        ref: swiperRef,
        className: "w-full h-full",
        current: swiperCurrent,
        duration: 500,
        vertical: true,
        easingFunction: "easeInOutCubic",
        skipHiddenItemLayout: true,
        onChange: function onChange(e) {
          console.log('Swiper onChange:', e.detail.current);
          setSwiperCurrent(e.detail.current);
        },
        children: availableQuestions.map(function (question, questionIndex) {
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.SwiperItem, {
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
              className: "px-8 h-full flex flex-col",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
                className: "mb-8",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
                  className: "relative",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
                    className: "absolute -inset-4 bg-gradient-to-r from-whites5 via-transparent to-whites5 rounded-lg blur-sm"
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
                    className: "text-whites90 text-3xl font-light leading-relaxed tracking-wide relative z-10",
                    children: question.question
                  })]
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
                className: "flex-1",
                children: [questionIndex === swiperCurrent && showOptions && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
                  className: "space-y-3 mb-8 transition-all duration-500 ease-out",
                  children: question.options.map(function (option, optionIndex) {
                    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
                      className: "relative group",
                      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
                        className: "absolute inset-0 bg-gradient-to-r from-white/3 via-transparent to-white/3 rounded-sm opacity-0 group-hovercopacity-100 transition-opacity duration-300"
                      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Button, {
                        onClick: function onClick() {
                          return handleOptionSelect(optionIndex);
                        },
                        className: "w-full p-4 bg-transparent border border-whites20 rounded-sm transition-all duration-500 ease-out hovercborder-whites40 hovercbg-whites5 active:scale-98 relative z-10",
                        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
                          className: "text-whites80 text-base font-light tracking-wide text-left group-hoverctext-whites90 transition-colors duration-300",
                          children: option
                        })
                      })]
                    }, optionIndex);
                  })
                }), questionIndex === swiperCurrent && !showOptions && selectedOption !== null && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
                  className: "flex items-center justify-center mb-8 h-64",
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
                    className: "\n												relative bg-gradient-to-r from-whites15 via-whites20 to-whites15 \n												border border-whites40 px-8 py-6 text-center rounded-xl shadow-2xl\n												transition-all duration-800 ease-out\n												".concat(animateSelected ? 'scale-110 opacity-100 rotate-1' : 'scale-95 opacity-80', "\n\t\t\t\t\t\t\t\t\t\t\t"),
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
                      className: "absolute inset-0 bg-gradient-to-r from-whites15 via-transparent to-whites15 rounded-xl blur-lg"
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
                      className: "absolute inset-0 bg-gradient-to-t from-whites5 via-transparent to-whites10 rounded-xl"
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
                      className: "text-whites95 text-xl font-light leading-relaxed relative z-10 tracking-wide",
                      children: selectedOption === -1 ? userInput : question.options[selectedOption]
                    }), selectedOption === -1 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
                      className: "text-whites60 text-sm font-light mt-2 relative z-10",
                      children: "\u81EA\u5B9A\u4E49\u7B54\u6848"
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
                      className: "absolute -top-2 -right-2 w-4 h-4 bg-whites20 rounded-full animate-pulse"
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
                      className: "absolute -bottom-2 -left-2 w-3 h-3 bg-whites15 rounded-full animate-pulse delay-300"
                    })]
                  })
                }), questionIndex === swiperCurrent && showOptions && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
                  className: "space-y-3 mt-8",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Text, {
                    className: "text-whites50 text-sm font-light tracking-widest",
                    children: "\u5176\u4ED6\u60F3\u6CD5\uFF08\u53EF\u9009\uFF09"
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
                    className: "relative flex flex-row gap-3",
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
                      className: "absolute inset-0 bg-gradient-to-r from-white/3 via-transparent to-white/3 rounded-sm opacity-0 focus-withincopacity-100 transition-opacity duration-300"
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Input, {
                      value: userInput,
                      onInput: function onInput(e) {
                        var value = e.detail.value;
                        setUserInput(value);
                        setCustomAnswer(value);
                      },
                      placeholder: "\u8BF7\u8F93\u5165\u60A8\u7684\u60F3\u6CD5...",
                      placeholderClass: "text-whites20",
                      className: "flex-1 p-4 bg-transparent border border-whites20 text-whites70 text-sm font-light tracking-wide rounded-sm transition-all duration-300 focuscborder-whites40 focusctext-whites90 relative z-10"
                    }), userInput.trim() && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
                      onClick: handleCustomAnswerSubmit,
                      className: "flex items-center justify-center p-3 bg-gradient-to-r from-whites10 to-whites15 border border-whites30 rounded-sm transition-all duration-300 hovercfrom-whites15 hovercto-whites20 hovercborder-whites40 activecscale-95 relative z-10 cursor-pointer",
                      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.Image, {
                        src: _assets__WEBPACK_IMPORTED_MODULE_3__.bottle,
                        className: "w-6 h-6"
                      })
                    })]
                  })]
                })]
              })]
            })
          }, "question-".concat(questionIndex));
        })
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
      className: "absolute bottom-12 left-1s2 -translate-x-1s2 flex flex-row gap-4 z-20",
      children: Array.from({
        length: totalQuestions
      }, function (_, i) {
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_6__.View, {
          className: "\n\t\t\t\t\t\t\tw-2 h-2 transition-all duration-500 ease-in-out rounded-full\n\t\t\t\t\t\t\t".concat(i === swiperCurrent ? 'bg-whites90 scale-125 shadow-lg' : 'bg-whites20 scale-100', "\n\t\t\t\t\t\t")
        }, i);
      })
    })]
  });
};
/* harmony default export */ __webpack_exports__["default"] = (AniPage);

/***/ }),

/***/ "./src/packageA/test-questions/components/TestResult.tsx":
/*!***************************************************************!*\
  !*** ./src/packageA/test-questions/components/TestResult.tsx ***!
  \***************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);



var TestResult = function TestResult(_ref) {
  var preferences = _ref.preferences,
    totalQuestions = _ref.totalQuestions,
    onRestart = _ref.onRestart,
    onFinish = _ref.onFinish;
  // 根据用户偏好生成香水配方描述
  var generateFormulaDescription = function generateFormulaDescription() {
    // 这里可以根据preferences数组生成具体的香水配方
    // 暂时返回一个示例描述
    return '根据您的偏好，我们为您推荐一款清新淡雅的香水配方';
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
    className: "w-full max-w-md mx-auto px-8 space-y-16",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "text-center space-y-4",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
        className: "text-whites90 text-2xl font-light tracking-wider",
        children: "\u6D4B\u8BD5\u5B8C\u6210"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "text-center space-y-8",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        className: "space-y-4",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
          className: "text-whites60 text-sm font-light tracking-wider",
          children: "\u60A8\u7684\u9999\u6C34\u504F\u597D"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
          className: "text-whites90 text-lg font-light leading-relaxed tracking-wide",
          children: generateFormulaDescription()
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
        className: "w-full bg-whites10 h-px",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
          className: "bg-whites60 h-px transition-all duration-1000 ease-out",
          style: {
            width: '100%'
          }
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
        className: "text-whites60 text-sm font-light tracking-wider",
        children: ["\u5DF2\u5B8C\u6210 ", preferences.length, " \u4E2A\u504F\u597D\u6D4B\u8BD5"]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "space-y-4",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
        onClick: onFinish,
        className: "w-full bg-whites10 border border-whites30 py-4 transition-all duration-300 ease-out hovercbg-whites15 active:scale-98",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
          className: "text-whites90 text-base font-light tracking-wider",
          children: "\u751F\u6210\u9999\u6C34\u914D\u65B9"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
        onClick: onRestart,
        className: "w-full bg-whites10 border border-whites30 py-4 transition-all duration-300 ease-out hovercbg-whites15 active:scale-98",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
          className: "text-whites90 text-base font-light tracking-wider",
          children: "\u91CD\u65B0\u6D4B\u8BD5"
        })
      })]
    })]
  });
};
/* harmony default export */ __webpack_exports__["default"] = (TestResult);

/***/ }),

/***/ "./src/packageA/test-questions/components/index.ts":
/*!*********************************************************!*\
  !*** ./src/packageA/test-questions/components/index.ts ***!
  \*********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TestResult": function() { return /* reexport safe */ _TestResult__WEBPACK_IMPORTED_MODULE_0__["default"]; }
/* harmony export */ });
/* harmony import */ var _TestResult__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./TestResult */ "./src/packageA/test-questions/components/TestResult.tsx");


/***/ }),

/***/ "./src/packageA/test-questions/data/pageData.ts":
/*!******************************************************!*\
  !*** ./src/packageA/test-questions/data/pageData.ts ***!
  \******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "questionFlowManager": function() { return /* binding */ questionFlowManager; }
/* harmony export */ });
/* unused harmony exports firstQuestion, secondQuestions, randomQuestionPool, QuestionFlowManager, buildQuestionFlow */
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/toConsumableArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/toConsumableArray.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/classCallCheck.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/classCallCheck.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/createClass.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/createClass.js");
/* harmony import */ var _Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js");





// 第一题 - 选择香调类型
var firstQuestion = {
  id: 0,
  question: '此时此刻，你希望置身于',
  options: ['多汁花瓣和甜蜜糖果的世界', '清幽茶花与厚重老树的森林', '腐朽神秘但生人勿近的古堡'],
  type: 'first'
};

// 第二题 - 根据第一题选择显示不同分支
var secondQuestions = {
  fruity: {
    id: 1,
    question: '你的一天会开始于',
    options: ['在阿斯巴甜的簇拥中梦醒', '恋人拥抱中的余温和挑逗', '黄金宫殿正中的奢靡风情', '好莱坞女星的肮脏更衣室', '巴黎左岸咖啡厅的马卡龙', '英式庄园里的天鹅绒床上'],
    type: 'second',
    branch: 'fruity'
  },
  woody: {
    id: 1,
    question: '你的一天会开始于',
    options: ['雪夜松林中的独自冥想', '清冽山泉旁的岩上徒步', '老城街角外的怀旧书店', '极简主义者的干净卧室', '晨雾中的东方水墨画前'],
    type: 'second',
    branch: 'woody'
  },
  oriental: {
    id: 1,
    question: '你的一天会开始于',
    options: ['清新而澄澈的雨后庭院', '大马士革的华尔兹乐曲', '苔藓与焚香的秘密花园', '普罗旺斯的阳光照耀下'],
    type: 'second',
    branch: 'oriental'
  }
};

// 随机问题池 - 从这些中随机选择3个
var randomQuestionPool = [{
  id: 2,
  question: '哪个普通的瞬间会因为"时间质感"变特别？',
  options: ['春天深夜加班，路灯拉长影子', '夏天凉席午睡，老电扇吱呀响', '秋天教室窗边，夕阳把课本照黄', '冬天等公交时，哈气成白雾散开'],
  type: 'random'
}, {
  id: 3,
  question: '您想留住的"气味情绪"是？',
  options: ['冬天缩进沙发，毯角蹭到的阳光味', '下雨天窝飘窗，书页间的潮纸张味', '通勤的路上，清风带来的特殊味道', '加班回家时，楼道里飘来的饭香味'],
  type: 'random'
}, {
  id: 4,
  question: '您最想保持的期待感是？',
  options: ['明天要与许久未见的老友约会', '和朋友来一场说走就走的旅行', '最急需的快递承诺了当日送达', '下班后回家学做喜欢的小蛋糕'],
  type: 'random'
}, {
  id: 5,
  question: '您想让香水传递哪种生命力？',
  options: ['春野破土时草尖顶开新绿', '夏林爬山虎缠上老墙疯长', '秋日垂枝野果坠弯了枝桠', '冬崖冻土下蚯蚓奋力向上'],
  type: 'random'
}, {
  id: 6,
  question: '您最想定格的"黄昏治愈感"是？',
  options: ['车窗外有一群中学生骑车经过', '公交站边剥开橘子的清新瞬间', '收被子时猛吸一口太阳的香味', '逗猫时手背蹭过小家伙的绒毛'],
  type: 'random'
}, {
  id: 7,
  question: '以下哪个场景最符合您的调性？',
  options: ['公园长椅上晒透的棉麻裙角', '橱窗里聚光灯下的精致女装', '街角乐队弹奏着熟悉的摇滚', '深夜地铁耳机漏出的爵士乐'],
  type: 'random'
}];

// 问题流程管理类
var QuestionFlowManager = /*#__PURE__*/function () {
  function QuestionFlowManager() {
    (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_classCallCheck_js__WEBPACK_IMPORTED_MODULE_0__["default"])(this, QuestionFlowManager);
    (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_1__["default"])(this, "questions", []);
    (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_1__["default"])(this, "currentIndex", 0);
    (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_1__["default"])(this, "userChoices", []);
    this.questions = [firstQuestion];
  }

  // 获取当前问题
  return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_createClass_js__WEBPACK_IMPORTED_MODULE_2__["default"])(QuestionFlowManager, [{
    key: "getCurrentQuestion",
    value: function getCurrentQuestion() {
      return this.questions[this.currentIndex];
    }

    // 获取当前索引
  }, {
    key: "getCurrentIndex",
    value: function getCurrentIndex() {
      return this.currentIndex;
    }

    // 获取问题总数
  }, {
    key: "getTotalQuestions",
    value: function getTotalQuestions() {
      return this.questions.length;
    }

    // 获取用户选择
  }, {
    key: "getUserChoices",
    value: function getUserChoices() {
      return this.userChoices;
    }

    // 处理用户选择
  }, {
    key: "handleUserChoice",
    value: function handleUserChoice(choice) {
      console.log("\u7528\u6237\u9009\u62E9: ".concat(choice, ", \u5F53\u524D\u7D22\u5F15: ").concat(this.currentIndex));

      // 记录用户选择
      this.userChoices.push(choice);

      // 如果是第一题，构建完整的问题流程
      if (this.currentIndex === 0) {
        this.buildFullQuestionFlow(choice);
        this.currentIndex = 1; // 跳转到第二题
      } else {
        // 其他题目，移动到下一题
        this.currentIndex++;
      }
    }

    // 构建完整的问题流程
  }, {
    key: "buildFullQuestionFlow",
    value: function buildFullQuestionFlow(firstChoice) {
      console.log('构建完整问题流程，第一题选择:', firstChoice);

      // 根据第一题选择确定第二题
      var secondQuestion;
      switch (firstChoice) {
        case 0:
          // 花果型
          secondQuestion = secondQuestions.fruity;
          break;
        case 1:
          // 木茶型
          secondQuestion = secondQuestions.woody;
          break;
        case 2:
          // 风格香
          secondQuestion = secondQuestions.oriental;
          break;
        default:
          secondQuestion = secondQuestions.fruity;
      }

      // 随机选择3个问题
      var shuffledQuestions = [].concat(randomQuestionPool).sort(function () {
        return Math.random() - 0.5;
      });
      var selectedRandomQuestions = shuffledQuestions.slice(0, 3).map(function (q, index) {
        return (0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__["default"])((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__["default"])({}, q), {}, {
          id: index + 2
        });
      });

      // 构建完整流程：第二题 + 3个随机问题
      this.questions = [secondQuestion].concat((0,_Users_ode_xiao_Desktop_wechat_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_4__["default"])(selectedRandomQuestions));
      console.log('构建的问题流程:', this.questions);
    }

    // 检查是否完成
  }, {
    key: "isCompleted",
    value: function isCompleted() {
      return this.currentIndex >= this.questions.length;
    }

    // 重置
  }, {
    key: "reset",
    value: function reset() {
      this.questions = [firstQuestion];
      this.currentIndex = 0;
      this.userChoices = [];
    }
  }]);
}();

// 创建问题流程管理器实例
var questionFlowManager = new QuestionFlowManager();

// 兼容性函数 - 保持与现有代码的兼容
var buildQuestionFlow = function buildQuestionFlow(firstChoice) {
  var manager = new QuestionFlowManager();
  manager.handleUserChoice(firstChoice);
  return manager['questions'];
};

/***/ }),

/***/ "./src/packageA/test-questions/test.tsx":
/*!**********************************************!*\
  !*** ./src/packageA/test-questions/test.tsx ***!
  \**********************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_test_questions_test_test_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/test-questions/test!./test.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=packageA/test-questions/test!./src/packageA/test-questions/test.tsx");


var config = {"navigationBarTitleText":"ODE - AI香水定制","navigationBarBackgroundColor":"#000000","navigationBarTextStyle":"white","backgroundColor":"#ffffff","backgroundTextStyle":"light","disableScroll":true,"enablePullDownRefresh":false,"onReachBottomDistance":0};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_test_questions_test_test_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'packageA/test-questions/test', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_packageA_test_questions_test_test_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ }),

/***/ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/classCallCheck.js":
/*!************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/classCallCheck.js ***!
  \************************************************************************************************************/
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ _classCallCheck; }
/* harmony export */ });
function _classCallCheck(a, n) {
  if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}


/***/ }),

/***/ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/createClass.js":
/*!*********************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/createClass.js ***!
  \*********************************************************************************************************/
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ _createClass; }
/* harmony export */ });
/* harmony import */ var _toPropertyKey_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./toPropertyKey.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/toPropertyKey.js");

function _defineProperties(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, (0,_toPropertyKey_js__WEBPACK_IMPORTED_MODULE_0__["default"])(o.key), o);
  }
}
function _createClass(e, r, t) {
  return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
    writable: !1
  }), e;
}


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/packageA/test-questions/test.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=test.js.map