// IPPure 节点 IP 纯净度检测 - Stash Tile
// 数据源：https://my.ippure.com/v1/info（IPPure 公开 API，检测当前出口 IP）
// 首页磁贴显示当前出口；折叠磁贴在长按节点查看详情时检测该节点。
// argument 可选：full 显示完整 IP，默认打码。

const API = 'https://my.ippure.com/v1/info';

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
  if (ip.indexOf(':') >= 0) {
    const parts = ip.split(':');
    return parts.slice(0, 2).join(':') + ':****';
  }
  const parts = ip.split('.');
  if (parts.length === 4) return parts[0] + '.' + parts[1] + '.*.*';
  return ip;
}

// fraudScore 风险系数 0-100，越低越纯净；纯净值 = 100 - 风险系数
function level(score) {
  if (score === null) return { text: '无评分', color: '#8E8E93', icon: 'questionmark.shield.fill' };
  if (score <= 15) return { text: '极纯净', color: '#34C759', icon: 'checkmark.shield.fill' };
  if (score <= 35) return { text: '纯净', color: '#30B0C7', icon: 'checkmark.shield.fill' };
  if (score <= 55) return { text: '中性', color: '#FF9500', icon: 'exclamationmark.shield.fill' };
  if (score <= 75) return { text: '偏高风险', color: '#FF6B35', icon: 'exclamationmark.shield.fill' };
  return { text: '极度风险', color: '#FF3B30', icon: 'xmark.shield.fill' };
}

$httpClient.get(
  {
    url: API,
    timeout: 10,
    headers: { 'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15' },
  },
  function (error, response, data) {
    if (error || !data) {
      $done({
        title: 'IP纯净度',
        content: '检测失败，稍后重试',
        icon: 'exclamationmark.triangle.fill',
        backgroundColor: '#8E8E93',
        url: 'https://ippure.com/',
      });
      return;
    }

    let info;
    try {
      info = JSON.parse(data);
    } catch (e) {
      $done({
        title: 'IP纯净度',
        content: '数据解析失败',
        icon: 'exclamationmark.triangle.fill',
        backgroundColor: '#8E8E93',
        url: 'https://ippure.com/',
      });
      return;
    }

    const showFull = typeof $argument !== 'undefined' && String($argument).trim() === 'full';
    const ip = info.ip || '';
    const isV6 = ip.indexOf(':') >= 0;
    const score = typeof info.fraudScore === 'number' ? info.fraudScore : null;
    const lv = level(score);
    const purity = score === null ? null : 100 - score;

    const country = COUNTRY[info.countryCode] || info.country || info.countryCode || '';
    const place = [country, info.city].filter(Boolean).join(' ');
    const type = info.isResidential ? '住宅IP' : '机房IP';
    const attr = info.isBroadcast ? '广播IP' : '原生IP';
    const asn = info.asn ? 'AS' + info.asn : '';
    const org = info.asOrganization || '';

    const title = score === null
      ? 'IP纯净度 无评分' + (isV6 ? '（IPv6）' : '')
      : '纯净值 ' + purity + ' · ' + lv.text;

    const lines = [];
    lines.push((showFull ? ip : maskIP(ip)) + (place ? '  ' + place : ''));
    lines.push(type + ' · ' + attr + (score === null ? '' : ' · 风险系数 ' + score + '%'));
    if (asn || org) lines.push([asn, org].filter(Boolean).join(' '));

    $done({
      title: title,
      content: lines.join('\n'),
      icon: lv.icon,
      backgroundColor: lv.color,
      url: 'https://ippure.com/',
    });
  }
);
