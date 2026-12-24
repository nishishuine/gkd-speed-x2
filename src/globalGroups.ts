import { defineGkdGlobalGroups } from '@gkd-kit/define';

// 全局规则组：不依赖 GKD 识别「当前是哪个应用」（matchAnyApp 默认 true），
// 选择器本身只会命中 B站 / 小红书 页面里的节点。
// key 0 是探测组（验证全局规则能否读到节点），key 1 是倍速全局版。
export default defineGkdGlobalGroups([
  {
    key: 0,
    name: '功能类-诊断G-全局文本探测',
    desc: '全局规则能否读到 B站「简介」/ 小红书「说点什么」文本节点（不依赖 vid）',
    enable: true,
    actionMaximum: 1,
    resetMatch: 'app',
    rules: [
      {
        key: 0,
        name: 'B站-文本探测',
        action: 'clickCenter',
        matches: '[text="简介"]',
      },
      {
        key: 1,
        name: '小红书-文本探测',
        action: 'clickCenter',
        matches: '[text*="说点什么"]',
      },
    ],
  },
  {
    key: 1,
    name: '功能类-视频自动x2.0倍速-全局',
    desc: 'B站：①视频 ②更多 ③2.0倍速；小红书：长按视频→2.0倍速',
    enable: true,
    matchAnyApp: false,
    apps: [
      { id: 'tv.danmaku.bili', enable: true },
      { id: 'com.xingin.xhs', enable: true },
    ],
    actionMaximum: 1,
    resetMatch: 'match',
    actionCd: 3000,
    rules: [
      {
        key: 1,
        name: 'B站-①点击视频',
        action: 'clickCenter',
        actionDelay: 1000,
        matches:
          '[vid="video_container"] >2 [vid="control_container"][visibleToUser=true][childCount=0]',
      },
      {
        key: 20,
        preKeys: [1],
        name: 'B站-②点击[更多]',
        action: 'clickCenter',
        matches: '[vid="toolbar_action_overflow"][desc^="更多"]',
      },
      {
        key: 21,
        name: 'B站-②直接点击[更多]',
        action: 'clickCenter',
        matches: '[vid="container_top_more"][visibleToUser=true]',
      },
      {
        key: 30,
        preKeys: [20, 21],
        name: 'B站-③选择[2.0]倍速',
        action: 'clickCenter',
        matches:
          '[text="倍速"] + * >2 @[clickable=true] > [vid="title"][text="2.0"][visibleToUser=true]',
      },
      {
        key: 40,
        name: '小红书-长按视频',
        action: 'longClickCenter',
        actionDelay: 1000,
        matches: [
          '[vid="area_progress"][visibleToUser=true][desc.get(4).toInt()=0 && desc.get(7)="秒" && desc.get(6).toInt()<3]',
          '[vid="layer_player"][visibleToUser=true]',
        ],
      },
      {
        key: 41,
        preKeys: [40],
        name: '小红书-点"倍速',
        action: 'clickCenter',
        matches:
          '[vid="video_speed_setting_ll"] > [vid="speed_selection_5"][visibleToUser=true]',
      },
    ],
  },
]);
