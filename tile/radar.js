// Stash 网络雷达面板：出口 IP/纯净值/家宽 + 流媒体与 AI 可达性
// 参考 your98k/Stash-Panel network-radar 的检测项，适配 Stash Tile
var SERVICES = [
  ['Netflix', 'https://www.netflix.com'],
  ['Disney+', 'https://www.disneyplus.com'],
  ['Spotify', 'https://open.spotify.com'],
  ['TikTok', 'https://www.tiktok.com'],
  ['YouTube', 'https://www.youtube.com'],
  ['ChatGPT', 'https://chatgpt.com'],
  ['Claude', 'https://claude.ai'],
  ['Gemini', 'https://gemini.google.com']
];

function get(url, timeout, cb) {
  $httpClient.get(
    { url: url, timeout: timeout, headers: { 'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15' } },
    function (error, response, data) {
      cb(error ? 0 : (response ? response.status : 0), data);
    }
  );
}

function maskIp(ip) {
  if (!ip) return '未知';
  if (ip.indexOf(':') >= 0) return ip.split(':').slice(0, 2).join(':') + ':****';
  var p = ip.split('.');
  return p.length === 4 ? p[0] + '.' + p[1] + '.*.*' : ip;
}

var pure = null, ipto = null, results = [], pending = 2 + SERVICES.length;

function finish() {
  if (--pending > 0) return;
  var p = pure || {}, t = ipto || {};
  var score = typeof p.fraudScore === 'number' ? p.fraudScore : null;
  var pureVal = score === null ? null : Math.max(0, 100 - score);
  var kind = t.is_residential ? '家宽IP' : t.is_mobile ? '移动IP' : t.is_datacenter ? '机房IP' : (p.isResidential ? '家宽IP' : '机房IP');
  var place = [p.country, p.city].filter(Boolean).join(' ');
  var ok = [], bad = [];
  SERVICES.forEach(function (s, i) {
    if (results[i] >= 200 && results[i] < 400) ok.push(s[0]); else bad.push(s[0]);
  });
  var title = pureVal === null ? '网络雷达 · ' + kind : '纯净值 ' + pureVal + ' · ' + kind + ' · 可达 ' + ok.length + '/' + SERVICES.length;
  var lines = [maskIp(p.ip || t.ip) + (place ? ' · ' + place : ''), '可达: ' + (ok.join(' ') || '无')];
  if (bad.length) lines.push('受限: ' + bad.join(' '));
  if (p.asOrganization) lines.push((p.asn ? 'AS' + p.asn + ' ' : '') + p.asOrganization);
  var color = pureVal === null ? '#8E8E93' : pureVal >= 80 ? '#30D158' : pureVal >= 60 ? '#FFD60A' : pureVal >= 40 ? '#FF9F0A' : '#FF453A';
  $done({ title: title, content: lines.join('\n'), icon: 'antenna.radiowaves.left.and.right', backgroundColor: color });
}

get('https://my.ippure.com/v1/info', 10, function (status, data) {
  try { pure = JSON.parse(data); } catch (e) {}
  finish();
});
get('https://ipto.to/v1/ip', 10, function (status, data) {
  try { ipto = JSON.parse(data); } catch (e) {}
  finish();
});
SERVICES.forEach(function (s, i) {
  get(s[1], 8, function (status) { results[i] = status; finish(); });
});
