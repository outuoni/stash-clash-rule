# Stash/Clash 代理规则

Stash 与 Clash 通用的分流规则集（payload 格式，不带策略，引用时自选策略）。
共 1434 个分类，左国内（859 个）、右国外（575 个），adrules 以国内为主、只列国内列（链接共 1434 条），索引按类别分段排列、每段左国内右国外，按文件名首字符分组存放于 `rule/split/partX/`。显示名按热门程度区分：热门的直接用中文名，冷门的用中文（原名）形式保留英文原名以便识别。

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

以下按类别分段，每段左列为国内、右列为国外，序号为段内顺位；引用时按需自选策略。

## 去广告

广告、追踪与隐私拦截类规则，引用时一般选 REJECT 拦截，adrules 与 AdGuardSDNSFilter 分列国内、国外首位。

<table>
<tr><th>序号</th><th>国内（10）</th><th>序号</th><th>国外（5）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/adrules.rule">adrules 广告拦截</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AdGuardSDNSFilter.rule">AdGuardSDNS 广告拦截</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Getui.rule">个推</a></td><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wteam.rule">Wteam广告</a></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Domob.rule">多盟</a></td><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AdColony.rule">AdColony广告</a></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/Umeng.rule">友盟+</a></td><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppLovin.rule">AppLovin广告</a></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Hijacking.rule">反劫持</a></td><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pubmatic.rule">PubMatic广告</a></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JiGuang.rule">极光推送</a></td><td></td><td></td></tr>
<tr><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Privacy.rule">隐私保护</a></td><td></td><td></td></tr>
<tr><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AdvertisingMiTV.rule">小米电视广告</a></td><td></td><td></td></tr>
<tr><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BlockHttpDNS.rule">拦截HTTP DNS</a></td><td></td><td></td></tr>
<tr><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/ShangHaiJuXiao.rule">上海聚效（ShangHaiJuXiao）</a></td><td></td><td></td></tr>
</table>

## 社交

即时通讯、社交平台、论坛与社区类规则。

<table>
<tr><th>序号</th><th>国内（37）</th><th>序号</th><th>国外（42）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BaiDuTieBa.rule">百度贴吧</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Telegram.rule">电报</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Weibo.rule">微博</a></td><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Twitter.rule">推特</a></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zhihu.rule">知乎</a></td><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/Instagram.rule">照片墙（Instagram）</a></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiaoHongShu.rule">小红书</a></td><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Facebook.rule">脸书</a></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Soul.rule">Soul社交</a></td><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Reddit.rule">Reddit论坛社区</a></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WeChat.rule">微信</a></td><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Discord.rule">Discord聊天平台</a></td></tr>
<tr><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QQ.rule">QQ</a></td><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LinkedIn.rule">领英</a></td></tr>
<tr><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Coolapk.rule">酷安</a></td><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TelegramNL.rule">电报荷兰</a></td></tr>
<tr><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OkJike.rule">即刻</a></td><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TelegramUS.rule">电报美国</a></td></tr>
<tr><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sina.rule">新浪</a></td><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TelegramSG.rule">电报新加坡</a></td></tr>
<tr><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JianShu.rule">简书</a></td><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VK.rule">VK社交</a></td></tr>
<tr><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Tencent.rule">腾讯</a></td><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bahamut.rule">巴哈姆特</a></td></tr>
<tr><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Hupu.rule">虎扑</a></td><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Hkgolden.rule">香港高登</a></td></tr>
<tr><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DouBan.rule">豆瓣</a></td><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SocialMediaGlobal.rule">全球社交媒体</a></td></tr>
<tr><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Renren.rule">人人网</a></td><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Line.rule">Line连我</a></td></tr>
<tr><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CnBlogs.rule">博客园</a></td><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Tumblr.rule">Tumblr</a></td></tr>
<tr><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part6/6park.rule">留园网</a></td><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zalo.rule">Zalo聊天</a></td></tr>
<tr><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pixnet.rule">痞客邦</a></td><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part4/4chan.rule">4chan论坛</a></td></tr>
<tr><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TianYaForum.rule">天涯社区</a></td><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pixiv.rule">Pixiv插画</a></td></tr>
<tr><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FanFou.rule">饭否科技</a></td><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/Quora.rule">Quora问答</a></td></tr>
<tr><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gracg.rule">Gracg插画</a></td><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Threads.rule">Threads</a></td></tr>
<tr><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SegmentFault.rule">思否开发者社区</a></td><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Whatsapp.rule">瓦次艾普（Whatsapp）</a></td></tr>
<tr><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VRChat.rule">VRChat社交</a></td><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Disqus.rule">Disqus评论</a></td></tr>
<tr><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Discuz.rule">Discuz论坛</a></td><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PotatoChat.rule">Potato聊天</a></td></tr>
<tr><td>25</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Flickr.rule">Flickr相册</a></td><td>25</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Signal.rule">Signal聊天</a></td></tr>
<tr><td>26</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XDA.rule">XDA开发者社区</a></td><td>26</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Snap.rule">Snapchat</a></td></tr>
<tr><td>27</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Misskey.rule">Misskey社交</a></td><td>27</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Addthis.rule">AddThis分享</a></td></tr>
<tr><td>28</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LinuxDo.rule">Linux技术社区</a></td><td>28</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AddToAny.rule">AddToAny分享</a></td></tr>
<tr><td>29</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Stage1st.rule">Stage1st论坛</a></td><td>29</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Blogspot.rule">Blogspot博客</a></td></tr>
<tr><td>30</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Blued.rule">社交应用（Blued）</a></td><td>30</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Medium.rule">Medium写作平台</a></td></tr>
<tr><td>31</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Matrix.rule">Matrix 即时通信</a></td><td>31</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KakaoTalk.rule">KakaoTalk聊天</a></td></tr>
<tr><td>32</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pastebin.rule">Pastebin文本分享</a></td><td>32</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pinterest.rule">Pinterest图片</a></td></tr>
<tr><td>33</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RubyChina.rule">Ruby China社区</a></td><td>33</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sharethis.rule">ShareThis分享</a></td></tr>
<tr><td>34</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Spiceworks.rule">Spiceworks社区</a></td><td>34</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Discourse.rule">Discourse论坛平台</a></td></tr>
<tr><td>35</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TeamSpeak.rule">TeamSpeak语音通讯</a></td><td>35</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Clubhouse.rule">语音社交（Clubhouse）</a></td></tr>
<tr><td>36</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Freenode.rule">Freenode IRC网络</a></td><td>36</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DeviantArt.rule">艺术社区（DeviantArt）</a></td></tr>
<tr><td>37</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NodeSeek.rule">NodeSeek VPS社区</a></td><td>37</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Steemit.rule">区块链社交博客（Steemit）</a></td></tr>
<tr><td></td><td></td><td>38</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TruthSocial.rule">社交平台（TruthSocial）</a></td></tr>
<tr><td></td><td></td><td>39</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ArtStation.rule">数字艺术社区（ArtStation）</a></td></tr>
<tr><td></td><td></td><td>40</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SlideShare.rule">幻灯片分享站（SlideShare）</a></td></tr>
<tr><td></td><td></td><td>41</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ClubhouseIP.rule">语音社交IP段（ClubhouseIP）</a></td></tr>
<tr><td></td><td></td><td>42</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Stackexchange.rule">问答社区网络（Stackexchange）</a></td></tr>
</table>

## 游戏

游戏平台、游戏厂商与具体游戏类规则。

<table>
<tr><th>序号</th><th>国内（78）</th><th>序号</th><th>国外（35）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Game.rule">游戏</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HonorOfKings.rule">王者荣耀国际服</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UBI.rule">育碧</a></td><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PlayStation.rule">PlayStation游戏平台</a></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/Ubisoft.rule">育碧游戏</a></td><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Riot.rule">拳头游戏</a></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DuoWan.rule">多玩</a></td><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Rockstar.rule">R星游戏</a></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/zhanqi.rule">战旗</a></td><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WBGames.rule">华纳游戏</a></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Douyu.rule">斗鱼</a></td><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GlobalGame.rule">全球游戏</a></td></tr>
<tr><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HuYa.rule">虎牙</a></td><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Battle.rule">暴雪战网</a></td></tr>
<tr><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DuyaoSS.rule">虎牙斗鱼CDN</a></td><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Hearthstone.rule">炉石传说</a></td></tr>
<tr><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Taomee.rule">淘米</a></td><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HeroesoftheStorm.rule">风暴英雄</a></td></tr>
<tr><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChangYou.rule">畅游</a></td><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Overwatch.rule">守望先锋</a></td></tr>
<tr><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Majsoul.rule">雀魂</a></td><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WorldofWarcraft.rule">魔兽世界</a></td></tr>
<tr><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nintendo.rule">任天堂</a></td><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Classic.rule">暴雪怀旧服</a></td></tr>
<tr><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiaoHeihe.rule">小黑盒</a></td><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/StarCraftII.rule">星际争霸2</a></td></tr>
<tr><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Ali213.rule">游侠网</a></td><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DiabloIII.rule">暗黑破坏神3</a></td></tr>
<tr><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZB.rule">直播吧</a></td><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/EA.rule">艺电游戏</a></td></tr>
<tr><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Seasun.rule">西山居</a></td><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gog.rule">GOG游戏</a></td></tr>
<tr><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaGame.rule">中国游戏</a></td><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Epic.rule">Epic游戏</a></td></tr>
<tr><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ACG.rule">动漫游戏</a></td><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Acplay.rule">弹弹play</a></td></tr>
<tr><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KuroGames.rule">库洛游戏</a></td><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nikke.rule">胜利女神妮姬</a></td></tr>
<tr><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GameDownload.rule">游戏下载</a></td><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Oculus.rule">Oculus</a></td></tr>
<tr><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GamerSky.rule">游民星空</a></td><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/Xbox.rule">Xbox游戏平台</a></td></tr>
<tr><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HeroGame.rule">英雄互娱</a></td><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Garena.rule">Garena游戏</a></td></tr>
<tr><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AliGames.rule">阿里游戏</a></td><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Roblox.rule">Roblox游戏</a></td></tr>
<tr><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Purikonejp.rule">公主连结</a></td><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Steam.rule">Steam游戏平台</a></td></tr>
<tr><td>25</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WanMeiShiJie.rule">完美世界</a></td><td>25</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Konami.rule">Konami科乐美</a></td></tr>
<tr><td>26</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Blizzard.rule">暴雪娱乐</a></td><td>26</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OP.rule">OP.GG战绩查询</a></td></tr>
<tr><td>27</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TGBus.rule">电玩巴士</a></td><td>27</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/Johren.rule">Johren游戏平台</a></td></tr>
<tr><td>28</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BlueArchive.rule">蔚蓝档案</a></td><td>28</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FACEIT.rule">FACEIT电竞平台</a></td></tr>
<tr><td>29</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SNK.rule">SNK游戏</a></td><td>29</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Origin.rule">Origin游戏平台</a></td></tr>
<tr><td>30</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/EscapeFromTarkov.rule">逃离塔科夫</a></td><td>30</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TakeTwo.rule">Take-Two游戏</a></td></tr>
<tr><td>31</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part1/178.rule">178游戏网</a></td><td>31</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AAMGame.rule">AAMGame游戏平台</a></td></tr>
<tr><td>32</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BiliBiliGame.rule">B站游戏平台</a></td><td>32</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Supercell.rule">Supercell游戏</a></td></tr>
<tr><td>33</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UUChat.rule">UU游戏语音</a></td><td>33</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/StarWorld.rule">StarWorld游戏平台</a></td></tr>
<tr><td>34</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BluepochGames.rule">深蓝互动游戏</a></td><td>34</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Lowiro.rule">音乐游戏开发商（Lowiro）</a></td></tr>
<tr><td>35</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part3/3dm.rule">3DM游戏网</a></td><td>35</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HumbleBundle.rule">游戏捆绑包商店（HumbleBundle）</a></td></tr>
<tr><td>36</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TapTap.rule">TapTap</a></td><td></td><td></td></tr>
<tr><td>37</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Osu.rule">osu!音游</a></td><td></td><td></td></tr>
<tr><td>38</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/ProjectSekai.rule">世界计划音游</a></td><td></td><td></td></tr>
<tr><td>39</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dandanplay.rule">弹弹Play</a></td><td></td><td></td></tr>
<tr><td>40</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WildRift.rule">英雄联盟手游</a></td><td></td><td></td></tr>
<tr><td>41</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TencentLoLMobile.rule">腾讯英雄联盟手游</a></td><td></td><td></td></tr>
<tr><td>42</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part4/4399.rule">4399小游戏</a></td><td></td><td></td></tr>
<tr><td>43</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SteamCN.rule">Steam中国</a></td><td></td><td></td></tr>
<tr><td>44</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YnoProject.rule">Yno同人游戏</a></td><td></td><td></td></tr>
<tr><td>45</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NGA.rule">NGA游戏论坛</a></td><td></td><td></td></tr>
<tr><td>46</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nexon.rule">Nexon网游</a></td><td></td><td></td></tr>
<tr><td>47</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Peppy.rule">peppy音游</a></td><td></td><td></td></tr>
<tr><td>48</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gaijin.rule">Gaijin游戏</a></td><td></td><td></td></tr>
<tr><td>49</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mojang.rule">Mojang游戏</a></td><td></td><td></td></tr>
<tr><td>50</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YoStar.rule">Yostar游戏</a></td><td></td><td></td></tr>
<tr><td>51</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part1/17173.rule">17173游戏网</a></td><td></td><td></td></tr>
<tr><td>52</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PUBG.rule">PUBG绝地求生</a></td><td></td><td></td></tr>
<tr><td>53</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zynga.rule">Zynga社交游戏</a></td><td></td><td></td></tr>
<tr><td>54</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bohemia.rule">Bohemia游戏</a></td><td></td><td></td></tr>
<tr><td>55</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cygames.rule">Cygames游戏</a></td><td></td><td></td></tr>
<tr><td>56</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Eneba.rule">Eneba游戏交易</a></td><td></td><td></td></tr>
<tr><td>57</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Forza.rule">Forza赛车游戏</a></td><td></td><td></td></tr>
<tr><td>58</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GGSel.rule">GGsel游戏账号</a></td><td></td><td></td></tr>
<tr><td>59</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part2/2KGames.rule">2K Games游戏</a></td><td></td><td></td></tr>
<tr><td>60</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Asobo.rule">Asobo游戏工作室</a></td><td></td><td></td></tr>
<tr><td>61</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bethesda.rule">Bethesda游戏</a></td><td></td><td></td></tr>
<tr><td>62</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FunPay.rule">FunPay游戏交易</a></td><td></td><td></td></tr>
<tr><td>63</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VGTime.rule">VGTime游戏资讯</a></td><td></td><td></td></tr>
<tr><td>64</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Modrinth.rule">Modrinth模组</a></td><td></td><td></td></tr>
<tr><td>65</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Embark.rule">Embark游戏工作室</a></td><td></td><td></td></tr>
<tr><td>66</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TrackerNetwork.rule">Tracker游戏统计</a></td><td></td><td></td></tr>
<tr><td>67</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WarGaming.rule">Wargaming游戏</a></td><td></td><td></td></tr>
<tr><td>68</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ItchIo.rule">itch.io独立游戏</a></td><td></td><td></td></tr>
<tr><td>69</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChunYou.rule">纯游（ChunYou）</a></td><td></td><td></td></tr>
<tr><td>70</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CowLevel.rule">CowLevel游戏社区</a></td><td></td><td></td></tr>
<tr><td>71</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HoYoverse.rule">米哈游HoYoverse</a></td><td></td><td></td></tr>
<tr><td>72</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PlayCover.rule">PlayCover游戏运行</a></td><td></td><td></td></tr>
<tr><td>73</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VisualArts.rule">Visual Arts游戏</a></td><td></td><td></td></tr>
<tr><td>74</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CurseForge.rule">CurseForge游戏模组</a></td><td></td><td></td></tr>
<tr><td>75</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gamesplanet.rule">Gamesplanet游戏销售</a></td><td></td><td></td></tr>
<tr><td>76</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/Yokaverse.rule">姚记乐元素（Yokaverse）</a></td><td></td><td></td></tr>
<tr><td>77</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SteamUnlocked.rule">SteamUnlocked游戏资源</a></td><td></td><td></td></tr>
<tr><td>78</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WanKaHuanJu.rule">玩咖欢聚（WanKaHuanJu）</a></td><td></td><td></td></tr>
</table>

