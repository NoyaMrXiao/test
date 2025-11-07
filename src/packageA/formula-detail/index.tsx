import { AppContainer } from "@/components/layout";
import { usePageData } from "@/usehooks";
import { routes } from "@/data";
import Taro from "@tarojs/taro";
import { ResultDisplay } from "@/packageA/dev/components";

// 接口
export interface IFormula {
  name: string
  nameEn: string
  type: string
  lastingTime: string
  description: string
  image: string
  topNotes: string
  topNotesDescription: string
  middleNotes: string
  middleNotesDescription: string
  baseNotes: string
  baseNotesDescription: string
}

export interface IResultData {
  id: string
  creatorName: string
  warmth: number
  mystery: number
  vitality: number
  healing: number
  personality: string
  personalityDescription: string
  formula: IFormula
}


export default function FormulaDetail() {
  // const [resultData, setResultData] = useState<IResultData>({
  //   warmth: 72,
  //   id: '123',
  //   creatorName: '微信用户',
  //   mystery: 78,
  //   vitality: 85,
  //   healing: 69,
  //   personality: '理想主义者',
  //   personalityDescription: '你是天生的理想主义者，内心丰富而敏感。',
  //   formula: {
  //     name: '春日花园',
  //     nameEn: 'Spring Garden',
  //     type: '花香调',
  //     lastingTime: '6-8小时',
  //     description: '清新淡雅的花香调香水，如同春日花园中的第一缕阳光。',
  //     image: 'https://odefonts.oss-cn-shanghai.aliyuncs.com/static/perfume-bottle.jpg',
  //     topNotes: '佛手柑、柠檬、薄荷',
  //     topNotesDescription: '清新明亮的柑橘调开场，佛手柑的酸甜与柠檬的清爽完美融合，薄荷的清凉感为整体增添一丝活力。',
  //     middleNotes: '茉莉、玫瑰、铃兰',
  //     middleNotesDescription: '优雅的花香中调，茉莉的纯净、玫瑰的浪漫与铃兰的清新交织在一起。',
  //     baseNotes: '麝香、雪松、琥珀',
  //     baseNotesDescription: '温暖持久的木质调尾调，留下深刻而难忘的印象'
  //   }
  // })
  const { data: formulaData, error, refresh, reload } = usePageData<IResultData>({
    url: routes.launched.getFragranceDetail.path.replace(':id', Taro.getCurrentInstance().router!.params.recipeId || ''),
    method: 'GET',
    isAuthRequired: true,
    isDev: true,
    pageName: 'formula-detail',
    // onSuccess: (data) => {
    //   setResultData(data)
    // }
  })

  const { from } = Taro.getCurrentInstance().router!.params


  return (
    <AppContainer
      showNavigation={true}
      navigationConfig={
        {
          title: '配方详情',
          showBack: from === 'dev' ? false : true,
          showHome: from === 'dev' ? true : false,
        }
      }
      className="h-screen flex flex-col"
    >
      {
        formulaData && (
          <ResultDisplay
            resultData={formulaData}
          />
        )
      }
    </AppContainer>
  )
}