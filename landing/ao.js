// Lớp kiểu phủ lên một landing page của lô 80. Trang gốc đã duyệt không đổi; file này chỉ có trên bản của bàn phối.
(() => {
const { F, mau } = window.LO80;
const w = document.querySelector('.hero .w'), goc = w && { lop: document.body.className, html: [...w.children] };
let tach = null;
const dung = bc => {
  if (!w) return;
  if (tach) { for (const [n, cha] of tach) cha.append(n); w.replaceChildren(...goc.html); tach = null }
  if (bc === 'goc') { document.body.className = goc.lop; return }
  const lay = ['h1', '.lead', '.btn', '.pic'].map(s => w.querySelector(s)); if (lay.some(x => !x)) return;
  tach = lay.map(n => [n, n.parentNode]);
  const chu = document.createElement('div'); chu.className = 'chu80'; chu.append(lay[0], lay[1], lay[2]); w.replaceChildren(chu, lay[3]);
  document.body.className = 'L-' + bc;
};
const BC = `
[class^=L-] .hero .w{display:grid;gap:clamp(18px,4vw,56px);align-items:center;grid-template-columns:minmax(0,1fr)}
.chu80{display:flex;flex-direction:column;align-items:flex-start}.chu80 .lead{margin:16px 0 22px}[class^=L-] .hero .pic{margin:0;width:100%}
.L-giua .chu80{align-items:center;text-align:center}.L-giua .hero .pic{max-width:760px;justify-self:center}
.L-bia .hero .lead{font-size:clamp(18px,2vw,25px)}
.L-hinh .hero .pic{max-width:900px;justify-self:center}.L-hinh .chu80{align-items:center;text-align:center}
.L-the .chu80,.L-the .hero .pic{background-color:var(--card);border-radius:var(--ro);padding:clamp(20px,3vw,40px);align-self:stretch;justify-content:center}.L-the .hero .pic{display:grid;grid-template-columns:100%;align-content:center;padding:14px}
.L-tran .hero{background:var(--p);color:var(--on);padding:40px 0 48px}.L-tran .hero .btn{background:var(--on);color:var(--p)}.L-tran .hero .pic{max-width:860px;justify-self:center}.L-tran .chu80{align-items:center;text-align:center}
.L-chong .hero .pic{grid-area:1/1}.L-chong .chu80{grid-area:1/1;align-self:end;justify-self:start;background:var(--card);border-radius:var(--ro);padding:clamp(20px,3vw,38px);max-width:min(640px,94%);margin:0 0 -18px -6px;position:relative;z-index:2}
@media(min-width:861px){
 .L-doi .hero .w,.L-the .hero .w{grid-template-columns:minmax(0,1fr) minmax(0,1.08fr)}
 .L-nguoc .hero .w{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)}.L-nguoc .hero .pic{order:-1}
 .L-chong .hero .w{grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:0}.L-chong .hero .pic{grid-area:1/2;width:100%}.L-chong .chu80{align-self:center;justify-self:stretch;max-width:none;margin:0 -14px 0 0}}
@media(max-width:860px){.L-chong .hero .pic{grid-area:auto}.L-chong .chu80{grid-area:auto;max-width:100%;margin:0}.L-the .chu80{padding:20px}}`;
const KHOI = {
 phang: ``,
 cung: `.hero .pic,.o,#ve,.buoc li,.L-the .chu80,.L-chong .chu80{border:3px solid var(--ink);box-shadow:8px 8px 0 var(--ink)}.btn{border:3px solid var(--ink);box-shadow:6px 6px 0 var(--ink)}.buoc li{padding:16px}.buoc{gap:24px}.L-tran .hero .pic,.L-tran .hero .btn{border-color:var(--on);box-shadow:8px 8px 0 var(--on)}`,
 mem: `.hero .pic,.L-the .chu80,.L-chong .chu80,.buoc li,#ve{box-shadow:0 24px 60px -22px rgba(0,0,0,.38)}.btn{box-shadow:0 14px 30px -12px var(--p)}.buoc li{border:0;background:var(--card);border-radius:var(--ro);padding:20px}.o{border-color:transparent;box-shadow:0 6px 18px -10px rgba(0,0,0,.4)}`,
 kinh: `.L-the .chu80,.L-the .hero .pic,.L-chong .chu80,.buoc li,.o,#ve,#kq{background-color:color-mix(in srgb,var(--card) 62%,transparent);backdrop-filter:blur(14px);border:1px solid color-mix(in srgb,var(--ink) 18%,transparent)}.o[aria-pressed=true]{background-color:var(--p)}.buoc li{border-radius:var(--ro);padding:20px}.hero .pic{box-shadow:0 0 0 10px color-mix(in srgb,var(--card) 50%,transparent)}`,
 vien: `.hero .pic{border:1px solid var(--ink);padding:10px;background:transparent}.o{border-width:1px}.btn{background:transparent;color:var(--ink);border:1.5px solid var(--ink)}.btn:hover{background:var(--ink);color:var(--bg)}.buoc li{border-top-width:1px}.L-the .chu80,.L-chong .chu80{border:1px solid var(--ink)}.L-tran .hero .btn{background:transparent;color:var(--on);border-color:var(--on)}`,
 tron: `.hero .pic{border:8px solid var(--card);border-radius:44px}.buoc li{border:0;background:var(--soft);border-radius:32px;padding:22px}.btn{min-height:64px;padding-inline:36px;box-shadow:0 7px 0 color-mix(in srgb,var(--p) 60%,#000)}.L-the .chu80,.L-chong .chu80{border-radius:40px}`,
 dan: `.hero .pic{border:10px solid #fff;box-shadow:8px 12px 0 rgba(0,0,0,.2);transform:rotate(-1.6deg)}.btn{border:4px solid #fff;box-shadow:5px 7px 0 rgba(0,0,0,.22);transform:rotate(-1.5deg)}.buoc li{border:6px solid #fff;background:var(--card);color:var(--ink);padding:16px;box-shadow:5px 7px 0 rgba(0,0,0,.18)}.buoc li:nth-child(odd){transform:rotate(-1.2deg)}.buoc li:nth-child(even){transform:rotate(1.2deg)}`,
 bao: `.hero{border-bottom:6px double var(--ink);padding-top:26px}.hero .pic{border-radius:0}.hero .lead{border-left:4px solid var(--p);padding-left:16px}.chu80 h1,.hero h1{font-style:normal}.lo h2{border-top:2px solid var(--ink);padding-top:12px}.buoc li{border-top-width:1px}.top{border-bottom:4px double var(--ink)}.L-the .chu80,.L-chong .chu80{border-top:6px solid var(--ink)}`,
 neon: `.hero .pic,.L-chong .chu80,.L-the .chu80{border:2px solid var(--p);box-shadow:0 0 26px color-mix(in srgb,var(--p) 70%,transparent),inset 0 0 18px color-mix(in srgb,var(--p) 30%,transparent)}.btn{box-shadow:0 0 24px var(--p)}h1{text-shadow:0 0 22px color-mix(in srgb,var(--p) 55%,transparent)}.o{border-color:var(--p)}.buoc li{border-top-color:var(--p)}.L-tran .hero .pic{border-color:var(--on)}`,
 dat: `.hero .pic{border-radius:36px;box-shadow:inset 0 -10px 18px rgba(0,0,0,.14),0 18px 30px -12px rgba(0,0,0,.35)}.btn{box-shadow:inset 0 -6px 0 rgba(0,0,0,.22),inset 0 3px 0 rgba(255,255,255,.35),0 10px 18px -8px rgba(0,0,0,.5)}.buoc li,.L-the .chu80,.L-chong .chu80{border:0;background:var(--card);border-radius:30px;padding:22px;box-shadow:inset 0 -8px 14px rgba(0,0,0,.1),0 14px 24px -14px rgba(0,0,0,.4)}` };
const pha = (c, n) => `color-mix(in srgb,${c} ${n}%,transparent)`;
const NEN = {
 tron: 'none',
 cham: `radial-gradient(${pha('var(--p)', 22)} 2.5px,transparent 3px) 0 0/26px 26px`,
 luoi: `linear-gradient(${pha('var(--ink)', 9)} 1px,transparent 1px) 0 0/34px 34px,linear-gradient(90deg,${pha('var(--ink)', 9)} 1px,transparent 1px) 0 0/34px 34px`,
 quang: `radial-gradient(60vmax 50vmax at 8% 4%,${pha('var(--p)', 24)},transparent 70%),radial-gradient(55vmax 45vmax at 100% 40%,${pha('var(--p)', 16)},transparent 70%)`,
 cucquang: `radial-gradient(70vmax 40vmax at 20% 0,${pha('var(--p)', 30)},transparent 65%),radial-gradient(60vmax 40vmax at 90% 10%,${pha('#22d3ee', 22)},transparent 65%),radial-gradient(60vmax 50vmax at 60% 100%,${pha('#f472b6', 18)},transparent 65%)`,
 soc: `repeating-linear-gradient(45deg,${pha('var(--ink)', 6)} 0 18px,transparent 18px 44px)`,
 hat: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.8' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='.09'/%3E%3C/svg%3E")`,
 caro: `conic-gradient(${pha('var(--ink)', 5)} 25%,transparent 0 50%,${pha('var(--ink)', 5)} 0 75%,transparent 0) 0 0/64px 64px`,
 tronlon: `radial-gradient(circle at 92% 12%,${pha('var(--p)', 22)} 0 22vmax,transparent 22.1vmax),radial-gradient(circle at 0 78%,${pha('var(--p)', 14)} 0 18vmax,transparent 18.1vmax)`,
 chantroi: `linear-gradient(180deg,transparent 0 46%,${pha('var(--p)', 16)} 100%)` };
// hiệu ứng: hạt vẽ trên canvas phủ trang
const cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:8'; document.body.append(cv);
const x = cv.getContext('2d'), it = matchMedia('(prefers-reduced-motion:reduce)').matches; let loai = 'khong', hat = [], mauH = [], chay = 0;
const ve = t => {
  if (loai === 'khong') { chay = 0; x.clearRect(0, 0, cv.width, cv.height); return }
  const W = cv.width = innerWidth, H = cv.height = innerHeight;
  hat.forEach((h, i) => {
    const len = loai === 'bong' || loai === 'bui', Y = ((h.y + (len ? -1 : 1) * t * (.000018 + h.s * .00003)) % 1 + 1) % 1 * H, m = Math.max(16, W * .04), X = (h.x < .5 ? h.x * 2 * m : W - (h.x - .5) * 2 * m) + Math.sin(t / 1300 + i) * 4, r = 2 + h.s * 3;
    x.save(); x.translate(X, Y); x.fillStyle = x.strokeStyle = loai === 'tuyet' ? '#ffffff' : mauH[i % mauH.length]; x.globalAlpha = .55;
    if (loai === 'giay') { x.rotate(t / 500 + i); x.fillRect(-r, -r / 2, r * 2, r) }
    else if (loai === 'hoa') { x.rotate(t / 900 + i); x.beginPath(); x.ellipse(0, 0, r * 1.6, r * .8, 0, 0, 7); x.fill() }
    else if (loai === 'bong') { x.lineWidth = 1.5; x.beginPath(); x.arc(0, 0, r * 2.4, 0, 7); x.stroke() }
    else if (loai === 'sao') { x.globalAlpha = .25 + .6 * Math.abs(Math.sin(t / 700 + i * 3)); x.beginPath(); for (let k = 0; k < 8; k++) { const R = k % 2 ? r * .35 : r * 1.5, a = k * Math.PI / 4; x.lineTo(Math.cos(a) * R, Math.sin(a) * R) } x.fill() }
    else { if (loai === 'bui') x.globalAlpha = .2 + .4 * Math.abs(Math.sin(t / 900 + i)); x.beginPath(); x.arc(0, 0, r * .8, 0, 7); x.fill() }
    x.restore();
  });
  chay = requestAnimationFrame(ve);
};
const phong = document.head.appendChild(document.createElement('style')), nap = new Set();
const napPhong = k => { const [ten, dam] = F[k]; if (nap.has(k)) return; nap.add(k); const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = `https://fonts.googleapis.com/css2?family=${ten.replace(/ /g, '+')}:wght@${dam}${dam === 400 && ['dmsans','inter','nunito','work','bvp','plex','newsreader'].includes(k) ? ';700' : ''}&display=swap`; document.head.append(l) };
// s = { mau, chu, bc, khoi, nen, fx }: mỗi món lấy từ một kiểu, có thể trộn
window.ao80 = s => {
  if (!s) return;
  const m = mau(s.mau), [ht, hw, co] = F[s.chu.h], [bt] = F[s.chu.b], nho = ['bia', 'giua', 'hinh', 'tran'].includes(s.bc) ? 1 : .86;
  napPhong(s.chu.h); napPhong(s.chu.b); dung(s.bc);
  phong.textContent = `:root{--bg:${m.bg};--ink:${m.ink};--p:${m.p};--on:${m.on};--card:${m.card};--soft:${m.soft};--mut:${m.mut};--loi:${m.loi};--vien:${m.vien};--hinh:${m.soft};--thu:${m.soft};--h:'${ht}';--hw:${hw};--up:${s.chu.hoa ? 'uppercase' : 'none'};--ls:${s.chu.hoa ? '0em' : '-.015em'};--lh:${s.chu.hoa ? 1.06 : 1.1};${s.khoi === 'bao' ? '--r:0px;--ro:0px' : s.khoi === 'vien' || s.khoi === 'cung' ? '--r:6px;--ro:8px' : s.khoi === 'phang' ? '--r:4px;--ro:4px' : '--r:999px;--ro:22px'}}
body{font-family:'${bt}',BVP,system-ui,sans-serif;background:var(--bg)}
body::before{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;background:${NEN[s.nen]}}
.btn,.o,input[type=text],.top i,.cau p+p,.lead{font-family:'${bt}',BVP,sans-serif}
h1{font-size:clamp(${Math.round(34 * Math.min(co, 1.1))}px,${(6 * co * nho).toFixed(2)}vw,${Math.round(96 * co * nho)}px)!important;line-height:var(--lh);overflow-wrap:break-word}
h2{font-size:clamp(${Math.round(27 * Math.min(co, 1.1))}px,${(3.7 * co).toFixed(2)}vw,${Math.round(52 * co)}px)!important}.cau p:first-child{font-size:clamp(${Math.round(26 * Math.min(co, 1))}px,${(4.4 * co).toFixed(2)}vw,${Math.round(60 * co)}px)}
.o i{box-shadow:0 0 0 2px var(--card),0 0 0 3px var(--ink)}
${BC}
${KHOI[s.khoi] || ''}`;
  mauH = [m.p, m.ink, m.toi ? '#ffd25a' : '#ff8fb1'];
  loai = it ? 'khong' : s.fx;
  if (loai !== 'khong') { hat = Array.from({ length: innerWidth < 600 ? 26 : 55 }, (_, i) => ({ x: (i * .618034) % 1, y: (i * .414214) % 1, s: (i * .732051) % 1 })); if (!chay) chay = requestAnimationFrame(ve) }
  document.documentElement.dataset.kieu = [s.mau.i, s.chu.i, s.bc, s.khoi].join('.');
};
addEventListener('message', e => { if (parent === window || e.source !== parent || !e.data?.lo80) return; window.ao80(e.data.lo80) });
if (parent !== window) parent.postMessage({ lo80san: 1 }, '*');
})();
