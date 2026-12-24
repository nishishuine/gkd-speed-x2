import { defineGkdApp } from '@gkd-kit/define';

// 改自 Lin-arm/GKD_subscription src/apps/tv.danmaku.bili.ts (key 25)
// 相对上游的改动：
// 1. 去掉 fastQuery，改为全树遍历匹配
// 2. 每一步显式 action: 'clickCenter'
// 3. desc 从「③1.25倍速」修正为「③2.0倍速」
// 4. 新增 101/120/130 三条「新版页面」规则：B站 9.x 的 CMP 视频页（kntr.common.compose.*，
//    例如 UserOrientationVertexActivity）是 Compose 页面，没有 view id，节点全是 View，
//    只能靠 desc / text / 结构定位（选择器已用 iQOO 真机快照验证）。
export default defineGkdApp({
  id: 'tv.danmaku.bili',
  name: '哔哩哔哩',
  groups: [
    {
      key: 25,
      name: '功能类-视频自动x2.0倍速',
      desc: '依次点击 ①视频 ②更多 ③2.0倍速（兼容旧版原生页与新版 CMP 页）',
      enable: true,
      actionMaximum: 1,
      resetMatch: 'match',
      actionCd: 3000,
      rules: [
        // ===== 旧版原生视频页：com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity =====
        {
          key: 1,
          name: '旧版①点击视频',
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
          name: '旧版②点击[更多]',
          action: 'clickCenter',
          activityIds:
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
          matches: '[vid="toolbar_action_overflow"][desc^="更多"]',
          snapshotUrls: 'https://i.gkd.li/i/25314223',
        },
        {
          key: 21,
          name: '旧版竖屏②直接点击[更多]',
          action: 'clickCenter',
          activityIds: 'com.bilibili.video.story.StoryVideoActivity',
          matches: '[vid="container_top_more"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/30979293', // 竖版视频
        },
        {
          key: 30,
          preKeys: [20, 21],
          name: '旧版③选择[2.0]倍速',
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

        // ===== 新版 CMP 视频页：kntr.common.compose.*（Compose，无 view id）=====
        {
          key: 101,
          name: '新版①点击视频',
          action: 'clickCenter',
          actionDelay: 1000,
          activityIds: 'kntr.common.compose.',
          // 视频播放器容器（Compose 嵌入的原生 FrameLayout），点它中心 = 点视频唤出控制栏
          matches:
            'AndroidViewHolder > FrameLayout[childCount=0][visibleToUser=true]',
        },
        {
          key: 120,
          preKeys: [101],
          name: '新版②点击[更多]',
          action: 'clickCenter',
          activityIds: 'kntr.common.compose.',
          // 控制栏右上角 ⋮：可点击的父节点 > 不可点击的 desc="更多操作"
          // （列表卡片里的 "更多操作" 自己就是 clickable，用 [clickable=false] 排除）
          matches:
            '@[clickable=true][visibleToUser=true] > [desc="更多操作"][clickable=false][visibleToUser=true]',
        },
        {
          key: 130,
          preKeys: [120],
          name: '新版③选择[2.0]倍速',
          action: 'clickCenter',
          activityIds: 'kntr.common.compose.',
          // 底部菜单「倍速」行：倍速标签 + 横向滚动条，里面每个倍速是可点击 View
          matches:
            '[text="倍速"] + HorizontalScrollView > @[clickable=true] > [text="2.0"][visibleToUser=true]',
        },
      ],
    },
  ],
});
