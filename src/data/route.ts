
export const routes = {
    launched: {
        // 用户授权
        userAuth: { path: '/auth/wechat/login', method: 'POST' },
        bindMachine: { path: '/auth/bind-machine', method: 'POST' },

        // 获取推荐配方
        recommend: { path: '/recipes/recommended', method: 'GET' },
        // 获取卡包列表
        getcardlist: { path: '/recipes/my', method: 'GET' },
        createOrder: { path: '/orders/experience', method: 'POST' },
        wepay: { path: '/payment/wechat/prepay', method: 'POST' },
        refreshMachine: { path: '/machines/code/:code', method: 'GET' },
        addFavorite: { path: '/recipes/:id/favorite', method: 'POST' },
        removeFavorite: { path: '/recipes/:id/favorite', method: 'DELETE' },

        // 获取体验订单详情
        getExperienceOrderDetail: { path: '/orders/experience/:id', method: 'GET' },

        // 获取购买订单详情
        getOrder: { path: '/orders/purchase', method: 'GET' },
        getOrderDetail: { path: '/orders/purchase/:id', method: 'GET' },


        getFragranceDetail: { path: '/recipes/:id', method: 'GET' },
        getMessage: { path: '/logs', method: 'GET' },
        aiGenerate: { path: '/chat/completions', method: 'POST' },
        createUserCardRecord: { path: '/recipes', method: 'POST' },
        cardFavorited: { path: '/recipes/my', method: 'GET' },
        getUserInfo: { path: '/auth/wechat/login', method: 'POST' },
        updateUserInfo: { path: '/auth/update-profile', method: 'PUT' },
        getUnlimitedQRCode: { path: '/machines/qr-mappings', method: 'POST' },
        getMessages: { path: '/logs', method: 'GET' },
        getMessageDetail: { path: '/logs/:id', method: 'GET' },
        receiveMessage: { path: '/logs', method: 'POST' },
        uploadAvatar: { path: '/file/upload', method: 'POST' },
        uploadImage: { path: '/upload/image', method: 'POST' },

        // 香水商城相关接口
        getPerfumeList: { path: '/recipes/recommended', method: 'GET' },
        getPerfumeDetail: { path: '/recipes', method: 'GET' },

        // 地址管理相关接口
        getAddressList: { path: '/addresses', method: 'GET' },
        addAddress: { path: '/addresses', method: 'POST' },
        editAddress: { path: '/addresses/:id', method: 'PUT' },
        deleteAddress: { path: '/addresses/:id', method: 'DELETE' },
        getAddressDetail: { path: '/addresses/:id', method: 'GET' },
        setDefaultAddress: { path: '/addresses/:id/default', method: 'PUT' },
        getAddressDefault: { path: '/addresses/default', method: 'GET' },

        // 查询商品规格
        getPerfumeSize: { path: '/prices', method: 'GET' },

        // 添加操作日志（已废弃，改用批量上传 logsBatch）
        // @deprecated 请使用 logsBatch 进行批量上传，单个日志上传已统一使用日志管理器
        addOperLog: { path: '/logs', method: 'POST' },

        // 新增的 API 端点
        // 健康检查
        health: { path: '/health', method: 'GET' },
        chatHealth: { path: '/chat/health', method: 'GET' },
        authHealth: { path: '/auth/health', method: 'GET' },
        recipesHealth: { path: '/recipes/health', method: 'GET' },
        logsHealth: { path: '/logs/health', method: 'GET' },
        ordersHealth: { path: '/orders/health', method: 'GET' },
        pricesHealth: { path: '/prices/health', method: 'GET' },
        addressesHealth: { path: '/addresses/health', method: 'GET' },
        paymentHealth: { path: '/payment/health', method: 'GET' },
        questionnairesHealth: { path: '/questionnaires/health', method: 'GET' },
        ingredientsHealth: { path: '/ingredients/health', method: 'GET' },
        machinesHealth: { path: '/machines/health', method: 'GET' },

        // 聊天相关
        chatModels: { path: '/chat/models', method: 'GET' },

        // 配方相关
        recipesMy: { path: '/recipes/my', method: 'GET' },
        recipesExperienced: { path: '/recipes/experienced', method: 'GET' },
        recipesTypes: { path: '/recipes/types', method: 'GET' },
        recipesCreate: { path: '/recipes', method: 'POST' },
        recipesDetail: { path: '/recipes/:id', method: 'GET' },

        // 日志相关
        logsBatch: { path: '/logs/batch', method: 'POST' },
        logsStats: { path: '/logs/stats', method: 'GET' },

        // 订单相关
        ordersExperience: { path: '/orders/experience', method: 'POST' },
        ordersExperienceList: { path: '/orders/experience', method: 'GET' },
        ordersExperienceDetail: { path: '/orders/experience/:id', method: 'GET' },
        ordersExperienceStatus: { path: '/orders/experience/:id/status', method: 'PUT' },
        ordersPurchase: { path: '/orders/purchase', method: 'POST' },
        ordersPurchaseList: { path: '/orders/purchase', method: 'GET' },
        ordersPurchaseDetail: { path: '/orders/purchase/:id', method: 'GET' },
        ordersPurchaseStatus: { path: '/orders/purchase/:id/status', method: 'PUT' },
        ordersPurchaseShipping: { path: '/orders/purchase/:id/shipping', method: 'PUT' },
        ordersStats: { path: '/orders/stats', method: 'GET' },

        // 获取所有订单
        ordersAll: { path: '/orders', method: 'GET' },

        // 价格相关
        pricesActive: { path: '/prices/active', method: 'GET' },
        pricesGrouped: { path: '/prices/grouped', method: 'GET' },
        pricesByType: { path: '/prices/type', method: 'GET' },
        pricesDetail: { path: '/prices/:id', method: 'GET' },
        pricesMachine: { path: '/prices/machine:id', method: 'GET' },
        // 地址相关
        addressesDefault: { path: '/addresses/default', method: 'GET' },

        // 支付相关
        paymentWechatNotify: { path: '/payment/wechat/notify', method: 'POST' },
        paymentWechatTestSign: { path: '/payment/wechat/test-sign', method: 'POST' },
        paymentWechatConfigCheck: { path: '/payment/wechat/config-check', method: 'GET' },
        paymentWechatQuery: { path: '/payment/wechat/query', method: 'GET' },

        // 点击喷香
        clickSpray: { path: '/spray', method: 'POST' },
        // 免费试香
        freeTrial: { path: '/spray/nozzle', method: 'POST' },

        // 机器相关
        machines: { path: '/machines', method: 'GET' },
        machinesDetail: { path: '/machines/:id', method: 'GET' },
        machinesByCode: { path: '/machines/code/:code', method: 'GET' },
        machinesCreate: { path: '/machines', method: 'POST' },
        machinesUpdate: { path: '/machines/:id', method: 'PUT' },
        machinesDelete: { path: '/machines/:id', method: 'DELETE' },
        machinesStats: { path: '/machines/stats', method: 'GET' },
        machinesNozzles: { path: '/machines/:id/nozzles', method: 'POST' },
        machinesNozzlesUpdate: { path: '/machines/nozzles/:nozzleId', method: 'PUT' },
        machinesNozzlesDelete: { path: '/machines/nozzles/:nozzleId', method: 'DELETE' },
        machinesQrMappings: { path: '/machines/qr-mappings', method: 'POST' },


        getQrcodeJumppage: { path: '/qrcode/:id/jumppage', method: 'GET' },
    },
    ll: {
        // 用户与账号
        weChatUserLogin: { path: '/weChatUser/login', method: 'POST' },
        uploadImage: { path: '/weChatUser/avatar', method: 'POST' },
        updateUserInfo: { path: '/weChatUser/edit', method: 'PUT' },
        updateUserProfile: { path: '/tags/edit', method: 'PUT' },
        getFreePerfumeCount: { path: '/weChatUser/freePerfumeCount', method: 'GET' },
        getHistoryData: { path: '/weChatUser/perfumeHistory', method: 'GET' },
        refreshMachineCode: { path: '/weChatUser/refresh/:id', method: 'GET' },

        // 行为与埋点
        createUserBehaviorEvent: { path: '/tracking/events/batch', method: 'POST' },

        // 问卷与答题
        addQuestionnaireResult: { path: '/questionnaireResult/add', method: 'POST' },
        getQuestionnaireResultDetail: { path: '/questionnaireResult/detail/:id', method: 'GET' },
        changeLightEffect: { path: '/order/questionnaire/submit', method: 'POST' },
        startQuestionnaire: { path: '/order/questionnaire/start', method: 'GET' },
        heartbeat: { path: '/order/questionnaire/keepAlive', method: 'GET' },
        userLeave: { path: '/order/questionnaire/immediateRelease', method: 'POST' },

        // 订单与支付
        orderCreate: { path: '/order/orderCreate', method: 'POST' },
        getOrderDetail: { path: '/order/getShopOrderDetail/:id', method: 'GET' },
        getOrderList: { path: '/order/selectShopOrderList', method: 'GET' },
        getWechatPayParams: { path: '/order/wechat/pay', method: 'POST' },
        getCoutOrders: { path: '/order/countOrderByStatus', method: 'GET' },
        createExperienceOrder: { path: '/order/experienceOrderCreate', method: 'POST' },

        // 喷香与设备交互
        freeSpray: { path: '/order/freeTrialClick', method: 'POST' },
        spray: { path: '/order/paidClick', method: 'POST' },
        paidSpray: { path: '/order/paidClick', method: 'POST' },
        getMachinePrice: { path: '/machine/getMachinePrice/:id', method: 'GET' },

        // 地址管理
        getAddressList: { path: '/address/list', method: 'GET' },
        getAddressDetail: { path: '/address/detail/:id', method: 'GET' },
        deleteAddress: { path: '/address/remove/:id', method: 'DELETE' },

        // 商品与 SKU
        getProductList: { path: '/product/list', method: 'GET' },
        getSkuList: { path: '/product/skus/:productId', method: 'GET' },

        // 标签与配方能力
        getRandomName: { path: '/tags/random', method: 'GET' },
        getStepOne: { path: '/tags/perfumistResponse', method: 'POST' },
        getCardLuckySign: { path: '/tags/randomLuckySlips', method: 'GET' },
        generateAromaPersona: { path: '/tags/aromaPersona', method: 'POST' },
        generatePerfumeFormula: { path: '/tags/perfumeRecommend', method: 'POST' },

        // 扫码记录
        createRecord: { path: '/scanRecord/add', method: 'POST' },
    }
}

// http://localhost:30010
export const BASE_URL_DEV = 'https://hotel.ode.asia/shabi/api'
// export const BASE_URL_DEV = 'http://localhost:30010'
export const BASE_URL_PROD = 'https://www.ode.asia/api/ode_mini_new/wxApi'
