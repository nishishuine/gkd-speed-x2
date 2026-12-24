import { defineGkdApp } from '@gkd-kit/define';

// 改自 Lin-arm/GKD_subscription src/apps/tv.danmaku.bili.ts (key 25)
// 相对上游的改动：
// 1. 去掉 fastQuery，改为全树遍历匹配
// 2. 每一步显式 action: 'clickCenter'
// 3. desc 从「③1.25倍速」修正为「③2.0倍速」
// 4. 追加 2 个临时诊断组：诊断B 测 vid 选择器、诊断T 测文本选择器（排查完删除）
export default defineGkdApp({
  id: 'tv.danmaku.bili',
  name: '哔哩哔哩',
  groups: [
    {
      key: 25,
      name: '功能类-视频自动x2.0倍速',
      desc: '依次点击 ①视频 ②更多 ③2.0倍速',
      enable: true,
      actionMaximum: 1,
      resetMatch: 'match',
      actionCd: 3000,
      rules: [
        {
          key: 1,
          name: '①点击视频',
          action: 'clickCenter',
          actionDelay: 1000,
          activityIds:
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
          matches:
            '[vid="video_container"] >2 [vid="control_container"][visibleToUser=true][childCount=0]',
          snapshotUrls: [
            'https://i.gkd.li/i/25314184',
            'https://i.gkd.li/i/30978841',
          ],
          excludeSnapshotUrls: 'https://i.gkd.li/i/30980761', // [childCount=1]
        },
        {
          key: 20,
          preKeys: [1],
          name: '②点击[更多]',
          action: 'clickCenter',
          activityIds:
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
          matches: '[vid="toolbar_action_overflow"][desc^="更多"]',
          snapshotUrls: 'https://i.gkd.li/i/25314223',
        },
        {
          key: 21,
          name: '②直接点击[更多]',
          action: 'clickCenter',
          activityIds: 'com.bilibili.video.story.StoryVideoActivity',
          matches: '[vid="container_top_more"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/30979293', // 竖版视频
        },
        {
          key: 30,
          preKeys: [20, 21],
          name: '③选择[2.0]倍速',
          action: 'clickCenter',
          activityIds: [
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
            'com.bilibili.video.story.StoryVideoActivity',
          ],
          matches:
            '[text="倍速"] + * >2 @[clickable=true] > [vid="title"][text="2.0"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/25314490',
            'https://i.gkd.li/i/30979294', // 竖版视频
          ],
        },
      ],
    },

    // ===== 临时诊断组：打开 B站视频详情页停 3 秒，看 GKD「记录」里哪一条出现 =====
    {
      key: 900,
      name: '功能类-诊断B-vid探测',
      desc: '用 vid 选择器判断节点是否存在（读不到 view id 时不会触发）',
      enable: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          key: 0,
          action: 'clickCenter',
          matches: '[vid="video_container"]',
        },
      ],
    },
    {
      key: 901,
      name: '功能类-诊断T-文本探测',
      desc: '用纯文本选择器 [text="简介"] 判断能否读到页面文字（点击=切到简介页，无害）',
      enable: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          key: 0,
          action: 'clickCenter',
          matches: '[text="简介"]',
        },
      ],
    },
  ],
});
