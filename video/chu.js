// Chữ giao diện bàn phối video: câu tiếng Việt | EN | ES | 中文. Tiếng Việt là bản gốc trong index.html.
// Đoạn "Copy bản phối" giữ tiếng Việt vì TJ là người đọc.
(() => {
const g = document.documentElement.lang, cot = ['en', 'es', 'zh'].indexOf(g);
if (cot < 0) return;
const D = {};
for (const d of `
Phối video|Video mixer|Mezclador de vídeo|视频搭配台
Chọn trang gốc bên phải, đổi từng món bên trái. Bấm vào phim để xem trọn phim có tiếng.|Pick a base page on the right, change each part on the left. Click a film to watch it in full with sound.|Elige una página base a la derecha y cambia cada parte a la izquierda. Pulsa un vídeo para verlo completo con sonido.|右侧选基础页面，左侧逐项调整。点击短片可观看完整有声版。
Xem kiểu điện thoại|Phone view|Vista móvil|手机视图
Bật nhạc|Music on|Activar música|开音乐
Tắt nhạc|Music off|Quitar música|关音乐
Chọn món|Options|Opciones|选项
Trang gốc|Base page|Página base|基础页面
Đã ghim|Pinned|Fijado|已固定
Ghim|Pin|Fijar|固定
Dán bản phối của người khác|Paste someone else's design|Pega el diseño de otra persona|粘贴别人的设计
Dán bản của người khác|Paste a shared design|Pega un diseño compartido|粘贴分享的设计
Mở bản này|Open|Abrir|打开
Lùi|Undo|Deshacer|撤销
Phối giúp|Mix it|Mezclar|帮我
tôi|for me|por mí|搭配
Copy bản|Copy|Copiar|复制
lại|||
phối|design|diseño|设计
Đóng|Close|Cerrar|关闭
Gợi ý sẵn|Presets|Sugerencias|推荐搭配
Góp ý, gửi đi|Notes, send|Notas y envío|留言发送
Tám bản phối dọn sẵn|Eight ready-made designs|Ocho diseños listos|八套现成搭配
Bấm một bản rồi đổi tiếp món nào tùy thích.|Pick one, then change any part you like.|Elige uno y cambia lo que quieras.|选一套，再随意调整。
Góp ý và gửi đi|Notes and send|Notas y envío|留言并发送
Ghi xong bấm "Copy bản phối" rồi dán gửi cho TJ.|When done, press "Copy my design" and paste it to TJ.|Al terminar, pulsa "Copiar mi diseño" y pégalo a TJ.|写好后点“复制我的设计”，粘贴发给 TJ。
Người phối|Your name|Tu nombre|你的名字
Tên bạn|Your name|Tu nombre|你的名字
Muốn thêm hoặc bớt gì|Anything to add or remove|Algo que añadir o quitar|想增加或减少什么
Ví dụ: thêm bảng giá ở cuối trang|Example: add a price list at the bottom|Ejemplo: añadir una lista de precios al final|例如：在页尾加价目表
Khác, tự điền|Other, type it in|Otro, escríbelo|其他，自行填写
Tả món bạn muốn, TJ sẽ làm thêm|Describe what you want and TJ will make it|Describe lo que quieres y TJ lo hará|描述你想要的，TJ 来做
Đã mở bản phối|Design opened|Diseño abierto|已打开设计
Không thấy dòng "Mã:" đúng trong đoạn này|No valid "Mã:" line in this text|No hay una línea "Mã:" válida en este texto|文本中没有有效的“Mã:”行
Đã copy, dán vào Zalo cho TJ là xong|Copied. Paste it to TJ on Zalo.|Copiado. Pégalo a TJ en Zalo.|已复制，粘贴到 Zalo 发给 TJ。
Máy chặn copy, bạn chép đoạn trong ô này|Copy is blocked; please copy the text in this box|Copia bloqueada; copia el texto de este cuadro|复制被阻止，请手动复制框内文字
Bản xem thử|Preview|Vista previa|预览
Màu|Colour|Color|颜色
Nhạc|Music|Música|音乐
Hiệu ứng|Effects|Efectos|特效
Kiểu chữ|Font|Tipografía|字体
Phim đầu trang|Header film|Vídeo de cabecera|页首短片
Cách phim hiện ra|Film entrance|Entrada de vídeos|短片出现方式
Mỗi bộ đã đo cho chữ dễ đọc.|Each set is checked for readable text.|Cada conjunto está comprobado para que se lea bien.|每套配色都检查过文字清晰度。
Bấm là nghe thử. Nhạc soạn bằng AI.|Click to listen. Music composed with AI.|Pulsa para escuchar. Música compuesta con IA.|点击试听。音乐由 AI 创作。
Lớp chuyển động phủ trên trang.|A motion layer over the page.|Una capa de movimiento sobre la página.|覆盖在页面上的动效。
Chữ của các tiêu đề.|The heading typeface.|La letra de los títulos.|标题字体。
Phim giới thiệu chạy ở đầu trang.|The intro film at the top of the page.|El vídeo de presentación al inicio.|页面顶部的介绍短片。
Khi khách cuộn tới từng phim.|As visitors scroll to each film.|Cuando el visitante llega a cada vídeo.|访客滚动到每支短片时。
Vàng tươi|Bright yellow|Amarillo vivo|明黄
Giáng Sinh hồng|Pink Christmas|Navidad rosa|粉色圣诞
Đêm công chiếu|Premiere night|Noche de estreno|首映之夜
Màn hình retro|Retro screen|Pantalla retro|复古屏幕
Tạp chí in|Print magazine|Revista impresa|印刷杂志
Dán hình|Stickers|Pegatinas|贴纸
Chiều nắng|Sunny afternoon|Tarde soleada|午后阳光
Đất sét|Clay|Plastilina|黏土
Neon Sài Gòn|Saigon neon|Neón de Saigón|西贡霓虹
Xuân về|Spring|Primavera|迎春
Ra biển|To the beach|A la playa|去海边
Màu của trang gốc|Base page colours|Colores de la página base|基础页面配色
Giữ nguyên|Unchanged|Sin cambios|保持不变
Của trang gốc|From the base page|De la página base|沿用基础页面
Vàng chanh|Lemon yellow|Amarillo limón|柠檬黄
Tươi, rõ, trẻ|Fresh, clear, young|Fresco, claro, joven|鲜明年轻
Kẹo dâu|Strawberry candy|Caramelo de fresa|草莓糖
Hồng sữa, tím mận|Milky pink, plum|Rosa lechoso, ciruela|奶粉与梅紫
Xanh biển|Sea blue|Azul mar|海蓝
Mát, có chút san hô|Cool, a touch of coral|Fresco, un toque coral|清凉带珊瑚色
Matcha sữa|Matcha latte|Matcha latte|抹茶拿铁
Xanh trà, hồng đào|Tea green, peach|Verde té, melocotón|茶绿与桃粉
Tím và xanh chanh|Purple and lime|Morado y lima|紫与青柠
Nghịch, lạ mắt|Playful, unusual|Juguetón, distinto|俏皮新奇
Cam hoàng hôn|Sunset orange|Naranja atardecer|落日橙
Ấm, ngon miệng|Warm, appetising|Cálido, apetitoso|温暖可口
Cà phê kem|Coffee cream|Café con crema|奶油咖啡
Dịu, mộc|Soft, rustic|Suave, rústico|柔和质朴
Trắng đen bạc|White, black, silver|Blanco, negro, plata|黑白银
Tối giản, thời trang|Minimal, fashion|Minimalista, moda|极简时尚
Xanh cobalt và đào|Cobalt and peach|Cobalto y melocotón|钴蓝与桃色
Tạp chí, sắc nét|Magazine, crisp|Revista, nítido|杂志感、锐利
Đêm champagne|Champagne night|Noche champán|香槟之夜
Tối, vàng ấm|Dark, warm gold|Oscuro, dorado cálido|深色暖金
Tối, hồng và ngọc|Dark, pink and jade|Oscuro, rosa y jade|深色、粉与玉
Rừng thông|Pine forest|Bosque de pinos|松林
Xanh đêm, vàng ánh kim|Night green, metallic gold|Verde noche, dorado|夜绿与金
104 nhịp, vui, tiếng gõ gỗ|104 BPM, cheerful, woodblocks|104 BPM, alegre, percusión de madera|104 拍，欢快木鱼声
Vàng tươi, không lời|Bright yellow, no voice|Amarillo vivo, sin voz|明黄（无人声）
Cùng bài đó, bỏ câu nói cuối|Same track without the closing line|La misma pista sin la frase final|同一曲，去掉结尾人声
Mở cửa sổ|Open window|Ventana abierta|开窗
108 nhịp, gõ gỗ và chuông|108 BPM, woodblocks and bells|108 BPM, madera y campanas|108 拍，木鱼与铃声
Trò chơi điện tử|Video game|Videojuego|电子游戏
108 nhịp, lấp lánh|108 BPM, sparkling|108 BPM, brillante|108 拍，闪亮
Dạo phố|City stroll|Paseo por la ciudad|漫步街头
112 nhịp, đàn dây và piano|112 BPM, strings and piano|112 BPM, cuerdas y piano|112 拍，弦乐与钢琴
116 nhịp, gõ gỗ và chuông|116 BPM, woodblocks and bells|116 BPM, madera y campanas|116 拍，木鱼与铃声
104 nhịp, tinh nghịch|104 BPM, playful|104 BPM, travieso|104 拍，俏皮
104 nhịp, sôi động, phố đêm|104 BPM, lively, night street|104 BPM, animado, calle nocturna|104 拍，热闹夜市
Tung tăng|Skipping along|Dando saltitos|蹦蹦跳跳
116 nhịp, đàn dây, tiếng gõ gỗ|116 BPM, strings, woodblocks|116 BPM, cuerdas, madera|116 拍，弦乐与木鱼
104 nhịp, ấm, nhẹ|104 BPM, warm, light|104 BPM, cálido, ligero|104 拍，温暖轻柔
104 nhịp, đàn gảy|104 BPM, plucked strings|104 BPM, cuerda pulsada|104 拍，弹拨乐
104 nhịp, gõ gỗ, thoáng|104 BPM, woodblocks, airy|104 BPM, madera, ligero|104 拍，木鱼、通透
Giáng Sinh|Christmas|Navidad|圣诞
Jingle Bells, bản tự phối|Jingle Bells, own arrangement|Jingle Bells, arreglo propio|《铃儿响叮当》自编版
Đêm muộn|Late night|Noche tardía|深夜
84 nhịp, chậm, êm|84 BPM, slow, soft|84 BPM, lento, suave|84 拍，缓慢柔和
Không nhạc|No music|Sin música|无音乐
Trang im lặng|Silent page|Página en silencio|安静页面
Tuyết rơi|Falling snow|Nieve|飘雪
Chậm, nhẹ|Slow, light|Lento, ligero|缓慢轻盈
Giấy màu|Confetti|Confeti|彩纸
Như tiệc, theo bộ màu|Party feel, matches the colours|De fiesta, a juego con los colores|派对感，随配色变化
Cánh hoa|Petals|Pétalos|花瓣
Bay nghiêng, hợp mùa xuân|Drifting, good for spring|A la deriva, ideal en primavera|斜飘，适合春季
Bụi sáng|Light dust|Polvo de luz|光尘
Hợp nền tối|Good on dark pages|Ideal con fondo oscuro|适合深色背景
Đèn dây|String lights|Guirnalda de luces|灯串
Nhấp nháy trên đầu trang|Twinkling at the top|Parpadea arriba|在页首闪烁
Tia sáng|Light beams|Haces de luz|光束
Hai luồng đèn từ trên xuống|Two beams from above|Dos haces desde arriba|两束自上而下的光
Không hiệu ứng|No effects|Sin efectos|无特效
Chỉ còn phim chuyển động|Only the films move|Solo se mueven los vídeos|只有短片在动
Tròn, thân thiện|Round, friendly|Redonda, cercana|圆润亲切
Gọn, hiện đại|Clean, modern|Limpia, moderna|简洁现代
Mập, vui|Chunky, fun|Gruesa, divertida|厚实有趣
Cao, mạnh|Tall, strong|Alta, fuerte|高挑有力
Mảnh, sang|Thin, elegant|Fina, elegante|纤细优雅
Lật từng phim|Flip through films|Pasar vídeos|逐支翻看
Nhanh, nhiều lớp|Fast, layered|Rápido, en capas|快速多层
Hộp quà hồng|Pink gift box|Caja de regalo rosa|粉色礼盒
Hợp Giáng Sinh|Good for Christmas|Ideal para Navidad|适合圣诞
Rạp chiếu đêm|Night cinema|Cine nocturno|夜场影院
Ánh sáng ấm|Warm light|Luz cálida|暖光
Cửa sổ máy tính|Computer windows|Ventanas de ordenador|电脑窗口
Con trỏ mở từng phim|A cursor opens each film|Un cursor abre cada vídeo|光标逐一打开
Lật tạp chí|Magazine flip|Hojear una revista|翻杂志
Chữ lớn, cắt nhanh|Big type, fast cuts|Letra grande, cortes rápidos|大字快切
Đập hình dán|Sticker slap|Pegar pegatinas|拍贴纸
Dán đầy tấm lót rồi bóc|Fill the mat, then peel|Llenar la lámina y despegar|贴满再撕下
Chụp lấy liền|Instant photo|Foto instantánea|拍立得
Ảnh hiện màu dần|Colours fade in|Los colores aparecen poco a poco|颜色逐渐显现
Nặn đất sét|Clay modelling|Modelar plastilina|捏黏土
Cục đất nảy rồi cán thành trang|A lump bounces, then becomes a page|Una bola rebota y se vuelve página|泥团弹起后压成页面
Bật đèn phố|Street lights on|Luces de la calle|点亮街灯
Tối rồi sáng cả con phố|Dark, then the street lights up|Oscuro y luego se ilumina la calle|由暗到整条街亮起
Mở lì xì|Red envelope|Sobre rojo|开红包
Bao mở ra từng phim|Envelopes open into films|Los sobres revelan vídeos|红包里跳出短片
Sóng cuốn cát|Waves on sand|Olas en la arena|浪卷细沙
Chữ trên cát, khăn trải ra|Words in sand, towels unroll|Letras en la arena, toallas que se abren|沙上文字，铺开浴巾
Trượt lên|Slide up|Deslizar|上滑
Nhẹ nhàng|Gentle|Suave|轻柔
Lật mở|Flip open|Girar|翻开
Như mở cửa|Like opening a door|Como abrir una puerta|像开门
Bung ra|Pop out|Aparecer|弹出
Nảy, vui|Bouncy, fun|Con rebote, divertido|弹跳有趣
Xoay vào|Spin in|Entrar girando|旋入
Như thả tấm ảnh|Like dropping a photo|Como soltar una foto|像落下的照片
Phòng tranh|Gallery|Galería|画廊
Trắng, đen, bạc, thoáng|White, black, silver, airy|Blanco, negro, plata, aire|黑白银，留白
Kẹo ngọt cuối năm|Year-end candy|Dulces de fin de año|年末糖果
Hồng, vui, có tuyết|Pink, fun, snowy|Rosa, divertido, con nieve|粉色、有趣、下雪
Đêm tiệc|Party night|Noche de fiesta|派对之夜
Tối, hồng và xanh neon, nhạc sôi động|Dark, neon pink and blue, lively|Oscuro, neón rosa y azul, animado|深色霓虹，音乐热闹
Tạp chí mùa hè|Summer magazine|Revista de verano|夏日杂志
Xanh biển, chữ khổng lồ|Sea blue, huge type|Azul mar, letra gigante|海蓝与巨字
Tiệm bánh Chủ nhật|Sunday bakery|Panadería de domingo|周日面包店
Kem, nâu, ấm|Cream, brown, warm|Crema, marrón, cálido|奶油棕，温暖
Sân chơi|Playground|Patio de juegos|游乐场
Tím và xanh chanh, giấy màu|Purple and lime, confetti|Morado y lima, confeti|紫与青柠，彩纸
Rừng thông đêm Noel|Christmas pine forest|Pinar de Nochebuena|圣诞松林夜
Xanh thông, vàng, đèn dây|Pine green, gold, string lights|Verde pino, dorado, luces|松绿、金色、灯串
Vườn matcha|Matcha garden|Jardín de matcha|抹茶花园
Xanh trà, cánh hoa|Tea green, petals|Verde té, pétalos|茶绿与花瓣
Kéo để đổi độ rộng thanh trái|Drag to resize the left panel|Arrastra para ajustar el panel izquierdo|拖动调整左栏宽度
Kéo để đổi độ rộng thanh phải|Drag to resize the right panel|Arrastra para ajustar el panel derecho|拖动调整右栏宽度
Kéo để rộng hẹp, bấm đôi để về cỡ cũ|Drag to resize, double-click to reset|Arrastra para ajustar, doble clic para restablecer|拖动调整，双击复原
Ẩn thanh chọn món|Hide options|Ocultar opciones|隐藏选项
Hiện thanh chọn món|Show options|Mostrar opciones|显示选项
Ẩn thanh trang gốc|Hide base pages|Ocultar páginas base|隐藏基础页面
Hiện thanh trang gốc|Show base pages|Mostrar páginas base|显示基础页面
Đang đứng yên. Bấm để bỏ ghim, thanh sẽ tự thu vào khi bạn rê chuột ra ngoài|Pinned. Click to unpin; the panel hides when the mouse leaves|Fijado. Pulsa para soltarlo; se oculta al salir el ratón|已固定。点击取消，鼠标离开时自动收起
Đang tự thu vào. Bấm để thanh đứng yên|Auto-hiding. Click to pin|Se oculta solo. Pulsa para fijarlo|自动收起中，点击固定
`.trim().split('\n')) { const [k, ...v] = d.split('|'); D[k] = v[cot]; }
// "04 Tạp chí in", "Trang gốc 13/13", "A · B · C" ghép từ các câu trên
const mot = (k) => { if (D[k]) return D[k]; const m = /^(\d\d) (.+)$/.exec(k) || /^(Trang gốc)( \d+\/\d+)$/.exec(k); if (!m) return null; return D[m[1]] ? D[m[1]] + m[2] : D[m[2]] ? m[1] + ' ' + D[m[2]] : null; };
const T = (s) => { const k = s.trim(); if (!k) return null; if (D[k] === '') return s.replace(k, ''); const r = mot(k) || (k.includes(' · ') && k.split(' · ').map((x) => mot(x) || x).join(' · ')); return r && r !== k ? s.replace(k, () => r).replace(cot === 2 ? /^ (?=[\u4e00-\u9fff])/ : /^$/, '') : null; };
const TT = ['aria-label', 'title', 'placeholder'];
const nut = (n) => { if (n.parentElement && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentElement.tagName)) return; const r = T(n.nodeValue); if (r !== null && r !== false) n.nodeValue = r; };
const the = (e) => { for (const a of TT) { const v = e.getAttribute(a), r = v && T(v); if (r) e.setAttribute(a, r); } };
const cay = (g) => { if (g.nodeType === 3) return nut(g); if (g.nodeType !== 1) return; the(g); for (const e of g.querySelectorAll('[aria-label],[title],[placeholder]')) the(e); const w = document.createTreeWalker(g, NodeFilter.SHOW_TEXT); for (let n; (n = w.nextNode());) nut(n); };
new MutationObserver((a) => { for (const m of a) { if (m.type === 'childList') m.addedNodes.forEach(cay); else if (m.type === 'characterData') nut(m.target); else the(m.target); } })
  .observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: TT });
})();
