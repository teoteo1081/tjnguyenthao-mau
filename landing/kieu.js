// 50 kiểu cho 80 landing page lô 80. Dùng chung cho bàn phối (index.html) và lớp phủ trong trang (ao.js).
(() => {
// phông: [tên Google Fonts, độ đậm có thật, hệ số cỡ tiêu đề]
const F = {
  space:['Space Grotesk',700,1], sora:['Sora',800,.9], unbounded:['Unbounded',800,.72], syne:['Syne',800,.86], brico:['Bricolage Grotesque',800,1], outfit:['Outfit',800,1.02], jakarta:['Plus Jakarta Sans',800,.95], manrope:['Manrope',800,.95], urban:['Urbanist',800,1], lexend:['Lexend',800,.9], archivo:['Archivo Black',400,.86], anton:['Anton',400,1.12], bebas:['Bebas Neue',400,1.25], shoulders:['Big Shoulders Display',800,1.22], oswald:['Oswald',700,1.05], instrument:['Instrument Serif',400,1.18], fraunces:['Fraunces',700,.95], dmserif:['DM Serif Display',400,1], playfair:['Playfair Display',700,.94], bodoni:['Bodoni Moda',700,.92], cormorant:['Cormorant Garamond',700,1.15], young:['Young Serif',400,.9], gloock:['Gloock',400,.98], dela:['Dela Gothic One',400,.76], bungee:['Bungee',400,.76], righteous:['Righteous',400,1], fredoka:['Fredoka',700,1.02], baloo:['Baloo 2',800,1.05], grand:['Grandstander',800,.95], shrik:['Shrikhand',400,.9], caveat:['Caveat',700,1.25], mochiy:['Mochiy Pop One',400,.74], orbitron:['Orbitron',800,.74], chakra:['Chakra Petch',700,.95], spacemono:['Space Mono',700,.76], gabarito:['Gabarito',800,1], climate:['Climate Crisis',400,.72], yeseva:['Yeseva One',400,.94], kanit:['Kanit',800,1], rubikmono:['Rubik Mono One',400,.6],
  // chữ thân bài
  dmsans:['DM Sans',400,1], inter:['Inter',400,1], nunito:['Nunito',400,1], work:['Work Sans',400,1], bvp:['Be Vietnam Pro',400,1], plex:['IBM Plex Mono',400,.94], newsreader:['Newsreader',400,1.06] };
const BO_CUC = { goc:'Bố cục gốc của trang', doi:'Chữ trái, hình phải', nguoc:'Hình trái, chữ phải', giua:'Canh giữa', bia:'Bìa tạp chí', hinh:'Hình dẫn đầu', the:'Ô ghép', tran:'Mảng màu tràn', chong:'Thẻ đè hình' };
const KHOI = { phang:'Phẳng', cung:'Bóng cứng', mem:'Bóng mềm', kinh:'Kính mờ', vien:'Viền mảnh', tron:'Bo tròn mập', dan:'Hình dán', bao:'Gạch kiểu báo', neon:'Viền phát sáng', dat:'Đất nặn' };
const NEN = { tron:'Trơn', cham:'Chấm', luoi:'Lưới ô', quang:'Quầng màu', cucquang:'Cực quang', soc:'Sọc chéo', hat:'Hạt nhiễu', caro:'Ca rô', tronlon:'Hình tròn lớn', chantroi:'Chân trời' };
const FX = { khong:'Không', giay:'Giấy màu', tuyet:'Tuyết', hoa:'Cánh hoa', bong:'Bong bóng', sao:'Sao lấp lánh', bui:'Bụi sáng' };
const NHAC = { khong:'Không nhạc', vangk:'Vàng tươi', cuaso:'Mở cửa sổ', retro:'Trò chơi điện tử', tapchi:'Dạo phố', danhinh:'Dán hình', datset:'Đất sét', neon:'Neon', sticker:'Tung tăng', polaroid:'Chiều nắng', tet:'Xuân về', bien:'Ra biển', noel:'Giáng Sinh', rnb:'Đêm muộn' };
// [tên, nhóm, nền, chữ, màu nhấn, phông tiêu đề, phông thân, bố cục, khối, hoạ nền, hiệu ứng, nhạc, in hoa]
const D = [
['Trắng đen bạc','Gu','#f4f4f6','#121214','#121214','oswald','inter','doi','phang','tron','khong','tapchi',1],
['Tím và xanh chanh','Gu','#f6f2ff','#2a1a52','#6a3fd4','shoulders','dmsans','giua','dan','quang','hoa','sticker',0],
['Đào sữa','Pastel','#fff1ec','#47222a','#e8577a','fredoka','nunito','nguoc','tron','tronlon','bong','polaroid',0],
['Bạc hà mát','Pastel','#eafaf3','#0f3b33','#0d8a6a','jakarta','dmsans','the','mem','quang','khong','cuaso',0],
['Kem vani','Pastel','#fdf6e3','#3b2c14','#b5651d','young','work','doi','dat','hat','khong','datset',0],
['Oải hương','Pastel','#f3efff','#2d2250','#7257d6','outfit','dmsans','chong','kinh','cucquang','sao','polaroid',0],
['Mây xanh','Pastel','#eaf4ff','#10294a','#2f6fe4','baloo','nunito','hinh','tron','quang','bong','bien',0],
['Kẹo bông','Pastel','#fff0f7','#4a1240','#d6338a','mochiy','nunito','giua','dan','cham','giay','danhinh',0],
['Bơ lạc','Pastel','#fff7cf','#3a2a05','#8a5a00','grand','work','nguoc','cung','caro','khong','vangk',0],
['Đêm neon','Tối','#0b0a1f','#f4f1ff','#ff5fb2','unbounded','dmsans','giua','neon','luoi','sao','neon',0],
['Than và chanh','Tối','#111210','#f4f7ea','#c8f135','space','inter','bia','phang','luoi','khong','tapchi',1],
['Xanh đại dương đêm','Tối','#061a2b','#e8f4ff','#35d0ff','sora','inter','chong','kinh','cucquang','bui','rnb',0],
['Nhung đỏ','Tối','#2a0710','#ffeef0','#ff8a7a','bodoni','newsreader','doi','vien','hat','bui','rnb',0],
['Rừng khuya','Tối','#0d1f17','#eef6ea','#e6c25a','cormorant','work','nguoc','vien','quang','bui','noel',0],
['Tím nửa đêm','Tối','#171033','#f1ecff','#a98bff','syne','dmsans','the','mem','quang','sao','rnb',0],
['Cà phê đen','Tối','#1b120d','#f7ead9','#e59a52','fraunces','work','hinh','dat','hat','khong','polaroid',0],
['Cam bùng nổ','Tươi rực','#ff5a1f','#1a0800','#1a0800','anton','inter','bia','cung','soc','giay','sticker',1],
['Vàng chói','Tươi rực','#ffe600','#141200','#2b2bd6','archivo','dmsans','nguoc','cung','tronlon','khong','vangk',0],
['Hồng điện','Tươi rực','#ff3d8a','#1f0010','#1f0010','dela','nunito','giua','dan','cham','giay','danhinh',0],
['Xanh coban','Tươi rực','#1f3bff','#ffffff','#ffe14d','brico','inter','hinh','cung','tronlon','khong','neon',0],
['Lá non','Tươi rực','#c6f53d','#10240a','#10240a','bungee','work','doi','cung','caro','giay','cuaso',0],
['Đỏ cà chua','Tươi rực','#d7261e','#fff7ee','#ffd23f','kanit','inter','bia','phang','soc','khong','tet',1],
['Ngọc nhiệt đới','Tươi rực','#00b8a9','#00231f','#00231f','righteous','dmsans','hinh','tron','chantroi','bong','bien',0],
['Phòng tranh trắng','Tối giản','#ffffff','#0d0d0f','#0d0d0f','manrope','inter','bia','vien','tron','khong','tapchi',0],
['Giấy xám','Tối giản','#ecebe7','#1c1c1a','#c2410c','space','inter','doi','vien','hat','khong','tapchi',0],
['Sữa và mực','Tối giản','#fbfaf6','#14213d','#14213d','instrument','inter','giua','phang','tron','khong','rnb',0],
['Cát','Tối giản','#f0e7da','#2f261c','#7a5230','urban','work','nguoc','mem','chantroi','khong','polaroid',0],
['Một chấm đỏ','Tối giản','#fafafa','#101010','#e10600','jakarta','inter','hinh','phang','tron','khong','khong',0],
['Sương','Tối giản','#e9eef1','#1d2b33','#2c6e8f','gabarito','dmsans','the','kinh','quang','khong','cuaso',0],
['Tạp chí mùa hè','Tạp chí','#fffdf7','#083344','#0e7490','playfair','newsreader','bia','bao','tron','khong','bien',0],
['Báo chủ nhật','Tạp chí','#f4efe2','#1d1a14','#8c2f1b','dmserif','newsreader','chong','bao','hat','khong','tapchi',0],
['Số đặc biệt','Tạp chí','#fde2d8','#2a0f08','#a62c10','gloock','work','doi','bao','tron','khong','rnb',0],
['Xanh lục bảo','Tạp chí','#0f3d2e','#f5f0e1','#d9b45b','yeseva','newsreader','giua','bao','hat','bui','noel',0],
['Nhà mốt','Tạp chí','#efe9e4','#171312','#171312','bodoni','inter','nguoc','bao','tron','khong','neon',1],
['Băng cát-xét','Retro','#f7e7c6','#2b1d3a','#d1495b','shrik','work','the','cung','soc','khong','retro',0],
['Quán kem 70','Retro','#ffedd5','#4a2106','#c2410c','shrik','nunito','giua','tron','chantroi','bong','polaroid',0],
['Máy thùng','Retro','#1a1033','#e9fffb','#3df5c4','rubikmono','plex','giua','neon','chantroi','sao','retro',1],
['Vở học sinh','Retro','#fdfcf4','#1e2a5a','#2746c7','caveat','nunito','nguoc','dan','luoi','khong','datset',0],
['Tết nhà','Retro','#8f1111','#fff1cf','#ffc93c','playfair','work','hinh','mem','cham','hoa','tet',0],
['Ảnh lấy liền','Retro','#dfe7dd','#22301f','#35693f','caveat','dmsans','the','dan','hat','hoa','polaroid',0],
['Phòng điều khiển','Công nghệ','#0a0f14','#d9ffe8','#2ee59d','chakra','plex','doi','neon','luoi','khong','neon',1],
['Bản thiết kế','Công nghệ','#0b3d91','#eef5ff','#7fe0ff','spacemono','plex','the','vien','luoi','khong','cuaso',0],
['Kính sương','Công nghệ','#eef0ff','#151845','#4f46e5','sora','inter','tran','kinh','cucquang','khong','sticker',0],
['Tương lai bạc','Công nghệ','#101218','#eef1f8','#b8c4ff','orbitron','inter','giua','kinh','cucquang','sao','neon',1],
['Chip cam','Công nghệ','#f4f5f7','#10131a','#e04e00','chakra','dmsans','chong','cung','caro','khong','tapchi',0],
['Vườn trà','Tự nhiên','#eef3e2','#1f2f17','#4d6b2c','young','work','chong','mem','quang','hoa','datset',0],
['Gốm đất','Tự nhiên','#f3e3d7','#3a1f14','#a4472b','fraunces','nunito','the','dat','hat','khong','datset',0],
['Biển sớm','Tự nhiên','#e6f7f8','#083b45','#087e8b','lexend','dmsans','hinh','mem','chantroi','bong','bien',0],
['Đỉnh tuyết','Tự nhiên','#f2f7fb','#14283c','#1d5fa8','syne','inter','nguoc','phang','chantroi','tuyet','noel',0],
['Hoàng hôn','Tự nhiên','#2d1532','#fff0e4','#ff9f5a','climate','dmsans','hinh','mem','chantroi','bui','rnb',0]];
const K = D.map(([ten,nhom,bg,ink,p,h,b,bc,khoi,nen,fx,nhac,hoa], i) => ({ i, ten, nhom, bg, ink, p, h, b, bc, khoi, nen, fx, nhac, hoa }));
const rgb = h => [1,3,5].map(i => parseInt(h.slice(i, i+2), 16)), hex = a => '#' + a.map(v => Math.round(v).toString(16).padStart(2,'0')).join('');
const tron = (a, b, t) => hex(rgb(a).map((v, i) => v*(1-t) + rgb(b)[i]*t));
const sang = h => { const [r,g,b] = rgb(h).map(v => (v/=255) <= .03928 ? v/12.92 : ((v+.055)/1.055)**2.4); return .2126*r + .7152*g + .0722*b };
const tp = (a, b) => { const [x,y] = [sang(a), sang(b)].sort((m,n) => n-m); return (x+.05)/(y+.05) };
const mau = k => {
  const toi = sang(k.bg) < .18, on = tp(k.p,'#ffffff') >= tp(k.p,'#000000') ? '#ffffff' : '#000000';
  // nền phụ và thẻ pha ít dần cho tới khi chữ vẫn đọc được
  const nenPhu = (mauPha, t) => { let c = tron(k.bg, mauPha, t); while (tp(k.ink, c) < 4.5 && t > .001) c = tron(k.bg, mauPha, t = t > .01 ? t*.7 : 0); return c };
  const card = nenPhu('#ffffff', toi ? .08 : .6), soft = nenPhu(k.p, .14), du = c => Math.min(tp(c,k.bg), tp(c,card), tp(c,soft)) >= 4.5;
  let t = .28, mut = tron(k.ink, k.bg, t); while (!du(mut) && t > 0) mut = tron(k.ink, k.bg, t = Math.max(0, t-.04));
  const loi = [toi ? '#ffb4ae' : '#a3201a', on === '#ffffff' ? '#7a0c07' : '#ffd9d6', k.ink].find(c => Math.min(tp(c,k.bg), tp(c,card)) >= 4.5) || k.ink;
  return { bg:k.bg, ink:k.ink, p:k.p, on, card, soft, mut, loi, vien: tron(k.bg, k.ink, .3), toi };
};
// bố cục trang giới thiệu: [đầu trang, lưới] — không trang nào trùng cặp
const HS=["doi","giua","tuong","bia","dai","o","tran","nguoc"],GS=["deu","hang","so","to","cot","day","ds"];
const BO_TRANG=K.map((k,i)=>{const n=i<2?0:i-2;return [HS[n%8],GS[(n+Math.floor(n/8))%7]]});
window.LO80 = { BO_TRANG, F, BO_CUC, KHOI, NEN, FX, NHAC, K, mau, tp };
})();

// bản 3: chỉnh gu sau vòng soát bằng mắt
for (const [n, o] of Object.entries({"3":{"fx":"bui"},"7":{"fx":"bui"},"9":{"nen":"tron"},"18":{"nen":"tron"},"19":{"fx":"khong"},"21":{"nen":"tron"},"23":{"fx":"bui"},"36":{"fx":"bui"},"37":{"h":"playfair","khoi":"mem","fx":"khong"},"40":{"h":"fraunces","fx":"khong"},"44":{"h":"sora"},"48":{"fx":"bui"},"50":{"h":"outfit"}})) Object.assign(window.LO80.K[n - 1], o);
window.LO80.BO_CUC.hinh = 'Hình lớn';
for (const [n, o] of Object.entries({19:{bg:'#2a0a1c',ink:'#ffe3ef',p:'#ff5c9e'},23:{bg:'#8fe3da'},21:{bg:'#dcfb8a'},18:{bg:'#ffe94d'}})) Object.assign(window.LO80.K[n - 1], o);
