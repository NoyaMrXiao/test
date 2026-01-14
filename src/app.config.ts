export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/draw-card/index',
    'pages/my/edit',
    'pages/my/index',
    'pages/my/history',
    'pages/my/settings',
    'pages/my/notice',
  ],
  subPackages: [
    {
      root: 'packageA',
      pages: [
        'dev/index',
        'spray/index',
        'spray/spray-success',
        'formula-detail/index',
        'my-orders/index',
        'order-confirm/index',
        'free-trial/index',
        'onsite-trial/index',
        'section2/index',
        'section1/index',
        'section3/index'
      ]
    },
    {
      root: 'packageB',
      pages: [
        'products/index',
        'perfume-detail/index',
        'custom-name/index',
        'onboarding/index',
        'buyPerfume/buyPerfume',
        'buyPerfume/paySuccess',
        'address/addressList',
        'address/addAddress',
        'address/editAddress',
        'buyPerfume/confimeOrder',
        'buyPerfume/payFailed',
        'order-detail/index',
        'others/privacy-policy',
        'others/user-agreement',
        'others/service-terms',
        'others/test',
        'product/index',
        'result/index',
        'perfume-card/index',
        'share-page/index',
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
        pagePath: 'pages/my/index',
        text: '我的',
      }
    ]
  },
  requiredPrivateInfos: [
    'getLocation'
  ],
})
