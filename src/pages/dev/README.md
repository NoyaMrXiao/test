# 测试步骤组件系统

这是一个完整的测试流程组件系统，包含5个主要步骤：

## 组件结构

```
src/pages/dev/
├── index.tsx                    # 主页面
├── components/
│   ├── index.ts                 # 组件导出文件
│   ├── StepContainer.tsx        # 步骤容器组件
│   ├── ScanLoading.tsx          # 扫码加载页
│   ├── TestEntry.tsx            # 测试入口
│   ├── TestChapters.tsx         # 测试章节容器
│   ├── ResultLoading.tsx        # 结果加载页
│   ├── ResultDisplay.tsx        # 结果呈现页面
│   └── chapters/
│       ├── Chapter1.tsx         # 第1章：个人偏好
│       ├── Chapter2.tsx         # 第2章：使用场景
│       ├── Chapter3.tsx         # 第3章：香调喜好
│       ├── Chapter4.tsx         # 第4章：强度偏好
│       └── Chapter5.tsx         # 第5章：个性特征
```

## 使用方式

### 基本使用

```tsx
import { View } from '@tarojs/components'
import StepContainer from './components/StepContainer'

export default function Dev() {
	const handleTestComplete = () => {
		console.log('测试流程完成')
		// 处理测试完成后的逻辑
	}

	return (
		<View className="dev-page">
			<StepContainer onComplete={handleTestComplete} />
		</View>
	)
}
```

### 步骤类型

系统包含以下5个步骤：

1. **扫码加载页** (`scan-loading`)
   - 显示设备扫描进度
   - 自动跳转到测试入口

2. **测试入口** (`test-entry`)
   - 介绍测试流程
   - 显示5个章节概览
   - 开始测试按钮

3. **测试章节** (`test-chapters`)
   - 管理5个章节的切换
   - 显示整体进度
   - 支持前进后退导航

4. **结果加载页** (`result-loading`)
   - 显示分析进度
   - 模拟生成结果数据
   - 自动跳转到结果页面

5. **结果呈现页面** (`result-display`)
   - 展示测试结果
   - 显示配方详情
   - 提供保存、分享、重新测试等功能

## 章节详情

### 第1章：个人偏好
- 香氛类型偏好
- 使用场合偏好
- 关注重点偏好

### 第2章：使用场景
- 常用场景
- 时间偏好
- 环境偏好

### 第3章：香调喜好
- 主要香调偏好
- 花香类型偏好
- 果香类型偏好

### 第4章：强度偏好
- 香氛强度偏好
- 扩散范围偏好
- 持久度偏好

### 第5章：个性特征
- 性格特征
- 生活方式
- 品质偏好

## 数据流

```
ScanLoading → TestEntry → TestChapters → ResultLoading → ResultDisplay
     ↓            ↓            ↓              ↓              ↓
  扫描完成    开始测试    章节数据收集    分析完成    结果展示
```

## 自定义配置

### 修改问题内容

每个章节的问题可以在对应的章节组件中修改：

```tsx
// 在 chapters/Chapter1.tsx 中
const questions: Question[] = [
	{
		id: 1,
		title: '您的问题',
		options: ['选项1', '选项2', '选项3', '选项4']
	}
	// ... 更多问题
]
```

### 修改结果生成逻辑

在 `ResultLoading.tsx` 中可以修改结果数据的生成逻辑：

```tsx
// 模拟生成结果数据
const resultData = {
	formula: {
		name: '专属香氛配方',
		description: '基于您的测试结果，我们为您定制了这款专属香氛',
		ingredients: [
			{ name: '玫瑰精油', percentage: 30 },
			// ... 更多成分
		],
		characteristics: ['清新淡雅', '持久舒适'],
		recommendation: '使用建议'
	},
	testData: testData
}
```

## 样式定制

所有组件都使用了语义化的CSS类名，可以通过以下方式定制样式：

```css
/* 步骤容器 */
.step-container { }

/* 扫码加载页 */
.scan-loading { }
.loading-container { }
.progress-container { }

/* 测试入口 */
.test-entry { }
.entry-container { }
.test-intro { }

/* 测试章节 */
.test-chapters { }
.chapter-header { }
.chapter-content { }

/* 结果加载页 */
.result-loading { }
.analysis-steps { }

/* 结果展示页 */
.result-display { }
.formula-card { }
.ingredients-section { }
```

## 注意事项

1. 确保项目中已安装并配置了 `@/components/ui` 中的 `Loading` 组件
2. 所有组件都遵循了项目的编码规范（使用tab缩进、单引号等）
3. 组件间通过props传递数据和回调函数，保持松耦合
4. 支持数据持久化，可以在页面刷新后恢复测试进度
5. 提供了完整的TypeScript类型定义
