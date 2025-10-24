/** @type {import('tailwindcss').Config} */
module.exports = {
  // 这里给出了一份 taro 通用示例，具体要根据你自己项目的目录结构进行配置
  // 比如你使用 vue3 项目，你就需要把 vue 这个格式也包括进来
  // 不在 content glob 表达式中包括的文件，在里面编写 tailwindcss class，是不会生成对应的 css 工具类的
  content: ['./public/index.html', './src/**/*.{html,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // 基于四种核心颜色的设计系统
        // 主色调
        'primary': '#77DEE0',      // 青色 - 主要品牌色
        'primary-dark': '#5BC8CB', // 深青色
        'primary-light': '#9EE8EA', // 浅青色
        'primary-60': 'rgba(119, 222, 224, 0.6)',
        'primary-30': 'rgba(119, 222, 224, 0.3)',
        'primary-20': 'rgba(119, 222, 224, 0.2)',
        'primary-10': 'rgba(119, 222, 224, 0.1)',

        // 橙色
        'orange': '#FF8A80',
        'orange-dark': '#FF7043',
        'orange-light': '#FF5722',
        'orange-60': 'rgba(255, 138, 128, 0.6)',
        'orange-30': 'rgba(255, 138, 128, 0.3)',
        'orange-20': 'rgba(255, 138, 128, 0.2)',
        'orange-10': 'rgba(255, 138, 128, 0.1)',
        
        // 中性色
        'neutral': '#000000',      // 黑色 - 主要文字和边框
        'neutral-80': '#333333',
        'neutral-60': '#666666',
        'neutral-40': '#999999',
        'neutral-20': '#CCCCCC',
        'neutral-10': '#E5E5E5',
        'neutral-5': '#F5F5F5',
        
        // 强调色
        'accent': '#F971B5',       // 粉色 - 强调和交互
        'accent-dark': '#E85AA3',  // 深粉色
        'accent-light': '#FF8BC7', // 浅粉色
        'accent-60': 'rgba(249, 113, 181, 0.6)',
        'accent-30': 'rgba(249, 113, 181, 0.3)',
        'accent-20': 'rgba(249, 113, 181, 0.2)',
        'accent-10': 'rgba(249, 113, 181, 0.1)',
        
        // 背景色
        'bg-primary': '#F7F7F5',   // 白色 - 主要背景
        'bg-secondary': '#737373', // 黑色透明度2 - 第二背景
        'bg-tertiary': '#F8FAFF',  // 第三背景
        'bg-dark': '#000000',      // 深色背景
        
        // 文字色
        'text-primary': '#000000',   // 主要文字
        'text-secondary': '#6D6D6D', // 次要文字
        'text-tertiary': '#999999',  // 辅助文字
        'text-inverse': '#FFFFFF',   // 反色文字

        'border-primary': '#D5D5D5',
        'border-secondary': '#C4C4C4',
        
        // 功能色
        'success': '#77DEE0',       // 成功色使用青色
        'warning': '#F971B5',       // 警告色使用粉色
        'error': '#FF6B6B',         // 错误色
        'info': '#4ECDC4',          // 信息色
        
        // 玻璃效果
        'glass-bg': 'rgba(255, 255, 255, 0.8)',
        'glass-border': 'rgba(119, 222, 224, 0.2)',
        'glass-bg-light': 'rgba(255, 255, 255, 0.9)',
        'glass-bg-dark': 'rgba(0, 0, 0, 0.1)',
        
        // 发光效果
        'glow-primary': 'rgba(119, 222, 224, 0.3)',
        'glow-accent': 'rgba(249, 113, 181, 0.3)',
        'glow-success': 'rgba(119, 222, 224, 0.4)',
        'glow-warning': 'rgba(249, 113, 181, 0.4)',
      },
      backgroundImage: {
        // 主要渐变
        'gradient-primary': 'linear-gradient(45deg, #77DEE0, #F971B5)',
        'gradient-primary-accent': 'linear-gradient(135deg, #77DEE0, #F971B5)',
        'gradient-primary-light': 'linear-gradient(135deg, #9EE8EA, #FF8BC7)',
        'gradient-primary-dark': 'linear-gradient(135deg, #5BC8CB, #E85AA3)',
        
        // 背景渐变
        'gradient-bg': 'linear-gradient(135deg, #FFFFFF, rgba(0, 0, 0, 0.02))',
        'gradient-bg-light': 'linear-gradient(135deg, rgba(0, 0, 0, 0.02), #FFFFFF)',
        'gradient-bg-dark': 'linear-gradient(135deg, #000000, #333333)',
        
        // 功能渐变
        'gradient-success': 'linear-gradient(135deg, #77DEE0, #9EE8EA)',
        'gradient-warning': 'linear-gradient(135deg, #F971B5, #FF8BC7)',
        'gradient-error': 'linear-gradient(135deg, #FF6B6B, #FF8E8E)',
        'gradient-info': 'linear-gradient(135deg, #4ECDC4, #6EDDD6)',
        
        // 玻璃效果渐变
        'gradient-glass': 'linear-gradient(135deg, rgba(255, 255, 255, 0.8), rgba(0, 0, 0, 0.02))',
        'gradient-glass-light': 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(0, 0, 0, 0.01))',
        'gradient-glass-dark': 'linear-gradient(135deg, rgba(0, 0, 0, 0.1), rgba(119, 222, 224, 0.05))',
        
        // 径向渐变
        'radial-primary': 'radial-gradient(circle at 30% 20%, rgba(119, 222, 224, 0.1), transparent 50%)',
        'radial-accent': 'radial-gradient(circle at 70% 80%, rgba(249, 113, 181, 0.1), transparent 50%)',
        'radial-bg': 'radial-gradient(circle at center, rgba(0, 0, 0, 0.02), transparent 70%)',
      },
      boxShadow: {
        // 主色调阴影
        'primary': '0 0 20px rgba(119, 222, 224, 0.3)',
        'primary-hover': '0 0 30px rgba(119, 222, 224, 0.6)',
        'primary-strong': '0 4px 20px rgba(119, 222, 224, 0.3)',
        'primary-stronger': '0 6px 25px rgba(119, 222, 224, 0.5)',
        
        // 强调色阴影
        'accent': '0 4px 20px rgba(249, 113, 181, 0.3)',
        'accent-hover': '0 6px 25px rgba(249, 113, 181, 0.5)',
        'accent-strong': '0 8px 32px rgba(249, 113, 181, 0.4)',
        
        // 功能色阴影
        'success': '0 4px 20px rgba(119, 222, 224, 0.3)',
        'warning': '0 4px 20px rgba(249, 113, 181, 0.3)',
        'error': '0 4px 20px rgba(255, 107, 107, 0.3)',
        'info': '0 4px 20px rgba(78, 205, 196, 0.3)',
        
        // 玻璃效果阴影
        'glass': '0 8px 32px rgba(119, 222, 224, 0.15)',
        'glass-light': '0 4px 16px rgba(239, 243, 255, 0.3)',
        'glass-dark': '0 8px 32px rgba(0, 0, 0, 0.1)',
        
        // 中性色阴影
        'neutral': '0 4px 20px rgba(0, 0, 0, 0.1)',
        'neutral-light': '0 2px 8px rgba(0, 0, 0, 0.05)',
        'neutral-strong': '0 6px 25px rgba(0, 0, 0, 0.15)',
      },
      textShadow: {
        'primary': '0 0 10px #77DEE0',
        'primary-strong': '0 0 20px #77DEE0, 0 0 30px #77DEE0',
        'accent': '0 0 10px #F971B5',
        'accent-strong': '0 0 20px #F971B5, 0 0 30px #F971B5',
        'success': '0 0 10px #77DEE0',
        'warning': '0 0 10px #F971B5',
        'glow': '0 0 10px rgba(119, 222, 224, 0.5)',
        'glow-accent': '0 0 10px rgba(249, 113, 181, 0.5)',
      },
      backdropBlur: {
        'xs': '2px',
        'glass': '10px',
        'glass-strong': '15px',
        'glass-heavy': '20px',
      },
      animation: {
        'primary-glow': 'primary-glow 2s ease-in-out infinite',
        'accent-glow': 'accent-glow 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
        'text-glow': 'text-glow 3s ease-in-out infinite',
        'bounce-subtle': 'bounce-subtle 2s ease-in-out infinite',
        'gradient-x': 'gradient-x 8s ease infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'breathe': 'breathe 4s ease-in-out infinite',
        'slow-spin': 'slow-spin 10s linear infinite',
        'success-glow': 'success-glow 2s ease-in-out infinite',
        'warning-glow': 'warning-glow 2s ease-in-out infinite',
      },
      keyframes: {
        'primary-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(119, 222, 224, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(119, 222, 224, 0.6)' },
        },
        'accent-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(249, 113, 181, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(249, 113, 181, 0.6)' },
        },
        'success-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(119, 222, 224, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(119, 222, 224, 0.6)' },
        },
        'warning-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(249, 113, 181, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(249, 113, 181, 0.6)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        'text-glow': {
          '0%, 100%': { textShadow: '0 0 10px #77DEE0' },
          '50%': { textShadow: '0 0 20px #77DEE0, 0 0 30px #77DEE0' },
        },
        'bounce-subtle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-2px)' },
        },
        'gradient-x': {
          '0%, 100%': {
            backgroundSize: '200% 200%',
            backgroundPosition: '0% 50%',
          },
          '50%': {
            backgroundSize: '200% 200%',
            backgroundPosition: '100% 50%',
          },
        },
        'float-slow': {
          '0%, 100%': {
            transform: 'translateY(0px) rotate(0deg)',
          },
          '50%': {
            transform: 'translateY(-20px) rotate(180deg)',
          },
        },
        'breathe': {
          '0%, 100%': {
            transform: 'scale(1)',
            opacity: '0.6',
          },
          '50%': {
            transform: 'scale(1.05)',
            opacity: '0.8',
          },
        },
        'slow-spin': {
          from: {
            transform: 'rotate(0deg)',
          },
          to: {
            transform: 'rotate(360deg)',
          },
        },
      },
      fontFamily: {
        'sans': ['HYQiHei'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
        'safe': 'env(safe-area-inset-bottom)',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      zIndex: {
        'nav': '100',
        'modal': '1000',
        'toast': '1100',
        'tooltip': '1200',
        'dropdown': '1300',
        'popover': '1400',
        'overlay': '1500',
        'highest': '9999',
        'high': '100',
        'medium': '50',
        'low': '10',
      },
    },
  },
  plugins: [
    // 添加文字阴影插件
    function ({ addUtilities }) {
      addUtilities({
        '.text-shadow-blue': {
          textShadow: '0 0 10px #2A61FC',
        },
        '.text-shadow-blue-strong': {
          textShadow: '0 0 20px #2A61FC, 0 0 30px #2A61FC',
        },
        '.text-shadow-green': {
          textShadow: '0 0 10px #02DF8B',
        },
        '.text-shadow-glow': {
          textShadow: '0 0 10px rgba(42, 97, 252, 0.5)',
        },
        '.pb-safe': {
          paddingBottom: 'env(safe-area-inset-bottom)',
        },
        '.mb-safe': {
          marginBottom: 'env(safe-area-inset-bottom)',
        },
        '.pt-safe': {
          paddingTop: 'env(safe-area-inset-top)',
        },
        '.mt-safe': {
          marginTop: 'env(safe-area-inset-top)',
        },
        // 文本渐变工具类
        '.text-gradient-primary': {
          background: 'linear-gradient(45deg, #77DEE0, #F971B5)',
          '-webkit-background-clip': 'text',
          'background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'color': 'transparent',
        },
        '.text-gradient-primary-accent': {
          background: 'linear-gradient(135deg, #77DEE0, #F971B5)',
          '-webkit-background-clip': 'text',
          'background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'color': 'transparent',
        },
        '.text-gradient-premium': {
          background: 'linear-gradient(135deg, #77DEE0 0%, #F971B5 50%, #77DEE0 100%)',
          '-webkit-background-clip': 'text',
          'background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'color': 'transparent',
        },
        '.text-gradient-rainbow': {
          background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #ffeaa7)',
          '-webkit-background-clip': 'text',
          'background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'color': 'transparent',
        },
        '.text-gradient-sunset': {
          background: 'linear-gradient(135deg, #ff8a80, #ff7043, #ff5722)',
          '-webkit-background-clip': 'text',
          'background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'color': 'transparent',
        },
        // 向下阴影工具类
        '.shadow-down': {
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        },
        '.shadow-down-lg': {
          boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)',
        },
        '.shadow-down-xl': {
          boxShadow: '0 12px 24px rgba(0, 0, 0, 0.2)',
        },
        '.shadow-down-neutral': {
          boxShadow: '0 4px 8px rgba(153, 153, 153, 0.3)',
        },
        '.shadow-down-neutral-lg': {
          boxShadow: '0 8px 16px rgba(153, 153, 153, 0.4)',
        },
      })
    }
  ],
  corePlugins: {
    // 小程序不需要 preflight，因为这主要是给 h5 的，如果你要同时开发多端，你应该使用 process.env.TARO_ENV 环境变量来控制它
    preflight: false,
  },
}