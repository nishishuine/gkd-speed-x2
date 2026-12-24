import { defineGkdApp } from '@gkd-kit/define';

// 改自 Lin-arm/GKD_subscription src/apps/com.xingin.xhs.ts (key 13)
// 相对上游的改动：
// 1. 去掉 fastQuery，改为全树遍历匹配
// 2. 长按视频改用 longClickCenter（长按节点中心，避免系统不响应 longClickNode）
// 3. 点「倍速」改用 clickCenter
// 4. 第二步规则显式补 key: 1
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
  ],
});
