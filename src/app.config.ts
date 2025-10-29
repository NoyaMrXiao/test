export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/onboarding/index',
    'pages/my-formulas/index',
    'pages/dev/index',
    'pages/my/edit',
    'pages/my/index',
    'pages/products/index',
  ],
  subPackages: [
    {
      root: 'packageA',
      pages: [
        'spray/index',
        'spray/spray-success',
        'share/index',
        'formula-detail/index',
        'my-orders/index',
        'my-orders/order-detail',
        'order-confirm/index',
        'free-trial/index'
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
        'buyPerfume/confimeOrder',
        'buyPerfume/payFailed',
        'order-detail/index',
        'others/privacy-policy',
        'others/user-agreement',
        'others/service-terms',
        'others/test',
        'product/index'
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
    'scope.userLocationBackground': {
      desc: '用于获取当前位置以生成地址'
    }
  },
  requiredPrivateInfos: [
    'getLocation'
  ],
})
