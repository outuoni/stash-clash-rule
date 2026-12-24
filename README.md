# Stash/Clash 代理规则

Stash 与 Clash 通用的分流规则集（payload 格式，不带策略，引用时自选策略）。
共 1414 个分类，按文件名首字符分组存放于 `rule/split/partX/`。

## 使用方法

在配置中添加 rule-providers 引用需要的分类，再用 RULE-SET 指定策略：

```yaml
rule-providers:
  AntiAD:
    type: http
    behavior: classical
    url: "https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AntiAD.rule"
    path: ./ruleset/AntiAD.rule
    interval: 86400
rules:
  - RULE-SET,AntiAD,<策略组名>
```

## 规则索引

| 序号 | 名称 | 文件 | Raw |
| --- | --- | --- | --- |
| 1 | 去广告 | AntiAD.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AntiAD.rule) |
| 2 | 去广告-轻量 | ADLite.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ADLite.rule) |
| 3 | adrules 广告拦截 | adrules.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/adrules.rule) |
| 4 | AdGuardSDNS 广告拦截 | AdGuardSDNSFilter.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AdGuardSDNSFilter.rule) |
| 5 | ASN-China | ASN-CN.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ASN-CN.rule) |
| 6 | ASN-轻量 | ASN-lite.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ASN-lite.rule) |
| 7 | ChinaIPs | IPs-CN.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IPs-CN.rule) |
| 8 | 国外代理集 | Global.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Global.rule) |
| 9 | 人工智能 | ai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ai.rule) |
| 10 | 人工智能-国内 | ai-cn.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ai-cn.rule) |
| 11 | 人工智能-国外 | ai-global.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ai-global.rule) |
| 12 | ChatGPT | ChatGPT.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChatGPT.rule) |
| 13 | 微软服务 | Microsoft.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Microsoft.rule) |
| 14 | 苹果服务 | Apple.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Apple.rule) |
| 15 | App Store | AppStore.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppStore.rule) |
| 16 | Apple APNs | AppleAPNs.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleAPNs.rule) |
| 17 | Telegram | Telegram.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Telegram.rule) |
| 18 | 微博 | Weibo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Weibo.rule) |
| 19 | 微信 | WeChat.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WeChat.rule) |
| 20 | Twitter | Twitter.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Twitter.rule) |
| 21 | Spotify | Spotify.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Spotify.rule) |
| 22 | PayPal | PayPal.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PayPal.rule) |
| 23 | Facebook | Facebook.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Facebook.rule) |
| 24 | Reddit | Reddit.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Reddit.rule) |
| 25 | Discord | Discord.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Discord.rule) |
| 26 | YouTube | YouTube.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YouTube.rule) |
| 27 | YouTube Music | YouTubeMusic.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YouTubeMusic.rule) |
| 28 | Netflix | Netflix.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Netflix.rule) |
| 29 | Disney | Disney.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Disney.rule) |
| 30 | 哔哩哔哩 | BiliBili.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BiliBili.rule) |
| 31 | 国内媒体 | ChinaMedia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaMedia.rule) |
| 32 | 国外媒体 | ProxyMedia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/ProxyMedia.rule) |
| 33 | Google | Google.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Google.rule) |
| 34 | OneDrive | OneDrive.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OneDrive.rule) |
| 35 | Apple Music | AppleMusic.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleMusic.rule) |
| 36 | Line | Line.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Line.rule) |
| 37 | TikTok | TikTok.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TikTok.rule) |
| 38 | Cloudflare | Cloudflare.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cloudflare.rule) |
| 39 | 维基 | Wikipedia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wikipedia.rule) |
| 40 | BBC | BBC.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BBC.rule) |
| 41 | 亚马逊 | Amazon.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Amazon.rule) |
| 42 | Instagram | Instagram.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/Instagram.rule) |
| 43 | WhatsApp | Whatsapp.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Whatsapp.rule) |
| 44 | 巴哈姆特 | Bahamut.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bahamut.rule) |
| 45 | HBO | HBO.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HBO.rule) |
| 46 | Fox | Fox.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Fox.rule) |
| 47 | Hulu | Hulu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Hulu.rule) |
| 48 | KKBOX | KKBOX.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KKBOX.rule) |
| 49 | TIDAL | TIDAL.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TIDAL.rule) |
| 50 | TVB | TVB.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TVB.rule) |
| 51 | Emby | Emby.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Emby.rule) |
| 52 | 网易云音乐 | NetEaseMusic.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NetEaseMusic.rule) |
| 53 | GitHub | GitHub.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GitHub.rule) |
| 54 | Dropbox | Dropbox.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dropbox.rule) |
| 55 | DuckDuckGo | Duckduckgo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Duckduckgo.rule) |
| 56 | 国外代理 | Proxy.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Proxy.rule) |
| 57 | 国内直连 | China.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/China.rule) |
| 58 | Google Drive | GoogleDrive.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GoogleDrive.rule) |
| 59 | iCloud | iCloud.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/iCloud.rule) |
| 60 | TestFlight | TestFlight.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TestFlight.rule) |
| 61 | Fitness+ | FitnessPlus.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FitnessPlus.rule) |
| 62 | Apple Mail | AppleMail.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleMail.rule) |
| 63 | Apple News | AppleNews.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleNews.rule) |
| 64 | Apple TV | AppleTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleTV.rule) |
| 65 | Siri | Siri.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Siri.rule) |
| 66 | 全球媒体 | GlobalMedia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GlobalMedia.rule) |
| 67 | Speedtest | Speedtest.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Speedtest.rule) |
| 68 | Potato Chat | PotatoChat.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PotatoChat.rule) |
| 69 | KakaoTalk | KakaoTalk.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KakaoTalk.rule) |
| 70 | 百度网盘国际版 | Dubox.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dubox.rule) |
| 71 | Mail | Mail.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mail.rule) |
| 72 | Spark | Spark.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Spark.rule) |
| 73 | 索尼 | Sony.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sony.rule) |
| 74 | LastPass | LastPass.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LastPass.rule) |
| 75 | TeamViewer | TeamViewer.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TeamViewer.rule) |
| 76 | 亚洲媒体 | AsianMedia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AsianMedia.rule) |
| 77 | Adobe | Adobe.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Adobe.rule) |
| 78 | 法新社 | AFP.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AFP.rule) |
| 79 | AT&T WatchTV | ATTWatchTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ATTWatchTV.rule) |
| 80 | AbemaTV | AbemaTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AbemaTV.rule) |
| 81 | All 4 | All4.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/All4.rule) |
| 82 | Amazon Prime Video | AmazonPrimeVideo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AmazonPrimeVideo.rule) |
| 83 | 美国之声 | Americasvoice.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Americasvoice.rule) |
| 84 | 苹果日报 | AppleDaily.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleDaily.rule) |
| 85 | 博讯 | BoXun.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BoXun.rule) |
| 86 | CBS | CBS.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CBS.rule) |
| 87 | CNN | CNN.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CNN.rule) |
| 88 | Cable TV | CableTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CableTV.rule) |
| 89 | DAZN | DAZN.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DAZN.rule) |
| 90 | Dailymotion | Dailymotion.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dailymotion.rule) |
| 91 | Deezer | Deezer.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Deezer.rule) |
| 92 | Encore TVB | EncoreTVB.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/EncoreTVB.rule) |
| 93 | HWTV | HWTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HWTV.rule) |
| 94 | 赫芬顿邮报 | Huffpost.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Huffpost.rule) |
| 95 | ITV | ITV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ITV.rule) |
| 96 | JOOX | JOOX.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JOOX.rule) |
| 97 | Japonx | Japonx.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/Japonx.rule) |
| 98 | Kan TV | Kantv.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Kantv.rule) |
| 99 | LiTV | LiTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LiTV.rule) |
| 100 | Line TV | LineTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LineTV.rule) |
| 101 | London Real | LondonReal.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LondonReal.rule) |
| 102 | MOOV | MOOV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MOOV.rule) |
| 103 | MeWatch | MeWatch.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MeWatch.rule) |
| 104 | My5 | My5.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/My5.rule) |
| 105 | 纽约邮报 | NYPost.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NYPost.rule) |
| 106 | 纽约时报 | NYTimes.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NYTimes.rule) |
| 107 | 日经 | Nikkei.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nikkei.rule) |
| 108 | PBS | PBS.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PBS.rule) |
| 109 | Pandora | Pandora.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pandora.rule) |
| 110 | Pandora TV | PandoraTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PandoraTV.rule) |
| 111 | Qobuz | Qobuz.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/Qobuz.rule) |
| 112 | 香港电台 | RTHK.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RTHK.rule) |
| 113 | Sky GO | SkyGO.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SkyGO.rule) |
| 114 | SoundCloud | SoundCloud.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SoundCloud.rule) |
| 115 | 台湾好 | TaiWanGood.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TaiWanGood.rule) |
| 116 | VOA | VOA.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VOA.rule) |
| 117 | Vidol TV | VidolTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VidolTV.rule) |
| 118 | Viki | Viki.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Viki.rule) |
| 119 | Vimeo | Vimeo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Vimeo.rule) |
| 120 | ViuTV | ViuTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/ViuTV.rule) |
| 121 | Vox Media | Voxmedia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Voxmedia.rule) |
| 122 | WeTV | WeTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WeTV.rule) |
| 123 | Zee TV | ZeeTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZeeTV.rule) |
| 124 | friDay影音 | friDay.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/friDay.rule) |
| 125 | iTalkBB | iTalkBB.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/iTalkBB.rule) |
| 126 | Apple代理 | AppleProxy.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleProxy.rule) |
| 127 | Clubhouse | Clubhouse.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Clubhouse.rule) |
| 128 | Clubhouse IP | ClubhouseIP.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ClubhouseIP.rule) |
| 129 | 9News | 9News.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part9/9News.rule) |
| 130 | 9to5Mac | 9to5.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part9/9to5.rule) |
| 131 | AOL | AOL.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AOL.rule) |
| 132 | 宏碁 | Acer.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Acer.rule) |
| 133 | 阿迪达斯 | Adidas.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Adidas.rule) |
| 134 | Akamai | Akamai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Akamai.rule) |
| 135 | APKPure | Apkpure.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Apkpure.rule) |
| 136 | Atlassian | Atlassian.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Atlassian.rule) |
| 137 | 宝马 | BMW.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BMW.rule) |
| 138 | 百思买 | Bestbuy.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bestbuy.rule) |
| 139 | 彭博 | Bloomberg.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bloomberg.rule) |
| 140 | Blued | Blued.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Blued.rule) |
| 141 | BrightCove | BrightCove.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BrightCove.rule) |
| 142 | Buypass | Buypass.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Buypass.rule) |
| 143 | 中华电信 | CHT.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CHT.rule) |
| 144 | 佳能 | Canon.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Canon.rule) |
| 145 | 思科 | Cisco.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cisco.rule) |
| 146 | Comodo | Comodo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Comodo.rule) |
| 147 | DMM | DMM.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DMM.rule) |
| 148 | 每日邮报 | Dailymail.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dailymail.rule) |
| 149 | 戴尔 | Dell.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dell.rule) |
| 150 | DigiCert | DigiCert.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DigiCert.rule) |
| 151 | Disqus | Disqus.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Disqus.rule) |
| 152 | Docker | Docker.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Docker.rule) |
| 153 | DtDNS | DtDNS.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DtDNS.rule) |
| 154 | DynDNS | DynDNS.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DynDNS.rule) |
| 155 | Dynu | Dynu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dynu.rule) |
| 156 | Emojipedia | Emojipedia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Emojipedia.rule) |
| 157 | ESPN | Espn.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Espn.rule) |
| 158 | Flipboard | FlipBoard.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FlipBoard.rule) |
| 159 | Getty Images | Gettyimages.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gettyimages.rule) |
| 160 | 技嘉 | Gigabyte.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gigabyte.rule) |
| 161 | GitBook | GitBook.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GitBook.rule) |
| 162 | GitLab | GitLab.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GitLab.rule) |
| 163 | GlobalSign | GlobalSign.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GlobalSign.rule) |
| 164 | 古驰 | Gucci.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gucci.rule) |
| 165 | 香港宽频 | HKBN.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HKBN.rule) |
| 166 | 香港教育城 | HKedcity.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HKedcity.rule) |
| 167 | 惠普 | HP.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HP.rule) |
| 168 | Heroku | Heroku.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Heroku.rule) |
| 169 | IBM | IBM.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IBM.rule) |
| 170 | IMDb | IMDB.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IMDB.rule) |
| 171 | Identrust | Identrust.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/Identrust.rule) |
| 172 | Imgur | Imgur.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/Imgur.rule) |
| 173 | 英特尔 | Intel.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/Intel.rule) |
| 174 | JetBrains | Jetbrains.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/Jetbrains.rule) |
| 175 | JFrog | Jfrog.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/Jfrog.rule) |
| 176 | jQuery | Jquery.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/Jquery.rule) |
| 177 | jsDelivr | Jsdelivr.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/Jsdelivr.rule) |
| 178 | JW Player | Jwplayer.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/Jwplayer.rule) |
| 179 | LG | LG.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LG.rule) |
| 180 | Last.fm | LastFM.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LastFM.rule) |
| 181 | LivePerson | LivePerson.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LivePerson.rule) |
| 182 | 罗技 | Logitech.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Logitech.rule) |
| 183 | MEGA | MEGA.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MEGA.rule) |
| 184 | Mail.ru | Mailru.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mailru.rule) |
| 185 | Manorama | Manorama.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Manorama.rule) |
| 186 | 麦当劳 | McDonalds.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/McDonalds.rule) |
| 187 | Mozilla | Mozilla.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mozilla.rule) |
| 188 | Naver | Naver.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Naver.rule) |
| 189 | 耐克 | Nike.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nike.rule) |
| 190 | Notion | Notion.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Notion.rule) |
| 191 | 英伟达 | Nvidia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nvidia.rule) |
| 192 | Opera浏览器 | Opera.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Opera.rule) |
| 193 | Oracle | Oracle.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Oracle.rule) |
| 194 | O'Reilly | Oreilly.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Oreilly.rule) |
| 195 | 电讯盈科 | PCCW.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PCCW.rule) |
| 196 | PicSee | Picsee.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Picsee.rule) |
| 197 | Pinterest | Pinterest.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pinterest.rule) |
| 198 | Pixiv | Pixiv.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pixiv.rule) |
| 199 | 痞客邦 | Pixnet.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pixnet.rule) |
| 200 | ProtonMail | Protonmail.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Protonmail.rule) |
| 201 | 高通 | Qualcomm.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/Qualcomm.rule) |
| 202 | 乐天 | Rakuten.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Rakuten.rule) |
| 203 | RARBG | Rarbg.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Rarbg.rule) |
| 204 | 雷蛇 | Razer.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Razer.rule) |
| 205 | 三星 | Samsung.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Samsung.rule) |
| 206 | Sectigo | Sectigo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sectigo.rule) |
| 207 | Shopee | Shopee.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Shopee.rule) |
| 208 | Shopify | Shopify.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Shopify.rule) |
| 209 | Slack | Slack.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Slack.rule) |
| 210 | Sling TV | Sling.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sling.rule) |
| 211 | 数码通 | SmarTone.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SmarTone.rule) |
| 212 | Snapchat | Snap.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Snap.rule) |
| 213 | SourceForge | SourceForge.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SourceForge.rule) |
| 214 | Stack Exchange | Stackexchange.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Stackexchange.rule) |
| 215 | 星巴克 | Starbucks.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Starbucks.rule) |
| 216 | Sublime Text | SublimeText.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SublimeText.rule) |
| 217 | 汤森路透 | ThomsonReuters.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/ThomsonReuters.rule) |
| 218 | Tumblr | Tumblr.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Tumblr.rule) |
| 219 | Twitch | Twitch.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Twitch.rule) |
| 220 | VISA | VISA.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VISA.rule) |
| 221 | VK | VK.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VK.rule) |
| 222 | Vercel | Vercel.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Vercel.rule) |
| 223 | Verisign | Verisign.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Verisign.rule) |
| 224 | Verizon | Verizon.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Verizon.rule) |
| 225 | WIX | WIX.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WIX.rule) |
| 226 | 西部数据 | Westerndigital.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Westerndigital.rule) |
| 227 | 维基媒体 | Wikimedia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wikimedia.rule) |
| 228 | WordPress | Wordpress.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wordpress.rule) |
| 229 | Yandex | Yandex.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/Yandex.rule) |
| 230 | Zee | Zee.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zee.rule) |
| 231 | Zendesk | Zendesk.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zendesk.rule) |
| 232 | Zoho | Zoho.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zoho.rule) |
| 233 | eBay | eBay.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/eBay.rule) |
| 234 | Intercom | Intercom.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/Intercom.rule) |
| 235 | Limelight | Limelight.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Limelight.rule) |
| 236 | Python | Python.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Python.rule) |
| 237 | Unity | Unity.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/Unity.rule) |
| 238 | 加密货币 | Cryptocurrency.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cryptocurrency.rule) |
| 239 | TelegramNL | TelegramNL.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TelegramNL.rule) |
| 240 | TelegramSG | TelegramSG.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TelegramSG.rule) |
| 241 | TelegramUS | TelegramUS.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TelegramUS.rule) |
| 242 | MOMO購物網 | MOMOShop.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MOMOShop.rule) |
| 243 | PChome | PChome.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PChome.rule) |
| 244 | ProxyLite | ProxyLite.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/ProxyLite.rule) |
| 245 | 群晖 | Synology.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Synology.rule) |
| 246 | Dood | Dood.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dood.rule) |
| 247 | 特斯拉 | Tesla.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Tesla.rule) |
| 248 | EMBL | Embl.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Embl.rule) |
| 249 | HashiCorp | HashiCorp.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HashiCorp.rule) |
| 250 | Scaleflex | Scaleflex.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Scaleflex.rule) |
| 251 | CW Seed | CWSeed.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CWSeed.rule) |
| 252 | EHGallery | EHGallery.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/EHGallery.rule) |
| 253 | FuboTV | FuboTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FuboTV.rule) |
| 254 | NBC | NBC.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NBC.rule) |
| 255 | Faronics | Faronics.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Faronics.rule) |
| 256 | Salesforce | Salesforce.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Salesforce.rule) |
| 257 | Ubuntu | Ubuntu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/Ubuntu.rule) |
| 258 | 爱奇艺国际版 | iQIYIIntl.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/iQIYIIntl.rule) |
| 259 | 谷歌推送 | GoogleFCM.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GoogleFCM.rule) |
| 260 | QuickConnect | QuickConnect.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QuickConnect.rule) |
| 261 | Hami Video | HamiVideo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HamiVideo.rule) |
| 262 | PikPak | PikPak.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PikPak.rule) |
| 263 | Cake | Cake.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cake.rule) |
| 264 | AmazonIP | AmazonIP.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AmazonIP.rule) |
| 265 | 币安交易所 | Binance.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Binance.rule) |
| 266 | Google Earth | GoogleEarth.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GoogleEarth.rule) |
| 267 | TeraBox | TeraBox.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TeraBox.rule) |
| 268 | BritboxUK | BritboxUK.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BritboxUK.rule) |
| 269 | DigitalOcean | DigitalOcean.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DigitalOcean.rule) |
| 270 | 宜家 | IKEA.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IKEA.rule) |
| 271 | VikACG | VikACG.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VikACG.rule) |
| 272 | 全球学术 | GlobalScholar.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GlobalScholar.rule) |
| 273 | Npmjs | Npmjs.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Npmjs.rule) |
| 274 | Sharethis | Sharethis.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sharethis.rule) |
| 275 | Contentful CMS | Contentful.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Contentful.rule) |
| 276 | 香港高登 | Hkgolden.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Hkgolden.rule) |
| 277 | Tmdb | Tmdb.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Tmdb.rule) |
| 278 | Entrust证书认证 | Entrust.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Entrust.rule) |
| 279 | Have i been pwned | Haveibeenpwned.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Haveibeenpwned.rule) |
| 280 | Cnet | Cnet.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cnet.rule) |
| 281 | Reabble | Reabble.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Reabble.rule) |
| 282 | Move Free | Movefree.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Movefree.rule) |
| 283 | Linguee翻译 | Linguee.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Linguee.rule) |
| 284 | Figma 设计协作 | Figma.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Figma.rule) |
| 285 | TrustWave | TrustWave.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TrustWave.rule) |
| 286 | Pubmatic | Pubmatic.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pubmatic.rule) |
| 287 | SlideShare | SlideShare.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SlideShare.rule) |
| 288 | Flurry | Flurry.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Flurry.rule) |
| 289 | Collabora办公 | Collabora.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Collabora.rule) |
| 290 | CyberTrust证书认证 | CyberTrust.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CyberTrust.rule) |
| 291 | Patreon创作者赞助 | Patreon.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Patreon.rule) |
| 292 | Addthis | Addthis.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Addthis.rule) |
| 293 | FreeCodeCamp编程学习 | FreeCodeCamp.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FreeCodeCamp.rule) |
| 294 | 文鼎科技 | Arphic.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Arphic.rule) |
| 295 | 1337x | 1337x.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part1/1337x.rule) |
| 296 | 4chan | 4chan.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part4/4chan.rule) |
| 297 | OpenAI | OpenAI.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OpenAI.rule) |
| 298 | 留园网 | 6park.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part6/6park.rule) |
| 299 | Accuweather | Accuweather.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Accuweather.rule) |
| 300 | Actalis证书 | Actalis.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Actalis.rule) |
| 301 | NAS DDNS | NaSDDNS.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NaSDDNS.rule) |
| 302 | NivodTV | NivodTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NivodTV.rule) |
| 303 | 欧乐影院 | Olevod.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Olevod.rule) |
| 304 | Claude | Claude.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Claude.rule) |
| 305 | ChinaDNS | ChinaDNS.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaDNS.rule) |
| 306 | Crypto | Crypto.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Crypto.rule) |
| 307 | 小米隐私 | MIUIPrivacy.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MIUIPrivacy.rule) |
| 308 | AdColony | AdColony.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AdColony.rule) |
| 309 | AddToAny | AddToAny.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AddToAny.rule) |
| 310 | Adobe激活验证 | AdobeActivation.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AdobeActivation.rule) |
| 311 | Aerogard驱蚊 | Aerogard.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Aerogard.rule) |
| 312 | Afdian | Afdian.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Afdian.rule) |
| 313 | Air Wick空气清新剂 | AirWick.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AirWick.rule) |
| 314 | ALJazeera | ALJazeera.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ALJazeera.rule) |
| 315 | AmazonTrust | AmazonTrust.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AmazonTrust.rule) |
| 316 | AMD | AMD.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AMD.rule) |
| 317 | Google AMP | AMP.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AMP.rule) |
| 318 | Anaconda | Anaconda.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Anaconda.rule) |
| 319 | AnandTech | AnandTech.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AnandTech.rule) |
| 320 | Android | Android.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Android.rule) |
| 321 | 动漫媒体 | Anime.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Anime.rule) |
| 322 | Anonv | Anonv.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Anonv.rule) |
| 323 | Anthropic | Anthropic.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Anthropic.rule) |
| 324 | APKCombo | APKCombo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/APKCombo.rule) |
| 325 | AppLovin | AppLovin.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppLovin.rule) |
| 326 | Threads | Threads.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Threads.rule) |
| 327 | 多邻国 | Duolingo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Duolingo.rule) |
| 328 | Civitai | Civitai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Civitai.rule) |
| 329 | 领英 | LinkedIn.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LinkedIn.rule) |
| 330 | OKX | OKX.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OKX.rule) |
| 331 | Truth Social | TruthSocial.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TruthSocial.rule) |
| 332 | Zalo | Zalo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zalo.rule) |
| 333 | Niconico | Niconico.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Niconico.rule) |
| 334 | HBO(香港) | HBOHK.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HBOHK.rule) |
| 335 | HBO(美国) | HBOUSA.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HBOUSA.rule) |
| 336 | Hulu(日本) | HuluJP.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HuluJP.rule) |
| 337 | Hulu(美国) | HuluUSA.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HuluUSA.rule) |
| 338 | FOX NOW | FOXNOW.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FOXNOW.rule) |
| 339 | FOXPlus | FOXPlus.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FOXPlus.rule) |
| 340 | KKTV | KKTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KKTV.rule) |
| 341 | Naver TV | NaverTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NaverTV.rule) |
| 342 | NowE | NowE.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NowE.rule) |
| 343 | Paramount+ | ParamountPlus.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/ParamountPlus.rule) |
| 344 | Prime Video | PrimeVideo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PrimeVideo.rule) |
| 345 | TVer | TVer.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TVer.rule) |
| 346 | myTV SUPER | myTVSUPER.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/myTVSUPER.rule) |
| 347 | HBO Asia | HBOAsia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HBOAsia.rule) |
| 348 | 哔哩哔哩国际版 | BiliBiliIntl.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BiliBiliIntl.rule) |
| 349 | Discovery+ | DiscoveryPlus.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DiscoveryPlus.rule) |
| 350 | Overcast | Overcast.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Overcast.rule) |
| 351 | Peacock | Peacock.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Peacock.rule) |
| 352 | 香港开电视 | HKOpenTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HKOpenTV.rule) |
| 353 | Abema | Abema.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Abema.rule) |
| 354 | Acplay | Acplay.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Acplay.rule) |
| 355 | UKMedia | UKMedia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UKMedia.rule) |
| 356 | USMedia | USMedia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/USMedia.rule) |
| 357 | 滴滴出行 | DiDi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DiDi.rule) |
| 358 | 美图 | MeiTu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MeiTu.rule) |
| 359 | 拼多多 | Pinduoduo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pinduoduo.rule) |
| 360 | 新浪 | Sina.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sina.rule) |
| 361 | 百度 | Baidu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Baidu.rule) |
| 362 | 奇虎360 | 360.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part3/360.rule) |
| 363 | 4399小游戏 | 4399.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part4/4399.rule) |
| 364 | 唯品会 | VipShop.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VipShop.rule) |
| 365 | 小米 | XiaoMi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiaoMi.rule) |
| 366 | 字节跳动 | ByteDance.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/ByteDance.rule) |
| 367 | ChinaTest | ChinaTest.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaTest.rule) |
| 368 | 中国IP | ChinaIPs.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaIPs.rule) |
| 369 | 央视 | CCTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CCTV.rule) |
| 370 | 迅雷 | Xunlei.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/Xunlei.rule) |
| 371 | 华为 | Huawei.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Huawei.rule) |
| 372 | 网易 | NetEase.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NetEase.rule) |
| 373 | 优酷 | Youku.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/Youku.rule) |
| 374 | 腾讯视频 | TencentVideo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TencentVideo.rule) |
| 375 | 爱奇艺 | iQIYI.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/iQIYI.rule) |
| 376 | 斗鱼 | Douyu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Douyu.rule) |
| 377 | 阿里巴巴 | Alibaba.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Alibaba.rule) |
| 378 | 115网盘 | 115.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part1/115.rule) |
| 379 | 铁路12306 | 12306.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part1/12306.rule) |
| 380 | 17173 | 17173.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part1/17173.rule) |
| 381 | 178游戏网 | 178.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part1/178.rule) |
| 382 | 一起作业 | 17zuoye.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part1/17zuoye.rule) |
| 383 | 36氪 | 36kr.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part3/36kr.rule) |
| 384 | 前程无忧 | 51Job.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part5/51Job.rule) |
| 385 | 56网 | 56.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part5/56.rule) |
| 386 | 58同城 | 58TongCheng.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part5/58TongCheng.rule) |
| 387 | 农业银行 | ABC.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ABC.rule) |
| 388 | 声网 | Agora.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Agora.rule) |
| 389 | 支付宝 | AliPay.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AliPay.rule) |
| 390 | 安天科技 | AnTianKeJi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AnTianKeJi.rule) |
| 391 | 安居客 | Anjuke.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Anjuke.rule) |
| 392 | 中国银行 | BOC.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BOC.rule) |
| 393 | 交通银行 | BOCOM.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BOCOM.rule) |
| 394 | 百分点 | BaiFenDian.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BaiFenDian.rule) |
| 395 | 暴风影音 | BaoFengYingYin.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BaoFengYingYin.rule) |
| 396 | 边锋网络 | BianFeng.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BianFeng.rule) |
| 397 | BootCDN | Bootcss.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bootcss.rule) |
| 398 | CA证书机构 | CAS.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CAS.rule) |
| 399 | 建设银行 | CCB.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CCB.rule) |
| 400 | 光大银行 | CEB.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CEB.rule) |
| 401 | 广发银行 | CGB.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CGB.rule) |
| 402 | CIBN互联网电视 | CIBN.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CIBN.rule) |
| 403 | 创客匠人 | CKJR.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CKJR.rule) |
| 404 | 招商银行 | CMB.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CMB.rule) |
| 405 | 中国知网 | CNKI.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CNKI.rule) |
| 406 | 中国互联网络信息中心 | CNNIC.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CNNIC.rule) |
| 407 | CSDN | CSDN.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CSDN.rule) |
| 408 | AcFun弹幕视频网 | AcFun.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AcFun.rule) |
| 409 | 菜鸟裹裹 | CaiNiao.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CaiNiao.rule) |
| 410 | 财新传媒 | CaiXinChuanMei.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CaiXinChuanMei.rule) |
| 411 | Camera360 | Camera360.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Camera360.rule) |
| 412 | 中国移动 | ChinaMobile.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaMobile.rule) |
| 413 | 中国新闻网 | ChinaNews.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaNews.rule) |
| 414 | 中国电信 | ChinaTelecom.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaTelecom.rule) |
| 415 | 中国联通 | ChinaUnicom.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaUnicom.rule) |
| 416 | 创客贴 | ChuangKeTie.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChuangKeTie.rule) |
| 417 | 纯游 | ChunYou.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChunYou.rule) |
| 418 | 红马传媒(大麦网) | DaMai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DaMai.rule) |
| 419 | 蛋蛋赞 | DanDanZan.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DanDanZan.rule) |
| 420 | 弹弹Play | Dandanplay.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dandanplay.rule) |
| 421 | 当当 | DangDang.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DangDang.rule) |
| 422 | 得到 | Dedao.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dedao.rule) |
| 423 | 深度科技 | Deepin.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Deepin.rule) |
| 424 | 第四范式 | DiSiFanShi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DiSiFanShi.rule) |
| 425 | 点测网科 | DianCeWangKe.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DianCeWangKe.rule) |
| 426 | 钉钉 | DingTalk.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DingTalk.rule) |
| 427 | 丁香园 | DingXiangYuan.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DingXiangYuan.rule) |
| 428 | 多盟 | Domob.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Domob.rule) |
| 429 | 豆瓣 | DouBan.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DouBan.rule) |
| 430 | 东方财富 | EastMoney.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/EastMoney.rule) |
| 431 | 饿了么 | Eleme.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Eleme.rule) |
| 432 | 饭否科技 | FanFou.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FanFou.rule) |
| 433 | 飞猪 | FeiZhu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FeiZhu.rule) |
| 434 | 凤侠网络 | FengXiaWangLuo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FengXiaWangLuo.rule) |
| 435 | 飞傲 | Fiio.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Fiio.rule) |
| 436 | 风行网 | Funshion.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Funshion.rule) |
| 437 | 六间房 | 6JianFang.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part6/6JianFang.rule) |
| 438 | 高德 | GaoDe.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GaoDe.rule) |
| 439 | 硅谷动力 | GuiGuDongLi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GuiGuDongLi.rule) |
| 440 | 汉仪 | HanYi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HanYi.rule) |
| 441 | 盒马 | HeMa.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HeMa.rule) |
| 442 | 海贝音乐 | HibyMusic.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HibyMusic.rule) |
| 443 | 虎牙 | HuYa.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HuYa.rule) |
| 444 | 华数TV | HuaShuTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HuaShuTV.rule) |
| 445 | 欢聚时代 | HuanJu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HuanJu.rule) |
| 446 | 湖南TV | HunanTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HunanTV.rule) |
| 447 | 虎扑 | Hupu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Hupu.rule) |
| 448 | 中国工商银行 | ICBC.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ICBC.rule) |
| 449 | 坚果云 | JianGuoYun.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JianGuoYun.rule) |
| 450 | 简书 | JianShu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JianShu.rule) |
| 451 | 晋江文学 | JinJiangWenXue.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JinJiangWenXue.rule) |
| 452 | 京东 | JingDong.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JingDong.rule) |
| 453 | 掘金 | JueJin.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JueJin.rule) |
| 454 | Keep | Keep.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Keep.rule) |
| 455 | 金史密斯 | KingSmith.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KingSmith.rule) |
| 456 | 金山软件 | Kingsoft.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Kingsoft.rule) |
| 457 | 口袋时尚 | KouDaiShiShang.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KouDaiShiShang.rule) |
| 458 | 酷6 | Ku6.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Ku6.rule) |
| 459 | 库客音乐 | KuKeMusic.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KuKeMusic.rule) |
| 460 | 快递100 | KuaiDi100.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KuaiDi100.rule) |
| 461 | 快手 | KuaiShou.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KuaiShou.rule) |
| 462 | 旷视 | KuangShi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KuangShi.rule) |
| 463 | 酷狗/酷我 | KugouKuwo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KugouKuwo.rule) |
| 464 | 乐居 | LeJu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LeJu.rule) |
| 465 | 乐视 | LeTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LeTV.rule) |
| 466 | 联想 | Lenovo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Lenovo.rule) |
| 467 | 鲁大师 | LuDaShi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LuDaShi.rule) |
| 468 | 绿米联创 | LvMiLianChuang.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LvMiLianChuang.rule) |
| 469 | 猫云 | Maocloud.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Maocloud.rule) |
| 470 | 美团 | MeiTuan.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MeiTuan.rule) |
| 471 | 魅族 | MeiZu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MeiZu.rule) |
| 472 | 米物 | MiWu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MiWu.rule) |
| 473 | 咪咕 | Migu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Migu.rule) |
| 474 | 明略昭辉 | MingLueZhaoHui.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MingLueZhaoHui.rule) |
| 475 | 蘑菇街 | Mogujie.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mogujie.rule) |
| 476 | 新流云 | NGAA.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NGAA.rule) |
| 477 | OPPO | OPPO.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OPPO.rule) |
| 478 | 一加 | OnePlus.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OnePlus.rule) |
| 479 | 欧朋浏览器 | OuPeng.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OuPeng.rule) |
| 480 | PPTV | PPTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PPTV.rule) |
| 481 | 中国邮政储蓄银行 | PSBC.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PSBC.rule) |
| 482 | 平安 | PingAn.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PingAn.rule) |
| 483 | 七牛云 | QiNiuYun.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QiNiuYun.rule) |
| 484 | 青云QingCloud | QingCloud.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QingCloud.rule) |
| 485 | 软媒 | RuanMei.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RuanMei.rule) |
| 486 | 顺丰速运 | SFExpress.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SFExpress.rule) |
| 487 | 什么值得买 | SMZDM.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SMZDM.rule) |
| 488 | 上海聚效 | ShangHaiJuXiao.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/ShangHaiJuXiao.rule) |
| 489 | 山灵音响 | Shanling.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Shanling.rule) |
| 490 | 神马 | ShenMa.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/ShenMa.rule) |
| 491 | 识农智能科技 | ShiNongZhiKe.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/ShiNongZhiKe.rule) |
| 492 | 搜狐 | Sohu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sohu.rule) |
| 493 | 搜房 | SouFang.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SouFang.rule) |
| 494 | 苏宁 | SuNing.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SuNing.rule) |
| 495 | 随视传媒 | SuiShiChuanMei.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SuiShiChuanMei.rule) |
| 496 | TCL | TCL.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TCL.rule) |
| 497 | 泰康 | TaiKang.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TaiKang.rule) |
| 498 | 太合音乐 | TaiheMusic.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TaiheMusic.rule) |
| 499 | Teambition | Teambition.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Teambition.rule) |
| 500 | 天天看看 | TianTianKanKan.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TianTianKanKan.rule) |
| 501 | 天威诚信 | TianWeiChengXin.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TianWeiChengXin.rule) |
| 502 | 天涯社区 | TianYaForum.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TianYaForum.rule) |
| 503 | 老虎证券 | TigerFintech.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TigerFintech.rule) |
| 504 | 同程 | TongCheng.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TongCheng.rule) |
| 505 | 有妖气 | U17.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/U17.rule) |
| 506 | UC浏览器 | UC.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UC.rule) |
| 507 | 优刻得 | UCloud.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UCloud.rule) |
| 508 | 又拍云 | UPYun.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UPYun.rule) |
| 509 | 中国银联 | UnionPay.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UnionPay.rule) |
| 510 | 凡客 | Vancl.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Vancl.rule) |
| 511 | vivo | Vivo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Vivo.rule) |
| 512 | 完美世界 | WanMeiShiJie.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WanMeiShiJie.rule) |
| 513 | 网宿科技 | WangSuKeJi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WangSuKeJi.rule) |
| 514 | 网心科技 | WangXinKeJi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WangXinKeJi.rule) |
| 515 | 问卷星 | WenJuanXing.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WenJuanXing.rule) |
| 516 | WiFi万能钥匙 | WiFiMaster.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WiFiMaster.rule) |
| 517 | 虾米音乐 | XiamiMusic.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiamiMusic.rule) |
| 518 | 闲鱼 | XianYu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XianYu.rule) |
| 519 | 小狗科技 | XiaoGouKeJi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiaoGouKeJi.rule) |
| 520 | 小源科技 | XiaoYuanKeJi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiaoYuanKeJi.rule) |
| 521 | 携程 | XieCheng.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XieCheng.rule) |
| 522 | 学而思 | XueErSi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XueErSi.rule) |
| 523 | 雪球 | XueQiu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XueQiu.rule) |
| 524 | 人人影视 | YYeTs.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YYeTs.rule) |
| 525 | 易车 | YiChe.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YiChe.rule) |
| 526 | 一下科技 | YiXiaKeJi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YiXiaKeJi.rule) |
| 527 | 易直播 | YiZhiBo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YiZhiBo.rule) |
| 528 | 游梦创想 | YouMengChuangXiang.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YouMengChuangXiang.rule) |
| 529 | 有赞 | YouZan.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YouZan.rule) |
| 530 | 猿辅导 | YuanFuDao.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YuanFuDao.rule) |
| 531 | 云帆加速 | YunFanJiaSu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YunFanJiaSu.rule) |
| 532 | 国家工程研究中心 | ZDNS.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZDNS.rule) |
| 533 | 掌阅 | ZhangYue.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZhangYue.rule) |
| 534 | 智云众 | ZhiYunZhong.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZhiYunZhong.rule) |
| 535 | 中国石化 | ZhongGuoShiHua.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZhongGuoShiHua.rule) |
| 536 | 中维世纪 | ZhongWeiShiJi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZhongWeiShiJi.rule) |
| 537 | 中元易尚 | ZhongYuanYiShang.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZhongYuanYiShang.rule) |
| 538 | 转转 | ZhuanZhuan.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZhuanZhuan.rule) |
| 539 | 乐播投屏 | Hpplay.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Hpplay.rule) |
| 540 | 科大讯飞 | iFlytek.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/iFlytek.rule) |
| 541 | 爱范儿 | ifanr.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ifanr.rule) |
| 542 | 白山耘科技 | BaiShanYunKeJi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BaiShanYunKeJi.rule) |
| 543 | 帝联网络 | DiLianWangLuo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DiLianWangLuo.rule) |
| 544 | 脸萌 | LianMeng.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LianMeng.rule) |
| 545 | 微至云动 | WeiZhiYunDong.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WeiZhiYunDong.rule) |
| 546 | 8btc | 8btc.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part8/8btc.rule) |
| 547 | ChinaIPsBGP | ChinaIPsBGP.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaIPsBGP.rule) |
| 548 | 城通网盘 | ChengTongWangPan.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChengTongWangPan.rule) |
| 549 | 国内网站/IP合集 | ChinaMax.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaMax.rule) |
| 550 | 多玩 | DuoWan.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DuoWan.rule) |
| 551 | 玩咖欢聚 | WanKaHuanJu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WanKaHuanJu.rule) |
| 552 | 知音漫客 | ZhiYinManKe.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZhiYinManKe.rule) |
| 553 | China NoMedia | ChinaNoMedia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaNoMedia.rule) |
| 554 | 世纪超星 | ShiJiChaoXing.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/ShiJiChaoXing.rule) |
| 555 | 我来 | WoLai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WoLai.rule) |
| 556 | 知乎 | Zhihu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zhihu.rule) |
| 557 | NGA | NGA.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NGA.rule) |
| 558 | 抖音 | DouYin.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DouYin.rule) |
| 559 | 小红书 | XiaoHongShu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiaoHongShu.rule) |
| 560 | GovernmentCN | GovCN.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GovCN.rule) |
| 561 | 思杰马克丁软件 | Marketing.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Marketing.rule) |
| 562 | TapTap | TapTap.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TapTap.rule) |
| 563 | 吉利 | Geely.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Geely.rule) |
| 564 | 国内域名合集 | ChinaMaxNoIP.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaMaxNoIP.rule) |
| 565 | 百度贴吧 | BaiDuTieBa.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BaiDuTieBa.rule) |
| 566 | 方正电子 | FangZhengDianZi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FangZhengDianZi.rule) |
| 567 | 良品铺子 | BeStore.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BeStore.rule) |
| 568 | ChinaMax NoMedia | ChinaMaxNoMedia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaMaxNoMedia.rule) |
| 569 | 战旗 | zhanqi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/zhanqi.rule) |
| 570 | Wteam | Wteam.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wteam.rule) |
| 571 | Gitee 码云 | Gitee.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gitee.rule) |
| 572 | Wanfang | Wanfang.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wanfang.rule) |
| 573 | W3schools | W3schools.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/W3schools.rule) |
| 574 | Picacg | Picacg.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Picacg.rule) |
| 575 | XingKong WuXian | XingKongWuXian.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XingKongWuXian.rule) |
| 576 | Qyyjt | Qyyjt.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/Qyyjt.rule) |
| 577 | Coolapk | Coolapk.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Coolapk.rule) |
| 578 | 3dm | 3dm.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part3/3dm.rule) |
| 579 | 3Type | 3Type.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part3/3Type.rule) |
| 580 | 4Paradigm | 4Paradigm.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part4/4Paradigm.rule) |
| 581 | BesTV | BesTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BesTV.rule) |
| 582 | 中国教育电视台 | CETV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CETV.rule) |
| 583 | SMG | SMG.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SMG.rule) |
| 584 | 爱企查 | AiQiCha.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AiQiCha.rule) |
| 585 | 中国国际航空 | AirChina.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AirChina.rule) |
| 586 | aiXcoder | aiXcoder.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/aiXcoder.rule) |
| 587 | 游侠网 | Ali213.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Ali213.rule) |
| 588 | 安兔兔 | Antutu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Antutu.rule) |
| 589 | Apifox | Apifox.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Apifox.rule) |
| 590 | AmazonCN | AmazonCN.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AmazonCN.rule) |
| 591 | Stripe 支付服务 | Stripe.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Stripe.rule) |
| 592 | 51nod | 51nod.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part5/51nod.rule) |
| 593 | 腾讯 | Tencent.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Tencent.rule) |
| 594 | IPTV其他 | IPTVOther.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IPTVOther.rule) |
| 595 | IPTV大陆 | IPTVMainland.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IPTVMainland.rule) |
| 596 | 暴雪娱乐 | Blizzard.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Blizzard.rule) |
| 597 | Steam | Steam.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Steam.rule) |
| 598 | Rockstar Games | Rockstar.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Rockstar.rule) |
| 599 | PlayStation | PlayStation.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PlayStation.rule) |
| 600 | Epic Games | Epic.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Epic.rule) |
| 601 | Steam中国 | SteamCN.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SteamCN.rule) |
| 602 | 英雄联盟手游 | WildRift.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WildRift.rule) |
| 603 | Supercell | Supercell.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Supercell.rule) |
| 604 | EA | EA.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/EA.rule) |
| 605 | Garena | Garena.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Garena.rule) |
| 606 | GOG | Gog.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gog.rule) |
| 607 | 任天堂 | Nintendo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nintendo.rule) |
| 608 | OnePiece | OP.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OP.rule) |
| 609 | 公主连结 | Purikonejp.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Purikonejp.rule) |
| 610 | Riot Games | Riot.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Riot.rule) |
| 611 | 育碧 | UBI.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UBI.rule) |
| 612 | Xbox | Xbox.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/Xbox.rule) |
| 613 | Battle | Battle.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Battle.rule) |
| 614 | Classic | Classic.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Classic.rule) |
| 615 | DiabloIII | DiabloIII.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DiabloIII.rule) |
| 616 | Hearthstone | Hearthstone.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Hearthstone.rule) |
| 617 | Heroes of the Storm | HeroesoftheStorm.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HeroesoftheStorm.rule) |
| 618 | Overwatch | Overwatch.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Overwatch.rule) |
| 619 | StarCraftII | StarCraftII.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/StarCraftII.rule) |
| 620 | World of Warcraft | WorldofWarcraft.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WorldofWarcraft.rule) |
| 621 | Origin | Origin.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Origin.rule) |
| 622 | 雀魂 | Majsoul.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Majsoul.rule) |
| 623 | 米哈游HoYoverse | HoYoverse.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HoYoverse.rule) |
| 624 | 育碧游戏 | Ubisoft.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/Ubisoft.rule) |
| 625 | 2K Games游戏 | 2KGames.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part2/2KGames.rule) |
| 626 | iOS系统升级 | SystemOTA.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SystemOTA.rule) |
| 627 | 查找 | FindMy.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FindMy.rule) |
| 628 | iCloud Private Relay | iCloudPrivateRelay.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/iCloudPrivateRelay.rule) |
| 629 | Apple开发者 | AppleDev.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleDev.rule) |
| 630 | Apple固件 | AppleFirmware.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleFirmware.rule) |
| 631 | Apple硬件 | AppleHardware.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleHardware.rule) |
| 632 | Apple媒体服务 | AppleMedia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleMedia.rule) |
| 633 | Beats | Beats.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Beats.rule) |
| 634 | AppleID | AppleID.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleID.rule) |
| 635 | Teams | Teams.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Teams.rule) |
| 636 | Microsoft Edge | MicrosoftEdge.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MicrosoftEdge.rule) |
| 637 | 必应 | Bing.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bing.rule) |
| 638 | GoogleSearch | GoogleSearch.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GoogleSearch.rule) |
| 639 | Google Voice | GoogleVoice.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GoogleVoice.rule) |
| 640 | Chromecast | Chromecast.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Chromecast.rule) |
| 641 | Gemini | Gemini.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gemini.rule) |
| 642 | Microsoft Copilot | Copilot.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Copilot.rule) |
| 643 | DeepSeek AI | DeepSeek.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DeepSeek.rule) |
| 644 | Cerebras | Cerebras.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cerebras.rule) |
| 645 | CodeRabbit | CodeRabbit.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CodeRabbit.rule) |
| 646 | Cohere | Cohere.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cohere.rule) |
| 647 | Cursor AI 编程工具 | Cursor.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cursor.rule) |
| 648 | Dify | Dify.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dify.rule) |
| 649 | ElevenLabs | ElevenLabs.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/ElevenLabs.rule) |
| 650 | Groq AI | Groq.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Groq.rule) |
| 651 | Hugging Face | HuggingFace.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HuggingFace.rule) |
| 652 | JetBrains AI | JetBrainsAI.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JetBrainsAI.rule) |
| 653 | Kimi | Kimi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Kimi.rule) |
| 654 | Manus | Manus.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Manus.rule) |
| 655 | Muse | MetaAI.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MetaAI.rule) |
| 656 | Midjourney | Midjourney.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Midjourney.rule) |
| 657 | MiniMax | MiniMax.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MiniMax.rule) |
| 658 | Mistral | Mistral.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mistral.rule) |
| 659 | OpenRouter | OpenRouter.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OpenRouter.rule) |
| 660 | Perplexity AI | Perplexity.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Perplexity.rule) |
| 661 | Poe AI | Poe.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Poe.rule) |
| 662 | 千问 | Qwen.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/Qwen.rule) |
| 663 | VolcengineAI | VolcengineAI.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VolcengineAI.rule) |
| 664 | Windsurf AI 编程 | Windsurf.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Windsurf.rule) |
| 665 | YouMind | YouMind.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YouMind.rule) |
| 666 | Zhipu | Zhipu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zhipu.rule) |
| 667 | 学术 | Scholar.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Scholar.rule) |
| 668 | Amazon云计算 | AmazonCloud.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AmazonCloud.rule) |
| 669 | WeType | WeType.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WeType.rule) |
| 670 | Electron跨平台框架 | Electron.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Electron.rule) |
| 671 | 反劫持 | Hijacking.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Hijacking.rule) |
| 672 | 360云计算 | 360Cloud.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part3/360Cloud.rule) |
| 673 | PT下载 | PrivateTracker.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PrivateTracker.rule) |
| 674 | Roblox | Roblox.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Roblox.rule) |
| 675 | 腾讯英雄联盟手游 | TencentLoLMobile.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TencentLoLMobile.rule) |
| 676 | 朝日新闻 | Asahi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Asahi.rule) |
| 677 | Akamai云计算 | AkamaiCloud.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AkamaiCloud.rule) |
| 678 | 游戏 | Game.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Game.rule) |
| 679 | Udacity教育 | Udacity.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/Udacity.rule) |
| 680 | Nikke | Nikke.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nikke.rule) |
| 681 | Atomdata | Atomdata.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Atomdata.rule) |
| 682 | 腾讯云计算 | TencentCloud.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TencentCloud.rule) |
| 683 | STUN / WebRTC 服务 | STUN.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/STUN.rule) |
| 684 | 京东云计算 | JingDongCloud.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JingDongCloud.rule) |
| 685 | 华为云计算 | HuaweiCloud.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HuaweiCloud.rule) |
| 686 | 百度云计算 | BaiduCloud.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BaiduCloud.rule) |
| 687 | Linux操作系统 | Linux.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Linux.rule) |
| 688 | 金山云计算 | KingsoftCloud.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KingsoftCloud.rule) |
| 689 | 游戏下载 | GameDownload.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GameDownload.rule) |
| 690 | NTP服务 | NTPService.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NTPService.rule) |
| 691 | HiNet | HiNet.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HiNet.rule) |
| 692 | 网易云计算 | NeteaseCloud.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NeteaseCloud.rule) |
| 693 | Microsoft Azure | Azure.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Azure.rule) |
| 694 | 易车 | Bitauto.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bitauto.rule) |
| 695 | Canonical | Canonical.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Canonical.rule) |
| 696 | Cavporn | Cavporn.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cavporn.rule) |
| 697 | Cloudcone | Cloudcone.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cloudcone.rule) |
| 698 | CosplayTele | CosplayTele.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CosplayTele.rule) |
| 699 | Ctexcel | Ctexcel.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Ctexcel.rule) |
| 700 | 滴露 | Dettol.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dettol.rule) |
| 701 | Discuz论坛 | Discuz.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Discuz.rule) |
| 702 | Drweb | Drweb.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Drweb.rule) |
| 703 | 杜蕾斯 | Durex.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Durex.rule) |
| 704 | F-droid | F-droid.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/F-droid.rule) |
| 705 | 金融时报 | FT.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FT.rule) |
| 706 | 番茄小说 | FanQienovel.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FanQienovel.rule) |
| 707 | Fandom百科 | Fandom.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Fandom.rule) |
| 708 | Fedora Linux | Fedora.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Fedora.rule) |
| 709 | Flickr相册 | Flickr.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Flickr.rule) |
| 710 | Gannett传媒 | Gannett.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gannett.rule) |
| 711 | HKT | HKT.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HKT.rule) |
| 712 | Hanime1 | Hanime1.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Hanime1.rule) |
| 713 | Hetzner云 | Hetzner.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Hetzner.rule) |
| 714 | IEEE | IEEE.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IEEE.rule) |
| 715 | Jable | Jable.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/Jable.rule) |
| 716 | Javdb | Javdb.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/Javdb.rule) |
| 717 | Kemono | Kemono.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Kemono.rule) |
| 718 | Amazon Kindle | Kindle.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Kindle.rule) |
| 719 | Koolearn | Koolearn.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Koolearn.rule) |
| 720 | Lark | Lark.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Lark.rule) |
| 721 | MGTV | MGTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MGTV.rule) |
| 722 | MapBox | MapBox.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MapBox.rule) |
| 723 | 漫威 | Marvel.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Marvel.rule) |
| 724 | 万事达卡 | Mastercard.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mastercard.rule) |
| 725 | Matrix 即时通信 | Matrix.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Matrix.rule) |
| 726 | Metart | Metart.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Metart.rule) |
| 727 | Nexon网游 | Nexon.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nexon.rule) |
| 728 | QQ | QQ.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QQ.rule) |
| 729 | QQ音乐 | QQMusic.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QQMusic.rule) |
| 730 | Quark | Quark.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/Quark.rule) |
| 731 | Quora | Quora.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/Quora.rule) |
| 732 | Qwant搜索 | Qwant.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/Qwant.rule) |
| 733 | 利洁时 | RB.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RB.rule) |
| 734 | RedHat | RedHat.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RedHat.rule) |
| 735 | Redtube | Redtube.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Redtube.rule) |
| 736 | Rouman5 | Rouman5.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Rouman5.rule) |
| 737 | 西山居 | Seasun.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Seasun.rule) |
| 738 | Secom | Secom.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Secom.rule) |
| 739 | 搜狗 | Sogou.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sogou.rule) |
| 740 | 搜狐视频 | SohuVideo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SohuVideo.rule) |
| 741 | Soul | Soul.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Soul.rule) |
| 742 | Sumkoo | Sumkoo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sumkoo.rule) |
| 743 | Telekom | Telekom.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Telekom.rule) |
| 744 | Termux终端 | Termux.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Termux.rule) |
| 745 | IDM下载器 | Tonec.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Tonec.rule) |
| 746 | TouTiao | TouTiao.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TouTiao.rule) |
| 747 | UU游戏语音 | UUChat.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UUChat.rule) |
| 748 | Unbreak | Unbreak.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/Unbreak.rule) |
| 749 | Upai | Upai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/Upai.rule) |
| 750 | Veet脱毛 | Veet.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Veet.rule) |
| 751 | Volvo | Volvo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Volvo.rule) |
| 752 | WPS Office | WPS.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WPS.rule) |
| 753 | Walmart | Walmart.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Walmart.rule) |
| 754 | Wantmedia | Wantmedia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wantmedia.rule) |
| 755 | Webex | Webex.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Webex.rule) |
| 756 | Woolite洗涤 | Woolite.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Woolite.rule) |
| 757 | XNXX | XNXX.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XNXX.rule) |
| 758 | Yahoo | Yahoo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/Yahoo.rule) |
| 759 | Ynet | Ynet.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/Ynet.rule) |
| 760 | Youquan | Youquan.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/Youquan.rule) |
| 761 | Z-Library | Z-library.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Z-library.rule) |
| 762 | Zoom 视频会议 | Zoom.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zoom.rule) |
| 763 | Grok AI | Grok.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Grok.rule) |
| 764 | 1Password密码管理 | 1Password.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part1/1Password.rule) |
| 765 | 800best电商 | 800Best.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part8/800Best.rule) |
| 766 | AAMGame游戏平台 | AAMGame.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AAMGame.rule) |
| 767 | 动漫游戏 | ACG.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ACG.rule) |
| 768 | 美联社 | AP.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AP.rule) |
| 769 | 华硕 | ASUS.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ASUS.rule) |
| 770 | AT&T | ATT.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ATT.rule) |
| 771 | Amazon Web Services | AWS.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AWS.rule) |
| 772 | AdGuard 广告拦截与隐私保护 | AdGuard.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AdGuard.rule) |
| 773 | 小米电视广告 | AdvertisingMiTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AdvertisingMiTV.rule) |
| 774 | Airbnb | Airbnb.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Airbnb.rule) |
| 775 | Akiko服装 | Akiko.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Akiko.rule) |
| 776 | 阿里游戏 | AliGames.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AliGames.rule) |
| 777 | 阿里云 | Aliyun.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Aliyun.rule) |
| 778 | 阿里云盘 | AliyunDrive.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AliyunDrive.rule) |
| 779 | Alphabet 集团 | Alphabet.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Alphabet.rule) |
| 780 | Android 应用下载 | AndroidDownload.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AndroidDownload.rule) |
| 781 | Anexia云 | Anexia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Anexia.rule) |
| 782 | Anker | Anker.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Anker.rule) |
| 783 | Anna's Archive电子书检索 | AnnasArchive.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AnnasArchive.rule) |
| 784 | 杀毒与安全软件 | Antivirus.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Antivirus.rule) |
| 785 | ApiPost | ApiPost.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ApiPost.rule) |
| 786 | Apple CDN | AppleCDN.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleCDN.rule) |
| 787 | Apple 直连 | AppleDirect.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleDirect.rule) |
| 788 | Apple 智能服务 | AppleIntelligence.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleIntelligence.rule) |
| 789 | Apple证书 | ApplePKI.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ApplePKI.rule) |
| 790 | Apple 播客 | ApplePodcasts.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ApplePodcasts.rule) |
| 791 | Apple 更新服务 | AppleUpdate.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleUpdate.rule) |
| 792 | Arch Linux | ArchLinux.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ArchLinux.rule) |
| 793 | AO3同人作品存档 | ArchiveOfOurOwn.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ArchiveOfOurOwn.rule) |
| 794 | Archive.today网页快照 | ArchiveToday.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ArchiveToday.rule) |
| 795 | ArtStation | ArtStation.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ArtStation.rule) |
| 796 | Asobo游戏工作室 | Asobo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Asobo.rule) |
| 797 | Autodesk 欧特克 | Autodesk.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Autodesk.rule) |
| 798 | Aviasales机票 | Aviasales.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Aviasales.rule) |
| 799 | 北京青年报 | BJYouth.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BJYouth.rule) |
| 800 | Bandcamp音乐 | Bandcamp.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bandcamp.rule) |
| 801 | Bangumi番组 | Bangumi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bangumi.rule) |
| 802 | 巴伦周刊 | Barrons.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Barrons.rule) |
| 803 | Beget托管 | Beget.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Beget.rule) |
| 804 | 北森 | Beisen.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Beisen.rule) |
| 805 | 百视通 | BestTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BestTV.rule) |
| 806 | Bethesda游戏 | Bethesda.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bethesda.rule) |
| 807 | BetterExplained数学编程 | BetterExplained.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BetterExplained.rule) |
| 808 | B站游戏平台 | BiliBiliGame.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BiliBiliGame.rule) |
| 809 | Bisq交易所 | BitSquare.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BitSquare.rule) |
| 810 | Bitwarden 密码管理 | Bitwarden.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bitwarden.rule) |
| 811 | Blender三维 | Blender.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Blender.rule) |
| 812 | Blogger / Blogspot | Blogspot.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Blogspot.rule) |
| 813 | 蔚蓝档案 | BlueArchive.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BlueArchive.rule) |
| 814 | 深蓝互动游戏 | BluepochGames.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BluepochGames.rule) |
| 815 | Blurams 智能安防 | Blurams.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Blurams.rule) |
| 816 | Bohemia游戏 | Bohemia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bohemia.rule) |
| 817 | Booking预订 | Booking.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Booking.rule) |
| 818 | 博客来 | Books.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Books.rule) |
| 819 | Brave 浏览器 | Brave.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Brave.rule) |
| 820 | 普利司通轮胎 | Bridgestone.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bridgestone.rule) |
| 821 | Brilliant 在线学习 | Brilliant.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Brilliant.rule) |
| 822 | 不背单词 | BuBeiDanCi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BuBeiDanCi.rule) |
| 823 | Bushiroad娱乐 | Bushiroad.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bushiroad.rule) |
| 824 | Buy Me a Coffee | BuyMeACoffee.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BuyMeACoffee.rule) |
| 825 | Bybit交易所 | Bybit.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bybit.rule) |
| 826 | 字节跳动国际 AI | ByteDanceAI.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/ByteDanceAI.rule) |
| 827 | CDEK快递 | CDEK.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CDEK.rule) |
| 828 | CDN77 | CDN77.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CDN77.rule) |
| 829 | CNB代码托管 | CNB.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CNB.rule) |
| 830 | C-SPAN国会 | CSPAN.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CSPAN.rule) |
| 831 | 天翼云 | CTYun.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CTYun.rule) |
| 832 | 香港中文大学 | CUHK.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CUHK.rule) |
| 833 | Calgon Carbon | CalgonCarbon.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CalgonCarbon.rule) |
| 834 | Canva 在线设计 | Canva.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Canva.rule) |
| 835 | 资本在线 | CapitalOnline.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CapitalOnline.rule) |
| 836 | Casimages图片托管 | CasImages.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CasImages.rule) |
| 837 | Certinomis证书 | Certinomis.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Certinomis.rule) |
| 838 | Certum证书 | Certum.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Certum.rule) |
| 839 | 畅游 | ChangYou.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChangYou.rule) |
| 840 | Chegg学习平台 | Chegg.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Chegg.rule) |
| 841 | 中国广电 | ChinaBroadnet.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaBroadnet.rule) |
| 842 | 中国游戏 | ChinaGame.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaGame.rule) |
| 843 | IPTV中国大陆地区 | ChinaIPTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaIPTV.rule) |
| 844 | 中国邮政 | ChinaPost.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaPost.rule) |
| 845 | 中国搜索 | ChinaSo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaSo.rule) |
| 846 | 站长之家 | Chinaz.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Chinaz.rule) |
| 847 | 中国科学院文献情报中心 | ChineseAcademyOfSciences.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChineseAcademyOfSciences.rule) |
| 848 | 香港城市大学 | CityUHK.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CityUHK.rule) |
| 849 | 科睿唯安 | Clarivate.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Clarivate.rule) |
| 850 | Clearasil护肤 | Clearasil.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Clearasil.rule) |
| 851 | 格式转换 | CloudConvert.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CloudConvert.rule) |
| 852 | ClouDNS | CloudNS.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CloudNS.rule) |
| 853 | Cloudflare IPFS | CloudflareIPFS.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CloudflareIPFS.rule) |
| 854 | Cloudinary图片管理 | Cloudinary.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cloudinary.rule) |
| 855 | 博客园 | CnBlogs.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CnBlogs.rule) |
| 856 | Code.org编程教育 | Code.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Code.rule) |
| 857 | Codeberg 代码托管 | Codeberg.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Codeberg.rule) |
| 858 | Codecademy编程学习 | Codecademy.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Codecademy.rule) |
| 859 | Codeforces 编程竞赛 | Codeforces.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Codeforces.rule) |
| 860 | Coding.net代码托管 | Coding.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Coding.rule) |
| 861 | Coinone交易所 | Coinone.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Coinone.rule) |
| 862 | 彩云天气 | ColorfulClouds.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ColorfulClouds.rule) |
| 863 | 通信服务 | Communication.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Communication.rule) |
| 864 | Comss资讯 | ComssOne.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ComssOne.rule) |
| 865 | 网络连通检测 | ConnectivityCheck.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ConnectivityCheck.rule) |
| 866 | 容器与云原生 | Container.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Container.rule) |
| 867 | 拷贝漫画 | CopyManga.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CopyManga.rule) |
| 868 | Corel软件 | Corel.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Corel.rule) |
| 869 | 好市多/开市客 | Costco.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Costco.rule) |
| 870 | Coupang电商 | Coupang.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Coupang.rule) |
| 871 | Coursera 在线课程 | Coursera.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Coursera.rule) |
| 872 | CowLevel游戏社区 | CowLevel.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CowLevel.rule) |
| 873 | 奶牛快传 | CowTransfer.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CowTransfer.rule) |
| 874 | CurseForge游戏模组 | CurseForge.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CurseForge.rule) |
| 875 | Cygames游戏 | Cygames.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cygames.rule) |
| 876 | 动态域名解析 | DDNS.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DDNS.rule) |
| 877 | 大疆 | DJI.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DJI.rule) |
| 878 | DMIT云服务器 | DMIT.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DMIT.rule) |
| 879 | DNS | DNS.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DNS.rule) |
| 880 | DNSPod | DNSPod.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DNSPod.rule) |
| 881 | Dart编程语言 | Dart.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dart.rule) |
| 882 | Debian | Debian.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Debian.rule) |
| 883 | 德邦快递 | Deppon.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Deppon.rule) |
| 884 | Deribit期权 | Deribit.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Deribit.rule) |
| 885 | 开发者 | Developer.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Developer.rule) |
| 886 | DeviantArt | DeviantArt.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DeviantArt.rule) |
| 887 | 得物 | Dewu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dewu.rule) |
| 888 | 丁丁地图 | DingDaTech.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DingDaTech.rule) |
| 889 | 叮咚买菜 | DingDong.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DingDong.rule) |
| 890 | 直连 | Direct.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Direct.rule) |
| 891 | Discourse论坛平台 | Discourse.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Discourse.rule) |
| 892 | 加密 DNS | DoH.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DoH.rule) |
| 893 | 懂车帝 | DongCheDi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DongCheDi.rule) |
| 894 | 道琼斯 | DowJones.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DowJones.rule) |
| 895 | 下载 | Download.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Download.rule) |
| 896 | Dribbble设计 | Dribbble.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dribbble.rule) |
| 897 | 堆糖图片 | DuiTang.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DuiTang.rule) |
| 898 | 虎牙斗鱼CDN | DuyaoSS.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DuyaoSS.rule) |
| 899 | Dwion CDN | Dwion.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dwion.rule) |
| 900 | 电子商务 | ECommerce.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/ECommerce.rule) |
| 901 | ESET杀毒 | ESET.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/ESET.rule) |
| 902 | Ebuyer电子 | Ebuyer.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Ebuyer.rule) |
| 903 | 经济学人 | Economist.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Economist.rule) |
| 904 | 香港教育大学 | EduHK.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/EduHK.rule) |
| 905 | Egghead编程教程 | Egghead.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Egghead.rule) |
| 906 | Elsevier学术 | Elsevier.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Elsevier.rule) |
| 907 | Embark游戏工作室 | Embark.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Embark.rule) |
| 908 | Eneba游戏交易 | Eneba.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Eneba.rule) |
| 909 | 美赞臣 | Enfa.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Enfa.rule) |
| 910 | Envato创意 | Envato.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Envato.rule) |
| 911 | Epic隐私浏览器 | EpicBrowser.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/EpicBrowser.rule) |
| 912 | 逃离塔科夫 | EscapeFromTarkov.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/EscapeFromTarkov.rule) |
| 913 | 光大集团 | Everbright.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Everbright.rule) |
| 914 | 印象笔记 | Evernote.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Evernote.rule) |
| 915 | FACEIT电竞平台 | FACEIT.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FACEIT.rule) |
| 916 | 菜鸟丰巢 | FCBox.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FCBox.rule) |
| 917 | FIBank银行 | FIBank.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FIBank.rule) |
| 918 | 泛宅 | FZDM.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FZDM.rule) |
| 919 | 全家便利店 | FamilyMart.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FamilyMart.rule) |
| 920 | Farfetch奢侈品 | Farfetch.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Farfetch.rule) |
| 921 | FastStone看图 | FastStone.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FastStone.rule) |
| 922 | Fastlane自动化发布 | Fastlane.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Fastlane.rule) |
| 923 | Fastly CDN | Fastly.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Fastly.rule) |
| 924 | Feedly阅读器 | Feedly.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Feedly.rule) |
| 925 | 飞书 字节跳动企业协作办公平台 | Feishu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Feishu.rule) |
| 926 | 风行视频 | FengXing.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FengXing.rule) |
| 927 | Finish亮碟 | Finish.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Finish.rule) |
| 928 | FlowUs协作 | FlowUs.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FlowUs.rule) |
| 929 | Flowwow鲜花 | Flowwow.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Flowwow.rule) |
| 930 | Flutter跨平台框架 | Flutter.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Flutter.rule) |
| 931 | FontAwesome图标 | FontAwesome.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FontAwesome.rule) |
| 932 | FontExplorer字体 | FontExplorer.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FontExplorer.rule) |
| 933 | FontShop字体 | FontShop.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FontShop.rule) |
| 934 | Fonts.com字体 | Fonts.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Fonts.rule) |
| 935 | FontsInUse | FontsInUse.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FontsInUse.rule) |
| 936 | 福布斯 | Forbes.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Forbes.rule) |
| 937 | Forza赛车游戏 | Forza.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Forza.rule) |
| 938 | Framer设计 | Framer.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Framer.rule) |
| 939 | Freenode IRC网络 | Freenode.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Freenode.rule) |
| 940 | FunPay游戏交易 | FunPay.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FunPay.rule) |
| 941 | GGsel游戏账号 | GGSel.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GGSel.rule) |
| 942 | GMO互联网 | GMOInternet.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GMOInternet.rule) |
| 943 | Gaijin游戏 | Gaijin.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gaijin.rule) |
| 944 | 游民星空 | GamerSky.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GamerSky.rule) |
| 945 | Gamesplanet游戏销售 | Gamesplanet.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gamesplanet.rule) |
| 946 | Gandi域名 | Gandi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gandi.rule) |
| 947 | Gate.io交易所 | GateIO.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GateIO.rule) |
| 948 | 极验验证 | GeeTest.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GeeTest.rule) |
| 949 | 个推 | Getui.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Getui.rule) |
| 950 | Gismeteo天气 | Gismeteo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gismeteo.rule) |
| 951 | 全球AI | GlobalAI.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GlobalAI.rule) |
| 952 | 全球CDN服务 | GlobalCDN.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GlobalCDN.rule) |
| 953 | 全球云计算 | GlobalCloud.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GlobalCloud.rule) |
| 954 | 全球游戏 | GlobalGame.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GlobalGame.rule) |
| 955 | IPTV全球 | GlobalIPTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GlobalIPTV.rule) |
| 956 | 全球网盘服务 | GlobalNetDisk.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GlobalNetDisk.rule) |
| 957 | Globo传媒 | Globo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Globo.rule) |
| 958 | Glyphs字体 | Glyphs.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Glyphs.rule) |
| 959 | GoDaddy域名 | GoDaddy.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GoDaddy.rule) |
| 960 | Go编程语言 | Golang.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Golang.rule) |
| 961 | Goodreads | Goodreads.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Goodreads.rule) |
| 962 | Google DeepMind | GoogleDeepMind.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GoogleDeepMind.rule) |
| 963 | Google Play 商店 | GooglePlay.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GooglePlay.rule) |
| 964 | Google 域名注册服务 | GoogleRegistry.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GoogleRegistry.rule) |
| 965 | Gracg插画 | Gracg.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gracg.rule) |
| 966 | GrapheneOS | GrapheneOS.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GrapheneOS.rule) |
| 967 | 果壳 | Guokr.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Guokr.rule) |
| 968 | hCaptcha验证 | HCaptcha.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HCaptcha.rule) |
| 969 | 香港浸会大学 | HKBU.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HKBU.rule) |
| 970 | 香港经济日报 | HKETGroup.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HKETGroup.rule) |
| 971 | 香港大学 | HKU.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HKU.rule) |
| 972 | 香港科技大学 | HKUST.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HKUST.rule) |
| 973 | H&M | HM.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HM.rule) |
| 974 | 汇丰银行 | HSBC.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HSBC.rule) |
| 975 | 海尔 | Haier.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Haier.rule) |
| 976 | 海南航空 | HainanAirlines.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HainanAirlines.rule) |
| 977 | Haskell编程语言 | Haskell.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Haskell.rule) |
| 978 | 英雄互娱 | HeroGame.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HeroGame.rule) |
| 979 | 海康威视 | Hikvision.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Hikvision.rule) |
| 980 | Home Depot | HomeDepot.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HomeDepot.rule) |
| 981 | Homebrew包管理器 | Homebrew.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Homebrew.rule) |
| 982 | 香港邮政证书 | HongKongPost.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HongKongPost.rule) |
| 983 | 沪江教育 | HuJiang.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HuJiang.rule) |
| 984 | 湖畔直播 | HuPun.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HuPun.rule) |
| 985 | Humble Bundle | HumbleBundle.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HumbleBundle.rule) |
| 986 | Hurricane Electric | HurricaneElectric.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HurricaneElectric.rule) |
| 987 | 盈透证券 | IBKR.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IBKR.rule) |
| 988 | 香港有线电视 | ICable.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ICable.rule) |
| 989 | IDG集团 | IDG.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IDG.rule) |
| 990 | iFAST金融 | IFast.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IFast.rule) |
| 991 | 洪恩教育 | IHuman.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IHuman.rule) |
| 992 | IINA播放器 | IINA.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IINA.rule) |
| 993 | IPFS 分布式存储 | IPFS.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IPFS.rule) |
| 994 | 数美安全 | IShuMei.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IShuMei.rule) |
| 995 | TrueNAS存储 | IXsystems.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IXsystems.rule) |
| 996 | ImageBam图片 | ImageBam.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ImageBam.rule) |
| 997 | ImageCurl图片 | ImageCurl.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ImageCurl.rule) |
| 998 | ImageShack图片 | ImageShack.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ImageShack.rule) |
| 999 | ImageTwist图片 | ImageTwist.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ImageTwist.rule) |
| 1000 | ImgBB图片 | ImgBB.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ImgBB.rule) |
| 1001 | Imgix图片CDN | Imgix.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/Imgix.rule) |
| 1002 | 帝国理工 | ImperialCollege.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ImperialCollege.rule) |
| 1003 | InShot编辑 | InShot.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/InShot.rule) |
| 1004 | Inoreader阅读器 | InoReader.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/InoReader.rule) |
| 1005 | Insider商业 | Insider.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/Insider.rule) |
| 1006 | 合合信息 | IntSig.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IntSig.rule) |
| 1007 | Intuit财务 | Intuit.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/Intuit.rule) |
| 1008 | itch.io独立游戏 | ItchIo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ItchIo.rule) |
| 1009 | 嘉立创 | JLC.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JLC.rule) |
| 1010 | 极兔速递 | JTExpress.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JTExpress.rule) |
| 1011 | 基本操作 | JiBenCaoZuo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JiBenCaoZuo.rule) |
| 1012 | 极光推送 | JiGuang.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JiGuang.rule) |
| 1013 | 界面新闻 | JieMian.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JieMian.rule) |
| 1014 | 积蓄工房 | JiyuKobo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JiyuKobo.rule) |
| 1015 | Johren游戏平台 | Johren.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/Johren.rule) |
| 1016 | 聚水潭ERP | JuShuiTan.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JuShuiTan.rule) |
| 1017 | Kaggle 数据科学 | Kaggle.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Kaggle.rule) |
| 1018 | 科创 | KeChuang.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KeChuang.rule) |
| 1019 | Keybase加密 | Keybase.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Keybase.rule) |
| 1020 | 可汗学院 | KhanAcademy.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KhanAcademy.rule) |
| 1021 | Kick直播 | Kick.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Kick.rule) |
| 1022 | Konami科乐美 | Konami.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Konami.rule) |
| 1023 | Kraken交易所 | Kraken.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Kraken.rule) |
| 1024 | KuCoin交易所 | KuCoin.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KuCoin.rule) |
| 1025 | Kubernetes | Kubernetes.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Kubernetes.rule) |
| 1026 | 库洛游戏 | KuroGames.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KuroGames.rule) |
| 1027 | 共同通讯社 | KyodoNews.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KyodoNews.rule) |
| 1028 | 本地局域网地址 | Lan.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Lan.rule) |
| 1029 | 蓝奏云 | LanZou.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LanZou.rule) |
| 1030 | Laracasts教程 | Laracasts.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Laracasts.rule) |
| 1031 | Launchpad代码托管 | Launchpad.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Launchpad.rule) |
| 1032 | Let's Encrypt SSL证书 | LetsEncrypt.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LetsEncrypt.rule) |
| 1033 | 荔枝FM | LiZhi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LiZhi.rule) |
| 1034 | 链家 | Lianjia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Lianjia.rule) |
| 1035 | Library Genesis | LibGen.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LibGen.rule) |
| 1036 | Liberapay赞助 | Liberapay.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Liberapay.rule) |
| 1037 | 猎聘 | LiePin.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LiePin.rule) |
| 1038 | Lighter DeFi | Lighter.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Lighter.rule) |
| 1039 | Likee短视频 | Likee.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Likee.rule) |
| 1040 | 乐言科技 | LinakeSi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LinakeSi.rule) |
| 1041 | Linotype字体 | Linotype.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Linotype.rule) |
| 1042 | Linux技术社区 | LinuxDo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LinuxDo.rule) |
| 1043 | LocalBitcoins | LocalBitcoins.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LocalBitcoins.rule) |
| 1044 | 长桥证券 | LongBridge.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LongBridge.rule) |
| 1045 | 路易威登 | LouisVuitton.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LouisVuitton.rule) |
| 1046 | Lowiro Arcaea | Lowiro.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Lowiro.rule) |
| 1047 | 瑞幸咖啡 | LuckinCoffee.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LuckinCoffee.rule) |
| 1048 | Lumion渲染 | Lumion.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Lumion.rule) |
| 1049 | 来苏尔 | Lysol.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Lysol.rule) |
| 1050 | MDN Web文档 | MDN.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MDN.rule) |
| 1051 | 麻省理工 | MIT.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MIT.rule) |
| 1052 | 无印良品 | MUJI.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MUJI.rule) |
| 1053 | M.Video电子 | MVideo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MVideo.rule) |
| 1054 | MXRoute邮件 | MXRoute.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MXRoute.rule) |
| 1055 | MZed影视教育 | MZed.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MZed.rule) |
| 1056 | 马蜂窝 | MaFengWo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MaFengWo.rule) |
| 1057 | Madshi渲染 | Madshi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Madshi.rule) |
| 1058 | Magnit零售 | Magnit.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Magnit.rule) |
| 1059 | mail.com邮件 | MailCom.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MailCom.rule) |
| 1060 | 每日新闻 | Mainichi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mainichi.rule) |
| 1061 | MasterClass | MasterClass.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MasterClass.rule) |
| 1062 | 美赞臣营养 | MeadJohnson.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MeadJohnson.rule) |
| 1063 | Medium写作平台 | Medium.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Medium.rule) |
| 1064 | MetaBrainz数据 | MetaBrainz.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MetaBrainz.rule) |
| 1065 | Metacritic | Metacritic.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Metacritic.rule) |
| 1066 | Microsoft 开发服务 | MicrosoftDev.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MicrosoftDev.rule) |
| 1067 | 微软证书 | MicrosoftPKI.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MicrosoftPKI.rule) |
| 1068 | Microsoft 代理 | MicrosoftProxy.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MicrosoftProxy.rule) |
| 1069 | 美的 | Midea.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Midea.rule) |
| 1070 | MikroTik路由 | MikroTik.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MikroTik.rule) |
| 1071 | MINI汽车 | Mini.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mini.rule) |
| 1072 | 名创优品 | Miniso.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Miniso.rule) |
| 1073 | Misskey社交 | Misskey.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Misskey.rule) |
| 1074 | Mocha.js测试框架 | Mocha.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mocha.rule) |
| 1075 | Modrinth模组 | Modrinth.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Modrinth.rule) |
| 1076 | Mojang游戏 | Mojang.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mojang.rule) |
| 1077 | 墨迹天气 | Moji.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Moji.rule) |
| 1078 | MongoDB | MongoDB.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MongoDB.rule) |
| 1079 | Monotype字体 | Monotype.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Monotype.rule) |
| 1080 | Moonvy视频 | Moonvy.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Moonvy.rule) |
| 1081 | 森泽字体 | Morisawa.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Morisawa.rule) |
| 1082 | Mortein杀虫 | Mortein.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mortein.rule) |
| 1083 | 摩托罗拉 | Motorola.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Motorola.rule) |
| 1084 | Mucinex感冒药 | Mucinex.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mucinex.rule) |
| 1085 | Muse AI | MuseAI.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MuseAI.rule) |
| 1086 | Musixmatch歌词 | Musixmatch.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Musixmatch.rule) |
| 1087 | MyFonts字体 | MyFonts.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MyFonts.rule) |
| 1088 | MyRadio电台 | MyRadio.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MyRadio.rule) |
| 1089 | N26银行 | N26.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/N26.rule) |
| 1090 | NBC环球 | NBCUniversal.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NBCUniversal.rule) |
| 1091 | 日本放送协会 | NHK.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NHK.rule) |
| 1092 | RU域名注册 | NICru.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NICru.rule) |
| 1093 | NPM 包管理 | NPM.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NPM.rule) |
| 1094 | 云鲸扫地机 | Narwal.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Narwal.rule) |
| 1095 | Neowin科技 | Neowin.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Neowin.rule) |
| 1096 | NetCup托管 | NetCup.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NetCup.rule) |
| 1097 | Netlify网站托管 | Netlify.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Netlify.rule) |
| 1098 | 新蛋 | Newegg.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Newegg.rule) |
| 1099 | 新闻集团 | NewsCorp.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NewsCorp.rule) |
| 1100 | Nexo借贷 | Nexo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nexo.rule) |
| 1101 | Nginx | Nginx.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nginx.rule) |
| 1102 | No-IP 动态 DNS | NoIP.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NoIP.rule) |
| 1103 | NodeSeek VPS社区 | NodeSeek.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NodeSeek.rule) |
| 1104 | Nordstrom | Nordstrom.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nordstrom.rule) |
| 1105 | 网络小说 | Novel.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Novel.rule) |
| 1106 | 牛客网 | NowCoder.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NowCoder.rule) |
| 1107 | Now TV | NowTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NowTV.rule) |
| 1108 | Nurofen布洛芬 | Nurofen.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nurofen.rule) |
| 1109 | OKA Apps | OKAApps.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OKAApps.rule) |
| 1110 | 开源中国 | OSChina.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OSChina.rule) |
| 1111 | OTP银行 | OTPBank.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OTPBank.rule) |
| 1112 | 牛津大学出版 | OUP.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OUP.rule) |
| 1113 | Oculus VR | Oculus.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Oculus.rule) |
| 1114 | 即刻 | OkJike.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OkJike.rule) |
| 1115 | OneKey钱包 | OneKey.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OneKey.rule) |
| 1116 | Open Collective | OpenCollective.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OpenCollective.rule) |
| 1117 | OpenJS基金会 | OpenJSFoundation.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OpenJSFoundation.rule) |
| 1118 | 开源分析 | OpenSourceInsights.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OpenSourceInsights.rule) |
| 1119 | OpenSpeedTest | OpenSpeedTest.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OpenSpeedTest.rule) |
| 1120 | OpenStreetMap | OpenStreetMap.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OpenStreetMap.rule) |
| 1121 | OpenWeather | OpenWeather.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OpenWeather.rule) |
| 1122 | OpenWrt | OpenWrt.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OpenWrt.rule) |
| 1123 | Organic Maps | OrganicMaps.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OrganicMaps.rule) |
| 1124 | osu!音游 | Osu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Osu.rule) |
| 1125 | Ozon电商 | Ozon.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Ozon.rule) |
| 1126 | PChome Online 網路家庭 | PChomeTW.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PChomeTW.rule) |
| 1127 | PStorage云存储 | PStorage.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PStorage.rule) |
| 1128 | PUBG绝地求生 | PUBG.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PUBG.rule) |
| 1129 | PageCDN | PageCDN.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PageCDN.rule) |
| 1130 | 密码管理 | PasswordManager.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PasswordManager.rule) |
| 1131 | Pastebin文本分享 | Pastebin.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pastebin.rule) |
| 1132 | Pawchive图片 | Pawchive.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pawchive.rule) |
| 1133 | 培生教育 | Pearson.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pearson.rule) |
| 1134 | peppy音游 | Peppy.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Peppy.rule) |
| 1135 | Perl编程语言 | Perl.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Perl.rule) |
| 1136 | 蒲公英内测 | Pgyer.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pgyer.rule) |
| 1137 | 凤凰网 | Phoenix.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Phoenix.rule) |
| 1138 | PixHost图片 | PixHost.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PixHost.rule) |
| 1139 | PlayCover游戏运行 | PlayCover.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PlayCover.rule) |
| 1140 | Plex媒体服务器 | Plex.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Plex.rule) |
| 1141 | Pluto TV | PlutoTV.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PlutoTV.rule) |
| 1142 | Pocket Casts | PocketCasts.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PocketCasts.rule) |
| 1143 | PoloCloud | PoloCloud.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PoloCloud.rule) |
| 1144 | 香港理工 | PolyU.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PolyU.rule) |
| 1145 | Google Polymer | Polymer.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Polymer.rule) |
| 1146 | Polyv视频云 | Polyv.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Polyv.rule) |
| 1147 | PostImages图片 | PostImages.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PostImages.rule) |
| 1148 | 隐私保护 | Privacy.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Privacy.rule) |
| 1149 | ProQuest学术 | ProQuest.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/ProQuest.rule) |
| 1150 | Progress软件 | Progress.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Progress.rule) |
| 1151 | 世界计划音游 | ProjectSekai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/ProjectSekai.rule) |
| 1152 | Pugpig出版 | Pugpig.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pugpig.rule) |
| 1153 | 企查查 | QCC.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QCC.rule) |
| 1154 | 威联通QNAP | QNAP.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QNAP.rule) |
| 1155 | 和风天气 | QWeather.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QWeather.rule) |
| 1156 | 奇安信 | QiAnXin.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QiAnXin.rule) |
| 1157 | 七猫小说 | QiMao.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QiMao.rule) |
| 1158 | 企查宝 | QiXin.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QiXin.rule) |
| 1159 | 蜻蜓 FM | QingTingFM.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QingTingFM.rule) |
| 1160 | Qt跨平台框架 | Qt.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/Qt.rule) |
| 1161 | Quantil CDN | Quantil.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/Quantil.rule) |
| 1162 | REA房产 | REAGroup.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/REAGroup.rule) |
| 1163 | REG.RU域名 | REGru.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/REGru.rule) |
| 1164 | RSSHub聚合工具 | RSSHub.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RSSHub.rule) |
| 1165 | Radiko日本电台 | Radiko.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Radiko.rule) |
| 1166 | Raiffeisen银行 | RaiffeisenBank.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RaiffeisenBank.rule) |
| 1167 | Read the Docs 文档服务 | ReadTheDocs.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/ReadTheDocs.rule) |
| 1168 | RealType字体 | RealType.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RealType.rule) |
| 1169 | Redis | Redis.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Redis.rule) |
| 1170 | RedotPay支付 | RedotPay.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RedotPay.rule) |
| 1171 | 远程控制 | RemoteControl.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RemoteControl.rule) |
| 1172 | 人人网 | Renren.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Renren.rule) |
| 1173 | 路透社 | Reuters.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Reuters.rule) |
| 1174 | Roku流媒体 | Roku.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Roku.rule) |
| 1175 | Ruby编程语言 | Ruby.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Ruby.rule) |
| 1176 | Ruby China社区 | RubyChina.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RubyChina.rule) |
| 1177 | Rumble视频 | Rumble.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Rumble.rule) |
| 1178 | Rust 语言生态 | Rust.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Rust.rule) |
| 1179 | 露天拍卖 | Ruten.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Ruten.rule) |
| 1180 | SB DNS服务 | SB.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SB.rule) |
| 1181 | Web of Science | SCI.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SCI.rule) |
| 1182 | 南华早报 | SCMP.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SCMP.rule) |
| 1183 | 教师平台 | SMTiaoJiaoShi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SMTiaoJiaoShi.rule) |
| 1184 | SNK游戏 | SNK.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SNK.rule) |
| 1185 | SNode智能家居 | SNodeHome.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SNodeHome.rule) |
| 1186 | SSL.com证书 | SSLCom.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SSLCom.rule) |
| 1187 | 申通快递 | STOExpress.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/STOExpress.rule) |
| 1188 | SVP视频增强 | SVP.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SVP.rule) |
| 1189 | SafePal钱包 | SafePal.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SafePal.rule) |
| 1190 | 产经新闻 | Sankei.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sankei.rule) |
| 1191 | Scala编程语言 | Scala.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Scala.rule) |
| 1192 | 同学派 | Schoopia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Schoopia.rule) |
| 1193 | 嘉信理财 | Schwab.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Schwab.rule) |
| 1194 | Sci-Hub学术 | SciHub.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SciHub.rule) |
| 1195 | ScienceDirect 科学文献 | ScienceDirect.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/ScienceDirect.rule) |
| 1196 | 思否开发者社区 | SegmentFault.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SegmentFault.rule) |
| 1197 | Selectel云 | Selectel.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Selectel.rule) |
| 1198 | Sentry 错误监控 | Sentry.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sentry.rule) |
| 1199 | ServicePipe | ServicePipe.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/ServicePipe.rule) |
| 1200 | 扇贝 | Shanbay.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Shanbay.rule) |
| 1201 | Showtime流媒体 | Showtime.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Showtime.rule) |
| 1202 | Signal | Signal.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Signal.rule) |
| 1203 | 星岛日报 | SingTaoNews.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SingTaoNews.rule) |
| 1204 | SitePoint | SitePoint.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SitePoint.rule) |
| 1205 | Skillshare | Skillshare.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Skillshare.rule) |
| 1206 | Sky | Sky.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sky.rule) |
| 1207 | 全球社交媒体 | SocialMediaGlobal.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SocialMediaGlobal.rule) |
| 1208 | 软银 | SoftBank.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SoftBank.rule) |
| 1209 | SourceHut代码托管 | SourceHut.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SourceHut.rule) |
| 1210 | SpaceMail邮件 | SpaceMail.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SpaceMail.rule) |
| 1211 | SpaceX | SpaceX.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SpaceX.rule) |
| 1212 | Spaceship域名 | Spaceship.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Spaceship.rule) |
| 1213 | Spiceworks社区 | Spiceworks.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Spiceworks.rule) |
| 1214 | Springer学术 | Springer.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Springer.rule) |
| 1215 | Square支付 | SquareUp.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SquareUp.rule) |
| 1216 | StackPath CDN | StackPath.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/StackPath.rule) |
| 1217 | Stage1st论坛 | Stage1st.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Stage1st.rule) |
| 1218 | 渣打银行 | StandardChartered.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/StandardChartered.rule) |
| 1219 | Star+流媒体 | StarPlus.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/StarPlus.rule) |
| 1220 | StarWorld游戏平台 | StarWorld.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/StarWorld.rule) |
| 1221 | Starfield SSL | StarfieldTech.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/StarfieldTech.rule) |
| 1222 | Startpage搜索 | Startpage.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Startpage.rule) |
| 1223 | Staticfile前端CDN | StaticFile.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/StaticFile.rule) |
| 1224 | SteamUnlocked游戏资源 | SteamUnlocked.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SteamUnlocked.rule) |
| 1225 | Steemit | Steemit.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Steemit.rule) |
| 1226 | StraitsX支付 | StraitsX.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/StraitsX.rule) |
| 1227 | Streamable视频 | Streamable.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Streamable.rule) |
| 1228 | Strepsils润喉 | Strepsils.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Strepsils.rule) |
| 1229 | 駿河屋 | SurugaYa.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SurugaYa.rule) |
| 1230 | Swift | Swift.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Swift.rule) |
| 1231 | SwissSign证书 | SwissSign.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SwissSign.rule) |
| 1232 | 赛门铁克证书 | SymantecPKI.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SymantecPKI.rule) |
| 1233 | 电玩巴士 | TGBus.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TGBus.rule) |
| 1234 | 钛媒体 | TMTPost.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TMTPost.rule) |
| 1235 | TVDB 影视数据库 | TVDB.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TVDB.rule) |
| 1236 | TWCA证书 | TWCA.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TWCA.rule) |
| 1237 | Tailscale 组网 | Tailscale.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Tailscale.rule) |
| 1238 | Take-Two Interactive | TakeTwo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TakeTwo.rule) |
| 1239 | 淘米 | Taomee.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Taomee.rule) |
| 1240 | Target零售 | Target.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Target.rule) |
| 1241 | Taylor&Francis | TaylorFrancis.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TaylorFrancis.rule) |
| 1242 | TeX排版 | TeX.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TeX.rule) |
| 1243 | TeamSpeak语音通讯 | TeamSpeak.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TeamSpeak.rule) |
| 1244 | TechTimes | TechTimes.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TechTimes.rule) |
| 1245 | Technogym健身 | Technogym.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Technogym.rule) |
| 1246 | 临时邮箱 | TempMail.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TempMail.rule) |
| 1247 | 腾讯开发服务 | TencentDev.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TencentDev.rule) |
| 1248 | 腾讯音乐娱乐 | TencentTME.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TencentTME.rule) |
| 1249 | 腾云数据 | TendCloud.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TendCloud.rule) |
| 1250 | 卫报 | TheGuardian.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TheGuardian.rule) |
| 1251 | Linux基金会 | TheLinuxFoundation.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TheLinuxFoundation.rule) |
| 1252 | 太阳报 | TheSun.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TheSun.rule) |
| 1253 | 泰晤士报 | TheTimes.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TheTimes.rule) |
| 1254 | TheType字体 | TheType.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TheType.rule) |
| 1255 | 天畅网络 | TianCity.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TianCity.rule) |
| 1256 | Tidelift赞助 | Tidelift.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Tidelift.rule) |
| 1257 | Timeweb托管 | Timeweb.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Timeweb.rule) |
| 1258 | 东京体育 | TokyoSports.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TokyoSports.rule) |
| 1259 | Tracker游戏统计 | TrackerNetwork.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TrackerNetwork.rule) |
| 1260 | Trae AI 编程 | Trae.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Trae.rule) |
| 1261 | Translatewiki | TranslateWiki.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TranslateWiki.rule) |
| 1262 | Trello 项目管理 | Trello.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Trello.rule) |
| 1263 | 天威诚信证书 | TrustAsia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TrustAsia.rule) |
| 1264 | Tubi流媒体 | Tubi.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Tubi.rule) |
| 1265 | Tuta 加密邮件 | Tutanota.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Tutanota.rule) |
| 1266 | Twilio通信 | Twilio.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Twilio.rule) |
| 1267 | TypeNetwork字体 | TypeNetwork.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TypeNetwork.rule) |
| 1268 | Adobe Fonts | Typekit.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Typekit.rule) |
| 1269 | Typography字体 | Typography.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Typography.rule) |
| 1270 | 利物浦大学 | UOLiv.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UOLiv.rule) |
| 1271 | URL 短链接 | URLShortener.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/URLShortener.rule) |
| 1272 | Uber | Uber.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/Uber.rule) |
| 1273 | 优麒麟 | UbuntuKylin.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UbuntuKylin.rule) |
| 1274 | Udemy 在线课程 | Udemy.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/Udemy.rule) |
| 1275 | 友盟+ | Umeng.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/Umeng.rule) |
| 1276 | UsersDrive文件托管 | UsersDrive.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UsersDrive.rule) |
| 1277 | V8 JavaScript引擎 | V8.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/V8.rule) |
| 1278 | VGTime游戏资讯 | VGTime.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VGTime.rule) |
| 1279 | VMware虚拟化 | VMware.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VMware.rule) |
| 1280 | VRCDN直播 | VRCDN.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VRCDN.rule) |
| 1281 | VRChat社交 | VRChat.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VRChat.rule) |
| 1282 | Vanish衣物护理 | Vanish.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Vanish.rule) |
| 1283 | Vaptcha验证 | Vaptcha.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Vaptcha.rule) |
| 1284 | Visual Arts游戏 | VisualArts.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VisualArts.rule) |
| 1285 | Viu视频 | Viu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Viu.rule) |
| 1286 | VoIP 通信 | VoIP.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VoIP.rule) |
| 1287 | 火山引擎 | Volcengine.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Volcengine.rule) |
| 1288 | Vultr云服务器 | Vultr.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Vultr.rule) |
| 1289 | WB Games | WBGames.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WBGames.rule) |
| 1290 | WISeKey安全 | WISeKey.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WISeKey.rule) |
| 1291 | 华尔街日报 | WSJ.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WSJ.rule) |
| 1292 | Wallhaven壁纸 | Wallhaven.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wallhaven.rule) |
| 1293 | Wargaming游戏 | WarGaming.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WarGaming.rule) |
| 1294 | 华数传媒 | Wasu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wasu.rule) |
| 1295 | 华风天气 | WeatherCN.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WeatherCN.rule) |
| 1296 | 网络存档 | WebArchive.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WebArchive.rule) |
| 1297 | WebType字体 | WebType.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WebType.rule) |
| 1298 | 威锋网 | WeiPhone.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WeiPhone.rule) |
| 1299 | 文叔叔传输 | WenShuShu.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WenShuShu.rule) |
| 1300 | Whole Foods | WholeFoods.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WholeFoods.rule) |
| 1301 | Whoosh出行 | Whoosh.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Whoosh.rule) |
| 1302 | 中文百科 | WikiCN.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WikiCN.rule) |
| 1303 | Wikidot | WikiDot.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WikiDot.rule) |
| 1304 | WikiHow百科 | WikiHow.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WikiHow.rule) |
| 1305 | Wildberries | Wildberries.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wildberries.rule) |
| 1306 | Windy 天气预报与可视化平台 | Windy.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Windy.rule) |
| 1307 | Wise汇款 | Wise.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wise.rule) |
| 1308 | Wish电商 | Wish.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wish.rule) |
| 1309 | Wistia视频 | Wistia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wistia.rule) |
| 1310 | X5零售 | X5.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/X5.rule) |
| 1311 | XD设计社区 | XD.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XD.rule) |
| 1312 | XDA开发者社区 | XDA.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XDA.rule) |
| 1313 | XEdge加速 | XEdge.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XEdge.rule) |
| 1314 | xTom服务器 | XTom.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XTom.rule) |
| 1315 | 喜马拉雅 | XiMaLaYa.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiMaLaYa.rule) |
| 1316 | 小黑盒 | XiaoHeihe.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiaoHeihe.rule) |
| 1317 | 小宇宙播客 | XiaoYuZhou.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiaoYuZhou.rule) |
| 1318 | 小米 AI | XiaomiAI.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiaomiAI.rule) |
| 1319 | Y Combinator | YCombinator.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YCombinator.rule) |
| 1320 | 圆通速递 | YTOExpress.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YTOExpress.rule) |
| 1321 | YY 直播 | YY.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YY.rule) |
| 1322 | Yno同人游戏 | YnoProject.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YnoProject.rule) |
| 1323 | Yostar游戏 | YoStar.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YoStar.rule) |
| 1324 | 姚记乐元素 | Yokaverse.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/Yokaverse.rule) |
| 1325 | 读卖新闻 | Yomiuri.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/Yomiuri.rule) |
| 1326 | 雨课堂 | YuKeTang.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YuKeTang.rule) |
| 1327 | 圆贝信息 | YuanBei.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YuanBei.rule) |
| 1328 | 韵达快递 | YundaExpress.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YundaExpress.rule) |
| 1329 | 直播吧 | ZB.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZB.rule) |
| 1330 | 中兴通讯 | ZTE.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZTE.rule) |
| 1331 | 中通快递 | ZTOExpress.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZTOExpress.rule) |
| 1332 | 联合早报 | Zaobao.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zaobao.rule) |
| 1333 | Zeplin设计交付 | Zeplin.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zeplin.rule) |
| 1334 | 猪八戒 | ZhuBaJie.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZhuBaJie.rule) |
| 1335 | 自如 | Ziroom.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Ziroom.rule) |
| 1336 | Zotero 文献管理 | Zotero.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zotero.rule) |
| 1337 | Zscaler安全 | Zscaler.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zscaler.rule) |
| 1338 | 作业帮 | ZuoYeBang.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZuoYeBang.rule) |
| 1339 | Zynga社交游戏 | Zynga.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zynga.rule) |
| 1340 | edX 在线课程 | edX.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/edX.rule) |
| 1341 | Apple iTunes | iTunes.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/iTunes.rule) |
| 1342 | Adobe Firefly | adobe-firefly.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/adobe-firefly.rule) |
| 1343 | Amazon Q | amazon-q.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/amazon-q.rule) |
| 1344 | Augment Code | augment-code.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/augment-code.rule) |
| 1345 | 百度文心 | baidu-ai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/baidu-ai.rule) |
| 1346 | Flux | black-forest-labs.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/black-forest-labs.rule) |
| 1347 | Bolt | bolt.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/bolt.rule) |
| 1348 | Character AI | character-ai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/character-ai.rule) |
| 1349 | Chutes AI | chutes.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/chutes.rule) |
| 1350 | Cline | cline.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/cline.rule) |
| 1351 | Clipdrop | clipdrop.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/clipdrop.rule) |
| 1352 | Cloudflare Workers AI | cloudflare-ai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/cloudflare-ai.rule) |
| 1353 | ComfyUI | comfyui.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/comfyui.rule) |
| 1354 | Cohere Command | command-code.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/command-code.rule) |
| 1355 | Continue.dev | continue.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/continue.rule) |
| 1356 | CrewAI | crewai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/crewai.rule) |
| 1357 | DeepInfra | deepinfra.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/deepinfra.rule) |
| 1358 | Descript | descript.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/descript.rule) |
| 1359 | Devin | devin.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/devin.rule) |
| 1360 | Dia Browser | dia-browser.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/dia-browser.rule) |
| 1361 | DuckDuckGo AI | duck-ai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/duck-ai.rule) |
| 1362 | Eigent | eigent.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/eigent.rule) |
| 1363 | Factory AI | factory.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/factory.rule) |
| 1364 | Fireworks AI | fireworks-ai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/fireworks-ai.rule) |
| 1365 | Gamma | gamma.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/gamma.rule) |
| 1366 | GenSpark | genspark.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/genspark.rule) |
| 1367 | Grammarly | grammarly.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/grammarly.rule) |
| 1368 | H2O.ai | h2o-ai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/h2o-ai.rule) |
| 1369 | Hermes Agent | hermes-agent.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/hermes-agent.rule) |
| 1370 | HeyGen | heygen.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/heygen.rule) |
| 1371 | Ideogram | ideogram.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ideogram.rule) |
| 1372 | Inflection AI | inflection.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/inflection.rule) |
| 1373 | Jasper AI | jasper.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/jasper.rule) |
| 1374 | Kilo AI | kilo.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/kilo.rule) |
| 1375 | Kiro | kiro.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/kiro.rule) |
| 1376 | LangChain | langchain.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/langchain.rule) |
| 1377 | Leonardo.ai | leonardo-ai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/leonardo-ai.rule) |
| 1378 | LMSYS Chatbot Arena | lmarena.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/lmarena.rule) |
| 1379 | LM Studio | lmstudio.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/lmstudio.rule) |
| 1380 | Lovable | lovable.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/lovable.rule) |
| 1381 | Lovart | lovart.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/lovart.rule) |
| 1382 | Luma AI | luma-ai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/luma-ai.rule) |
| 1383 | 魔搭 | modelscope.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/modelscope.rule) |
| 1384 | Novita AI | novita-ai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/novita-ai.rule) |
| 1385 | Ollama | ollama.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/ollama.rule) |
| 1386 | OpenArt | openart.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/openart.rule) |
| 1387 | OpenClaw | openclaw.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/openclaw.rule) |
| 1388 | OpenCode | opencode.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/opencode.rule) |
| 1389 | Otter.ai | otter-ai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/otter-ai.rule) |
| 1390 | Phind | phind.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/phind.rule) |
| 1391 | Pika | pika.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/pika.rule) |
| 1392 | PPIO | ppio.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/ppio.rule) |
| 1393 | Qoder | qoder.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/qoder.rule) |
| 1394 | Recraft.ai | recraft.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/recraft.rule) |
| 1395 | Replicate | replicate.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/replicate.rule) |
| 1396 | Replit | replit.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/replit.rule) |
| 1397 | RunwayML | runway.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/runway.rule) |
| 1398 | 硅基流动 | siliconflow.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/siliconflow.rule) |
| 1399 | Sourcegraph | sourcegraph.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/sourcegraph.rule) |
| 1400 | Stability AI | stability-ai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/stability-ai.rule) |
| 1401 | Stepfun | stepfun.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/stepfun.rule) |
| 1402 | Suno AI | suno.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/suno.rule) |
| 1403 | Synthesia | synthesia.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/synthesia.rule) |
| 1404 | Tabnine | tabnine.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/tabnine.rule) |
| 1405 | 腾讯 AI | tencent-ai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/tencent-ai.rule) |
| 1406 | Together AI | together-ai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/together-ai.rule) |
| 1407 | Udio | udio.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/udio.rule) |
| 1408 | V0 | v0.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/v0.rule) |
| 1409 | You.com | you.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/you.rule) |
| 1410 | Zed Editor | zed.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/zed.rule) |
| 1411 | 有道ai | youdao-ai.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/youdao-ai.rule) |
| 1412 | IP检测 | IPCheck.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IPCheck.rule) |
| 1413 | 安防摄像头 | SecurityCamera.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SecurityCamera.rule) |
| 1414 | 王者荣耀国际服 | HonorOfKings.rule | [Raw](https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HonorOfKings.rule) |