## 娱乐视频

视频、直播、音乐、动漫与媒体流媒体类规则。

<table>
<tr><th>序号</th><th>国内（90）</th><th>序号</th><th>国外（113）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DouYin.rule">抖音</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YouTube.rule">油管</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KuaiShou.rule">快手</a></td><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TikTok.rule">TikTok国际版</a></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QQMusic.rule">QQ音乐</a></td><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Spotify.rule">声田（Spotify）</a></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TencentVideo.rule">腾讯视频</a></td><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Netflix.rule">奈飞</a></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/Youku.rule">优酷</a></td><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Disney.rule">迪士尼</a></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/iQIYI.rule">爱奇艺</a></td><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Twitch.rule">Twitch直播平台</a></td></tr>
<tr><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BiliBili.rule">哔哩哔哩</a></td><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AsianMedia.rule">亚洲媒体</a></td></tr>
<tr><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SohuVideo.rule">搜狐视频</a></td><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/ProxyMedia.rule">国外媒体</a></td></tr>
<tr><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NetEaseMusic.rule">网易云音乐</a></td><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GlobalMedia.rule">全球媒体</a></td></tr>
<tr><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiamiMusic.rule">虾米音乐</a></td><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleMusic.rule">苹果音乐</a></td></tr>
<tr><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Migu.rule">咪咕</a></td><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/iTunes.rule">iTunes</a></td></tr>
<tr><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaMedia.rule">国内媒体</a></td><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleTV.rule">Apple TV</a></td></tr>
<tr><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LeTV.rule">乐视</a></td><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UKMedia.rule">英国媒体</a></td></tr>
<tr><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CCTV.rule">央视</a></td><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/USMedia.rule">美国媒体</a></td></tr>
<tr><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Marvel.rule">漫威</a></td><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YouTubeMusic.rule">油管音乐</a></td></tr>
<tr><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NetEase.rule">网易</a></td><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Chromecast.rule">Chromecast投屏</a></td></tr>
<tr><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Ku6.rule">酷6</a></td><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/ParamountPlus.rule">派拉蒙+</a></td></tr>
<tr><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Fiio.rule">飞傲</a></td><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TokyoSports.rule">东京体育</a></td></tr>
<tr><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part5/56.rule">56网</a></td><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Olevod.rule">欧乐影院</a></td></tr>
<tr><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part6/6JianFang.rule">六间房</a></td><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RTHK.rule">香港电台</a></td></tr>
<tr><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YiZhiBo.rule">易直播</a></td><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HBO.rule">HBO电视</a></td></tr>
<tr><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/U17.rule">有妖气</a></td><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HBOUSA.rule">HBO(美国)</a></td></tr>
<tr><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Funshion.rule">风行网</a></td><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HBOHK.rule">HBO(香港)</a></td></tr>
<tr><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HWTV.rule">海信电视</a></td><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HBOAsia.rule">HBO亚洲（HBOAsia）</a></td></tr>
<tr><td>25</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MGTV.rule">芒果TV</a></td><td>25</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HKOpenTV.rule">香港开电视</a></td></tr>
<tr><td>26</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Anime.rule">动漫媒体</a></td><td>26</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ALJazeera.rule">半岛电视台</a></td></tr>
<tr><td>27</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HuaShuTV.rule">华数TV</a></td><td>27</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sky.rule">Sky电视</a></td></tr>
<tr><td>28</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HunanTV.rule">湖南TV</a></td><td>28</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zee.rule">Zee娱乐</a></td></tr>
<tr><td>29</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TaiheMusic.rule">太合音乐</a></td><td>29</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GlobalIPTV.rule">IPTV全球</a></td></tr>
<tr><td>30</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KuKeMusic.rule">库客音乐</a></td><td>30</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BBC.rule">英国广播公司</a></td></tr>
<tr><td>31</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HibyMusic.rule">海贝音乐</a></td><td>31</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cake.rule">Cake视频</a></td></tr>
<tr><td>32</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PrivateTracker.rule">PT下载</a></td><td>32</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DAZN.rule">DAZN体育</a></td></tr>
<tr><td>33</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HuanJu.rule">欢聚时代</a></td><td>33</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Espn.rule">ESPN体育</a></td></tr>
<tr><td>34</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YY.rule">YY 直播</a></td><td>34</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JOOX.rule">JOOX音乐</a></td></tr>
<tr><td>35</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Hpplay.rule">乐播投屏</a></td><td>35</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MOOV.rule">MOOV音乐</a></td></tr>
<tr><td>36</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YYeTs.rule">人人影视</a></td><td>36</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NHK.rule">日本放送协会</a></td></tr>
<tr><td>37</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TianTianKanKan.rule">天天看看</a></td><td>37</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/iQIYIIntl.rule">爱奇艺国际版</a></td></tr>
<tr><td>38</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Shanling.rule">山灵音响</a></td><td>38</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Hulu.rule">Hulu流媒体</a></td></tr>
<tr><td>39</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BaoFengYingYin.rule">暴风影音</a></td><td>39</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HuluJP.rule">Hulu(日本)</a></td></tr>
<tr><td>40</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YouMengChuangXiang.rule">游梦创想</a></td><td>40</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HuluUSA.rule">Hulu(美国)</a></td></tr>
<tr><td>41</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LiZhi.rule">荔枝FM</a></td><td>41</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Kantv.rule">KanTV影视</a></td></tr>
<tr><td>42</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FengXing.rule">风行视频</a></td><td>42</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sling.rule">Sling电视</a></td></tr>
<tr><td>43</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Viu.rule">Viu视频</a></td><td>43</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Anonv.rule">Anonv视频</a></td></tr>
<tr><td>44</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiaoYuZhou.rule">小宇宙播客</a></td><td>44</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Emby.rule">Emby媒体库</a></td></tr>
<tr><td>45</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QingTingFM.rule">蜻蜓 FM</a></td><td>45</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KKBOX.rule">KKBOX音乐</a></td></tr>
<tr><td>46</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KugouKuwo.rule">酷狗/酷我</a></td><td>46</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/Qobuz.rule">Qobuz音乐</a></td></tr>
<tr><td>47</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IPTVOther.rule">IPTV其他</a></td><td>47</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TIDAL.rule">TIDAL音乐</a></td></tr>
<tr><td>48</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IPTVMainland.rule">IPTV大陆</a></td><td>48</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Vimeo.rule">Vimeo视频</a></td></tr>
<tr><td>49</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PPTV.rule">PPTV聚力</a></td><td>49</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BiliBiliIntl.rule">哔哩哔哩国际版</a></td></tr>
<tr><td>50</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TencentTME.rule">腾讯音乐娱乐</a></td><td>50</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part1/1337x.rule">1337x种子站</a></td></tr>
<tr><td>51</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WeTV.rule">腾讯视频国际版（WeTV）</a></td><td>51</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Deezer.rule">Deezer音乐</a></td></tr>
<tr><td>52</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Kick.rule">Kick直播</a></td><td>52</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dood.rule">Dood视频托管</a></td></tr>
<tr><td>53</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Roku.rule">Roku流媒体</a></td><td>53</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/My5.rule">My5英国流媒体</a></td></tr>
<tr><td>54</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Tubi.rule">Tubi流媒体</a></td><td>54</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VikACG.rule">VikACG动漫</a></td></tr>
<tr><td>55</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CETV.rule">中国教育电视台</a></td><td>55</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IMDB.rule">IMDb电影资料库</a></td></tr>
<tr><td>56</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IINA.rule">IINA播放器</a></td><td>56</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LastFM.rule">Last.fm音乐</a></td></tr>
<tr><td>57</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SVP.rule">SVP视频增强</a></td><td>57</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pandora.rule">Pandora音乐</a></td></tr>
<tr><td>58</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VRCDN.rule">VRCDN直播</a></td><td>58</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Tmdb.rule">TMDB电影数据库</a></td></tr>
<tr><td>59</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ApplePodcasts.rule">Apple 播客</a></td><td>59</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MeWatch.rule">meWatch流媒体</a></td></tr>
<tr><td>60</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleMedia.rule">Apple媒体服务</a></td><td>60</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Niconico.rule">Niconico动画</a></td></tr>
<tr><td>61</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/StarPlus.rule">Star+流媒体</a></td><td>61</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Overcast.rule">Overcast播客</a></td></tr>
<tr><td>62</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Likee.rule">Likee短视频</a></td><td>62</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Peacock.rule">Peacock流媒体</a></td></tr>
<tr><td>63</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Moonvy.rule">Moonvy视频</a></td><td>63</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Radiko.rule">Radiko日本电台</a></td></tr>
<tr><td>64</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Rumble.rule">Rumble视频</a></td><td>64</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TVB.rule">香港无线电视（TVB）</a></td></tr>
<tr><td>65</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/friDay.rule">friDay影音</a></td><td>65</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DMM.rule">日本数字娱乐（DMM）</a></td></tr>
<tr><td>66</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FZDM.rule">泛宅（FZDM）</a></td><td>66</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XNXX.rule">成人视频站（XNXX）</a></td></tr>
<tr><td>67</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MusicDirect.rule">音乐与流媒体直连</a></td><td>67</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ITV.rule">英国独立电视台（ITV）</a></td></tr>
<tr><td>68</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MVideo.rule">M.Video电子</a></td><td>68</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KKTV.rule">台湾网络电视（KKTV）</a></td></tr>
<tr><td>69</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Plex.rule">Plex媒体服务器</a></td><td>69</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LiTV.rule">台湾网络电视（LiTV）</a></td></tr>
<tr><td>70</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bangumi.rule">Bangumi番组</a></td><td>70</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NowTV.rule">Now电视（NowTV）</a></td></tr>
<tr><td>71</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CIBN.rule">CIBN互联网电视</a></td><td>71</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TVer.rule">日本网络电视（TVer）</a></td></tr>
<tr><td>72</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MyRadio.rule">MyRadio电台</a></td><td>72</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZeeTV.rule">Zee电视（ZeeTV）</a></td></tr>
<tr><td>73</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SMG.rule">上海文广（SMG）</a></td><td>73</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/Jable.rule">成人视频站（Jable）</a></td></tr>
<tr><td>74</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BesTV.rule">百视通（BesTV）</a></td><td>74</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PBS.rule">美国公共电视台（PBS）</a></td></tr>
<tr><td>75</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaIPTV.rule">IPTV中国大陆地区</a></td><td>75</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Rarbg.rule">种子资源站（Rarbg）</a></td></tr>
<tr><td>76</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TVDB.rule">TVDB 影视数据库</a></td><td>76</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Rouman5.rule">肉漫5（Rouman5）</a></td></tr>
<tr><td>77</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bandcamp.rule">Bandcamp音乐</a></td><td>77</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SoundCloud.rule">SoundCloud音乐</a></td></tr>
<tr><td>78</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AcFun.rule">AcFun弹幕视频网</a></td><td>78</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NivodTV.rule">泥巴影视（NivodTV）</a></td></tr>
<tr><td>79</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MOOMusic.rule">MOOMusic音乐</a></td><td>79</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/ViuTV.rule">香港网络电视（ViuTV）</a></td></tr>
<tr><td>80</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Showtime.rule">Showtime流媒体</a></td><td>80</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Abema.rule">日本网络电视（Abema）</a></td></tr>
<tr><td>81</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BestTV.rule">百视通（BestTV）</a></td><td>81</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dailymotion.rule">Dailymotion视频</a></td></tr>
<tr><td>82</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bushiroad.rule">Bushiroad娱乐</a></td><td>82</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/Japonx.rule">成人视频站（Japonx）</a></td></tr>
<tr><td>83</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HuPun.rule">湖畔直播（HuPun）</a></td><td>83</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Metart.rule">成人图片站（Metart）</a></td></tr>
<tr><td>84</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MetaBrainz.rule">MetaBrainz数据</a></td><td>84</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Metacritic.rule">评分聚合站（Metacritic）</a></td></tr>
<tr><td>85</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Musixmatch.rule">Musixmatch歌词</a></td><td>85</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NowE.rule">Now E电视（NowE）</a></td></tr>
<tr><td>86</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Streamable.rule">Streamable视频</a></td><td>86</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Viki.rule">亚洲影视流媒体（Viki）</a></td></tr>
<tr><td>87</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiMaLaYa.rule">喜马拉雅（XiMaLaYa）</a></td><td>87</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FuboTV.rule">Fubo电视（FuboTV）</a></td></tr>
<tr><td>88</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Himalaya.rule">喜马拉雅（Himalaya）</a></td><td>88</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LineTV.rule">Line电视（LineTV）</a></td></tr>
<tr><td>89</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YiXiaKeJi.rule">一下科技（YiXiaKeJi）</a></td><td>89</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cavporn.rule">成人视频站（Cavporn）</a></td></tr>
<tr><td>90</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DaMai.rule">红马传媒(大麦网)</a></td><td>90</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Hanime1.rule">动漫视频站（Hanime1）</a></td></tr>
<tr><td></td><td></td><td>91</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/Javdb.rule">成人影片数据库（Javdb）</a></td></tr>
<tr><td></td><td></td><td>92</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PocketCasts.rule">Pocket Casts播客</a></td></tr>
<tr><td></td><td></td><td>93</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Redtube.rule">成人视频站（Redtube）</a></td></tr>
<tr><td></td><td></td><td>94</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ICable.rule">香港有线电视（ICable）</a></td></tr>
<tr><td></td><td></td><td>95</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AbemaTV.rule">日本网络电视（AbemaTV）</a></td></tr>
<tr><td></td><td></td><td>96</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CableTV.rule">香港有线电视（CableTV）</a></td></tr>
<tr><td></td><td></td><td>97</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/Jwplayer.rule">JW播放器（Jwplayer）</a></td></tr>
<tr><td></td><td></td><td>98</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Kemono.rule">创作者内容聚合（Kemono）</a></td></tr>
<tr><td></td><td></td><td>99</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SkyGO.rule">Sky Go电视（SkyGO）</a></td></tr>
<tr><td></td><td></td><td>100</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NaverTV.rule">Naver电视（NaverTV）</a></td></tr>
<tr><td></td><td></td><td>101</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PlutoTV.rule">Pluto电视（PlutoTV）</a></td></tr>
<tr><td></td><td></td><td>102</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VidolTV.rule">Vidol电视（VidolTV）</a></td></tr>
<tr><td></td><td></td><td>103</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HamiVideo.rule">Hami视频（HamiVideo）</a></td></tr>
<tr><td></td><td></td><td>104</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/All4.rule">Channel 4英国（All4）</a></td></tr>
<tr><td></td><td></td><td>105</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CWSeed.rule">CW Seed电视（CWSeed）</a></td></tr>
<tr><td></td><td></td><td>106</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/EncoreTVB.rule">TVB海外电视（EncoreTVB）</a></td></tr>
<tr><td></td><td></td><td>107</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PandoraTV.rule">Pandora电视（PandoraTV）</a></td></tr>
<tr><td></td><td></td><td>108</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BritboxUK.rule">BritBox英国（BritboxUK）</a></td></tr>
<tr><td></td><td></td><td>109</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/EHGallery.rule">E-Hentai画廊（EHGallery）</a></td></tr>
<tr><td></td><td></td><td>110</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PrimeVideo.rule">亚马逊Prime视频（PrimeVideo）</a></td></tr>
<tr><td></td><td></td><td>111</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AmazonPrimeVideo.rule">亚马逊Prime视频（AmazonPrimeVideo）</a></td></tr>
<tr><td></td><td></td><td>112</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/myTVSUPER.rule">myTV SUPER电视（myTVSUPER）</a></td></tr>
<tr><td></td><td></td><td>113</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CosplayTele.rule">Cosplay图片站（CosplayTele）</a></td></tr>
</table>

