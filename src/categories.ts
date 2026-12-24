import { defineGkdCategories } from '@gkd-kit/define';

// 注意: GKD 里应用规则组的默认启用优先级是
// 用户配置 > category.enable > group.enable > true
// 所以「功能类」的 enable 必须是 true，否则组里的 enable:true 不生效。
export default defineGkdCategories([
  {
    key: 0,
    name: '开屏广告',
    enable: false,
  },
  {
    key: 1,
    name: '青少年模式',
    enable: false,
  },
  {
    key: 2,
    name: '更新提示',
    enable: false,
  },
  {
    key: 3,
    name: '评价提示',
    enable: false,
  },
  {
    key: 4,
    name: '通知提示',
    enable: false,
  },
  {
    key: 5,
    name: '权限提示',
    enable: false,
  },
  {
    key: 6,
    name: '局部广告',
    enable: false,
  },
  {
    key: 7,
    name: '全屏广告',
    enable: false,
  },
  {
    key: 8,
    name: '分段广告',
    enable: false,
  },
  {
    // 非广告, 点击某些功能按钮（倍速规则、诊断组都属于这一类）
    key: 9,
    name: '功能类',
    enable: true,
  },
  {
    key: 10,
    name: '其他',
    enable: false,
  },
]);
