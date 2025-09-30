import { memo } from 'react'
import { View, Text, Image } from '@tarojs/components'
import { bg11 } from '../../assets'
import { useNavBarInfo } from '@/hooks/useSystemInfo'
import { Button } from '@/components'

const products = [
  {
    id: 1,
    name: '404号房',
    nameEn: 'Room 404',
    shortDescription: '烟草与威士忌，禁忌房间的秘密故事',
    price: 599,
    originalPrice: 1599,
    image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/images/product1.png',
    description: '这是一款带着秘密气息的香水。开场是烟草与黑胡椒的辛烈，仿佛推开一扇未知的门；随之而来的威士忌与木质调带来微醺和深邃，像夜晚的低语；最后由琥珀与皮革收尾，沉稳而冷酷。',
    top: ['威士忌', '干燥木质'],
    topEn: ['Whiskey', 'Dry Wood'],
    middle: ['烟草', '辛辣'],
    middleEn: ['Tobacco', 'Spicy'],
    bottom: ['皮革', '木质'],
    bottomEn: ['Leather', 'Wood'],
  },
  {
    id: 2,
    name: '凌晨三点',
    nameEn: '3 a.m',
    shortDescription: '失眠人的过期爱情',
    price: 599,
    originalPrice: 1599,
    image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/images/product2.png',
    description: '像深夜的失眠，带着清醒与迷离的矛盾感。清新的柠檬与佛手柑先让心跳加速，随后玫瑰与茉莉的温柔涌入，像是过期的爱情里残留的温存。檀香与白麝香沉静收尾，宛如凌晨三点的空气，空旷又安静。',
    top: ['柠檬皮', '佛手柑'],
    topEn: ['Lemon Peel', 'Grapefruit'],
    middle: ['玫瑰花', '茉莉'],
    middleEn: ['Rose', 'Jasmine'],
    bottom: ['檀香', '白麝香'],
    bottomEn: ['Sandalwood', 'White Musk'],
  },
  {
    id: 3,
    name: '无人区',
    nameEn: 'No Man\'s Land',
    shortDescription: '退隐江湖的寂寞',
    price: 599,
    originalPrice: 1599,
    image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/images/product3.png',
    description: '它像是一段退场的序曲。冷杉与松木的清冷开篇，仿佛风掠过荒芜的无人之境；中调的岩兰草与广藿香带来厚重草木气息，回荡着往日江湖的余音；最后由雪松与琥珀收尾，温润而孤独，如旧时光里的背影。',
    top: ['冷杉叶', '松木'],
    topEn: ['Cedarwood', 'Pine Wood'],
    middle: ['岩兰草', '广藿香'],
    middleEn: ['Lavender', 'Patchouli'],
    bottom: ['雪松', '焦糖琥珀'],
    bottomEn: ['Cedarwood', 'Caramel Amber'],
  }
]

interface ResultPageProps {
  name: string
  answers: string[]
  onRestart: () => void
}

