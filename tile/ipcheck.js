// IP 纯净度 + 家宽检测 - Stash Tile
// 纯净度数据源：IPPure https://my.ippure.com/v1/info（风险系数/原生广播）
// 家宽数据源：ipto https://ipto.to/v1/ip（is_residential/is_datacenter/is_vpn/is_proxy）
// 首页磁贴显示当前出口（经规则走指定策略组）；折叠磁贴长按节点时检测该节点。
// argument 可选：full 显示完整 IP，默认打码。

const COUNTRY = {
  CN: '中国', HK: '香港', TW: '台湾', JP: '日本', KR: '韩国', SG: '新加坡',
  US: '美国', GB: '英国', DE: '德国', FR: '法国', NL: '荷兰', CA: '加拿大',
  AU: '澳大利亚', IN: '印度', RU: '俄罗斯', BR: '巴西', TR: '土耳其',
  AE: '阿联酋', TH: '泰国', VN: '越南', MY: '马来西亚', ID: '印度尼西亚',
  PH: '菲律宾', PL: '波兰', ES: '西班牙', IT: '意大利', CH: '瑞士',
  SE: '瑞典', NO: '挪威', FI: '芬兰', DK: '丹麦', IE: '爱尔兰',
  AT: '奥地利', BE: '比利时', CZ: '捷克', HU: '匈牙利', RO: '罗马尼亚',
  UA: '乌克兰', IL: '以色列', ZA: '南非', MX: '墨西哥', AR: '阿根廷',
  CL: '智利', NZ: '新西兰', LU: '卢森堡', IS: '冰岛', PT: '葡萄牙',
  GR: '希腊', BG: '保加利亚', HR: '克罗地亚', SK: '斯洛伐克', SI: '斯洛文尼亚',
  EE: '爱沙尼亚', LV: '拉脱维亚', LT: '立陶宛', MD: '摩尔多瓦', RS: '塞尔维亚',
  KZ: '哈萨克斯坦', UZ: '乌兹别克斯坦', GE: '格鲁吉亚', AM: '亚美尼亚',
  AZ: '阿塞拜疆', PK: '巴基斯坦', BD: '孟加拉国', LK: '斯里兰卡', NP: '尼泊尔',
  KH: '柬埔寨', MM: '缅甸', LA: '老挝', MN: '蒙古', MO: '澳门',
};

function maskIP(ip) {
  if (!ip) return '-';
  if (ip.indexOf(':') >= 0) return ip.split(':').slice(0, 2).join(':') + ':****';
  const p = ip.split('.');
  return p.length === 4 ? p[0] + '.' + p[1] + '.*.*' : ip;
}

function level(score) {
  if (score === null) return { text: '无评分', color: '#8E8E93', icon: 'questionmark.shield.fill' };
  if (score <= 15) return { text: '极纯净', color: '#34C759', icon: 'checkmark.shield.fill' };
  if (score <= 35) return { text: '纯净', color: '#30B0C7', icon: 'checkmark.shield.fill' };
  if (score <= 55) return { text: '中性', color: '#FF9500', icon: 'exclamationmark.shield.fill' };
  if (score <= 75) return { text: '偏高风险', color: '#FF6B35', icon: 'exclamationmark.shield.fill' };
  return { text: '极度风险', color: '#FF3B30', icon: 'xmark.shield.fill' };
}

function getJSON(url, cb) {
  $httpClient.get(
    { url: url, timeout: 10, headers: { 'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15' } },
    function (error, response, data) {
      if (error || !data) return cb(null);
      try { cb(JSON.parse(data)); } catch (e) { cb(null); }
    }
  );
}

getJSON('https://my.ippure.com/v1/info', function (pure) {
  getJSON('https://ipto.to/v1/ip', function (ipto) {
    if (!pure && !ipto) {
      $done({ title: 'IP检测', content: '检测失败，稍后重试', icon: 'exclamationmark.triangle.fill', backgroundColor: '#8E8E93', url: 'https://ippure.com/' });
      return;
    }

    const showFull = typeof $argument !== 'undefined' && String($argument).trim() === 'full';
    const ip = (pure && pure.ip) || (ipto && ipto.ip) || '';
    const score = pure && typeof pure.fraudScore === 'number' ? pure.fraudScore : null;
    const purity = score === null ? null : 100 - score;
    const lv = level(score);

    // 家宽判定：ipto 为主，IPPure isResidential 兜底
    let home = '类型未知';
    if (ipto) {
      if (ipto.is_residential) home = '家宽IP';
      else if (ipto.is_datacenter) home = '机房IP';
      else if (ipto.is_mobile) home = '移动IP';
      else home = '非家宽';
    } else if (pure) {
      home = pure.isResidential ? '家宽IP' : '机房IP';
    }

    const flags = [];
    if (ipto && ipto.is_vpn) flags.push('VPN');
    if (ipto && ipto.is_proxy) flags.push('代理');
    if (ipto && ipto.is_tor) flags.push('Tor');
    if (pure) flags.push(pure.isBroadcast ? '广播IP' : '原生IP');

    const countryCode = (pure && pure.countryCode) || (ipto && ipto.country_code) || '';
    const country = COUNTRY[countryCode] || (pure && pure.country) || (ipto && ipto.country_name) || '';
    const city = (pure && pure.city) || (ipto && ipto.city) || '';
    const place = [country, city].filter(Boolean).join(' ');
    const asn = (pure && pure.asn) || (ipto && ipto.asn) || '';
    const org = (pure && pure.asOrganization) || (ipto && ipto.asn_org) || '';

    const title = purity === null
      ? home + ' · 无评分'
      : '纯净值 ' + purity + ' · ' + home;

    const lines = [];
    lines.push((showFull ? ip : maskIP(ip)) + (place ? '  ' + place : ''));
    lines.push(lv.text + (score === null ? '' : ' · 风险系数 ' + score + '%') + (flags.length ? ' · ' + flags.join('/') : ''));
    if (asn || org) lines.push([(asn ? 'AS' + asn : ''), org].filter(Boolean).join(' '));

    $done({
      title: title,
      content: lines.join('\n'),
      icon: home === '家宽IP' ? 'house.fill' : lv.icon,
      backgroundColor: lv.color,
      url: 'https://ippure.com/',
    });
  });
});
