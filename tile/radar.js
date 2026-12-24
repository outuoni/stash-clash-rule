// Stash 网络雷达面板：出口 IP/纯净值/家宽 + 流媒体与 AI 可达性
// 参考 your98k/Stash-Panel network-radar 的检测项，适配 Stash Tile
const SERVICES = [
  ["Netflix", "https://www.netflix.com"],
  ["Disney+", "https://www.disneyplus.com"],
  ["Spotify", "https://open.spotify.com"],
  ["TikTok", "https://www.tiktok.com"],
  ["YouTube", "https://www.youtube.com"],
  ["ChatGPT", "https://chatgpt.com"],
  ["Claude", "https://claude.ai"],
  ["Gemini", "https://gemini.google.com"],
];

function get(url, timeout) {
  return new Promise((resolve) => {
    $httpClient.get({ url, timeout: timeout || 6, headers: { "User-Agent": "Mozilla/5.0" } }, (err, resp, data) => {
      resolve({ err, status: resp ? resp.status : 0, data });
    });
  });
}

function maskIp(ip) {
  if (!ip) return "未知";
  if (ip.includes(":")) return ip.split(":").slice(0, 3).join(":") + ":*";
  const p = ip.split(".");
  return p.length === 4 ? p[0] + "." + p[1] + ".*.*" : ip;
}

(async () => {
  const [pure, ipto, ...checks] = await Promise.all([
    get("https://my.ippure.com/v1/info"),
    get("https://ipto.to/v1/ip"),
    ...SERVICES.map(([, url]) => get(url, 8)),
  ]);

  let p = {}, t = {};
  try { p = JSON.parse(pure.data || "{}"); } catch (e) {}
  try { t = JSON.parse(ipto.data || "{}"); } catch (e) {}

  const score = typeof p.fraudScore === "number" ? p.fraudScore : null;
  const pureVal = score === null ? null : Math.max(0, 100 - score);
  const kind = t.is_residential ? "家宽IP" : t.is_mobile ? "移动IP" : t.is_datacenter ? "机房IP" : (p.isResidential ? "家宽IP" : "机房IP");
  const place = [p.country, p.city].filter(Boolean).join(" ");

  const ok = [], bad = [];
  checks.forEach((c, i) => {
    const name = SERVICES[i][0];
    if (c.status >= 200 && c.status < 400) ok.push(name);
    else bad.push(name);
  });

  const title = pureVal === null ? "网络雷达 · " + kind : "纯净值 " + pureVal + " · " + kind + " · 可达 " + ok.length + "/" + SERVICES.length;
  const lines = [
    maskIp(p.ip || t.ip) + (place ? " · " + place : ""),
    "可达: " + (ok.join(" ") || "无"),
  ];
  if (bad.length) lines.push("受限: " + bad.join(" "));
  if (p.asOrganization) lines.push((p.asn ? "AS" + p.asn + " " : "") + p.asOrganization);

  const color = pureVal === null ? "#5E5CE6" : pureVal >= 80 ? "#30D158" : pureVal >= 60 ? "#FFD60A" : pureVal >= 40 ? "#FF9F0A" : "#FF453A";
  $done({ title, content: lines.join("\n"), icon: "antenna.radiowaves.left.and.right", backgroundColor: color });
})();