## 购物

电商、零售、美食外卖与生活消费类规则。

<table>
<tr><th>序号</th><th>国内（61）</th><th>序号</th><th>国外（14）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pinduoduo.rule">拼多多</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppStore.rule">苹果应用商店</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JingDong.rule">京东</a></td><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/eBay.rule">易贝</a></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MeiTuan.rule">美团</a></td><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Newegg.rule">新蛋</a></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZhuanZhuan.rule">转转</a></td><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Amazon.rule">亚马逊</a></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XianYu.rule">闲鱼</a></td><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HM.rule">H&M</a></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Rakuten.rule">乐天</a></td><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HomeDepot.rule">家得宝</a></td></tr>
<tr><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Vancl.rule">凡客</a></td><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Walmart.rule">沃尔玛</a></td></tr>
<tr><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gucci.rule">古驰</a></td><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Shopee.rule">虾皮购物</a></td></tr>
<tr><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IKEA.rule">宜家</a></td><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WholeFoods.rule">全食超市</a></td></tr>
<tr><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DangDang.rule">当当</a></td><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MUJI.rule">无印良品</a></td></tr>
<tr><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dewu.rule">得物</a></td><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Shopify.rule">Shopify电商</a></td></tr>
<tr><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YouZan.rule">有赞</a></td><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/F-droid.rule">F-Droid应用商店</a></td></tr>
<tr><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dettol.rule">滴露</a></td><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nordstrom.rule">诺德斯特龙（Nordstrom）</a></td></tr>
<tr><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HeMa.rule">盒马</a></td><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wildberries.rule">俄罗斯电商（Wildberries）</a></td></tr>
<tr><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Eleme.rule">饿了么</a></td><td></td><td></td></tr>
<tr><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Starbucks.rule">星巴克</a></td><td></td><td></td></tr>
<tr><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/McDonalds.rule">麦当劳</a></td><td></td><td></td></tr>
<tr><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DingDong.rule">叮咚买菜</a></td><td></td><td></td></tr>
<tr><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LuckinCoffee.rule">瑞幸咖啡</a></td><td></td><td></td></tr>
<tr><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BeStore.rule">良品铺子</a></td><td></td><td></td></tr>
<tr><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FamilyMart.rule">全家便利店</a></td><td></td><td></td></tr>
<tr><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nike.rule">耐克</a></td><td></td><td></td></tr>
<tr><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SuNing.rule">苏宁</a></td><td></td><td></td></tr>
<tr><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VipShop.rule">唯品会</a></td><td></td><td></td></tr>
<tr><td>25</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Lysol.rule">来苏尔</a></td><td></td><td></td></tr>
<tr><td>26</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZhuBaJie.rule">猪八戒</a></td><td></td><td></td></tr>
<tr><td>27</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bestbuy.rule">百思买</a></td><td></td><td></td></tr>
<tr><td>28</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mogujie.rule">蘑菇街</a></td><td></td><td></td></tr>
<tr><td>29</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SurugaYa.rule">駿河屋</a></td><td></td><td></td></tr>
<tr><td>30</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Alibaba.rule">阿里巴巴</a></td><td></td><td></td></tr>
<tr><td>31</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part5/58TongCheng.rule">58同城</a></td><td></td><td></td></tr>
<tr><td>32</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/X5.rule">X5零售</a></td><td></td><td></td></tr>
<tr><td>33</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Miniso.rule">名创优品</a></td><td></td><td></td></tr>
<tr><td>34</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/ECommerce.rule">电子商务</a></td><td></td><td></td></tr>
<tr><td>35</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LouisVuitton.rule">路易威登</a></td><td></td><td></td></tr>
<tr><td>36</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Adidas.rule">阿迪达斯</a></td><td></td><td></td></tr>
<tr><td>37</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Ruten.rule">露天拍卖</a></td><td></td><td></td></tr>
<tr><td>38</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AmazonCN.rule">亚马逊中国</a></td><td></td><td></td></tr>
<tr><td>39</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SMZDM.rule">什么值得买</a></td><td></td><td></td></tr>
<tr><td>40</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Ozon.rule">Ozon电商</a></td><td></td><td></td></tr>
<tr><td>41</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Veet.rule">Veet脱毛</a></td><td></td><td></td></tr>
<tr><td>42</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wish.rule">Wish电商</a></td><td></td><td></td></tr>
<tr><td>43</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Akiko.rule">Akiko服装</a></td><td></td><td></td></tr>
<tr><td>44</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MOMOShop.rule">MOMO購物網</a></td><td></td><td></td></tr>
<tr><td>45</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RB.rule">利洁时（RB）</a></td><td></td><td></td></tr>
<tr><td>46</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Costco.rule">好市多/开市客</a></td><td></td><td></td></tr>
<tr><td>47</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Ebuyer.rule">Ebuyer电子</a></td><td></td><td></td></tr>
<tr><td>48</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Finish.rule">Finish亮碟</a></td><td></td><td></td></tr>
<tr><td>49</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Magnit.rule">Magnit零售</a></td><td></td><td></td></tr>
<tr><td>50</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Target.rule">Target零售</a></td><td></td><td></td></tr>
<tr><td>51</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part8/800Best.rule">800best电商</a></td><td></td><td></td></tr>
<tr><td>52</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Coupang.rule">Coupang电商</a></td><td></td><td></td></tr>
<tr><td>53</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Flowwow.rule">Flowwow鲜花</a></td><td></td><td></td></tr>
<tr><td>54</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mortein.rule">Mortein杀虫</a></td><td></td><td></td></tr>
<tr><td>55</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Woolite.rule">Woolite洗涤</a></td><td></td><td></td></tr>
<tr><td>56</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Aerogard.rule">Aerogard驱蚊</a></td><td></td><td></td></tr>
<tr><td>57</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Vanish.rule">Vanish衣物护理</a></td><td></td><td></td></tr>
<tr><td>58</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Clearasil.rule">Clearasil护肤</a></td><td></td><td></td></tr>
<tr><td>59</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Farfetch.rule">Farfetch奢侈品</a></td><td></td><td></td></tr>
<tr><td>60</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GooglePlay.rule">Google Play 商店</a></td><td></td><td></td></tr>
<tr><td>61</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KouDaiShiShang.rule">口袋时尚（KouDaiShiShang）</a></td><td></td><td></td></tr>
</table>

## 支付

支付、汇款与赞助打赏类规则。

<table>
<tr><th>序号</th><th>国内（13）</th><th>序号</th><th>国外（4）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AliPay.rule">支付宝</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PayPal.rule">贝宝</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Afdian.rule">爱发电</a></td><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VISA.rule">Visa</a></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UnionPay.rule">中国银联</a></td><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BuyMeACoffee.rule">创作者打赏（BuyMeACoffee）</a></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mastercard.rule">万事达卡</a></td><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OpenCollective.rule">开源项目资助平台（OpenCollective）</a></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wise.rule">Wise汇款</a></td><td></td><td></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AntPayDirect.rule">支付蚂蚁直连</a></td><td></td><td></td></tr>
<tr><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SquareUp.rule">Square支付</a></td><td></td><td></td></tr>
<tr><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RedotPay.rule">RedotPay支付</a></td><td></td><td></td></tr>
<tr><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/StraitsX.rule">StraitsX支付</a></td><td></td><td></td></tr>
<tr><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Tidelift.rule">Tidelift赞助</a></td><td></td><td></td></tr>
<tr><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Liberapay.rule">Liberapay赞助</a></td><td></td><td></td></tr>
<tr><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Stripe.rule">Stripe 支付服务</a></td><td></td><td></td></tr>
<tr><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Patreon.rule">Patreon创作者赞助</a></td><td></td><td></td></tr>
</table>

## 理财

银行、证券、保险与加密货币金融类规则。

<table>
<tr><th>序号</th><th>国内（45）</th><th>序号</th><th>国外（5）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PingAn.rule">平安</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OKX.rule">OKX交易所</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bloomberg.rule">彭博</a></td><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Lighter.rule">Lighter交易所</a></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SoftBank.rule">软银</a></td><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Crypto.rule">加密货币（Crypto）</a></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XueQiu.rule">雪球</a></td><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cryptocurrency.rule">加密货币（Cryptocurrency）</a></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DowJones.rule">道琼斯</a></td><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LocalBitcoins.rule">比特币交易平台（LocalBitcoins）</a></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FT.rule">金融时报</a></td><td></td><td></td></tr>
<tr><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/EastMoney.rule">东方财富</a></td><td></td><td></td></tr>
<tr><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BOC.rule">中国银行</a></td><td></td><td></td></tr>
<tr><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BOCOM.rule">交通银行</a></td><td></td><td></td></tr>
<tr><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CEB.rule">光大银行</a></td><td></td><td></td></tr>
<tr><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Everbright.rule">光大集团</a></td><td></td><td></td></tr>
<tr><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ABC.rule">农业银行</a></td><td></td><td></td></tr>
<tr><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Schwab.rule">嘉信理财</a></td><td></td><td></td></tr>
<tr><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Barrons.rule">巴伦周刊</a></td><td></td><td></td></tr>
<tr><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CGB.rule">广发银行</a></td><td></td><td></td></tr>
<tr><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CCB.rule">建设银行</a></td><td></td><td></td></tr>
<tr><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CMB.rule">招商银行</a></td><td></td><td></td></tr>
<tr><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HSBC.rule">汇丰银行</a></td><td></td><td></td></tr>
<tr><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/StandardChartered.rule">渣打银行</a></td><td></td><td></td></tr>
<tr><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IBKR.rule">盈透证券</a></td><td></td><td></td></tr>
<tr><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Economist.rule">经济学人</a></td><td></td><td></td></tr>
<tr><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TigerFintech.rule">老虎证券</a></td><td></td><td></td></tr>
<tr><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CapitalOnline.rule">资本在线</a></td><td></td><td></td></tr>
<tr><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LongBridge.rule">长桥证券</a></td><td></td><td></td></tr>
<tr><td>25</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/N26.rule">N26银行</a></td><td></td><td></td></tr>
<tr><td>26</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OTPBank.rule">OTP银行</a></td><td></td><td></td></tr>
<tr><td>27</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Binance.rule">币安交易所</a></td><td></td><td></td></tr>
<tr><td>28</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nexo.rule">Nexo借贷</a></td><td></td><td></td></tr>
<tr><td>29</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ICBC.rule">中国工商银行</a></td><td></td><td></td></tr>
<tr><td>30</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BankDirect.rule">金融银行直连</a></td><td></td><td></td></tr>
<tr><td>31</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BitSquare.rule">Bisq交易所</a></td><td></td><td></td></tr>
<tr><td>32</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IFast.rule">iFAST金融</a></td><td></td><td></td></tr>
<tr><td>33</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bybit.rule">Bybit交易所</a></td><td></td><td></td></tr>
<tr><td>34</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FIBank.rule">FIBank银行</a></td><td></td><td></td></tr>
<tr><td>35</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OneKey.rule">OneKey钱包</a></td><td></td><td></td></tr>
<tr><td>36</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PSBC.rule">中国邮政储蓄银行</a></td><td></td><td></td></tr>
<tr><td>37</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CreditDirect.rule">企业征信查询直连</a></td><td></td><td></td></tr>
<tr><td>38</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part8/8btc.rule">巴比特（8btc）</a></td><td></td><td></td></tr>
<tr><td>39</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Deribit.rule">Deribit期权</a></td><td></td><td></td></tr>
<tr><td>40</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Kraken.rule">Kraken交易所</a></td><td></td><td></td></tr>
<tr><td>41</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KuCoin.rule">KuCoin交易所</a></td><td></td><td></td></tr>
<tr><td>42</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SafePal.rule">SafePal钱包</a></td><td></td><td></td></tr>
<tr><td>43</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Coinone.rule">Coinone交易所</a></td><td></td><td></td></tr>
<tr><td>44</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GateIO.rule">Gate.io交易所</a></td><td></td><td></td></tr>
<tr><td>45</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RaiffeisenBank.rule">Raiffeisen银行</a></td><td></td><td></td></tr>
</table>

