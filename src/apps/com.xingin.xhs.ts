import { defineGkdApp } from '@gkd-kit/define';

// 改自 Lin-arm/GKD_subscription src/apps/com.xingin.xhs.ts (key 13)
// 相对上游的改动：
// 1. 去掉 fastQuery，改为全树遍历匹配
// 2. 选择器全部改为 text / desc / 结构定位，不再使用 vid
//    （新版小红书把资源 id 混淆成 0_resource_name_obfuscated，layer_player / area_progress /
//      video_speed_setting_ll / speed_selection_5 等 vid 已不存在；新选择器已用 iQOO 真机快照验证）
// 3. 长按改用 longClickCenter，点「倍速」改用 clickCenter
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
            // 进度条 desc 形如「已播放到0分7秒，共5分2秒」，只在刚开播 0~2 秒内（秒位<3）触发
            '[desc^="已播放到"][visibleToUser=true][desc.get(4).toInt()=0 && desc.get(7)="秒" && desc.get(6).toInt()<3]',
            // 视频播放容器（全屏，desc 表示点击后会「暂停」），longClickCenter 长按它的中心
            '[desc="暂停" || desc="播放"][visibleToUser=true]',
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
          // 长按菜单「倍速」行：倍速标签 + HorizontalScrollView > LinearLayout > 可点击的「2.0」文字
          matches:
            '[text="倍速"] + HorizontalScrollView > LinearLayout > [text="2.0"][clickable=true][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/25854394',
        },
      ],
    },
  ],
});
