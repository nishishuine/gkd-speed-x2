import { defineGkdApp } from '@gkd-kit/define';

// 改自 Lin-arm/GKD_subscription src/apps/com.xingin.xhs.ts (key 13)
// 相对上游的改动：
// 1. 去掉 fastQuery，改为全树遍历匹配
// 2. 长按视频改用 longClickCenter，点「倍速」改用 clickCenter
// 3. 第二步规则显式补 key: 1
// 4. 追加 2 个临时诊断组：诊断B 测 vid 选择器、诊断T 测文本选择器（排查完删除）
export default defineGkdApp({
  id: 'com.xingin.xhs',
  name: '小红书',
  groups: [
    {
      key: 13,
      name: '功能类-自动倍速⏩x2.0',
      desc: '长按视频 → 点 2.0 倍速',
      enable: true,
      actionMaximum: 1,
      activityIds: 'com.xingin.matrix.detail.activity.DetailFeedActivity',
      rules: [
        {
          key: 0,
          name: '长按视频',
          actionDelay: 1000, // 界面稳定后执行
          matches: [
            '[vid="area_progress"][visibleToUser=true][desc.get(4).toInt()=0 && desc.get(7)="秒" && desc.get(6).toInt()<3]', // 视频播放时长小于<3s有效
            '[vid="layer_player"][visibleToUser=true]',
          ],
          action: 'longClickCenter',
          snapshotUrls: [
            'https://i.gkd.li/i/34879203', // [desc="已播放到0分0秒，共4分15秒"]
            'https://i.gkd.li/i/25854264', // [desc="已播放到0分10秒，共0分52秒"]
            'https://i.gkd.li/i/34880084', // [desc="已播放到2分22秒，共4分25秒"]
          ],
        },
        {
          key: 1,
          preKeys: [0],
          name: '点"倍速',
          action: 'clickCenter',
          matches:
            '[vid="video_speed_setting_ll"] > [vid="speed_selection_5"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/25854394',
        },
      ],
    },

    // ===== 临时诊断组：打开小红书视频笔记停 3 秒，看 GKD「记录」里哪一条出现 =====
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
          matches: '[vid="layer_player"]',
        },
      ],
    },
    {
      key: 901,
      name: '功能类-诊断T-文本探测',
      desc: '用纯文本选择器 [text*="说点什么"] 判断能否读到页面文字（点击=聚焦评论框，无害）',
      enable: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          key: 0,
          action: 'clickCenter',
          matches: '[text*="说点什么"]',
        },
      ],
    },
  ],
});
