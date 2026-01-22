# AI对话应用

一个基于SwiftUI开发的现代化AI对话应用，具有优雅的动画效果和iOS原生设计风格。

## 特性

### 🎨 现代化设计
- **深色主题**: 优雅的黑色背景配合动态渐变效果
- **动画效果**: 流畅的转场动画和视觉反馈
- **iOS原生风格**: 遵循Apple设计规范的界面元素

### 💬 智能对话流程
- **欢迎界面**: 渐进式动画的欢迎页面
- **AI问题**: 5个深度的哲学思考问题
- **iOS选择器**: 原生滚动选择器支持触摸和滑动
- **思考指示器**: AI思考时的动画提示
- **进度条**: 实时显示对话进度

### 🎯 交互方式
- **多选项选择**: iOS风格的滚动选择器
- **文本输入**: 支持自由文本回答
- **触觉反馈**: 选择时的震动反馈
- **自动聚焦**: 智能的输入框聚焦

## 技术架构

### 核心框架
- **SwiftUI**: 现代化的UI框架
- **Combine**: 响应式数据流管理
- **MVVM架构**: 清晰的代码组织结构

### 主要组件

#### 数据模型
- `Message.swift`: 消息数据结构
- `AIQuestion.swift`: AI问题配置
- `ConversationManager.swift`: 对话状态管理

#### 视图组件
- `ContentView.swift`: 主界面容器
- `MessageRow.swift`: 消息气泡组件
- `ChoicePicker.swift`: iOS风格选择器
- `InputArea.swift`: 输入区域和思考指示器

## 项目结构

```
AIConversationApp/
├── AIConversationApp.swift     # 应用入口
├── ContentView.swift           # 主界面
├── Models/
│   ├── Message.swift          # 消息模型
│   └── ConversationManager.swift # 对话管理器
├── Views/
│   ├── MessageRow.swift       # 消息行组件
│   ├── ChoicePicker.swift     # 选择器组件
│   └── InputArea.swift        # 输入组件
├── Info.plist                 # 应用配置
└── README.md                  # 项目文档
```

## 安装和运行

### 系统要求
- **iOS 15.0+**
- **Xcode 13.0+**
- **Swift 5.5+**

### 运行步骤

1. **创建新的Xcode项目**
   ```bash
   # 在Xcode中创建新的iOS App项目
   # 选择SwiftUI作为Interface
   # 选择Swift作为Language
   ```

2. **添加源代码文件**
   - 将所有`.swift`文件添加到项目中
   - 确保文件夹结构与项目结构一致

3. **配置Info.plist**
   - 替换默认的Info.plist文件
   - 设置应用名称和配置

4. **运行应用**
   ```bash
   # 在Xcode中选择目标设备
   # 点击运行按钮 (⌘+R)
   ```

## 使用说明

### 对话流程
1. **启动**: 应用启动后显示欢迎界面
2. **开始**: 4秒后自动开始第一个AI问题
3. **回答**: 通过滚动选择器或文本输入回答问题
4. **继续**: AI会连续提出5个深度问题
5. **结束**: 完成所有问题后显示感谢消息

### 选择器使用
- **滚动选择**: 上下滑动选择不同选项
- **点击选择**: 点击中间选项确认选择
- **视觉反馈**: 选中项高亮显示

### 自定义配置

#### 修改AI问题
在`Models/Message.swift`中的`AIQuestion.questions`数组中添加或修改问题：

```swift
AIQuestion(
    text: "你的问题内容",
    prompt: "引导文字",
    choices: [
        "选项1",
        "选项2",
        "选项3",
        "选项4",
        "选项5"
    ]
)
```

#### 调整动画时长
在各个组件中修改动画参数：
- 消息出现动画: `.easeOut(duration: 1.2)`
- 思考指示器: `Double.random(in: 2.0...4.0)`
- 选择器动画: `.spring(response: 0.5, dampingFraction: 0.8)`

## 开发说明

### 添加新功能
1. **新消息类型**: 在`MessageType`枚举中添加新类型
2. **新视图组件**: 在`Views/`文件夹中创建新组件
3. **新动画效果**: 使用SwiftUI的动画API

### 性能优化
- 使用`LazyVStack`优化长列表性能
- 实现消息懒加载机制
- 优化动画帧率

### 代码规范
- 遵循Swift编码规范
- 使用有意义的变量和函数名
- 添加适当的注释和文档

## 贡献指南

欢迎贡献代码！请遵循以下步骤：

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 联系方式

如有问题或建议，请通过以下方式联系：

- 项目Issues: GitHub Issues
- 电话: 18515020990
- 邮箱: 441326917@qq.com

---

**享受与AI的深度对话体验！** 🤖✨