
export interface FormulaData {
    id: string
    code: string
    name: string
    name_en: string
    user_persona: {
        title: string
        description: string
    }
    notes: {
        top: string
        middle: string
        base: string
    }
    type: string
    lasting_time: string
    price: number
    imageUrl: string
    isRecommended: boolean
}

export const recommendedFormulas: FormulaData[] = [
    {
        id: "sweet-d003",
        code: "#SWEET-D003",
        name: "糖渍回忆",
        name_en: "Sugared Memory",
        user_persona: {
            title: "甜梦型",
            description: "他们像是被糖衣包裹的记忆收藏家，在日常的细节中寻找温柔和趣味。习惯用轻盈的方式化解沉重，对世界始终保有好奇与柔软。正如双子般机敏灵动，又带着塔罗愚者的浪漫冒险气息，天真却不浮浅，甜美而不粘腻。"
        },
        notes: {
            top: "初闻之际，如清晨拉开窗帘，空气中弥漫着甜点铺刚出炉的香气，带着一丝顽皮与惊喜。",
            middle: "温柔的花香与蜂蜜交融，像童年午后熟悉的光影，缓慢而深情地流动，唤醒内心的柔软与安宁。",
            base: "木质与香草在尾调融合，仿佛一封多年未拆的信，封存着关于爱、时间与回忆的温暖余韵。"
        },
        type: "美食调（甜香）",
        lasting_time: "6小时左右",
        price: 5.99,
        imageUrl: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/julia-zolotova-M_xIaxQE3Ms-unsplash.jpg",
        isRecommended: true,
    },
    {
        id: "fresh-s001",
        code: "#FRESH-S001",
        name: "晨露诗篇",
        name_en: "Morning Dew Poetry",
        user_persona: {
            title: "清新型",
            description: "他们是自然的信徒，喜欢在简单中发现美好。如春风般轻盈，总能在繁忙中保持内心的宁静与清澈。"
        },
        notes: {
            top: "清晨的第一缕阳光洒在青草上，带着露珠的清香和薄荷的凉意，瞬间唤醒沉睡的感官。",
            middle: "淡雅的白茶香与铃兰的纯净交织，如山间清泉般纯净透彻，让人心境平和。",
            base: "轻柔的麝香与檀香作底，如云朵般轻盈，留下淡淡的禅意与宁静。"
        },
        type: "清新调",
        lasting_time: "4-5小时",
        price: 4.99,
        imageUrl: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/julia-zolotova-M_xIaxQE3Ms-unsplash.jpg",
        isRecommended: true,
    },
    {
        id: "elegant-e002",
        code: "#ELEGANT-E002",
        name: "夜色华尔兹",
        name_en: "Midnight Waltz",
        user_persona: {
            title: "优雅型",
            description: "他们如夜色中的华尔兹，优雅而神秘。善于在细节中展现品味，总是散发着从容不迫的魅力。"
        },
        notes: {
            top: "黑醋栗的神秘与粉红胡椒的微辣交融，如夜幕降临前的最后一抹霞光，充满诱惑。",
            middle: "经典花香的三重奏，如舞会上的华尔兹，优雅而富有层次，每一个转身都是惊喜。",
            base: "温暖的琥珀与神秘的广藿香缠绵，如午夜的拥抱，深情而持久。"
        },
        type: "花香调（优雅）",
        lasting_time: "8-10小时",
        price: 7.99,
        imageUrl: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/julia-zolotova-M_xIaxQE3Ms-unsplash.jpg",
        isRecommended: true,
    },
    {
        id: "energetic-v003",
        code: "#ENERGETIC-V003",
        name: "活力晨光",
        name_en: "Vibrant Dawn",
        user_persona: {
            title: "活力型",
            description: "他们是生活的行动派，充满正能量。如初升的太阳般热情，总能感染身边的每一个人。"
        },
        notes: {
            top: "葡萄柚的酸甜与橙花的清香混合，生姜带来微微的辛辣，如清晨的第一杯咖啡般提神醒脑。",
            middle: "海盐的清新与香草的宁静形成对比，如海风吹过薰衣草田，自由而奔放。",
            base: "温暖的木质调作底，如坚实的大地支撑着自由的灵魂，充满力量感。"
        },
        type: "柑橘调（活力）",
        lasting_time: "5-6小时",
        price: 5.49,
        imageUrl: "https://odefonts.oss-cn-shanghai.aliyuncs.com/static/julia-zolotova-M_xIaxQE3Ms-unsplash.jpg",
        isRecommended: true,
    }
]