## 出行

出行、地图、旅游预订、汽车与快递物流类规则。

<table>
<tr><th>序号</th><th>国内（33）</th><th>序号</th><th>国外（6）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DiDi.rule">滴滴出行</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/Uber.rule">优步</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CaiNiao.rule">菜鸟裹裹</a></td><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Airbnb.rule">爱彼迎</a></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Geely.rule">吉利</a></td><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Volvo.rule">沃尔沃</a></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TongCheng.rule">同程</a></td><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OpenStreetMap.rule">开放街道地图</a></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BMW.rule">宝马</a></td><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MapBox.rule">Mapbox地图</a></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XieCheng.rule">携程</a></td><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OrganicMaps.rule">Organic Maps地图</a></td></tr>
<tr><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FeiZhu.rule">飞猪</a></td><td></td><td></td></tr>
<tr><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GaoDe.rule">高德</a></td><td></td><td></td></tr>
<tr><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FCBox.rule">菜鸟丰巢</a></td><td></td><td></td></tr>
<tr><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DongCheDi.rule">懂车帝</a></td><td></td><td></td></tr>
<tr><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Tesla.rule">特斯拉</a></td><td></td><td></td></tr>
<tr><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MaFengWo.rule">马蜂窝</a></td><td></td><td></td></tr>
<tr><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DingDaTech.rule">丁丁地图</a></td><td></td><td></td></tr>
<tr><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaPost.rule">中国邮政</a></td><td></td><td></td></tr>
<tr><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZTOExpress.rule">中通快递</a></td><td></td><td></td></tr>
<tr><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YTOExpress.rule">圆通速递</a></td><td></td><td></td></tr>
<tr><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Deppon.rule">德邦快递</a></td><td></td><td></td></tr>
<tr><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JTExpress.rule">极兔速递</a></td><td></td><td></td></tr>
<tr><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/STOExpress.rule">申通快递</a></td><td></td><td></td></tr>
<tr><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YundaExpress.rule">韵达快递</a></td><td></td><td></td></tr>
<tr><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SFExpress.rule">顺丰速运</a></td><td></td><td></td></tr>
<tr><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KuaiDi100.rule">快递100</a></td><td></td><td></td></tr>
<tr><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CDEK.rule">CDEK快递</a></td><td></td><td></td></tr>
<tr><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mini.rule">MINI汽车</a></td><td></td><td></td></tr>
<tr><td>25</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AirChina.rule">中国国际航空</a></td><td></td><td></td></tr>
<tr><td>26</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part1/12306.rule">铁路12306</a></td><td></td><td></td></tr>
<tr><td>27</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Whoosh.rule">Whoosh出行</a></td><td></td><td></td></tr>
<tr><td>28</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Booking.rule">Booking预订</a></td><td></td><td></td></tr>
<tr><td>29</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YiChe.rule">易车（YiChe）</a></td><td></td><td></td></tr>
<tr><td>30</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Aviasales.rule">Aviasales机票</a></td><td></td><td></td></tr>
<tr><td>31</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bitauto.rule">易车（Bitauto）</a></td><td></td><td></td></tr>
<tr><td>32</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HainanAirlines.rule">海南航空（HainanAirlines）</a></td><td></td><td></td></tr>
<tr><td>33</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HaiNanHangKong.rule">海南航空（HaiNanHangKong）</a></td><td></td><td></td></tr>
</table>

## 相机

相机、影像设备与图片美化类规则。

<table>
<tr><th>序号</th><th>国内（6）</th><th>序号</th><th>国外（1）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Canon.rule">佳能</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sony.rule">索尼</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DJI.rule">大疆</a></td><td></td><td></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MeiTu.rule">美图</a></td><td></td><td></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LianMeng.rule">脸萌</a></td><td></td><td></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Camera360.rule">相机360</a></td><td></td><td></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wallhaven.rule">Wallhaven壁纸</a></td><td></td><td></td></tr>
</table>

## AI

人工智能模型、AI 应用与 AI 编程工具类规则。

<table>
<tr><th>序号</th><th>国内（24）</th><th>序号</th><th>国外（91）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/tencent-ai.rule">腾讯 AI</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MuseAI.rule">Muse AI</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cursor.rule">Cursor AI 编程工具</a></td><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gemini.rule">Gemini</a></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DeepSeek.rule">DeepSeek</a></td><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChatGPT.rule">ChatGPT</a></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Kimi.rule">Kimi智能助手</a></td><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ai-global.rule">人工智能-国外</a></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Trae.rule">Trae AI 编程</a></td><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Grok.rule">Grok</a></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VolcengineAI.rule">火山引擎AI</a></td><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ai.rule">人工智能</a></td></tr>
<tr><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Windsurf.rule">Windsurf AI 编程</a></td><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GlobalAI.rule">全球AI</a></td></tr>
<tr><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiaomiAI.rule">小米 AI</a></td><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Siri.rule">Siri</a></td></tr>
<tr><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ai-cn.rule">人工智能-国内</a></td><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Claude.rule">Claude</a></td></tr>
<tr><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/Qwen.rule">千问</a></td><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OpenAI.rule">OpenAI</a></td></tr>
<tr><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KuangShi.rule">旷视</a></td><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/suno.rule">Suno音乐</a></td></tr>
<tr><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/modelscope.rule">魔搭</a></td><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/udio.rule">Udio音乐</a></td></tr>
<tr><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/stepfun.rule">阶跃星辰</a></td><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MetaAI.rule">Meta AI</a></td></tr>
<tr><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zhipu.rule">智谱AI</a></td><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Copilot.rule">Copilot</a></td></tr>
<tr><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/youdao-ai.rule">有道ai</a></td><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BardAI.rule">Bard谷歌AI</a></td></tr>
<tr><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/baidu-ai.rule">百度文心</a></td><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GoogleDeepMind.rule">谷歌DeepMind</a></td></tr>
<tr><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/siliconflow.rule">硅基流动</a></td><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/ByteDanceAI.rule">字节跳动国际 AI</a></td></tr>
<tr><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/iFlytek.rule">科大讯飞</a></td><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/ppio.rule">派欧云（ppio）</a></td></tr>
<tr><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleIntelligence.rule">Apple 智能服务</a></td><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/you.rule">AI搜索（you）</a></td></tr>
<tr><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MiniMax.rule">MiniMax大模型</a></td><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Perplexity.rule">Perplexity</a></td></tr>
<tr><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/qoder.rule">AI编程工具（qoder）</a></td><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Midjourney.rule">Midjourney</a></td></tr>
<tr><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part4/4Paradigm.rule">第四范式（4Paradigm）</a></td><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/v0.rule">AI界面生成（v0）</a></td></tr>
<tr><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/aiXcoder.rule">AI编程工具（aiXcoder）</a></td><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Poe.rule">AI聊天聚合（Poe）</a></td></tr>
<tr><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DiSiFanShi.rule">第四范式（DiSiFanShi）</a></td><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Groq.rule">AI推理加速（Groq）</a></td></tr>
<tr><td></td><td></td><td>25</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/kilo.rule">AI编程工具（kilo）</a></td></tr>
<tr><td></td><td></td><td>26</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/bolt.rule">AI应用生成（bolt）</a></td></tr>
<tr><td></td><td></td><td>27</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cohere.rule">AI公司（Cohere）</a></td></tr>
<tr><td></td><td></td><td>28</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/ElevenLabs.rule">ElevenLabs语音</a></td></tr>
<tr><td></td><td></td><td>29</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/h2o-ai.rule">AI平台（h2o-ai）</a></td></tr>
<tr><td></td><td></td><td>30</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HuggingFace.rule">Hugging Face</a></td></tr>
<tr><td></td><td></td><td>31</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/kiro.rule">AI编程工具（kiro）</a></td></tr>
<tr><td></td><td></td><td>32</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Manus.rule">AI智能体（Manus）</a></td></tr>
<tr><td></td><td></td><td>33</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/pika.rule">AI视频生成（pika）</a></td></tr>
<tr><td></td><td></td><td>34</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/cline.rule">AI编程工具（cline）</a></td></tr>
<tr><td></td><td></td><td>35</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/gamma.rule">AI演示文稿（gamma）</a></td></tr>
<tr><td></td><td></td><td>36</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mistral.rule">AI公司（Mistral）</a></td></tr>
<tr><td></td><td></td><td>37</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/phind.rule">AI编程搜索（phind）</a></td></tr>
<tr><td></td><td></td><td>38</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/chutes.rule">AI推理平台（chutes）</a></td></tr>
<tr><td></td><td></td><td>39</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/jasper.rule">AI写作助手（jasper）</a></td></tr>
<tr><td></td><td></td><td>40</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/amazon-q.rule">亚马逊Q（amazon-q）</a></td></tr>
<tr><td></td><td></td><td>41</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/devin.rule">AI编程智能体（devin）</a></td></tr>
<tr><td></td><td></td><td>42</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dify.rule">AI应用开发平台（Dify）</a></td></tr>
<tr><td></td><td></td><td>43</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/lovart.rule">AI设计工具（lovart）</a></td></tr>
<tr><td></td><td></td><td>44</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/runway.rule">AI视频生成（runway）</a></td></tr>
<tr><td></td><td></td><td>45</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/crewai.rule">AI智能体框架（crewai）</a></td></tr>
<tr><td></td><td></td><td>46</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/duck-ai.rule">AI聊天聚合（duck-ai）</a></td></tr>
<tr><td></td><td></td><td>47</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/factory.rule">AI编程平台（factory）</a></td></tr>
<tr><td></td><td></td><td>48</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/luma-ai.rule">AI视频生成（luma-ai）</a></td></tr>
<tr><td></td><td></td><td>49</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Anthropic.rule">AI公司（Anthropic）</a></td></tr>
<tr><td></td><td></td><td>50</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Civitai.rule">AI模型社区（Civitai）</a></td></tr>
<tr><td></td><td></td><td>51</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/comfyui.rule">AI绘图工具（comfyui）</a></td></tr>
<tr><td></td><td></td><td>52</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/descript.rule">音视频编辑（descript）</a></td></tr>
<tr><td></td><td></td><td>53</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/eigent.rule">AI智能体平台（eigent）</a></td></tr>
<tr><td></td><td></td><td>54</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/heygen.rule">AI数字人视频（heygen）</a></td></tr>
<tr><td></td><td></td><td>55</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/lovable.rule">AI应用生成（lovable）</a></td></tr>
<tr><td></td><td></td><td>56</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/openart.rule">AI图像生成（openart）</a></td></tr>
<tr><td></td><td></td><td>57</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/openclaw.rule">AI智能体（openclaw）</a></td></tr>
<tr><td></td><td></td><td>58</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/recraft.rule">AI设计工具（recraft）</a></td></tr>
<tr><td></td><td></td><td>59</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/tabnine.rule">AI代码补全（tabnine）</a></td></tr>
<tr><td></td><td></td><td>60</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YouMind.rule">AI知识工具（YouMind）</a></td></tr>
<tr><td></td><td></td><td>61</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/novita-ai.rule">AI云平台（novita-ai）</a></td></tr>
<tr><td></td><td></td><td>62</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cerebras.rule">AI芯片公司（Cerebras）</a></td></tr>
<tr><td></td><td></td><td>63</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/clipdrop.rule">AI图像工具（clipdrop）</a></td></tr>
<tr><td></td><td></td><td>64</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/continue.rule">AI编程助手（continue）</a></td></tr>
<tr><td></td><td></td><td>65</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/genspark.rule">AI搜索助手（genspark）</a></td></tr>
<tr><td></td><td></td><td>66</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ideogram.rule">AI图像生成（ideogram）</a></td></tr>
<tr><td></td><td></td><td>67</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/lmarena.rule">AI模型竞技场（lmarena）</a></td></tr>
<tr><td></td><td></td><td>68</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/opencode.rule">AI编程工具（opencode）</a></td></tr>
<tr><td></td><td></td><td>69</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/otter-ai.rule">AI会议记录（otter-ai）</a></td></tr>
<tr><td></td><td></td><td>70</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/deepinfra.rule">AI推理平台（deepinfra）</a></td></tr>
<tr><td></td><td></td><td>71</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/grammarly.rule">英文写作助手（grammarly）</a></td></tr>
<tr><td></td><td></td><td>72</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/lmstudio.rule">本地大模型工具（lmstudio）</a></td></tr>
<tr><td></td><td></td><td>73</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/langchain.rule">AI开发框架（langchain）</a></td></tr>
<tr><td></td><td></td><td>74</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/ollama.rule">本地大模型运行工具（ollama）</a></td></tr>
<tr><td></td><td></td><td>75</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/inflection.rule">AI助手公司（inflection）</a></td></tr>
<tr><td></td><td></td><td>76</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/together-ai.rule">AI云平台（together-ai）</a></td></tr>
<tr><td></td><td></td><td>77</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CodeRabbit.rule">AI代码审查（CodeRabbit）</a></td></tr>
<tr><td></td><td></td><td>78</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/replicate.rule">AI模型云平台（replicate）</a></td></tr>
<tr><td></td><td></td><td>79</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/synthesia.rule">AI数字人视频（synthesia）</a></td></tr>
<tr><td></td><td></td><td>80</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/hermes-agent.rule">AI智能体（hermes-agent）</a></td></tr>
<tr><td></td><td></td><td>81</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/leonardo-ai.rule">AI图像生成（leonardo-ai）</a></td></tr>
<tr><td></td><td></td><td>82</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/character-ai.rule">AI角色聊天（character-ai）</a></td></tr>
<tr><td></td><td></td><td>83</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/fireworks-ai.rule">AI推理平台（fireworks-ai）</a></td></tr>
<tr><td></td><td></td><td>84</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/stability-ai.rule">AI图像生成（stability-ai）</a></td></tr>
<tr><td></td><td></td><td>85</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/augment-code.rule">AI编程工具（augment-code）</a></td></tr>
<tr><td></td><td></td><td>86</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/command-code.rule">AI编程工具（command-code）</a></td></tr>
<tr><td></td><td></td><td>87</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OpenRouter.rule">AI模型聚合接口（OpenRouter）</a></td></tr>
<tr><td></td><td></td><td>88</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JetBrainsAI.rule">JetBrains AI编程（JetBrainsAI）</a></td></tr>
<tr><td></td><td></td><td>89</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/adobe-firefly.rule">Adobe AI图像生成（adobe-firefly）</a></td></tr>
<tr><td></td><td></td><td>90</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/black-forest-labs.rule">AI图像模型公司（black-forest-labs）</a></td></tr>
<tr><td></td><td></td><td>91</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/cloudflare-ai.rule">Cloudflare AI服务（cloudflare-ai）</a></td></tr>
</table>

