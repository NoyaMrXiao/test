"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["pages/ai-chat/index"],{

/***/ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/ai-chat/index!./src/pages/ai-chat/index.tsx":
/*!***************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/ai-chat/index!./src/pages/ai-chat/index.tsx ***!
  \***************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ AIChat; }
/* harmony export */ });
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/toConsumableArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/toConsumableArray.js");
/* harmony import */ var _Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/.pnpm/@babel+runtime@7.27.6/node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/.pnpm/@tarojs+plugin-platform-weapp@3.6.37_@tarojs+components@3.6.37_@tarojs+helper@3.6.37_@t_e5cda3448531badab22422a924a73a89/node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/components */ "./src/components/index.ts");
/* harmony import */ var _components_layout__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/components/layout */ "./src/components/layout/index.ts");
/* harmony import */ var _hooks_useSystemInfo__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/hooks/useSystemInfo */ "./src/hooks/useSystemInfo.ts");
/* harmony import */ var _assets__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/assets */ "./src/assets/index.ts");
/* harmony import */ var _data_route__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/data/route */ "./src/data/route.ts");
/* harmony import */ var _data_question__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../data/question */ "./src/data/question.ts");
/* harmony import */ var _usehooks__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/usehooks */ "./src/usehooks/index.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__);




















function AIChat() {
  var _usePageData = (0,_usehooks__WEBPACK_IMPORTED_MODULE_8__.usePageData)({
      url: _data_route__WEBPACK_IMPORTED_MODULE_6__.routes.launched.randomQuestionnaire.path,
      method: _data_route__WEBPACK_IMPORTED_MODULE_6__.routes.launched.randomQuestionnaire.method,
      isDev: true,
      pageName: 'ai-chat'
    }),
    questionareData = _usePageData.data;

  // 获取问卷问题列表
  var questions = (questionareData === null || questionareData === void 0 ? void 0 : questionareData.questions) || [];
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]),
    _useState2 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_useState, 2),
    messages = _useState2[0],
    setMessages = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(''),
    _useState4 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_useState3, 2),
    inputValue = _useState4[0],
    setInputValue = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState6 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_useState5, 2),
    isTyping = _useState6[0],
    setIsTyping = _useState6[1];
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),
    _useState8 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_useState7, 2),
    currentQuestionIndex = _useState8[0],
    setCurrentQuestionIndex = _useState8[1];
  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState0 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_useState9, 2),
    showOptions = _useState0[0],
    setShowOptions = _useState0[1];
  var _useState1 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(''),
    _useState10 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_useState1, 2),
    scrollIntoView = _useState10[0],
    setScrollIntoView = _useState10[1];
  var _useState11 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({}),
    _useState12 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_useState11, 2),
    userAnswers = _useState12[0],
    setUserAnswers = _useState12[1];
  var _useState13 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),
    _useState14 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_useState13, 2),
    keyboardHeight = _useState14[0],
    setKeyboardHeight = _useState14[1];
  var _useState15 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(true),
    _useState16 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_useState15, 2),
    isOnboarding = _useState16[0],
    setIsOnboarding = _useState16[1];
  var _useState17 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState18 = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_10__["default"])(_useState17, 2),
    isPerfumeLoading = _useState18[0],
    setIsPerfumeLoading = _useState18[1];
  var _useNavBarInfo = (0,_hooks_useSystemInfo__WEBPACK_IMPORTED_MODULE_4__.useNavBarInfo)(),
    statusBarHeight = _useNavBarInfo.statusBarHeight,
    navBarHeight = _useNavBarInfo.navBarHeight,
    totalHeight = _useNavBarInfo.totalHeight;
  // 处理onboarding完成
  var handleOnboardingComplete = function handleOnboardingComplete() {
    setIsOnboarding(false);
  };

  // 自动滚动到底部（页面初始化时）
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    if (messages.length === 1) {
      setTimeout(function () {
        setScrollIntoView("message-".concat(messages[0].id));
        setTimeout(function () {
          setScrollIntoView('');
        }, 100);
      }, 500);
    }
  }, [messages]);

  // 当停止打字时，确保滚动到底部
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    if (!isTyping && messages.length > 0) {
      setTimeout(function () {
        setScrollIntoView('chat-bottom');
        setTimeout(function () {
          setScrollIntoView('');
        }, 100);
      }, 200);
    }
  }, [isTyping, messages.length]);

  // 键盘高度变化时自动滚动到底部
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    if (keyboardHeight > 0) {
      setTimeout(function () {
        setScrollIntoView('chat-bottom');
        setTimeout(function () {
          setScrollIntoView('');
        }, 100);
      }, 300);
    }
  }, [keyboardHeight]);
  var addMessage = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (type, content, options) {
    var newMessage = {
      id: Date.now(),
      type: type,
      content: content,
      timestamp: Date.now(),
      options: options
    };
    setMessages(function (prev) {
      var newMessages = [].concat((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_11__["default"])(prev), [newMessage]);
      // 新消息添加后，延迟滚动到底部
      setTimeout(function () {
        setScrollIntoView("message-".concat(newMessage.id));
        setTimeout(function () {
          setScrollIntoView('');
        }, 100);
      }, 200);
      return newMessages;
    });
  }, []);
  var addTypingMessage = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    var typingMessage = {
      id: Date.now(),
      type: 'ai',
      content: '',
      timestamp: Date.now(),
      isTyping: true
    };
    setMessages(function (prev) {
      var newMessages = [].concat((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_11__["default"])(prev), [typingMessage]);
      // 打字消息添加后，滚动到底部
      setTimeout(function () {
        setScrollIntoView('chat-bottom');
        setTimeout(function () {
          setScrollIntoView('');
        }, 100);
      }, 100);
      return newMessages;
    });
  }, []);
  var removeTypingMessage = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    setMessages(function (prev) {
      return prev.filter(function (msg) {
        return !msg.isTyping;
      });
    });
  }, []);
  var showNextQuestionWithIndex = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (questionIndex) {
    console.log('showNextQuestionWithIndex called, questionIndex:', questionIndex, 'questions.length:', questions.length);
    if (questionIndex < questions.length) {
      var question = questions[questionIndex];
      if (!question) return;
      console.log('Current question:', question.title);
      var questionText = question.title;

      // 如果有描述，添加到问题文本中
      if (question.description) {
        questionText += "\n\n".concat(question.description);
      }

      // 如果是开放式问题（没有选项），添加特殊提醒
      if (!question.options || question.options.length === 0) {
        questionText += "\n\n\uD83D\uDCAD \u8FD9\u662F\u4E00\u4E2A\u5F00\u653E\u5F0F\u95EE\u9898\uFF0C\u8BF7\u8BE6\u7EC6\u63CF\u8FF0\u4F60\u7684\u60F3\u6CD5\u548C\u611F\u53D7\uFF0C\u8FD9\u5C06\u5E2E\u52A9\u6211\u4E3A\u4F60\u5B9A\u5236\u66F4\u7CBE\u51C6\u7684\u9999\u6C1B\u914D\u65B9\u3002";
      }

      // 先隐藏选项
      setShowOptions(false);

      // 添加AI消息
      addMessage('ai', questionText, question.options);

      // 延迟显示选项，让用户有时间阅读AI回复
      setTimeout(function () {
        setShowOptions(true);
      }, 1200);
    } else {
      console.log('No more questions to show');
    }
  }, [questions, addMessage]);
  var showNextQuestion = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    showNextQuestionWithIndex(currentQuestionIndex);
  }, [currentQuestionIndex, showNextQuestionWithIndex]);
  var completeQuestionnaireWithAnswers = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(/*#__PURE__*/function () {
    var _ref = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_12__["default"])(/*#__PURE__*/(0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_13__["default"])().m(function _callee(finalAnswers) {
      var questionnaireResult, res, _t;
      return (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_13__["default"])().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            // 输出答卷到控制台
            questionnaireResult = {
              questionnaireId: questionareData === null || questionareData === void 0 ? void 0 : questionareData.id,
              title: questionareData === null || questionareData === void 0 ? void 0 : questionareData.title,
              completedAt: new Date().toISOString(),
              answers: finalAnswers,
              questions: questions.map(function (q) {
                return {
                  id: q.id,
                  title: q.title,
                  answer: finalAnswers[q.id] || '未回答'
                };
              })
            };
            console.log('📋 问卷答卷结果:', questionnaireResult);
            console.log('🎯 用户答案详情:', finalAnswers);

            // 显示完成消息
            addMessage('ai', '✨ 太棒了！我已经收集到了你的香氛偏好信息。\n\n正在为你生成专属的香氛配方...');

            // 显示配香加载页面
            setIsPerfumeLoading(true);
            _context.p = 1;
            _context.n = 2;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().request({
              url: _data_route__WEBPACK_IMPORTED_MODULE_6__.BASE_URL_DEV + _data_route__WEBPACK_IMPORTED_MODULE_6__.routes.launched.aiGenerate.path,
              method: 'POST',
              header: {
                'Content-Type': 'application/json',
                'x-user-id': 'cmdlgkbju001w2v9j9e12sa83'
              },
              data: {
                content: JSON.stringify(questionnaireResult)
              }
            });
          case 2:
            res = _context.v;
            console.log('🎉 香氛配方生成完成！', res);
            if (res.data.success) {
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().navigateTo({
                url: "/packageA/formula-detail/index?recipeId=".concat(res.data.data.recipeId)
              });
            }
            _context.n = 4;
            break;
          case 3:
            _context.p = 3;
            _t = _context.v;
            console.error('香氛配方生成失败:', _t);
            // 隐藏加载页面，显示错误消息
            setIsPerfumeLoading(false);
            addMessage('ai', '😔 抱歉，香氛配方生成遇到了一些问题。请稍后再试，或者重新开始问卷。');
          case 4:
            return _context.a(2);
        }
      }, _callee, null, [[1, 3]]);
    }));
    return function (_x) {
      return _ref.apply(this, arguments);
    };
  }(), [questionareData, questions, addMessage]);
  var handleOptionSelect = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (option) {
    console.log('handleOptionSelect called, option:', option, 'currentQuestionIndex:', currentQuestionIndex);
    // 立即隐藏选项，避免重复点击
    setShowOptions(false);
    addMessage('user', option);

    // 保存用户答案
    var currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion) return;
    var updatedAnswers = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__["default"])({}, userAnswers), {}, (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_15__["default"])({}, currentQuestion.id, option));
    setUserAnswers(updatedAnswers);

    // 显示思考状态
    addTypingMessage();
    setIsTyping(true);
    setTimeout(function () {
      removeTypingMessage();
      setIsTyping(false);
      if (currentQuestionIndex < questions.length - 1) {
        console.log('Moving to next question, current:', currentQuestionIndex, 'next:', currentQuestionIndex + 1);
        setCurrentQuestionIndex(function (prev) {
          var nextIndex = prev + 1;
          console.log('Updated currentQuestionIndex to:', nextIndex);
          // 立即显示下一个问题
          setTimeout(function () {
            showNextQuestionWithIndex(nextIndex);
          }, 500);
          return nextIndex;
        });
      } else {
        console.log('Completing questionnaire');
        // 完成问卷，使用更新后的答案
        completeQuestionnaireWithAnswers(updatedAnswers);
      }
    }, 1500);
  }, [currentQuestionIndex, questions, addMessage, addTypingMessage, removeTypingMessage, userAnswers, completeQuestionnaireWithAnswers]);
  var handleInputChange = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function (e) {
    setInputValue(e.detail.value);
  }, []);
  var handleSendMessage = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function () {
    if (!inputValue.trim()) return;

    // 用户发送消息时隐藏选项
    setShowOptions(false);
    addMessage('user', inputValue);
    var userInput = inputValue;
    setInputValue('');

    // 保存用户答案
    var currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion) return;
    var updatedAnswers = (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__["default"])((0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_14__["default"])({}, userAnswers), {}, (0,_Users_mac_Desktop_test_node_modules_pnpm_babel_runtime_7_27_6_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_15__["default"])({}, currentQuestion.id, userInput));
    setUserAnswers(updatedAnswers);

    // 处理用户的文本输入
    addTypingMessage();
    setIsTyping(true);
    setTimeout(function () {
      removeTypingMessage();
      setIsTyping(false);
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(function (prev) {
          var nextIndex = prev + 1;
          // 立即显示下一个问题
          setTimeout(function () {
            showNextQuestionWithIndex(nextIndex);
          }, 500);
          return nextIndex;
        });
      } else {
        // 完成问卷，使用更新后的答案
        completeQuestionnaireWithAnswers(updatedAnswers);
      }
    }, 1500);
  }, [inputValue, currentQuestionIndex, questions, addMessage, addTypingMessage, removeTypingMessage, showNextQuestionWithIndex, userAnswers, completeQuestionnaireWithAnswers]);
  var getCurrentQuestion = function getCurrentQuestion() {
    if (currentQuestionIndex < questions.length) {
      return questions[currentQuestionIndex];
    }
    return null;
  };

  // 页面初始化逻辑
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    var _Taro$getCurrentInsta;
    if (!questionareData || questions.length === 0) return;
    console.log('AI聊天页面加载');
    console.log('Questions loaded:', questions.length, questions.map(function (q) {
      return q.title;
    }));

    // 先查看路由参数中是否有message参数，如果有，那么将其作为用户的第一条消息
    var message = (_Taro$getCurrentInsta = _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().getCurrentInstance().router) === null || _Taro$getCurrentInsta === void 0 ? void 0 : _Taro$getCurrentInsta.params.message;
    if (message) {
      addMessage('user', decodeURIComponent(message));
    } else {
      addMessage('ai', _data_question__WEBPACK_IMPORTED_MODULE_7__.welcomeMessage);
    }

    // 然后显示第一个问题
    setTimeout(function () {
      console.log('Showing first question, currentQuestionIndex:', currentQuestionIndex);
      showNextQuestion();
    }, 1000);
  }, [questionareData, questions.length]);

  // 根据当前问题动态生成输入框提示文本
  var getInputPlaceholder = function getInputPlaceholder() {
    var currentQuestion = getCurrentQuestion();
    if (!currentQuestion) return '输入你的想法...';
    if (currentQuestion.options && currentQuestion.options.length > 0) {
      return '你也可以直接输入文字回答...';
    } else {
      // 开放式问题的具体提示
      return '比如：我喜欢雨后青草的味道，清新自然...';
    }
  };

  // 检查当前问题是否为开放式问题
  var isOpenQuestion = function isOpenQuestion() {
    var currentQuestion = getCurrentQuestion();
    return currentQuestion && (!currentQuestion.options || currentQuestion.options.length === 0);
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_16__.View, {
    className: "w-screen h-screen",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_components_layout__WEBPACK_IMPORTED_MODULE_3__.CustomTitleBar, {
      title: "\u5B9A\u5236\u4F60\u7684\u4E2A\u6027\u5316\u9999\u6C34",
      icon: _assets__WEBPACK_IMPORTED_MODULE_5__.progress,
      iconSize: "lg",
      titleStyle: "large",
      showBack: true,
      onBack: function onBack() {
        return (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.navigateBack)();
      }
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_16__.View, {
      className: "flex bg-white flex-col h-screen",
      style: {
        paddingTop: statusBarHeight + navBarHeight + 'px'
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_16__.ScrollView, {
        className: "px-4 py-4 overflow-y-auto",
        style: {
          height: "".concat(totalHeight - (statusBarHeight + navBarHeight + 80 + 120 + (getCurrentQuestion() && !isTyping && showOptions ? 60 : 0)), "px"),
          paddingBottom: '60px'
        },
        scrollY: true,
        scrollWithAnimation: true,
        scrollIntoView: scrollIntoView,
        enhanced: true,
        showScrollbar: false,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_16__.View, {
          className: "space-y-4",
          children: [messages.map(function (message) {
            return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_16__.View, {
              id: "message-".concat(message.id),
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_components__WEBPACK_IMPORTED_MODULE_2__.MessageItem, {
                message: message,
                onOptionSelect: handleOptionSelect,
                currentQuestion: getCurrentQuestion(),
                isTyping: isTyping
              })
            }, message.id);
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_16__.View, {
            id: "chat-bottom",
            className: "h-40"
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_16__.View, {
        className: "fixed z-50 left-0 right-0 bg-white",
        style: {
          bottom: keyboardHeight > 0 ? "".concat(keyboardHeight, "px") : '0px',
          transition: 'bottom 0.3s ease-out'
        },
        children: [getCurrentQuestion() && !isTyping && showOptions && !isOpenQuestion() && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_16__.View, {
          className: "px-4 pb-2 bg-whites90 ",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_components__WEBPACK_IMPORTED_MODULE_2__.MessageOptions, {
            currentQuestion: getCurrentQuestion(),
            isTyping: false,
            onOptionSelect: handleOptionSelect
          })
        }), getCurrentQuestion() && !isTyping && showOptions && isOpenQuestion() && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_16__.View, {
          className: "px-4 py-3 bg-gradient-to-r from-purple-50 to-pink-50 border-t border-purple-200s50",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_16__.View, {
            className: "flex flex-row items-center justify-center mb-2",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_16__.Text, {
              className: "text-purple-600 text-lg mr-2",
              children: "\uD83D\uDCAD"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_16__.Text, {
              className: "text-purple-700 text-sm font-medium",
              children: "\u8BF7\u8BE6\u7EC6\u63CF\u8FF0\u4F60\u7684\u60F3\u6CD5"
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_16__.Text, {
            className: "text-purple-600 text-xs text-center leading-relaxed",
            children: "\u5206\u4EAB\u4F60\u559C\u6B22\u7684\u5473\u9053\u3001\u8BB0\u5FC6\u4E2D\u7684\u9999\u6C14\uFF0C\u6216\u8005\u4F60\u5E0C\u671B\u8FD9\u6B3E\u9999\u6C34\u5E26\u7ED9\u4F60\u7684\u611F\u53D7\u3002\u8D8A\u8BE6\u7EC6\u8D8A\u597D\uFF01"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_components__WEBPACK_IMPORTED_MODULE_2__.ChatInput, {
          value: inputValue,
          placeholder: getInputPlaceholder(),
          onInput: handleInputChange,
          onSend: handleSendMessage
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_components__WEBPACK_IMPORTED_MODULE_2__.OnboardingOverlay, {
      visible: isOnboarding,
      backgroundImage: _assets__WEBPACK_IMPORTED_MODULE_5__.onboardingBg,
      mainImage: _assets__WEBPACK_IMPORTED_MODULE_5__.onboarding,
      duration: 3000,
      animationDuration: 1000,
      onComplete: handleOnboardingComplete
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_components__WEBPACK_IMPORTED_MODULE_2__.PerfumeLoadingOverlay, {
      visible: isPerfumeLoading
    })]
  });
}

/***/ }),

/***/ "./src/pages/ai-chat/index.tsx":
/*!*************************************!*\
  !*** ./src/pages/ai-chat/index.tsx ***!
  \*************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_ai_chat_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/ai-chat/index!./index.tsx */ "./node_modules/.pnpm/@tarojs+taro-loader@3.6.37_@tarojs+runtime@3.6.37_@tarojs+shared@3.6.37__@types+react@18.3.23_postcss@8.5.6/node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/ai-chat/index!./src/pages/ai-chat/index.tsx");


var config = {"navigationBarTitleText":"AI定制香水","navigationBarBackgroundColor":"#191122","navigationBarTextStyle":"black","navigationStyle":"custom","backgroundColor":"#191122","disableScroll":true};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_ai_chat_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'pages/ai-chat/index', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_pnpm_tarojs_taro_loader_3_6_37_tarojs_runtime_3_6_37_tarojs_shared_3_6_37_types_react_18_3_23_postcss_8_5_6_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_ai_chat_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/pages/ai-chat/index.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=index.js.map