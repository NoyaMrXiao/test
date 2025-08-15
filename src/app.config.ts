export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/onboarding/index',
    'pages/ai-chat/index',
    'pages/login/index',
    'pages/my-formulas/index',
    'pages/others/privacy-policy',
    'pages/others/user-agreement',
    'pages/others/service-terms',
    'pages/others/test',
  ],
  subPackages: [
    {
      root: 'packageA',
      pages: [
        'spray/index',
        'recommend/index',
        'spray/spray-success',
        'share/index',
        'formula-detail/index',
        'my-orders/index',
        'my-orders/order-detail',
        'my/index',
        'my/edit',
        'order-confirm/index',
        'test-questions/test'
      ]
    },
    {
      root: 'packageB',
      pages: [
        'buyPerfume/buyPerfume',
        'buyPerfume/paySuccess',
        'address/addressList',
        'address/addAddress',
        'address/editAddress',
        'dev/index',
        'buyPerfume/confimeOrder',
        'buyPerfume/payFailed'
      ]
    }
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#000000',
    navigationBarTitleText: 'AI定制香水',
    navigationBarTextStyle: 'black',
    navigationStyle: 'custom'
  },
  tabBar: {
    custom: true,
    color: '#999999',
    selectedColor: '#00ffff',
    backgroundColor: '#000000',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/index/index',
        text: '首页',
      },
      {
        pagePath: 'pages/my-formulas/index',
        text: '我的配方',
      }
    ]
  },
  permission: {
    'scope.userLocation': {
      desc: '用于获取当前位置以生成地址'
    },
    // 'scope.userLocationBackground': {
    //   desc: '用于获取当前位置以生成地址'
    // }
  }
})