// 转换为FormulaCard所需的数据格式
export const convertToFormulaCardData = (formulaData: FormulaData): any => {
    // 获取香调的主要成分
    const allAccords = [
        formulaData.notes.top,
        formulaData.notes.middle,
        formulaData.notes.base
    ]

    // 根据类型设置渐变色
    const getGradientByType = (type: string): string => {
        if (type.includes('甜香') || type.includes('美食')) return 'from-pink-400 to-rose-500'
        if (type.includes('清新')) return 'from-green-400 to-emerald-500'
        if (type.includes('优雅') || type.includes('花香')) return 'from-purple-400 to-indigo-500'
        if (type.includes('活力') || type.includes('柑橘')) return 'from-orange-400 to-yellow-500'
        return 'from-blue-400 to-cyan-500'
    }

    // 根据类型设置配色方案
    const getColorSchemeByType = (type: string): string[] => {
        if (type.includes('甜香') || type.includes('美食')) return ['#ec4899', '#f97316', '#10b981', '#f3f4f6']
        if (type.includes('清新')) return ['#10b981', '#06b6d4', '#3b82f6', '#f3f4f6']
        if (type.includes('优雅') || type.includes('花香')) return ['#8b5cf6', '#6366f1', '#f59e0b', '#f3f4f6']
        if (type.includes('活力') || type.includes('柑橘')) return ['#f97316', '#eab308', '#10b981', '#f3f4f6']
        return ['#3b82f6', '#06b6d4', '#10b981', '#f3f4f6']
    }

    return {
        id: parseInt(formulaData.id.replace(/\D/g, '')) || Math.random() * 1000,
        name: formulaData.name,
        description: `${formulaData.name_en} · ${formulaData.type}`,
        type: formulaData.type,
        created: new Date().toISOString().split('T')[0],
        notes: allAccords.slice(0, 3), // 取前3个主要香调
        rating: 0,
        review: '',
        usageCount: 0,
        location: '系统推荐',
        status: 'trial' as const,
        statusText: '推荐体验',
        isFavorited: false,
        colorScheme: getColorSchemeByType(formulaData.type),
        imageUrl: formulaData.imageUrl,
        gradient: getGradientByType(formulaData.type),
        features: `${formulaData.notes.top} 适合${formulaData.user_persona.title}人格，${formulaData.type}的经典代表。`
    }
}

// 获取推荐配方
export const getRecommendedFormulas = (): FormulaData[] => {
    return recommendedFormulas.filter(formula => formula.isRecommended)
}

// 获取转换后的FormulaCard数据
export const getRecommendedFormulasForCard = (): any[] => {
    return getRecommendedFormulas().map(convertToFormulaCardData)
}

// 根据ID获取配方
export const getFormulaById = (id: string): FormulaData | undefined => {
    return recommendedFormulas.find(formula => formula.id === id)
}

// 根据类型筛选配方
export const getFormulasByType = (type: string): FormulaData[] => {
    return recommendedFormulas.filter(formula => formula.type.includes(type))
}

// 根据标签筛选配方
export const getFormulasByTag = (tag: string): FormulaData[] => {
    return recommendedFormulas.filter(formula => formula.type.includes(tag))
}

// 为我的配方页面创建模拟用户配方数据
export const getUserFormulas = (): any[] => {
    return [
        {
            id: 1,
            name: '梦幻花园',
            description: '清新花香调 · 浪漫优雅',
            type: '花香调配方',
            created: '2024-01-15',
            notes: ['柑橘', '玫瑰', '麝香', '檀香'],
            rating: 5,
            review: '香味层次非常丰富，持香时间很长。特别适合春天使用，让人感觉很清新自然。朋友们都说很好闻！',
            usageCount: 3,
            location: '上海静安寺店',
            status: 'used',
            statusText: '已使用',
            isFavorited: true,
            colorScheme: ['#7c3aed', '#f59e0b', '#10b981', '#f3f4f6'],
            imageUrl: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/julia-zolotova-M_xIaxQE3Ms-unsplash.jpg',
            gradient: 'from-pink-400 to-rose-500',
            features: '柑橘前调带来清新活力，玫瑰花心注入浪漫气息，麝香与檀香的温暖基调创造出持久的优雅魅力。适合追求浪漫气质的现代女性。'
        },
        // 将推荐配方添加到用户配方中，作为试用状态
        ...getRecommendedFormulasForCard().map(formula => ({
            ...formula,
            id: formula.id + 100, // 避免ID冲突
            created: '2024-01-20',
            rating: 0,
            review: '',
            usageCount: 0,
            location: '系统推荐',
            status: 'trial',
            statusText: '推荐体验',
            isFavorited: Math.random() > 0.7 // 随机收藏状态
        }))
    ]
}
