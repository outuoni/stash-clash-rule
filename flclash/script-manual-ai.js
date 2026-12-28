// FlClash 扩展脚本：结合 Loon / Quantumult X 分流习惯
// 用法：FlClash → 配置 → 订阅 → 扩展 → 脚本模式 → 订阅脚本，填远程链接或粘贴全文
function main(config) {
  const ICONS = {
    "🇺🇸 美国节点": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/US.png",
    "🇯🇵 日本节点": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/JP.png",
    "🇭🇰 香港节点": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/HK.png",
    "🇸🇬 新加坡节点": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/SG.png",
    "🇰🇷 韩国节点": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/KR.png",
    "🇹🇼 台湾节点": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/TW.png",
    "🇬🇧 英国节点": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/UK.png",
    "🇩🇪 德国节点": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/DE.png",
    "🇫🇷 法国节点": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/FR.png",
    "🇨🇦 加拿大节点": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/CA.png",
    "🇷🇺 俄罗斯节点": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/RU.png",
    "🚀 全球节点": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/Global.png",
    "手动选择": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/Manual.png",
    "📚 Muse": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/Muse.png",
    "🤖 Ai": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/AI.png",
    "💫 ChatGPT": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/OpenAI.png",
    "✨ gemini": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/Gemini.png",
    "🍎 苹果服务": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/Apple.png",
    "Ⓜ️ 微软服务": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/Microsoft.png",
    "🌀谷歌服务": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/Google.png",
    "🎮 游戏平台": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/Game.png",
    "🔥 Tiktok": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/TikTok.png",
    "📲 Telegram": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/Telegram_X.png",
    "📄 Twitter": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/Twitter.png",
    "👤 Facebook": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/Facebook.png",
    "🎻 Spotify": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/Spotify.png",
    "📹 YouTube": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/YouTube.png",
    "🍿 国外媒体": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/ForeignMedia.png",
    "🍔 国内媒体": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/DomesticMedia.png",
    "🇨🇳 国内直连": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/China.png",
    "🪙 Paypal": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/Paypal.png",
    "🚫 广告拦截": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/Adblock.png",
    "🚀 兜底分流": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/Final.png",
    "低倍率节点": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/Available.png",
    "高倍率节点": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/Speedtest.png",
    "家宽节点": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/Home.png",
    "智能选择": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/Smart.png",
    "GitHub": "https://raw.githubusercontent.com/outuoni/mini-icon/main/Color/GitHub.png"
  };
  // 策略组开关：false = 不生成该组，对应规则自动去掉
  const ENABLE = {"📚 Muse":true,"🤖 Ai":true,"💫 ChatGPT":true,"✨ gemini":true,"🍎 苹果服务":true,"Ⓜ️ 微软服务":true,"🌀谷歌服务":true,"🎮 游戏平台":true,"🔥 Tiktok":true,"📲 Telegram":true,"📄 Twitter":true,"👤 Facebook":true,"🎻 Spotify":true,"📹 YouTube":true,"🍿 国外媒体":true,"🍔 国内媒体":true,"🇨🇳 国内直连":true,"🪙 Paypal":true,"低倍率节点":true,"高倍率节点":true,"家宽节点":true,"GitHub":true};
  // 功能开关：改 true/false 生效
  const OPTIONS = {"隐藏地区组":false,"屏蔽国外QUIC":false,"过滤低倍率":false,"过滤高倍率":false,"覆写DNS_TUN":true};
  // 多订阅：把订阅链接填进 url，空的自动跳过；链接只留在本地脚本，不要推仓库
  const SUBS = [
    {name: "订阅1", url: ""},
    {name: "订阅2", url: ""},
    {name: "订阅3", url: ""},
  ];
  const providers = {...(config["proxy-providers"] || {})};
  for (const sub of SUBS) {
    if (!sub.url) continue;
    providers[sub.name] = {type: "http", url: sub.url, interval: 3600, path: "./providers/" + sub.name + ".yaml", "health-check": {enable: true, url: "https://www.gstatic.com/generate_204", interval: 600}};
  }
  if (Object.keys(providers).length) config["proxy-providers"] = providers;
  const proxies = (config.proxies || []).map(p => p.name).filter(Boolean);
  const pick = (re) => {
    const list = proxies.filter(n => re.test(n) && !/回国|校园|游戏|GAME|剩余|流量|到期|官网/i.test(n));
    return list.length ? list : proxies;
  };
  const regions = [
    ["🇺🇸 美国节点", "美国|🇺🇸"],
    ["🇯🇵 日本节点", "日本|🇯🇵"],
    ["🇭🇰 香港节点", "香港|🇭🇰"],
    ["🇸🇬 新加坡节点", "新加坡|🇸🇬"],
    ["🇰🇷 韩国节点", "韩国|🇰🇷"],
    ["🇹🇼 台湾节点", "台湾|🇹🇼"],
    ["🇬🇧 英国节点", "英国|🇬🇧"],
    ["🇩🇪 德国节点", "德国|🇩🇪"],
    ["🇫🇷 法国节点", "法国|🇫🇷"],
    ["🇨🇦 加拿大节点", "加拿大|🇨🇦"],
    ["🇷🇺 俄罗斯节点", "俄罗斯|🇷🇺"],
  ];
  const regionNames = regions.map(r => r[0]);
  const groups = [];
  // 地区自动测速组
  for (const [name, re] of regions) {
    groups.push({name, icon:ICONS[name], type:"select", "include-all":true, filter:re, hidden:OPTIONS["隐藏地区组"], "exclude-filter":"(?i)GB|Traffic|Expire|Premium|频道|订阅|ISP|流量|到期|重置|回国|校园|客服|工单|返利|优惠|邀请|教程|电报|余额|过期|失联|公益|剩余|距离|下次|套餐|建议|卡顿|放丢失|官网|https?://|www\.|t\.me|@|^\[[0-9a-f-]{36}\]"});
  }
  const badRe = /GB|Traffic|Expire|Premium|频道|订阅|ISP|流量|到期|重置|回国|校园|客服|工单|返利|优惠|邀请|教程|电报|余额|过期|失联|公益|剩余|距离|下次|套餐|建议|卡顿|放丢失|官网|https?:\/\/|www\.|t\.me|@|^\[[0-9a-f-]{36}\]/i;
  const sortedNodes = regions.flatMap(([,re]) => proxies.filter(n => new RegExp(re).test(n) && !badRe.test(n))).filter((v,i,a)=>a.indexOf(v)===i);
  groups.push({name:"🚀 全球节点", icon:ICONS["🚀 全球节点"], type:"select", proxies:[...regionNames, ...sortedNodes, ...proxies.filter(n => !sortedNodes.includes(n) && !badRe.test(n))], "empty-fallback":"REJECT"});
  groups.push({name:"手动选择", icon:ICONS["手动选择"], type:"select", proxies:regionNames, "empty-fallback":"REJECT"});
  const manualAI = (name, order, front) => { if (ENABLE[name] === false) return;
    const pats = {"日本":/日本|🇯🇵/, "美国":/美国|🇺🇸/, "香港":/香港|🇭🇰/, "新加坡":/新加坡|🇸🇬/, "台湾":/台湾|🇹🇼/, "韩国":/韩国|🇰🇷/};
    const bad = /GB|Traffic|Expire|Premium|频道|订阅|ISP|流量|到期|重置|回国|校园|客服|工单|返利|优惠|邀请|教程|电报|余额|过期|失联|公益|剩余|距离|下次|套餐|建议|卡顿|放丢失|官网|https?:\/\/|www\.|t\.me|@|^\[[0-9a-f-]{36}\]/i;
    const list = order.flatMap(r => proxies.filter(n => pats[r].test(n) && !bad.test(n)));
    const uniq = [...new Set(list)];
    if (uniq.length) groups.push({name, icon:ICONS[name], type:"select", proxies:[...(front||[]), ...uniq]});
    else groups.push({name, icon:ICONS[name], type:"select", "include-all":true, filter:order.map(r=>r+"|"+({"日本":"🇯🇵","美国":"🇺🇸","香港":"🇭🇰"}[r])).join("|"), "exclude-filter":"(?i)GB|Traffic|Expire|Premium|频道|订阅|ISP|流量|到期|重置|回国|校园|客服|工单|返利|优惠|邀请|教程|电报|余额|过期|失联|公益|剩余|距离|下次|套餐|建议|卡顿|放丢失|官网|https?://|www\.|t\.me|@|^\[[0-9a-f-]{36}\]"});
  };
  groups.push({name:"智能选择", icon:ICONS["智能选择"], type:"smart", proxies:["🇺🇸 美国节点","🇯🇵 日本节点","🇭🇰 香港节点","🇸🇬 新加坡节点","🇰🇷 韩国节点","🇹🇼 台湾节点"], interval:600, lazy:true, tolerance:30, "exclude-type":"direct", "empty-fallback":"REJECT"});
  const commonRegions = ["🇺🇸 美国节点","🇯🇵 日本节点","🇭🇰 香港节点","🇸🇬 新加坡节点"];
  const svc = (name, def, custom) => { if (ENABLE[name] === false) return; groups.push({name, icon:ICONS[name], type:"select", "empty-fallback":"REJECT", proxies:custom || [def, ...commonRegions, "智能选择", "🚀 全球节点", "DIRECT"].filter((v,i,a)=>a.indexOf(v)===i)}); };
  manualAI("📚 Muse", ["美国","日本","香港","新加坡","台湾","韩国"], commonRegions);
  manualAI("🤖 Ai", ["美国","日本","香港"]);
  manualAI("💫 ChatGPT", ["美国","日本","香港","新加坡","台湾","韩国"], commonRegions);
  manualAI("✨ gemini", ["美国","日本","香港","新加坡","台湾","韩国"], commonRegions);
  svc("🍎 苹果服务", "DIRECT", ["DIRECT", "🇺🇸 美国节点", "🇭🇰 香港节点"]);
  svc("Ⓜ️ 微软服务", "🇺🇸 美国节点");
  svc("🌀谷歌服务", "🇺🇸 美国节点");
  svc("🎮 游戏平台", "DIRECT");
  svc("🔥 Tiktok", "🇺🇸 美国节点", ["🇺🇸 美国节点", "🇯🇵 日本节点", "🇭🇰 香港节点", "🇸🇬 新加坡节点", "智能选择", "🚀 全球节点", "DIRECT"]);
  svc("📲 Telegram", "🇺🇸 美国节点", ["🇺🇸 美国节点", "🇯🇵 日本节点", "🇭🇰 香港节点", "🇸🇬 新加坡节点", "智能选择", "🚀 全球节点", "DIRECT"]);
  svc("📄 Twitter", "🇯🇵 日本节点");
  svc("👤 Facebook", "🇺🇸 美国节点");
  svc("🎻 Spotify", "🇺🇸 美国节点");
  svc("📹 YouTube", "🇯🇵 日本节点");
  svc("🍿 国外媒体", "🇯🇵 日本节点");
  svc("🍔 国内媒体", "DIRECT");
  svc("🇨🇳 国内直连", "DIRECT");
  svc("🪙 Paypal", "🇺🇸 美国节点");
  svc("GitHub", "🇺🇸 美国节点");
  groups.push({name:"🚫 广告拦截", icon:ICONS["🚫 广告拦截"], type:"select", proxies:["REJECT","DIRECT"]});
  groups.push({name:"🚀 兜底分流", icon:ICONS["🚀 兜底分流"], type:"select", proxies:["🇺🇸 美国节点", ...regionNames, "🚀 全球节点", "DIRECT"].filter((v,i,a)=>a.indexOf(v)===i)});

  // 低倍率 / 高倍率 / 家宽节点组（按节点名识别，无匹配不生成）
  const badName = /GB|Traffic|Expire|Premium|频道|订阅|ISP|流量|到期|重置|回国|校园|客服|工单|返利|优惠|邀请|教程|电报|余额|过期|失联|公益/i;
  const rateGroup = (name, re) => {
    if (ENABLE[name] === false) return;
    const list = [...new Set(proxies.filter(n => re.test(n) && !badName.test(n)))];
    if (list.length) groups.push({name, icon:ICONS[name], type:"select", "empty-fallback":"REJECT", proxies:list});
  };
  rateGroup("低倍率节点", /(?<![\d.])0(\.[0-5]|[*×x倍])|[*×x]0(?!\.)|低倍|实验性/i);
  rateGroup("高倍率节点", /[*×x](?:[2-9]\d*|[1-9]\d+)(?:\.\d+)?|(?<![\d.])(?:[2-9]\d*|[1-9]\d+)(?:\.\d+)?(?:倍|[*×x])/i);
  rateGroup("家宽节点", /家宽|住宅|原生\s*IP|家庭宽带|\bISP\b|\bRES\b|residential/i);
  const groupOrder = ["🚀 全球节点","手动选择","智能选择","📚 Muse","🤖 Ai","💫 ChatGPT","✨ gemini","🍎 苹果服务","Ⓜ️ 微软服务","🌀谷歌服务","🎮 游戏平台","📲 Telegram","🔥 Tiktok","📄 Twitter","👤 Facebook","🎻 Spotify","📹 YouTube","🪙 Paypal","GitHub","🍿 国外媒体","🍔 国内媒体","🇨🇳 国内直连","🚫 广告拦截","🚀 兜底分流",...regionNames,"低倍率节点","高倍率节点","家宽节点"];
  groups.sort((a,b)=>groupOrder.indexOf(a.name)-groupOrder.indexOf(b.name));
  config["proxy-groups"] = groups;
  config["rule-providers"] = {
    "GitHub": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/github.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GitHub.rule"},
    "ip纯净检测": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/1.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/IPCheck.rule"},
    "安防摄像头": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/2.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SecurityCamera.rule"},
    "adrules 广告拦截": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/3.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/adrules.rule"},
    "AdGuardSDNS 广告拦截": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/4.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AdGuardSDNSFilter.rule"},
    "中国移动": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/5.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaMobile.rule"},
    "中国电信": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/6.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaTelecom.rule"},
    "中国联通": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/7.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaUnicom.rule"},
    "中国广电": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/8.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaBroadnet.rule"},
    "百度": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/9.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/Baidu.rule"},
    "百度贴吧": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/10.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BaiDuTieBa.rule"},
    "微博": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/11.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Weibo.rule"},
    "知乎": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/12.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/Zhihu.rule"},
    "抖音": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/13.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DouYin.rule"},
    "快手": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/14.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partK/KuaiShou.rule"},
    "小红书": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/15.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiaoHongShu.rule"},
    "夸克": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/16.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/Quark.rule"},
    "迅雷": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/17.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/Xunlei.rule"},
    "Soul": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/18.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Soul.rule"},
    "微信": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/19.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WeChat.rule"},
    "QQ": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/20.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QQ.rule"},
    "QQ音乐": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/21.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QQMusic.rule"},
    "支付宝": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/22.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AliPay.rule"},
    "拼多多": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/23.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Pinduoduo.rule"},
    "京东": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/24.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partJ/JingDong.rule"},
    "美团": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/25.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MeiTuan.rule"},
    "转转": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/26.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partZ/ZhuanZhuan.rule"},
    "闲鱼": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/27.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XianYu.rule"},
    "滴滴出行": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/28.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/DiDi.rule"},
    "菜鸟裹裹": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/29.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/CaiNiao.rule"},
    "企查查": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/30.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partQ/QCC.rule"},
    "爱企查": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/31.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AiQiCha.rule"},
    "WPS": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/32.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/WPS.rule"},
    "腾讯视频": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/33.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TencentVideo.rule"},
    "优酷": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/34.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/Youku.rule"},
    "爱奇艺": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/35.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/iQIYI.rule"},
    "哔哩哔哩": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/36.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/BiliBili.rule"},
    "搜狐视频": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/37.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/SohuVideo.rule"},
    "网易云音乐": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/38.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/NetEaseMusic.rule"},
    "虾米音乐": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/39.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiamiMusic.rule"},
    "咪咕": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/40.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Migu.rule"},
    "字节跳动": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/41.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partB/ByteDance.rule"},
    "小米": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/42.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partX/XiaoMi.rule"},
    "🇨🇳 国内媒体": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/43.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChinaMedia.rule"},
    "🇨🇳 国内直连": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/44.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/China.rule"},
    "ASN-China": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/45.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ASN-CN.rule"},
    "🤖 Ai智能-国内": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/46.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ai-cn.rule"},
    "📚 Muse": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/47.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/MuseAI.rule"},
    "✨ Gemini": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/48.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Gemini.rule"},
    "🤖 ChatGPT": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/49.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partC/ChatGPT.rule"},
    "腾讯AI": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/50.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/tencent-ai.rule"},
    "🤖 Ai智能-国外": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/51.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/ai-global.rule"},
    "🍎 苹果商店": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/52.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppStore.rule"},
    "🍎 苹果邮箱": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/53.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AppleMail.rule"},
    "🍎 TestFlight": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/54.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TestFlight.rule"},
    "🍎 苹果服务": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/55.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/Apple.rule"},
    "Ⓜ️ 微软服务": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/56.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partM/Microsoft.rule"},
    "🌀Google服务": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/57.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/Google.rule"},
    "王者荣耀国际服": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/58.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partH/HonorOfKings.rule"},
    "🎮 游戏平台": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/59.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PlayStation.rule"},
    "📲Telegram": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/60.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Telegram.rule"},
    "🔥 Tiktok": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/61.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/TikTok.rule"},
    "📄 Twitter": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/62.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Twitter.rule"},
    "👤 Facebook": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/63.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partF/Facebook.rule"},
    "📸 Instagram": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/64.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partI/Instagram.rule"},
    "📹 YouTube": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/65.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partY/YouTube.rule"},
    "🎻 Spotify": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/66.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partS/Spotify.rule"},
    "🪙 Paypal": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/67.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/PayPal.rule"},
    "🎥 Netflix": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/68.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partN/Netflix.rule"},
    "🎬 Disney": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/69.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Disney.rule"},
    "📖 Reddit": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/70.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partR/Reddit.rule"},
    "🐦 Discord": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/71.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partD/Discord.rule"},
    "🐬 Twitch": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/72.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partT/Twitch.rule"},
    "📚 Wikipedia": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/73.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partW/Wikipedia.rule"},
    "💥 亚洲媒体": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/74.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partA/AsianMedia.rule"},
    "💥 国外媒体": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/75.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/ProxyMedia.rule"},
    "💥 全球媒体": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/76.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partG/GlobalMedia.rule"},
    "💥 国外代理": {type:"http", behavior:"classical", format:"yaml", interval:86400, path:"./ruleset/77.yaml", url:"https://raw.githubusercontent.com/outuoni/stash-clash-rule/main/rule/split/partP/Proxy.rule"},
  };
  config["rules"] = [
    "IP-CIDR,192.168.0.0/16,DIRECT,no-resolve",
    "IP-CIDR,10.0.0.0/8,DIRECT,no-resolve",
    "IP-CIDR,172.16.0.0/12,DIRECT,no-resolve",
    "IP-CIDR,100.64.0.0/10,DIRECT,no-resolve",
    "DOMAIN-SUFFIX,local,DIRECT",
    "RULE-SET,ip纯净检测,📚 Muse",
    "RULE-SET,安防摄像头,DIRECT",
    "RULE-SET,adrules 广告拦截,🚫 广告拦截",
    "RULE-SET,AdGuardSDNS 广告拦截,🚫 广告拦截",
    "RULE-SET,中国移动,DIRECT",
    "RULE-SET,中国电信,DIRECT",
    "RULE-SET,中国联通,DIRECT",
    "RULE-SET,中国广电,DIRECT",
    "RULE-SET,百度,DIRECT",
    "RULE-SET,百度贴吧,DIRECT",
    "RULE-SET,微博,DIRECT",
    "RULE-SET,知乎,DIRECT",
    "RULE-SET,抖音,DIRECT",
    "RULE-SET,快手,DIRECT",
    "RULE-SET,小红书,DIRECT",
    "RULE-SET,夸克,DIRECT",
    "RULE-SET,迅雷,DIRECT",
    "RULE-SET,Soul,DIRECT",
    "RULE-SET,微信,DIRECT",
    "RULE-SET,QQ,DIRECT",
    "RULE-SET,QQ音乐,DIRECT",
    "RULE-SET,支付宝,DIRECT",
    "RULE-SET,拼多多,DIRECT",
    "RULE-SET,京东,DIRECT",
    "RULE-SET,美团,DIRECT",
    "RULE-SET,转转,DIRECT",
    "RULE-SET,闲鱼,DIRECT",
    "RULE-SET,滴滴出行,DIRECT",
    "RULE-SET,菜鸟裹裹,DIRECT",
    "RULE-SET,企查查,DIRECT",
    "RULE-SET,爱企查,DIRECT",
    "RULE-SET,WPS,DIRECT",
    "RULE-SET,腾讯视频,DIRECT",
    "RULE-SET,优酷,DIRECT",
    "RULE-SET,爱奇艺,DIRECT",
    "RULE-SET,哔哩哔哩,DIRECT",
    "RULE-SET,搜狐视频,DIRECT",
    "RULE-SET,网易云音乐,DIRECT",
    "RULE-SET,虾米音乐,DIRECT",
    "RULE-SET,咪咕,DIRECT",
    "RULE-SET,字节跳动,DIRECT",
    "RULE-SET,小米,DIRECT",
    "RULE-SET,🇨🇳 国内媒体,🍔 国内媒体",
    "RULE-SET,🇨🇳 国内直连,DIRECT",
    "RULE-SET,ASN-China,DIRECT",
    "GEOIP,CN,DIRECT",
    "RULE-SET,🤖 Ai智能-国内,🇨🇳 国内直连",
    "RULE-SET,📚 Muse,📚 Muse",
    "RULE-SET,✨ Gemini,✨ gemini",
    "RULE-SET,🤖 ChatGPT,💫 ChatGPT",
    "RULE-SET,腾讯AI,🤖 Ai",
    "RULE-SET,🤖 Ai智能-国外,🤖 Ai",
    "RULE-SET,🍎 苹果商店,🍎 苹果服务",
    "RULE-SET,🍎 苹果邮箱,🍎 苹果服务",
    "RULE-SET,🍎 TestFlight,🍎 苹果服务",
    "RULE-SET,🍎 苹果服务,🍎 苹果服务",
    "RULE-SET,Ⓜ️ 微软服务,Ⓜ️ 微软服务",
    "RULE-SET,🌀Google服务,🌀谷歌服务",
    "RULE-SET,王者荣耀国际服,🎮 游戏平台",
    "RULE-SET,🎮 游戏平台,🎮 游戏平台",
    "RULE-SET,📲Telegram,📲 Telegram",
    "RULE-SET,🔥 Tiktok,🔥 Tiktok",
    "RULE-SET,📄 Twitter,📄 Twitter",
    "RULE-SET,👤 Facebook,👤 Facebook",
    "RULE-SET,📸 Instagram,🍿 国外媒体",
    "RULE-SET,📹 YouTube,📹 YouTube",
    "RULE-SET,🎻 Spotify,🎻 Spotify",
    "RULE-SET,🪙 Paypal,🪙 Paypal",
    "RULE-SET,🎥 Netflix,🍿 国外媒体",
    "RULE-SET,🎬 Disney,🍿 国外媒体",
    "RULE-SET,📖 Reddit,🍿 国外媒体",
    "RULE-SET,🐦 Discord,🍿 国外媒体",
    "RULE-SET,🐬 Twitch,🍿 国外媒体",
    "RULE-SET,📚 Wikipedia,🍿 国外媒体",
    "RULE-SET,💥 亚洲媒体,🍿 国外媒体",
    "RULE-SET,💥 国外媒体,🍿 国外媒体",
    "RULE-SET,💥 全球媒体,🚀 兜底分流",
    "RULE-SET,💥 国外代理,🚀 兜底分流",
    "RULE-SET,GitHub,GitHub",
    "MATCH,🚀 兜底分流",
  ];
  const disabled = Object.keys(ENABLE).filter(k => ENABLE[k] === false);
  if (disabled.length) config["rules"] = config["rules"].filter(r => !disabled.some(g => r.endsWith("," + g)));
  config["ipv6"] = false;
  if (OPTIONS["屏蔽国外QUIC"]) config.rules.unshift("AND,((NETWORK,UDP),(DST-PORT,443),(NOT,((RULE-SET,🇨🇳 国内直连)))),REJECT");
  if (OPTIONS["过滤低倍率"] || OPTIONS["过滤高倍率"]) {
    const lowRe = /(?<![\d.])0(\.[0-5]|[*×x倍])|低倍|实验性/i;
    const highRe = /[*×x](?:[2-9]\d*|[1-9]\d+)(?:\.\d+)?|(?<![\d.])(?:[2-9]\d*|[1-9]\d+)(?:\.\d+)?(?:倍|[*×x])/i;
    config.proxies = (config.proxies || []).filter(pr => !(OPTIONS["过滤低倍率"] && lowRe.test(pr.name)) && !(OPTIONS["过滤高倍率"] && highRe.test(pr.name)));
  }
  if (OPTIONS["覆写DNS_TUN"]) {
    config["mixed-port"] = 7890;
    config["allow-lan"] = true;
    config["mode"] = "rule";
    config["log-level"] = "info";
    config["unified-delay"] = true;
    config["tcp-concurrent"] = true;
    config["profile"] = {"store-selected": true, "store-fake-ip": true};
    config["ntp"] = {enable: true, "write-to-system": false, server: "ntp.aliyun.com", port: 123, interval: 360};
    config["tun"] = {enable: true, "auto-route": true, "strict-route": true, "auto-detect-interface": true, "dns-hijack": ["any:53", "tcp://any:53"]};
    config["dns"] = {
      enable: true, ipv6: false, "use-hosts": true, "use-system-hosts": true,
      "enhanced-mode": "fake-ip", "fake-ip-range": "198.18.0.1/15",
      "default-nameserver": ["223.6.6.6", "119.29.29.29"],
      "proxy-server-nameserver": ["223.6.6.6", "119.29.29.29"],
      nameserver: ["https://1.1.1.1/dns-query", "https://dns.google/dns-query"],
      "nameserver-policy": {"rule-set:🇨🇳 国内直连": ["https://223.6.6.6/dns-query", "https://doh.pub/dns-query"]},
      "direct-nameserver": ["https://223.6.6.6/dns-query", "https://doh.pub/dns-query"],
      "direct-nameserver-follow-policy": true
    };
    config["hosts"] = {"doh.pub": ["1.12.12.12", "120.53.53.53"], "dns.google": ["8.8.8.8", "8.8.4.4"]};
  }
  return config;
}
