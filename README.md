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

## 订阅地址

仓库：https://github.com/nishishuine/gkd-speed-x2

- jsDelivr（主）：`https://fastly.jsdelivr.net/gh/nishishuine/gkd-speed-x2@main/dist/gkd.json5`
  （`@main` 分支有缓存，更新后最长约 12h 才刷新，可用 `https://purge.jsdelivr.net/gh/nishishuine/gkd-speed-x2@main/dist/gkd.json5` 立即清缓存）
- jsDelivr 固定版本（即时生效）：`https://fastly.jsdelivr.net/gh/nishishuine/gkd-speed-x2@v2/dist/gkd.json5`
- raw 备用：`https://raw.githubusercontent.com/nishishuine/gkd-speed-x2/main/dist/gkd.json5`

更新流程：改 `src/` → `npm run build`（`version` 会自动 +1）→ `git commit && git push`（可顺手 `git tag vN && git push origin vN` 拿一个即时生效的链接）。导入后 GKD「订阅」里应看到「两倍速自建订阅」，只有哔哩哔哩 / 小红书两条规则。

## 注意

- `clickCenter` / `longClickCenter` 是点节点中心坐标，节点必须可见（规则里已带 `visibleToUser=true`）。
- 来源规则：`Lin-arm/GKD_subscription` v669 的 `src/apps/tv.danmaku.bili.ts`（key 25）与 `src/apps/com.xingin.xhs.ts`（key 13）。
- 规则依赖当前 B站 / 小红书版本的节点 id 与文案，App 大版本更新后可能失效，需要重新抓快照调整选择器。