## 新闻

新闻媒体、通讯社与资讯门户类规则。

<table>
<tr><th>序号</th><th>国内（31）</th><th>序号</th><th>国外（30）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TheGuardian.rule">卫报</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BoXun.rule">博讯</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RuanMei.rule">软媒</a></td><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nikkei.rule">日经</a></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TMTPost.rule">钛媒体</a></td><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AFP.rule">法新社</a></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part3/36kr.rule">36氪</a></td><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AP.rule">美联社</a></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TheSun.rule">太阳报</a></td><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleNews.rule">苹果新闻</a></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WeiPhone.rule">威锋网</a></td><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleDaily.rule">苹果日报</a></td></tr>
<tr><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ifanr.rule">爱范儿</a></td><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sankei.rule">产经新闻</a></td></tr>
<tr><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Forbes.rule">福布斯</a></td><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NewsCorp.rule">新闻集团</a></td></tr>
<tr><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Reuters.rule">路透社</a></td><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SingTaoNews.rule">星岛日报</a></td></tr>
<tr><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JieMian.rule">界面新闻</a></td><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Asahi.rule">朝日新闻</a></td></tr>
<tr><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TouTiao.rule">今日头条</a></td><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mainichi.rule">每日新闻</a></td></tr>
<tr><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wasu.rule">华数传媒</a></td><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NYTimes.rule">纽约时报</a></td></tr>
<tr><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SCMP.rule">南华早报</a></td><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/Yomiuri.rule">读卖新闻</a></td></tr>
<tr><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/ThomsonReuters.rule">汤森路透</a></td><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VOA.rule">美国之音</a></td></tr>
<tr><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TheTimes.rule">泰晤士报</a></td><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dailymail.rule">每日邮报</a></td></tr>
<tr><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zaobao.rule">联合早报</a></td><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NYPost.rule">纽约邮报</a></td></tr>
<tr><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CaiXinChuanMei.rule">财新传媒</a></td><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Americasvoice.rule">美国之声</a></td></tr>
<tr><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaNews.rule">中国新闻网</a></td><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WSJ.rule">华尔街日报</a></td></tr>
<tr><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KyodoNews.rule">共同通讯社</a></td><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Huffpost.rule">赫芬顿邮报</a></td></tr>
<tr><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IDG.rule">IDG集团</a></td><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HKETGroup.rule">香港经济日报</a></td></tr>
<tr><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BJYouth.rule">北京青年报</a></td><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cnet.rule">CNET科技</a></td></tr>
<tr><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ComssOne.rule">Comss资讯</a></td><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/Ynet.rule">Ynet新闻</a></td></tr>
<tr><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Globo.rule">Globo传媒</a></td><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part9/9News.rule">9News新闻</a></td></tr>
<tr><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Neowin.rule">Neowin科技</a></td><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part9/9to5.rule">9to5Mac科技</a></td></tr>
<tr><td>25</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gannett.rule">Gannett传媒</a></td><td>25</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CNN.rule">美国有线电视新闻网</a></td></tr>
<tr><td>26</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/Insider.rule">Insider商业</a></td><td>26</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AnandTech.rule">AnandTech科技</a></td></tr>
<tr><td>27</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Phoenix.rule">凤凰网（Phoenix）</a></td><td>27</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TechTimes.rule">TechTimes科技新闻</a></td></tr>
<tr><td>28</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FengHuangWang.rule">凤凰网（FengHuangWang）</a></td><td>28</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Voxmedia.rule">Vox传媒（Voxmedia）</a></td></tr>
<tr><td>29</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KeChuang.rule">科创（KeChuang）</a></td><td>29</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wantmedia.rule">旺旺中时（Wantmedia）</a></td></tr>
<tr><td>30</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GuiGuDongLi.rule">硅谷动力（GuiGuDongLi）</a></td><td>30</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Manorama.rule">马拉雅拉姆新闻（Manorama）</a></td></tr>
<tr><td>31</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SuiShiChuanMei.rule">随视传媒（SuiShiChuanMei）</a></td><td></td><td></td></tr>
</table>

## 信息阅读

百科、小说漫画、学术文献与阅读工具类规则。

<table>
<tr><th>序号</th><th>国内（23）</th><th>序号</th><th>国外（12）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dedao.rule">得到</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wikipedia.rule">维基</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZhangYue.rule">掌阅</a></td><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GlobalScholar.rule">全球学术</a></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Guokr.rule">果壳</a></td><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TaylorFrancis.rule">泰勒弗朗西斯</a></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FanQienovel.rule">番茄小说</a></td><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SCI.rule">学术索引（SCI）</a></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QiMao.rule">七猫小说</a></td><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Oreilly.rule">O'Reilly图书</a></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WikiCN.rule">中文百科</a></td><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Goodreads.rule">Goodreads读书</a></td></tr>
<tr><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JinJiangWenXue.rule">晋江文学</a></td><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Kindle.rule">Kindle电子书阅读</a></td></tr>
<tr><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZhiYinManKe.rule">知音漫客</a></td><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FlipBoard.rule">Flipboard资讯</a></td></tr>
<tr><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Novel.rule">网络小说</a></td><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Picacg.rule">哔咔漫画（Picacg）</a></td></tr>
<tr><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wanfang.rule">万方数据</a></td><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LibGen.rule">创世纪图书馆（LibGen）</a></td></tr>
<tr><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/ShiJiChaoXing.rule">世纪超星</a></td><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Z-library.rule">电子书库（Z-library）</a></td></tr>
<tr><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CNKI.rule">中国知网</a></td><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LondonReal.rule">访谈媒体（LondonReal）</a></td></tr>
<tr><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Clarivate.rule">科睿唯安</a></td><td></td><td></td></tr>
<tr><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Feedly.rule">Feedly阅读器</a></td><td></td><td></td></tr>
<tr><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Books.rule">博客来（Books）</a></td><td></td><td></td></tr>
<tr><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Elsevier.rule">Elsevier学术</a></td><td></td><td></td></tr>
<tr><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/ProQuest.rule">ProQuest学术</a></td><td></td><td></td></tr>
<tr><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Springer.rule">Springer学术</a></td><td></td><td></td></tr>
<tr><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zotero.rule">Zotero 文献管理</a></td><td></td><td></td></tr>
<tr><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChineseAcademyOfSciences.rule">中国科学院文献情报中心</a></td><td></td><td></td></tr>
<tr><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/InoReader.rule">Inoreader阅读器</a></td><td></td><td></td></tr>
<tr><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/ScienceDirect.rule">ScienceDirect 科学文献</a></td><td></td><td></td></tr>
<tr><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AnnasArchive.rule">Anna&#x27;s Archive电子书检索</a></td><td></td><td></td></tr>
</table>

## 网站

搜索、门户与综合网站类规则。

<table>
<tr><th>序号</th><th>国内（16）</th><th>序号</th><th>国外（19）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Baidu.rule">百度</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Google.rule">谷歌</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bing.rule">必应</a></td><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/Yahoo.rule">雅虎</a></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sohu.rule">搜狐</a></td><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Fox.rule">福克斯</a></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sogou.rule">搜狗</a></td><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FOXNOW.rule">福克斯NOW（FOXNOW）</a></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/ShenMa.rule">神马</a></td><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FOXPlus.rule">福克斯Plus（FOXPlus）</a></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaSo.rule">中国搜索</a></td><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wikimedia.rule">维基媒体</a></td></tr>
<tr><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CopyManga.rule">拷贝漫画</a></td><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GoogleSearch.rule">谷歌搜索</a></td></tr>
<tr><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NBCUniversal.rule">NBC环球</a></td><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Emojipedia.rule">表情百科</a></td></tr>
<tr><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/Qwant.rule">Qwant搜索</a></td><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/Yandex.rule">Yandex</a></td></tr>
<tr><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CSPAN.rule">C-SPAN国会</a></td><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AOL.rule">美国在线（AOL）</a></td></tr>
<tr><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Fandom.rule">Fandom百科</a></td><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PChome.rule">PChome电脑网</a></td></tr>
<tr><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ArchiveOfOurOwn.rule">AO3同人作品存档</a></td><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Duckduckgo.rule">DuckDuckGo搜索</a></td></tr>
<tr><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WikiHow.rule">WikiHow百科</a></td><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CBS.rule">哥伦比亚广播公司（CBS）</a></td></tr>
<tr><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Startpage.rule">Startpage搜索</a></td><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DiscoveryPlus.rule">Discovery探索频道</a></td></tr>
<tr><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Scholar.rule">学术搜索（Scholar）</a></td><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NBC.rule">美国全国广播公司（NBC）</a></td></tr>
<tr><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PChomeTW.rule">PChome Online 網路家庭</a></td><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Naver.rule">韩国门户网站（Naver）</a></td></tr>
<tr><td></td><td></td><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WikiDot.rule">维基托管平台（WikiDot）</a></td></tr>
<tr><td></td><td></td><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TaiWanGood.rule">台湾好（TaiWanGood）</a></td></tr>
<tr><td></td><td></td><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/sourcegraph.rule">代码搜索平台（sourcegraph）</a></td></tr>
</table>

## 安防

安防摄像头与智能家居安防类规则，一般选直连。

<table>
<tr><th>序号</th><th>国内（9）</th><th>序号</th><th>国外（1）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SecurityCamera.rule">安防摄像头</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Secom.rule">西科姆（Secom）</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Hikvision.rule">海康威视</a></td><td></td><td></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LvMiLianChuang.rule">绿米联创</a></td><td></td><td></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MiWu.rule">米物（MiWu）</a></td><td></td><td></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Narwal.rule">云鲸扫地机</a></td><td></td><td></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SNodeHome.rule">SNode智能家居</a></td><td></td><td></td></tr>
<tr><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Blurams.rule">Blurams 智能安防</a></td><td></td><td></td></tr>
<tr><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KingSmith.rule">金史密斯（KingSmith）</a></td><td></td><td></td></tr>
<tr><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/ShiNongZhiKe.rule">识农智能科技（ShiNongZhiKe）</a></td><td></td><td></td></tr>
</table>

## 运营商

电信运营商与宽带服务类规则。

<table>
<tr><th>序号</th><th>国内（8）</th><th>序号</th><th>国外（8）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaMobile.rule">中国移动</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ATT.rule">AT&T</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaTelecom.rule">中国电信</a></td><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HKBN.rule">香港宽频</a></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaUnicom.rule">中国联通</a></td><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ATTWatchTV.rule">AT&T电视</a></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaBroadnet.rule">中国广电</a></td><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HKT.rule">香港电讯（HKT）</a></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SmarTone.rule">数码通</a></td><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HiNet.rule">中华电信HiNet</a></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CHT.rule">中华电信</a></td><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Verizon.rule">威瑞森（Verizon）</a></td></tr>
<tr><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PCCW.rule">电讯盈科</a></td><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Telekom.rule">德国电信（Telekom）</a></td></tr>
<tr><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SichuanDirect.rule">运营商分流</a></td><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Ctexcel.rule">中国电信国际（Ctexcel）</a></td></tr>
</table>

## 工作

办公协作、招聘、教育学习类规则。

