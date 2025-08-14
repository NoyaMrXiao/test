export interface QuestionData {
	id: number
	question: string
	options: string[]
	type: 'first' | 'second' | 'random'
	branch?: 'fruity' | 'woody' | 'oriental'
}

// 第一题 - 选择香调类型
export const firstQuestion: QuestionData = {
	id: 0,
	question: '此时此刻，你希望置身于',
	options: [
		'多汁花瓣和甜蜜糖果的世界',
		'清幽茶花与厚重老树的森林',
		'腐朽神秘但生人勿近的古堡'
	],
	type: 'first'
}

// 第二题 - 根据第一题选择显示不同分支
export const secondQuestions = {
	fruity: {
		id: 1,
		question: '你的一天会开始于',
		options: [
			'在阿斯巴甜的簇拥中梦醒',
			'恋人拥抱中的余温和挑逗',
			'黄金宫殿正中的奢靡风情',
			'好莱坞女星的肮脏更衣室',
			'巴黎左岸咖啡厅的马卡龙',
			'英式庄园里的天鹅绒床上'
		],
		type: 'second' as const,
		branch: 'fruity' as const
	},
	woody: {
		id: 1,
		question: '你的一天会开始于',
		options: [
			'雪夜松林中的独自冥想',
			'清冽山泉旁的岩上徒步',
			'老城街角外的怀旧书店',
			'极简主义者的干净卧室',
			'晨雾中的东方水墨画前'
		],
		type: 'second' as const,
		branch: 'woody' as const
	},
	oriental: {
		id: 1,
		question: '你的一天会开始于',
		options: [
			'清新而澄澈的雨后庭院',
			'大马士革的华尔兹乐曲',
			'苔藓与焚香的秘密花园',
			'普罗旺斯的阳光照耀下'
		],
		type: 'second' as const,
		branch: 'oriental' as const
	}
}

// 随机问题池 - 从这些中随机选择3个
export const randomQuestionPool: QuestionData[] = [
	{
		id: 2,
		question: '哪个普通的瞬间会因为"时间质感"变特别？',
		options: [
			'春天深夜加班，路灯拉长影子',
			'夏天凉席午睡，老电扇吱呀响',
			'秋天教室窗边，夕阳把课本照黄',
			'冬天等公交时，哈气成白雾散开'
		],
		type: 'random'
	},
	{
		id: 3,
		question: '您想留住的"气味情绪"是？',
		options: [
			'冬天缩进沙发，毯角蹭到的阳光味',
			'下雨天窝飘窗，书页间的潮纸张味',
			'通勤的路上，清风带来的特殊味道',
			'加班回家时，楼道里飘来的饭香味'
		],
		type: 'random'
	},
	{
		id: 4,
		question: '您最想保持的期待感是？',
		options: [
			'明天要与许久未见的老友约会',
			'和朋友来一场说走就走的旅行',
			'最急需的快递承诺了当日送达',
			'下班后回家学做喜欢的小蛋糕'
		],
		type: 'random'
	},
	{
		id: 5,
		question: '您想让香水传递哪种生命力？',
		options: [
			'春野破土时草尖顶开新绿',
			'夏林爬山虎缠上老墙疯长',
			'秋日垂枝野果坠弯了枝桠',
			'冬崖冻土下蚯蚓奋力向上'
		],
		type: 'random'
	},
	{
		id: 6,
		question: '您最想定格的"黄昏治愈感"是？',
		options: [
			'车窗外有一群中学生骑车经过',
			'公交站边剥开橘子的清新瞬间',
			'收被子时猛吸一口太阳的香味',
			'逗猫时手背蹭过小家伙的绒毛'
		],
		type: 'random'
	},
	{
		id: 7,
		question: '以下哪个场景最符合您的调性？',
		options: [
			'公园长椅上晒透的棉麻裙角',
			'橱窗里聚光灯下的精致女装',
			'街角乐队弹奏着熟悉的摇滚',
			'深夜地铁耳机漏出的爵士乐'
		],
		type: 'random'
	}
]

// 问题流程管理类
export class QuestionFlowManager {
	private questions: QuestionData[] = []
	private currentIndex: number = 0
	private userChoices: number[] = []

	constructor() {
		this.questions = [firstQuestion]
	}

	// 获取当前问题
	getCurrentQuestion(): QuestionData {
		return this.questions[this.currentIndex]
	}

	// 获取当前索引
	getCurrentIndex(): number {
		return this.currentIndex
	}

	// 获取问题总数
	getTotalQuestions(): number {
		return this.questions.length
	}

	// 获取用户选择
	getUserChoices(): number[] {
		return this.userChoices
	}

	// 处理用户选择
	handleUserChoice(choice: number): void {
		console.log(`用户选择: ${choice}, 当前索引: ${this.currentIndex}`)
		
		// 记录用户选择
		this.userChoices.push(choice)

		// 如果是第一题，构建完整的问题流程
		if (this.currentIndex === 0) {
			this.buildFullQuestionFlow(choice)
			this.currentIndex = 1 // 跳转到第二题
		} else {
			// 其他题目，移动到下一题
			this.currentIndex++
		}
	}

	// 构建完整的问题流程
	private buildFullQuestionFlow(firstChoice: number): void {
		console.log('构建完整问题流程，第一题选择:', firstChoice)
		
		// 根据第一题选择确定第二题
		let secondQuestion: QuestionData
		switch (firstChoice) {
			case 0: // 花果型
				secondQuestion = secondQuestions.fruity
				break
			case 1: // 木茶型
				secondQuestion = secondQuestions.woody
				break
			case 2: // 风格香
				secondQuestion = secondQuestions.oriental
				break
			default:
				secondQuestion = secondQuestions.fruity
		}

		// 随机选择3个问题
		const shuffledQuestions = [...randomQuestionPool].sort(() => Math.random() - 0.5)
		const selectedRandomQuestions = shuffledQuestions.slice(0, 3).map((q, index) => ({
			...q,
			id: index + 2
		}))

		// 构建完整流程：第二题 + 3个随机问题
		this.questions = [secondQuestion, ...selectedRandomQuestions]
		
		console.log('构建的问题流程:', this.questions)
	}

	// 检查是否完成
	isCompleted(): boolean {
		return this.currentIndex >= this.questions.length
	}

	// 重置
	reset(): void {
		this.questions = [firstQuestion]
		this.currentIndex = 0
		this.userChoices = []
	}
}

// 创建问题流程管理器实例
export const questionFlowManager = new QuestionFlowManager()

// 兼容性函数 - 保持与现有代码的兼容
export const buildQuestionFlow = (firstChoice: number): QuestionData[] => {
	const manager = new QuestionFlowManager()
	manager.handleUserChoice(firstChoice)
	return manager['questions']
} 