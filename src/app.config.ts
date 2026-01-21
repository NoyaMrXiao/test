export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/my/edit',
    'pages/my/index',
    'pages/my/history',
    'pages/my/settings',
    'pages/my/notice',
    'pages/mall/index',
    'pages/atlas/index',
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
        pagePath: 'pages/mall/index',
        text: '商城',
      },
      {
        pagePath: 'pages/atlas/index',
        text: '图鉴',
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