<table>
<tr><th>序号</th><th>国内（61）</th><th>序号</th><th>国外（28）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QCC.rule">企查查</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IBM.rule">IBM</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AiQiCha.rule">爱企查</a></td><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Evernote.rule">印象笔记</a></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WPS.rule">WPS办公</a></td><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HKU.rule">香港大学</a></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Beisen.rule">北森</a></td><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PolyU.rule">香港理工</a></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WoLai.rule">我来</a></td><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Lark.rule">飞书国际版</a></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Shanbay.rule">扇贝</a></td><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HKedcity.rule">香港教育城</a></td></tr>
<tr><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JueJin.rule">掘金</a></td><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CUHK.rule">香港中文大学</a></td></tr>
<tr><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LiePin.rule">猎聘</a></td><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CityUHK.rule">香港城市大学</a></td></tr>
<tr><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DingTalk.rule">钉钉</a></td><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/EduHK.rule">香港教育大学</a></td></tr>
<tr><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZuoYeBang.rule">作业帮</a></td><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HKBU.rule">香港浸会大学</a></td></tr>
<tr><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Schoopia.rule">同学派</a></td><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HKUST.rule">香港科技大学</a></td></tr>
<tr><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JLC.rule">嘉立创</a></td><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Slack.rule">Slack协作</a></td></tr>
<tr><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Duolingo.rule">多邻国</a></td><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Teams.rule">微软Teams</a></td></tr>
<tr><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XueErSi.rule">学而思</a></td><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Webex.rule">Webex会议</a></td></tr>
<tr><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NowCoder.rule">牛客网</a></td><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Notion.rule">Notion笔记</a></td></tr>
<tr><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YuanFuDao.rule">猿辅导</a></td><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Chegg.rule">Chegg学习平台</a></td></tr>
<tr><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WenJuanXing.rule">问卷星</a></td><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zendesk.rule">Zendesk客服</a></td></tr>
<tr><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YuKeTang.rule">雨课堂</a></td><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/Intercom.rule">Intercom客服</a></td></tr>
<tr><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CSDN.rule">CSDN</a></td><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LivePerson.rule">LivePerson客服</a></td></tr>
<tr><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part1/17zuoye.rule">一起作业</a></td><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zoho.rule">企业办公软件（Zoho）</a></td></tr>
<tr><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BuBeiDanCi.rule">不背单词</a></td><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Salesforce.rule">Salesforce客户管理</a></td></tr>
<tr><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part5/51Job.rule">前程无忧</a></td><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Atlassian.rule">协作软件（Atlassian）</a></td></tr>
<tr><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KhanAcademy.rule">可汗学院</a></td><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Embl.rule">欧洲分子生物学实验室（Embl）</a></td></tr>
<tr><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IntSig.rule">合合信息</a></td><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/W3schools.rule">编程教程站（W3schools）</a></td></tr>
<tr><td>25</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pearson.rule">培生教育</a></td><td>25</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SitePoint.rule">开发者学习站（SitePoint）</a></td></tr>
<tr><td>26</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ImperialCollege.rule">帝国理工</a></td><td>26</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MasterClass.rule">在线大师课（MasterClass）</a></td></tr>
<tr><td>27</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OSChina.rule">开源中国</a></td><td>27</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Skillshare.rule">在线技能课程（Skillshare）</a></td></tr>
<tr><td>28</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HuJiang.rule">沪江教育</a></td><td>28</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YCombinator.rule">创业孵化器（YCombinator）</a></td></tr>
<tr><td>29</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IHuman.rule">洪恩教育</a></td><td></td><td></td></tr>
<tr><td>30</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Chinaz.rule">站长之家</a></td><td></td><td></td></tr>
<tr><td>31</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MIT.rule">麻省理工</a></td><td></td><td></td></tr>
<tr><td>32</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Koolearn.rule">新东方在线</a></td><td></td><td></td></tr>
<tr><td>33</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OUP.rule">牛津大学出版</a></td><td></td><td></td></tr>
<tr><td>34</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JuShuiTan.rule">聚水潭ERP</a></td><td></td><td></td></tr>
<tr><td>35</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part5/51nod.rule">51nod编程</a></td><td></td><td></td></tr>
<tr><td>36</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FlowUs.rule">FlowUs协作</a></td><td></td><td></td></tr>
<tr><td>37</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/Intuit.rule">Intuit财务</a></td><td></td><td></td></tr>
<tr><td>38</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MZed.rule">MZed影视教育</a></td><td></td><td></td></tr>
<tr><td>39</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/edX.rule">edX 在线课程</a></td><td></td><td></td></tr>
<tr><td>40</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SciHub.rule">Sci-Hub学术</a></td><td></td><td></td></tr>
<tr><td>41</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/Udacity.rule">Udacity教育</a></td><td></td><td></td></tr>
<tr><td>42</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zoom.rule">Zoom 视频会议</a></td><td></td><td></td></tr>
<tr><td>43</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/Udemy.rule">Udemy 在线课程</a></td><td></td><td></td></tr>
<tr><td>44</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QiXin.rule">企查宝（QiXin）</a></td><td></td><td></td></tr>
<tr><td>45</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CKJR.rule">创客匠人（CKJR）</a></td><td></td><td></td></tr>
<tr><td>46</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Collabora.rule">Collabora办公</a></td><td></td><td></td></tr>
<tr><td>47</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Egghead.rule">Egghead编程教程</a></td><td></td><td></td></tr>
<tr><td>48</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Laracasts.rule">Laracasts教程</a></td><td></td><td></td></tr>
<tr><td>49</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/Qyyjt.rule">企业云集（Qyyjt）</a></td><td></td><td></td></tr>
<tr><td>50</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Trello.rule">Trello 项目管理</a></td><td></td><td></td></tr>
<tr><td>51</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Code.rule">Code.org编程教育</a></td><td></td><td></td></tr>
<tr><td>52</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UOLiv.rule">利物浦大学（UOLiv）</a></td><td></td><td></td></tr>
<tr><td>53</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Coursera.rule">Coursera 在线课程</a></td><td></td><td></td></tr>
<tr><td>54</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Brilliant.rule">Brilliant 在线学习</a></td><td></td><td></td></tr>
<tr><td>55</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Codecademy.rule">Codecademy编程学习</a></td><td></td><td></td></tr>
<tr><td>56</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LinakeSi.rule">乐言科技（LinakeSi）</a></td><td></td><td></td></tr>
<tr><td>57</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Codeforces.rule">Codeforces 编程竞赛</a></td><td></td><td></td></tr>
<tr><td>58</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Feishu.rule">飞书 字节跳动企业协作办公平台</a></td><td></td><td></td></tr>
<tr><td>59</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FreeCodeCamp.rule">FreeCodeCamp编程学习</a></td><td></td><td></td></tr>
<tr><td>60</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Teambition.rule">项目协作平台（Teambition）</a></td><td></td><td></td></tr>
<tr><td>61</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SMTiaoJiaoShi.rule">教师平台（SMTiaoJiaoShi）</a></td><td></td><td></td></tr>
</table>

## 工具

浏览器、下载、开发与日常实用工具类规则。

<table>
<tr><th>序号</th><th>国内（101）</th><th>序号</th><th>国外（58）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IPCheck.rule">IP检测</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleMail.rule">苹果邮箱</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/Quark.rule">夸克</a></td><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RedHat.rule">红帽</a></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/Xunlei.rule">迅雷</a></td><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GoogleEarth.rule">谷歌地球</a></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Agora.rule">声网</a></td><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GoogleVoice.rule">谷歌语音</a></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HanYi.rule">汉仪</a></td><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Polymer.rule">谷歌Polymer</a></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChuangKeTie.rule">创客贴</a></td><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Adobe.rule">Adobe</a></td></tr>
<tr><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Antutu.rule">安兔兔</a></td><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Typekit.rule">Typekit字体</a></td></tr>
<tr><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Developer.rule">开发者</a></td><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nginx.rule">Nginx</a></td></tr>
<tr><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LuDaShi.rule">鲁大师</a></td><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WIX.rule">Wix建站</a></td></tr>
<tr><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DuiTang.rule">堆糖图片</a></td><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WeType.rule">微信输入法</a></td></tr>
<tr><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CowTransfer.rule">奶牛快传</a></td><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/dia-browser.rule">Dia浏览器</a></td></tr>
<tr><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OpenSourceInsights.rule">开源分析</a></td><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/zed.rule">Zed编辑器</a></td></tr>
<tr><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IShuMei.rule">数美安全</a></td><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gettyimages.rule">Getty图片</a></td></tr>
<tr><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Arphic.rule">文鼎科技</a></td><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/Imgur.rule">Imgur图床</a></td></tr>
<tr><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Morisawa.rule">森泽字体</a></td><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/Jfrog.rule">JFrog软件</a></td></tr>
<tr><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RemoteControl.rule">远程控制</a></td><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/Qt.rule">Qt跨平台框架</a></td></tr>
<tr><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Communication.rule">通信服务</a></td><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Spark.rule">Spark邮件</a></td></tr>
<tr><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Kingsoft.rule">金山软件</a></td><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Swift.rule">Swift编程</a></td></tr>
<tr><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TeX.rule">TeX排版</a></td><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/Jquery.rule">jQuery库</a></td></tr>
<tr><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UC.rule">UC浏览器</a></td><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Comodo.rule">Comodo安全</a></td></tr>
<tr><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WenShuShu.rule">文叔叔传输</a></td><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Flurry.rule">Flurry分析</a></td></tr>
<tr><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OuPeng.rule">欧朋浏览器</a></td><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Protonmail.rule">Proton邮箱</a></td></tr>
<tr><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pgyer.rule">蒲公英内测</a></td><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Python.rule">Python编程</a></td></tr>
<tr><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Golang.rule">Go编程语言</a></td><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MicrosoftEdge.rule">微软Edge浏览器</a></td></tr>
<tr><td>25</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Tonec.rule">IDM下载器</a></td><td>25</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GitHub.rule">GitHub代码托管平台</a></td></tr>
<tr><td>26</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XD.rule">XD设计社区</a></td><td>26</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GitBook.rule">GitBook文档</a></td></tr>
<tr><td>27</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TencentDev.rule">腾讯开发服务</a></td><td>27</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Keybase.rule">Keybase加密</a></td></tr>
<tr><td>28</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CNB.rule">CNB代码托管</a></td><td>28</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mailru.rule">Mail.ru邮箱</a></td></tr>
<tr><td>29</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Corel.rule">Corel软件</a></td><td>29</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mozilla.rule">Mozilla火狐</a></td></tr>
<tr><td>30</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ImgBB.rule">ImgBB图片</a></td><td>30</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Tutanota.rule">Tuta 加密邮件</a></td></tr>
<tr><td>31</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VoIP.rule">VoIP 通信</a></td><td>31</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/Unity.rule">Unity游戏引擎</a></td></tr>
<tr><td>32</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleDev.rule">Apple开发者</a></td><td>32</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wordpress.rule">WordPress</a></td></tr>
<tr><td>33</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dart.rule">Dart编程语言</a></td><td>33</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Faronics.rule">Faronics软件</a></td></tr>
<tr><td>34</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Envato.rule">Envato创意</a></td><td>34</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GitLab.rule">GitLab代码托管</a></td></tr>
<tr><td>35</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Framer.rule">Framer设计</a></td><td>35</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mail.rule">邮件服务（Mail）</a></td></tr>
<tr><td>36</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Glyphs.rule">Glyphs字体</a></td><td>36</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part3/3Type.rule">字体设计（3Type）</a></td></tr>
<tr><td>37</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/InShot.rule">InShot编辑</a></td><td>37</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Apkpure.rule">APKPure应用下载</a></td></tr>
<tr><td>38</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TheLinuxFoundation.rule">Linux基金会</a></td><td>38</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TrustWave.rule">Trustwave安全</a></td></tr>
<tr><td>39</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Lumion.rule">Lumion渲染</a></td><td>39</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/APKCombo.rule">APKCombo应用下载</a></td></tr>
<tr><td>40</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Madshi.rule">Madshi渲染</a></td><td>40</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Atomdata.rule">Atomdata数据分析</a></td></tr>
<tr><td>41</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Opera.rule">Opera浏览器</a></td><td>41</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Autodesk.rule">Autodesk 欧特克</a></td></tr>
<tr><td>42</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Perl.rule">Perl编程语言</a></td><td>42</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BrightCove.rule">Brightcove视频</a></td></tr>
<tr><td>43</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pugpig.rule">Pugpig出版</a></td><td>43</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Flutter.rule">Flutter跨平台框架</a></td></tr>
<tr><td>44</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Ruby.rule">Ruby编程语言</a></td><td>44</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sumkoo.rule">网络服务（Sumkoo）</a></td></tr>
<tr><td>45</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Twilio.rule">Twilio通信</a></td><td>45</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TeamViewer.rule">TeamViewer远程</a></td></tr>
<tr><td>46</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wistia.rule">Wistia视频</a></td><td>46</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Electron.rule">Electron跨平台框架</a></td></tr>
<tr><td>47</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Blender.rule">Blender三维</a></td><td>47</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/Jetbrains.rule">JetBrains开发工具</a></td></tr>
<tr><td>48</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Brave.rule">Brave 浏览器</a></td><td>48</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OKAApps.rule">应用下载站（OKAApps）</a></td></tr>
<tr><td>49</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/EpicBrowser.rule">Epic隐私浏览器</a></td><td>49</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/replit.rule">在线编程平台（replit）</a></td></tr>
<tr><td>50</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Linguee.rule">Linguee翻译</a></td><td>50</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IEEE.rule">电气电子工程师学会（IEEE）</a></td></tr>
<tr><td>51</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MDN.rule">MDN Web文档</a></td><td>51</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/iTalkBB.rule">网络电话服务（iTalkBB）</a></td></tr>
<tr><td>52</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MXRoute.rule">MXRoute邮件</a></td><td>52</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FontsInUse.rule">字体案例库（FontsInUse）</a></td></tr>
<tr><td>53</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MyFonts.rule">MyFonts字体</a></td><td>53</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Contentful.rule">内容管理平台（Contentful）</a></td></tr>
<tr><td>54</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OpenJSFoundation.rule">OpenJS基金会</a></td><td>54</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Haveibeenpwned.rule">HaveIBeenPwned泄露查询</a></td></tr>
<tr><td>55</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Rust.rule">Rust 语言生态</a></td><td>55</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SublimeText.rule">文本编辑器（SublimeText）</a></td></tr>
<tr><td>56</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Scala.rule">Scala编程语言</a></td><td>56</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/ServicePipe.rule">网络安全服务（ServicePipe）</a></td></tr>
<tr><td>57</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TheType.rule">TheType字体</a></td><td>57</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TranslateWiki.rule">翻译协作平台（TranslateWiki）</a></td></tr>
<tr><td>58</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WISeKey.rule">WISeKey安全</a></td><td>58</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Anaconda.rule">Python数据科学平台（Anaconda）</a></td></tr>
<tr><td>59</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WebType.rule">WebType字体</a></td><td></td><td></td></tr>
<tr><td>60</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zscaler.rule">Zscaler安全</a></td><td></td><td></td></tr>
<tr><td>61</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Apifox.rule">Apifox接口工具</a></td><td></td><td></td></tr>
<tr><td>62</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Canva.rule">Canva 在线设计</a></td><td></td><td></td></tr>
<tr><td>63</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dribbble.rule">Dribbble设计</a></td><td></td><td></td></tr>
<tr><td>64</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Figma.rule">Figma 设计协作</a></td><td></td><td></td></tr>
<tr><td>65</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FontShop.rule">FontShop字体</a></td><td></td><td></td></tr>
<tr><td>66</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ImageBam.rule">ImageBam图片</a></td><td></td><td></td></tr>
<tr><td>67</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Linotype.rule">Linotype字体</a></td><td></td><td></td></tr>
<tr><td>68</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Monotype.rule">Monotype字体</a></td><td></td><td></td></tr>
<tr><td>69</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pawchive.rule">Pawchive图片</a></td><td></td><td></td></tr>
<tr><td>70</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Progress.rule">Progress软件</a></td><td></td><td></td></tr>
<tr><td>71</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RSSHub.rule">RSSHub聚合工具</a></td><td></td><td></td></tr>
<tr><td>72</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/RealType.rule">RealType字体</a></td><td></td><td></td></tr>
<tr><td>73</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zeplin.rule">Zeplin设计交付</a></td><td></td><td></td></tr>
<tr><td>74</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MailCom.rule">mail.com邮件</a></td><td></td><td></td></tr>
<tr><td>75</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ApiPost.rule">ApiPost接口工具</a></td><td></td><td></td></tr>
<tr><td>76</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FastStone.rule">FastStone看图</a></td><td></td><td></td></tr>
<tr><td>77</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Fonts.rule">Fonts.com字体</a></td><td></td><td></td></tr>
<tr><td>78</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Haskell.rule">Haskell编程语言</a></td><td></td><td></td></tr>
<tr><td>79</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ImageCurl.rule">ImageCurl图片</a></td><td></td><td></td></tr>
<tr><td>80</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Kaggle.rule">Kaggle 数据科学</a></td><td></td><td></td></tr>
<tr><td>81</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SpaceMail.rule">SpaceMail邮件</a></td><td></td><td></td></tr>
<tr><td>82</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ImageShack.rule">ImageShack图片</a></td><td></td><td></td></tr>
<tr><td>83</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/ImageTwist.rule">ImageTwist图片</a></td><td></td><td></td></tr>
<tr><td>84</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mocha.rule">Mocha.js测试框架</a></td><td></td><td></td></tr>
<tr><td>85</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PostImages.rule">PostImages图片</a></td><td></td><td></td></tr>
<tr><td>86</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Typography.rule">Typography字体</a></td><td></td><td></td></tr>
<tr><td>87</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Codeberg.rule">Codeberg 代码托管</a></td><td></td><td></td></tr>
<tr><td>88</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Fastlane.rule">Fastlane自动化发布</a></td><td></td><td></td></tr>
<tr><td>89</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FontAwesome.rule">FontAwesome图标</a></td><td></td><td></td></tr>
<tr><td>90</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Launchpad.rule">Launchpad代码托管</a></td><td></td><td></td></tr>
<tr><td>91</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SourceHut.rule">SourceHut代码托管</a></td><td></td><td></td></tr>
<tr><td>92</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TypeNetwork.rule">TypeNetwork字体</a></td><td></td><td></td></tr>
<tr><td>93</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MicrosoftDev.rule">Microsoft 开发服务</a></td><td></td><td></td></tr>
<tr><td>94</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Coding.rule">Coding.net代码托管</a></td><td></td><td></td></tr>
<tr><td>95</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FontExplorer.rule">FontExplorer字体</a></td><td></td><td></td></tr>
<tr><td>96</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TempMail.rule">临时邮箱（TempMail）</a></td><td></td><td></td></tr>
<tr><td>97</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BaiFenDian.rule">百分点（BaiFenDian）</a></td><td></td><td></td></tr>
<tr><td>98</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/ReadTheDocs.rule">Read the Docs 文档服务</a></td><td></td><td></td></tr>
<tr><td>99</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Marketing.rule">思杰马克丁软件（Marketing）</a></td><td></td><td></td></tr>
<tr><td>100</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BetterExplained.rule">BetterExplained数学编程</a></td><td></td><td></td></tr>
<tr><td>101</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bootcss.rule">Bootstrap中文网（Bootcss）</a></td><td></td><td></td></tr>
</table>

