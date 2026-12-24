# gkd-speed-x2 · 两倍速自建 GKD 订阅

只包含两条倍速规则，彼此独立，不含开屏广告等其它规则：

| 应用 | 包名 | 规则 |
|---|---|---|
| 哔哩哔哩 | `tv.danmaku.bili` | 功能类-视频自动x2.0倍速（①点视频 ②更多 ③2.0倍速） |
| 小红书 | `com.xingin.xhs` | 功能类-自动倍速⏩x2.0（长按视频 → 点 2.0 倍速） |

两条规则均已 `enable: true`，订阅导入后默认开启。

## 相对上游的改动

- 去掉 `fastQuery`，改为全树遍历匹配
- 动作全部显式指定：B站 `clickCenter`；小红书 `longClickCenter` + `clickCenter`
- B站 `desc` 笔误修正（原为「③1.25倍速」）；小红书第二步补上 `key: 1`

## 构建

```bash
npm install
npm run check   # tsc + checkSubscription 校验
npm run build   # 生成 dist/gkd.json5
```

改规则后记得同时把 `src/subscription.ts` 里的 `version` 加 1 再 build，GKD 才能识别到更新。

## 部署订阅

把 `dist/` 放到任意静态托管，订阅地址指向 `gkd.json5`，例如：

- Vercel：`vercel --prod`（项目目录选 `dist`，或用根目录 `vercel.json` 重写）
- GitHub Gist / 仓库 + jsDelivr：
  `https://fastly.jsdelivr.net/gh/<user>/<repo>@main/dist/gkd.json5`
- 局域网自测（手机和电脑同一 Wi-Fi）：
  `cd dist && python3 -m http.server 8080`
  → GKD 订阅地址填 `http://<电脑局域网IP>:8080/gkd.json5`

导入后在 GKD 的「订阅」里应能看到「两倍速自建订阅」，应用列表里只有哔哩哔哩和小红书两条规则。

## 注意

- `clickCenter` / `longClickCenter` 是点节点中心坐标，节点必须可见（规则里已带 `visibleToUser=true`）。
- 来源规则：`Lin-arm/GKD_subscription` v669 的 `src/apps/tv.danmaku.bili.ts`（key 25）与 `src/apps/com.xingin.xhs.ts`（key 13）。
- 规则依赖当前 B站 / 小红书版本的节点 id 与文案，App 大版本更新后可能失效，需要重新抓快照调整选择器。