const ResultPage = memo(({ name, answers, onRestart }: ResultPageProps) => {
  // onRestart 参数用于重新开始测试，目前未在UI中使用
  const { statusBarHeight, navBarHeight, menuButtonTop } = useNavBarInfo()
  const product = products[0]

  // 答案内容映射
  const getAnswerContent = (questionIndex: number, answer: string) => {
    const answerMaps = {
      0: { // 第1题
        'A': '一杯柠檬水的清爽',
        'B': '一束阳光落在床边', 
        'C': '一首温柔的音乐',
        'D': '一本新书的纸香'
      },
      1: { // 第2题
        'A': '海边度假 🏖️',
        'B': '山林徒步 🌲',
        'C': '城市探索 🏙️', 
        'D': '温泉疗养 🛁'
      },
      2: { // 第3题
        'A': '优雅知性',
        'B': '活泼开朗',
        'C': '神秘深沉',
        'D': '温柔浪漫'
      },
      3: { // 第4题
        'Option A.': '看一场电影',
        'Option B.': '聊天到深夜',
        'Option C.': '听音乐入睡',
        'Option D.': '泡个热水澡'
      }
    }
    return answerMaps[questionIndex]?.[answer] || answer
  }

  // 打印测试数据
  console.log('=== 测试结果数据 ===')
  console.log('用户姓名:', name)
  console.log('答案数组:', answers)
  console.log('第1题答案:', answers[0] || '未选择', '-', getAnswerContent(0, answers[0] || ''))
  console.log('第2题答案:', answers[1] || '未选择', '-', getAnswerContent(1, answers[1] || ''))
  console.log('第3题答案:', answers[2] || '未选择', '-', getAnswerContent(2, answers[2] || ''))
  console.log('第4题答案:', answers[3] || '未选择', '-', getAnswerContent(3, answers[3] || ''))
  console.log('==================')

  return (
    <>
      <>
        <View
          className="fixed top-0 left-0 right-0 z-highest"
        >
          {/* 状态栏占位 - 使用真实的状态栏高度 */}
          <View style={{ height: `${statusBarHeight}px` }}></View>

          {/* 导航栏内容 - 使用计算出的导航栏高度 */}
          <View
            className="relative flex items-center px-4"
            style={{ height: `${navBarHeight}px` }}
          >
            {/* 中间标题 - 绝对居中，但要避开胶囊按钮区域 */}
            <View
              className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
              style={{
                maxWidth: `${menuButtonTop - 80}px` // 留出左侧按钮空间
              }}
            >
              <Text className={`text-base text-black text-center truncate`}>
                测试结果 - {name}
              </Text>
            </View>


          </View>
        </View>
        <View
          style={{ height: `${statusBarHeight + navBarHeight}px` }}
          className=""></View>
      </>
      <View className='w-full flex flex-col h-screen'>
        <Image src={bg11} mode='aspectFill' className='w-full fixed top-0 left-0 inset-0 -z-10 h-screen' />
        <View className="px-8 w-full pb-32">
          {/* 标题区域 */}
          <View className="text-center my-8">
            <View className="font-semibold text-3xl">{product.name}</View>
            <View className="font-semibold text-lg pt-4">{product.shortDescription}</View>
          </View>


          {/* 评分区域 */}
          <View className="text-end my-8">
            <View className="font-bold mb-2 text-xl">炽烈 · 92%</View>
            <View className="flex justify-end">
              <View className="text-sm text-end text-white bg-black p-1 w-fit">完美契合</View>
            </View>
          </View>

          {/* 配方区域 */}
          <View className="mt-16 grid grid-cols-3">
            <View className="flex  gap-1  text-black text-sm text-center flex-col">
              <View className="text-sm  text-black/70 font-medium ">
                <Text>Top</Text>
              </View>
              <View className="text-sm border-r border-black text-black flex flex-col font-bold ">
                {product.top.map((item, index) => (
                  <Text key={index}>
                    {item}
                  </Text>
                ))}
              </View>
              <View className=" text-black  flex flex-col font-bold ">
                {product.topEn.map((item, index) => (
                  <Text style={{ fontSize: '10px', lineHeight: '12px' }} key={index}>
                    {item}
                  </Text>
                ))}
              </View>
            </View>
            <View className="flex  gap-1  text-black text-sm text-center flex-col">
              <View className="text-sm text-black/70 font-medium ">
                <Text>Middle</Text>
              </View>
              <View className="text-sm border-r border-black text-black flex flex-col font-bold ">
                {product.middle.map((item, index) => (
                  <Text key={index}>
                    {item}
                  </Text>
                ))}
              </View>
              <View className=" text-black  flex flex-col font-bold ">
                {product.middleEn.map((item, index) => (
                  <Text style={{ fontSize: '10px', lineHeight: '12px' }} key={index}>
                    {item}
                  </Text>
                ))}
              </View>
            </View>
            <View className="flex  gap-1  text-black text-sm text-center flex-col">
              <View className="text-sm text-black/70 font-medium ">
                <Text>Bottom</Text>
              </View>
              <View className="text-sm text-black flex flex-col font-bold ">
                {product.bottom.map((item: string, index: number) => (
                  <Text key={index}>
                    {item}
                  </Text>
                ))}
              </View>
              <View className=" text-black  flex flex-col font-bold ">
                {product.bottomEn.map((item: string, index: number) => (
                  <Text style={{ fontSize: '10px', lineHeight: '12px' }} key={index}>
                    {item}
                  </Text>
                ))}
              </View>
            </View>
          </View>


        </View>
        {/* 描述区域 */}
        <View className="">
          <View className="mb-4 justify-end flex gap-2">
            <View className="mb-4 text-sm text-white font-medium bg-black p-2 rounded-sm">
              麝香
            </View>
            <View className="mb-4 text-sm text-white font-medium bg-black p-2 rounded-sm">
              广藿香
            </View>
          </View>
          <View className="text-sm text-white font-medium ">
            {product.description}
          </View>

          <View className="flex gap-4 mt-4">
            <Button variant="primary" size="md" className="flex-1">
              现场体验
            </Button>
            <Button variant="secondary" size="md" className="flex-1" onClick={onRestart}>
              重新测试
            </Button>
          </View>
        </View>
      </View>
    </>
  )
})

export default ResultPage