## 系统工具

云服务、CDN、证书、DNS 与系统级服务类规则。

<table>
<tr><th>序号</th><th>国内（145）</th><th>序号</th><th>国外（86）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/China.rule">国内直连</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TestFlight.rule">TestFlight</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cisco.rule">思科</a></td><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Apple.rule">苹果服务</a></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Maocloud.rule">猫云</a></td><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Microsoft.rule">微软服务</a></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Direct.rule">直连</a></td><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Proxy.rule">国外代理</a></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Synology.rule">群晖</a></td><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleAPNs.rule">苹果推送</a></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QiNiuYun.rule">七牛云</a></td><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleCDN.rule">苹果CDN</a></td></tr>
<tr><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UCloud.rule">优刻得</a></td><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/iCloud.rule">iCloud</a></td></tr>
<tr><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UbuntuKylin.rule">优麒麟</a></td><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleID.rule">Apple ID</a></td></tr>
<tr><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JianGuoYun.rule">坚果云</a></td><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/iCloudPrivateRelay.rule">iCloud隐私中继</a></td></tr>
<tr><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CTYun.rule">天翼云</a></td><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GoogleDrive.rule">谷歌云盘</a></td></tr>
<tr><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QiAnXin.rule">奇安信</a></td><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GoogleFCM.rule">谷歌推送</a></td></tr>
<tr><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Aliyun.rule">阿里云</a></td><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Android.rule">安卓系统</a></td></tr>
<tr><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AliyunDrive.rule">阿里云盘</a></td><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AMP.rule">谷歌AMP加速</a></td></tr>
<tr><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AlibabaDirect.rule">阿里生态直连</a></td><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MicrosoftPKI.rule">微软证书</a></td></tr>
<tr><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaIPs.rule">中国IP</a></td><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Azure.rule">微软Azure云</a></td></tr>
<tr><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChengTongWangPan.rule">城通网盘</a></td><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OneDrive.rule">OneDrive云盘</a></td></tr>
<tr><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TianWeiChengXin.rule">天威诚信</a></td><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/Oracle.rule">甲骨文云</a></td></tr>
<tr><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AnTianKeJi.rule">安天科技</a></td><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AmazonTrust.rule">亚马逊证书</a></td></tr>
<tr><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PasswordManager.rule">密码管理</a></td><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AWS.rule">亚马逊云（AWS）</a></td></tr>
<tr><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MIUIPrivacy.rule">小米隐私</a></td><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AmazonIP.rule">亚马逊IP（AmazonIP）</a></td></tr>
<tr><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GeeTest.rule">极验验证</a></td><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GlobalCloud.rule">全球云计算</a></td></tr>
<tr><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Deepin.rule">深度科技</a></td><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Global.rule">国外代理集</a></td></tr>
<tr><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Volcengine.rule">火山引擎</a></td><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MEGA.rule">MEGA云盘</a></td></tr>
<tr><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/ByteDanceDirect.rule">字节系全域直连</a></td><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GlobalNetDisk.rule">全球网盘服务</a></td></tr>
<tr><td>25</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WangSuKeJi.rule">网宿科技</a></td><td>25</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DoH.rule">加密 DNS</a></td></tr>
<tr><td>26</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WangXinKeJi.rule">网心科技</a></td><td>26</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HongKongPost.rule">香港邮政证书</a></td></tr>
<tr><td>27</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WebArchive.rule">网络存档</a></td><td>27</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/ProxyLite.rule">国外代理轻量版</a></td></tr>
<tr><td>28</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HuaweiCloud.rule">华为云计算</a></td><td>28</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GlobalCDN.rule">全球CDN服务</a></td></tr>
<tr><td>29</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JingDongCloud.rule">京东云计算</a></td><td>29</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dubox.rule">百度网盘国际版</a></td></tr>
<tr><td>30</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part1/115.rule">115网盘</a></td><td>30</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Debian.rule">Debian系统</a></td></tr>
<tr><td>31</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TencentCloud.rule">腾讯云计算</a></td><td>31</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dynu.rule">Dynu动态域名</a></td></tr>
<tr><td>32</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TencentDirect.rule">腾讯生态直连</a></td><td>32</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Fedora.rule">Fedora系统</a></td></tr>
<tr><td>33</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DNSPod.rule">腾讯云DNS解析（DNSPod）</a></td><td>33</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PikPak.rule">PikPak云盘</a></td></tr>
<tr><td>34</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NTPService.rule">NTP服务</a></td><td>34</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Redis.rule">Redis数据库</a></td></tr>
<tr><td>35</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BaiduCloud.rule">百度云计算</a></td><td>35</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/Ubuntu.rule">Ubuntu系统</a></td></tr>
<tr><td>36</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BaiduDirect.rule">百度系直连</a></td><td>36</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Akamai.rule">Akamai云服务</a></td></tr>
<tr><td>37</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NeteaseCloud.rule">网易云计算</a></td><td>37</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Buypass.rule">Buypass证书</a></td></tr>
<tr><td>38</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NetEaseDirect.rule">网易系直连</a></td><td>38</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DNS.rule">域名解析（DNS）</a></td></tr>
<tr><td>39</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KingsoftCloud.rule">金山云计算</a></td><td>39</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dropbox.rule">Dropbox云盘</a></td></tr>
<tr><td>40</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part3/360Cloud.rule">360云计算</a></td><td>40</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DtDNS.rule">DtDNS动态域名</a></td></tr>
<tr><td>41</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ASN-lite.rule">ASN-轻量</a></td><td>41</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Fastly.rule">Fastly云服务</a></td></tr>
<tr><td>42</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CAS.rule">CA证书机构</a></td><td>42</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Heroku.rule">Heroku云平台</a></td></tr>
<tr><td>43</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/ESET.rule">ESET杀毒</a></td><td>43</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OpenWrt.rule">OpenWrt系统</a></td></tr>
<tr><td>44</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GMOInternet.rule">GMO互联网</a></td><td>44</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Picsee.rule">PicSee短链接</a></td></tr>
<tr><td>45</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NICru.rule">RU域名注册</a></td><td>45</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Reabble.rule">Reabble推送</a></td></tr>
<tr><td>46</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TWCA.rule">TWCA证书</a></td><td>46</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sectigo.rule">Sectigo证书</a></td></tr>
<tr><td>47</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DDNS.rule">动态域名解析</a></td><td>47</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TeraBox.rule">TeraBox云盘</a></td></tr>
<tr><td>48</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaMaxNoIP.rule">国内域名合集</a></td><td>48</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/Upai.rule">又拍云（Upai）</a></td></tr>
<tr><td>49</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TrustAsia.rule">天威诚信证书</a></td><td>49</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cloudflare.rule">Cloudflare</a></td></tr>
<tr><td>50</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Container.rule">容器与云原生</a></td><td>50</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CloudflareIPFS.rule">Cloudflare IPFS网关（CloudflareIPFS）</a></td></tr>
<tr><td>51</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ConnectivityCheck.rule">网络连通检测</a></td><td>51</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DigiCert.rule">DigiCert证书</a></td></tr>
<tr><td>52</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SymantecPKI.rule">赛门铁克证书</a></td><td>52</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Docker.rule">Docker容器平台</a></td></tr>
<tr><td>53</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CommonDirect.rule">常用服务直连</a></td><td>53</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DynDNS.rule">DynDNS动态域名</a></td></tr>
<tr><td>54</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleProxy.rule">Apple代理</a></td><td>54</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MongoDB.rule">MongoDB数据库</a></td></tr>
<tr><td>55</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleFirmware.rule">Apple固件</a></td><td>55</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/Jsdelivr.rule">jsDelivr加速</a></td></tr>
<tr><td>56</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ApplePKI.rule">Apple证书</a></td><td>56</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/Identrust.rule">Identrust证书</a></td></tr>
<tr><td>57</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleDirect.rule">Apple 直连</a></td><td>57</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NaSDDNS.rule">NaSDDNS动态域名</a></td></tr>
<tr><td>58</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AkamaiCloud.rule">Akamai云计算</a></td><td>58</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Speedtest.rule">Speedtest测速</a></td></tr>
<tr><td>59</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleUpdate.rule">Apple 更新服务</a></td><td>59</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/StarfieldTech.rule">Starfield证书</a></td></tr>
<tr><td>60</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FindMy.rule">苹果查找（FindMy）</a></td><td>60</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CDN77.rule">CDN服务（CDN77）</a></td></tr>
<tr><td>61</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Anexia.rule">Anexia云</a></td><td>61</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cloudcone.rule">CloudCone云服务</a></td></tr>
<tr><td>62</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Beget.rule">Beget托管</a></td><td>62</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Drweb.rule">大蜘蛛杀毒（Drweb）</a></td></tr>
<tr><td>63</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gandi.rule">Gandi域名</a></td><td>63</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dwion.rule">CDN服务（Dwion）</a></td></tr>
<tr><td>64</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NPM.rule">NPM 包管理</a></td><td>64</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GlobalSign.rule">GlobalSign证书</a></td></tr>
<tr><td>65</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/URLShortener.rule">URL 短链接</a></td><td>65</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GrapheneOS.rule">GrapheneOS系统</a></td></tr>
<tr><td>66</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XEdge.rule">XEdge加速</a></td><td>66</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HashiCorp.rule">HashiCorp云工具</a></td></tr>
<tr><td>67</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SystemOTA.rule">iOS系统升级</a></td><td>67</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LastPass.rule">LastPass密码管理</a></td></tr>
<tr><td>68</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XTom.rule">xTom服务器</a></td><td>68</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Limelight.rule">Limelight云服务</a></td></tr>
<tr><td>69</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QNAP.rule">威联通QNAP</a></td><td>69</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PoloCloud.rule">PoloCloud云服务</a></td></tr>
<tr><td>70</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Lan.rule">本地局域网地址</a></td><td>70</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Scaleflex.rule">Scaleflex图片云</a></td></tr>
<tr><td>71</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Antivirus.rule">杀毒与安全软件</a></td><td>71</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Npmjs.rule">npm包管理（Npmjs）</a></td></tr>
<tr><td>72</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Certum.rule">Certum证书</a></td><td>72</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/Unbreak.rule">直连修正（Unbreak）</a></td></tr>
<tr><td>73</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaIPsBGP.rule">中国IP段BGP</a></td><td>73</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Vercel.rule">云部署平台（Vercel）</a></td></tr>
<tr><td>74</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DMIT.rule">DMIT云服务器</a></td><td>74</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CloudNS.rule">DNS服务（CloudNS）</a></td></tr>
<tr><td>75</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gitee.rule">Gitee 码云</a></td><td>75</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Kubernetes.rule">Kubernetes容器编排</a></td></tr>
<tr><td>76</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Hetzner.rule">Hetzner云</a></td><td>76</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PageCDN.rule">CDN服务（PageCDN）</a></td></tr>
<tr><td>77</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NetCup.rule">NetCup托管</a></td><td>77</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/Quantil.rule">CDN服务（Quantil）</a></td></tr>
<tr><td>78</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Polyv.rule">Polyv视频云</a></td><td>78</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QuickConnect.rule">群晖QuickConnect</a></td></tr>
<tr><td>79</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/REGru.rule">REG.RU域名</a></td><td>79</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DigitalOcean.rule">DigitalOcean云服务</a></td></tr>
<tr><td>80</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SB.rule">SB DNS服务</a></td><td>80</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OpenSpeedTest.rule">OpenSpeedTest测速</a></td></tr>
<tr><td>81</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Termux.rule">Termux终端</a></td><td>81</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/StackPath.rule">CDN服务（StackPath）</a></td></tr>
<tr><td>82</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WiFiMaster.rule">WiFi万能钥匙</a></td><td>82</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Verisign.rule">域名与证书服务（Verisign）</a></td></tr>
<tr><td>83</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZDNS.rule">国家工程研究中心</a></td><td>83</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SourceForge.rule">开源软件托管（SourceForge）</a></td></tr>
<tr><td>84</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaNoMedia.rule">中国大陆（无媒体）</a></td><td>84</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Canonical.rule">Ubuntu母公司（Canonical）</a></td></tr>
<tr><td>85</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AmazonCloud.rule">Amazon云计算</a></td><td>85</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ArchLinux.rule">Arch Linux系统（ArchLinux）</a></td></tr>
<tr><td>86</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Actalis.rule">Actalis证书</a></td><td>86</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HurricaneElectric.rule">网络服务商（HurricaneElectric）</a></td></tr>
<tr><td>87</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AdobeActivation.rule">Adobe激活验证</a></td><td></td><td></td></tr>
<tr><td>88</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GoDaddy.rule">GoDaddy域名</a></td><td></td><td></td></tr>
<tr><td>89</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Linux.rule">Linux操作系统</a></td><td></td><td></td></tr>
<tr><td>90</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PixHost.rule">PixHost图片</a></td><td></td><td></td></tr>
<tr><td>91</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SSLCom.rule">SSL.com证书</a></td><td></td><td></td></tr>
<tr><td>92</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Selectel.rule">Selectel云</a></td><td></td><td></td></tr>
<tr><td>93</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Timeweb.rule">Timeweb托管</a></td><td></td><td></td></tr>
<tr><td>94</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IXsystems.rule">TrueNAS存储</a></td><td></td><td></td></tr>
<tr><td>95</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/VMware.rule">VMware虚拟化</a></td><td></td><td></td></tr>
<tr><td>96</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Vaptcha.rule">Vaptcha验证</a></td><td></td><td></td></tr>
<tr><td>97</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Vultr.rule">Vultr云服务器</a></td><td></td><td></td></tr>
<tr><td>98</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaMax.rule">国内网站/IP合集</a></td><td></td><td></td></tr>
<tr><td>99</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NGAA.rule">新流云（NGAA）</a></td><td></td><td></td></tr>
<tr><td>100</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IPFS.rule">IPFS 分布式存储</a></td><td></td><td></td></tr>
<tr><td>101</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/Imgix.rule">Imgix图片CDN</a></td><td></td><td></td></tr>
<tr><td>102</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MikroTik.rule">MikroTik路由</a></td><td></td><td></td></tr>
<tr><td>103</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HCaptcha.rule">hCaptcha验证</a></td><td></td><td></td></tr>
<tr><td>104</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UPYun.rule">又拍云（UPYun）</a></td><td></td><td></td></tr>
<tr><td>105</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PrivateIPDirect.rule">国内IP与内网地址段</a></td><td></td><td></td></tr>
<tr><td>106</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Entrust.rule">Entrust证书认证</a></td><td></td><td></td></tr>
<tr><td>107</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Netlify.rule">Netlify网站托管</a></td><td></td><td></td></tr>
<tr><td>108</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PStorage.rule">PStorage云存储</a></td><td></td><td></td></tr>
<tr><td>109</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Sentry.rule">Sentry 错误监控</a></td><td></td><td></td></tr>
<tr><td>110</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Spaceship.rule">Spaceship域名</a></td><td></td><td></td></tr>
<tr><td>111</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SwissSign.rule">SwissSign证书</a></td><td></td><td></td></tr>
<tr><td>112</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LanZou.rule">蓝奏云（LanZou）</a></td><td></td><td></td></tr>
<tr><td>113</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QingCloud.rule">青云QingCloud</a></td><td></td><td></td></tr>
<tr><td>114</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaMaxNoMedia.rule">中国大陆大合集（无媒体）</a></td><td></td><td></td></tr>
<tr><td>115</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AndroidDownload.rule">Android 应用下载</a></td><td></td><td></td></tr>
<tr><td>116</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GoogleRegistry.rule">Google 域名注册服务</a></td><td></td><td></td></tr>
<tr><td>117</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MicrosoftProxy.rule">Microsoft 代理</a></td><td></td><td></td></tr>
<tr><td>118</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Certinomis.rule">Certinomis证书</a></td><td></td><td></td></tr>
<tr><td>119</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Homebrew.rule">Homebrew包管理器</a></td><td></td><td></td></tr>
<tr><td>120</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NoIP.rule">No-IP 动态 DNS</a></td><td></td><td></td></tr>
<tr><td>121</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Tailscale.rule">Tailscale 组网</a></td><td></td><td></td></tr>
<tr><td>122</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaIPs_No_IPv6.rule">中国IP段（无IPv6）</a></td><td></td><td></td></tr>
<tr><td>123</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part1/1Password.rule">1Password密码管理</a></td><td></td><td></td></tr>
<tr><td>124</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ASN-CN.rule">中国ASN（ASN-CN）</a></td><td></td><td></td></tr>
<tr><td>125</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CasImages.rule">Casimages图片托管</a></td><td></td><td></td></tr>
<tr><td>126</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IPs-CN.rule">中国IP段（IPs-CN）</a></td><td></td><td></td></tr>
<tr><td>127</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bitwarden.rule">Bitwarden 密码管理</a></td><td></td><td></td></tr>
<tr><td>128</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/Cloudinary.rule">Cloudinary图片管理</a></td><td></td><td></td></tr>
<tr><td>129</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CyberTrust.rule">CyberTrust证书认证</a></td><td></td><td></td></tr>
<tr><td>130</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partU/UsersDrive.rule">UsersDrive文件托管</a></td><td></td><td></td></tr>
<tr><td>131</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Download.rule">下载服务（Download）</a></td><td></td><td></td></tr>
<tr><td>132</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LanZouYun.rule">蓝奏云（LanZouYun）</a></td><td></td><td></td></tr>
<tr><td>133</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaDNS.rule">中国DNS（ChinaDNS）</a></td><td></td><td></td></tr>
<tr><td>134</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/StaticFile.rule">Staticfile前端CDN</a></td><td></td><td></td></tr>
<tr><td>135</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/V8.rule">V8 JavaScript引擎</a></td><td></td><td></td></tr>
<tr><td>136</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TendCloud.rule">腾云数据（TendCloud）</a></td><td></td><td></td></tr>
<tr><td>137</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaASN.rule">中国ASN（ChinaASN）</a></td><td></td><td></td></tr>
<tr><td>138</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/STUN.rule">STUN / WebRTC 服务</a></td><td></td><td></td></tr>
<tr><td>139</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZhiYunZhong.rule">智云众（ZhiYunZhong）</a></td><td></td><td></td></tr>
<tr><td>140</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ArchiveToday.rule">Archive.today网页快照</a></td><td></td><td></td></tr>
<tr><td>141</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaTest.rule">国内网络测试（ChinaTest）</a></td><td></td><td></td></tr>
<tr><td>142</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YunFanJiaSu.rule">云帆加速（YunFanJiaSu）</a></td><td></td><td></td></tr>
<tr><td>143</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WeiZhiYunDong.rule">微至云动（WeiZhiYunDong）</a></td><td></td><td></td></tr>
<tr><td>144</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CloudConvert.rule">在线格式转换（CloudConvert）</a></td><td></td><td></td></tr>
<tr><td>145</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LetsEncrypt.rule">Let&#x27;s Encrypt SSL证书</a></td><td></td><td></td></tr>
</table>

