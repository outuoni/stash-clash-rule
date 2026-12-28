# FlClash 扩展脚本（自用版）

规则全部走自有仓库 stash-clash-rule，图标全部走自有仓库 mini-icon。DNS/TUN 覆写默认开，IPv6 默认关（防 WebRTC 泄露）。

## 选哪份

| 版本 | 适合 | 链接 |
|---|---|---|
| concord 全量 | SwiftFlClash（Concord 内核），smart 智能选择，36 组 | https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/flclash/concord.js |
| concord 精简 | SwiftFlClash，smart 智能选择，26 组 | https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/flclash/concord-lite.js |
| mihomo 全量 | 普通 mihomo 核心 FlClash，url-test 自动选择，36 组 | https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/flclash/mihomo.js |
| mihomo 精简 | 普通 mihomo 核心，26 组 | https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/flclash/mihomo-lite.js |
| 自动版 | 地区组 smart 自动选，智能组走地区组 | https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/flclash/script.js |
| 手动版 | Muse/人工智能/GPT/gemini 组手动选美日港节点 | https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/flclash/script-manual-ai.js |

精简版关掉：苹果、微软、TikTok、Twitter、Facebook、Spotify、YouTube、国外媒体、国内媒体、Paypal。
保留：Muse、人工智能、GPT、gemini、谷歌、Telegram、游戏平台、GitHub、广告拦截、国内直连、兜底分流、11 个地区组、低/高倍率/家宽组。

## 导入方法

1. FlClash → 配置 → 订阅 → 扩展 → 脚本模式 → 订阅脚本
2. 填上面对应版本的远程链接，或粘贴脚本全文
3. 保存后刷新订阅，策略组和规则自动生成

## 开关

脚本顶部 `OPTIONS` 改 true/false 生效：

- `隐藏地区组`：默认关。开后 11 个地区组不在策略页显示
- `屏蔽国外QUIC`：默认关。开后国外 UDP 443 拒绝，强制走 TCP
- `过滤低倍率` / `过滤高倍率`：默认关。开后剔掉对应倍率节点
- `覆写DNS_TUN`：默认开。DNS fake-ip、国内/国外 DNS 分流、TUN 开启；IPv6 始终关

策略组开关在脚本顶部 `ENABLE`：改 false 不生成该组，对应规则自动去掉。