## 医疗

医疗健康、健身与保健类规则。

<table>
<tr><th>序号</th><th>国内（8）</th><th>序号</th><th>国外（4）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TaiKang.rule">泰康</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partE/Enfa.rule">美赞臣</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DingXiangYuan.rule">丁香园</a></td><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FitnessPlus.rule">苹果健身+</a></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Durex.rule">杜蕾斯</a></td><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MeadJohnson.rule">美赞臣营养</a></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/Keep.rule">Keep健身</a></td><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Movefree.rule">MoveFree保健</a></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mucinex.rule">Mucinex感冒药</a></td><td></td><td></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nurofen.rule">Nurofen布洛芬</a></td><td></td><td></td></tr>
<tr><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Strepsils.rule">Strepsils润喉</a></td><td></td><td></td></tr>
<tr><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Technogym.rule">Technogym健身</a></td><td></td><td></td></tr>
</table>

## 其他

硬件厂商、天气、房产及其他未归入以上类别的规则。

<table>
<tr><th>序号</th><th>国内（60）</th><th>序号</th><th>国外（13）</th></tr>
<tr><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/ByteDance.rule">字节跳动</a></td><td>1</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LG.rule">LG</a></td></tr>
<tr><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiaoMi.rule">小米</a></td><td>2</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Nvidia.rule">英伟达</a></td></tr>
<tr><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Anker.rule">安克</a></td><td>3</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/Intel.rule">英特尔</a></td></tr>
<tr><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OnePlus.rule">一加</a></td><td>4</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Westerndigital.rule">西部数据</a></td></tr>
<tr><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Samsung.rule">三星</a></td><td>5</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AMD.rule">AMD超威</a></td></tr>
<tr><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/LeJu.rule">乐居</a></td><td>6</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CalgonCarbon.rule">卡尔冈炭素</a></td></tr>
<tr><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Huawei.rule">华为</a></td><td>7</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SpaceX.rule">SpaceX</a></td></tr>
<tr><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ASUS.rule">华硕</a></td><td>8</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Beats.rule">Beats耳机</a></td></tr>
<tr><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Acer.rule">宏碁</a></td><td>9</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Accuweather.rule">AccuWeather天气</a></td></tr>
<tr><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HP.rule">惠普</a></td><td>10</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AirWick.rule">Air Wick空气清新剂</a></td></tr>
<tr><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Dell.rule">戴尔</a></td><td>11</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OpenWeather.rule">OpenWeather天气</a></td></tr>
<tr><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gigabyte.rule">技嘉</a></td><td>12</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/Youquan.rule">杭州友圈（Youquan）</a></td></tr>
<tr><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SouFang.rule">搜房</a></td><td>13</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Windy.rule">Windy 天气预报与可视化平台</a></td></tr>
<tr><td>14</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/Haier.rule">海尔</a></td><td></td><td></td></tr>
<tr><td>15</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Logitech.rule">罗技</a></td><td></td><td></td></tr>
<tr><td>16</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Midea.rule">美的</a></td><td></td><td></td></tr>
<tr><td>17</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Lenovo.rule">联想</a></td><td></td><td></td></tr>
<tr><td>18</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Ziroom.rule">自如</a></td><td></td><td></td></tr>
<tr><td>19</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partL/Lianjia.rule">链家</a></td><td></td><td></td></tr>
<tr><td>20</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Razer.rule">雷蛇</a></td><td></td><td></td></tr>
<tr><td>21</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/Qualcomm.rule">高通</a></td><td></td><td></td></tr>
<tr><td>22</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MeiZu.rule">魅族</a></td><td></td><td></td></tr>
<tr><td>23</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TCL.rule">TCL</a></td><td></td><td></td></tr>
<tr><td>24</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Anjuke.rule">安居客</a></td><td></td><td></td></tr>
<tr><td>25</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DanDanZan.rule">蛋蛋赞</a></td><td></td><td></td></tr>
<tr><td>26</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partO/OPPO.rule">OPPO</a></td><td></td><td></td></tr>
<tr><td>27</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partV/Vivo.rule">Vivo</a></td><td></td><td></td></tr>
<tr><td>28</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZhongGuoShiHua.rule">中国石化</a></td><td></td><td></td></tr>
<tr><td>29</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QWeather.rule">和风天气</a></td><td></td><td></td></tr>
<tr><td>30</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TianCity.rule">天畅网络</a></td><td></td><td></td></tr>
<tr><td>31</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ColorfulClouds.rule">彩云天气</a></td><td></td><td></td></tr>
<tr><td>32</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Motorola.rule">摩托罗拉</a></td><td></td><td></td></tr>
<tr><td>33</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FangZhengDianZi.rule">方正电子</a></td><td></td><td></td></tr>
<tr><td>34</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JiyuKobo.rule">积蓄工房</a></td><td></td><td></td></tr>
<tr><td>35</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BianFeng.rule">边锋网络</a></td><td></td><td></td></tr>
<tr><td>36</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/REAGroup.rule">REA房产</a></td><td></td><td></td></tr>
<tr><td>37</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/part3/360.rule">奇虎360</a></td><td></td><td></td></tr>
<tr><td>38</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleHardware.rule">Apple硬件</a></td><td></td><td></td></tr>
<tr><td>39</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZTE.rule">中兴通讯（ZTE）</a></td><td></td><td></td></tr>
<tr><td>40</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gismeteo.rule">Gismeteo天气</a></td><td></td><td></td></tr>
<tr><td>41</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CNNIC.rule">中国互联网络信息中心</a></td><td></td><td></td></tr>
<tr><td>42</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Moji.rule">墨迹天气（Moji）</a></td><td></td><td></td></tr>
<tr><td>43</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Alphabet.rule">Alphabet 集团</a></td><td></td><td></td></tr>
<tr><td>44</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GovCN.rule">中国政府网（GovCN）</a></td><td></td><td></td></tr>
<tr><td>45</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YuanBei.rule">圆贝信息（YuanBei）</a></td><td></td><td></td></tr>
<tr><td>46</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WeatherCN.rule">华风天气（WeatherCN）</a></td><td></td><td></td></tr>
<tr><td>47</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Mojitianqi.rule">墨迹天气（Mojitianqi）</a></td><td></td><td></td></tr>
<tr><td>48</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JiBenCaoZuo.rule">基本操作（JiBenCaoZuo）</a></td><td></td><td></td></tr>
<tr><td>49</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiaoGouKeJi.rule">小狗科技（XiaoGouKeJi）</a></td><td></td><td></td></tr>
<tr><td>50</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiaoYuanKeJi.rule">小源科技（XiaoYuanKeJi）</a></td><td></td><td></td></tr>
<tr><td>51</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DianCeWangKe.rule">点测网科（DianCeWangKe）</a></td><td></td><td></td></tr>
<tr><td>52</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZhongWeiShiJi.rule">中维世纪（ZhongWeiShiJi）</a></td><td></td><td></td></tr>
<tr><td>53</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DiLianWangLuo.rule">帝联网络（DiLianWangLuo）</a></td><td></td><td></td></tr>
<tr><td>54</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XingKongWuXian.rule">星空无限（XingKongWuXian）</a></td><td></td><td></td></tr>
<tr><td>55</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/FengXiaWangLuo.rule">凤侠网络（FengXiaWangLuo）</a></td><td></td><td></td></tr>
<tr><td>56</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MingLueZhaoHui.rule">明略昭辉（MingLueZhaoHui）</a></td><td></td><td></td></tr>
<tr><td>57</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BaiShanYunKeJi.rule">白山耘科技（BaiShanYunKeJi）</a></td><td></td><td></td></tr>
<tr><td>58</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZhongYuanYiShang.rule">中元易尚（ZhongYuanYiShang）</a></td><td></td><td></td></tr>
<tr><td>59</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZhongXingTongXun.rule">中兴通讯（ZhongXingTongXun）</a></td><td></td><td></td></tr>
<tr><td>60</td><td><a href="https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Bridgestone.rule">普利司通轮胎</a></td><td></td><td></td></tr>
</table>
