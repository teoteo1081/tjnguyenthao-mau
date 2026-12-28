// Chữ giao diện bàn phối: khoá là câu tiếng Việt, giá trị [EN, ES, 中文]. Chữ trong landing page và phim không nằm ở đây.
(() => {
const D = {}, them = s => { for (const d of s.trim().split('\n')) { const [k, ...v] = d.split('|'); D[k] = v } };
them(`
Tuỳ chỉnh website của bạn|Customize your website|Personaliza tu web|定制你的网站
80 mẫu · mỗi mẫu 1 phim + 1 landing page · 50 kiểu|80 samples · each with 1 film + 1 landing page · 50 styles|80 muestras · cada una con 1 vídeo + 1 landing page · 50 estilos|80 个样板 · 每个含 1 支短片和 1 个落地页 · 50 种风格
Chọn mẫu bên phải, chỉnh bên trái, ưng thì bấm Copy bản phối.|Pick a sample on the right, adjust on the left, then press Copy my design.|Elige una muestra a la derecha, ajusta a la izquierda y pulsa Copiar mi diseño.|右侧选样板，左侧调整，满意后点“复制我的设计”。
Chọn gu cho mẫu này|Choose a look for this sample|Elige un estilo para esta muestra|为当前样板选风格
Chọn mẫu phim + trang|Choose a film + page|Elige vídeo y página|选择短片和页面
Chỉnh từng món|Fine-tune|Ajuste fino|细节调整
1 · Mẫu|1 · Sample|1 · Muestra|1 · 样板
2 · Gu|2 · Look|2 · Estilo|2 · 风格
Tự chuyển tập|Auto next|Siguiente automático|自动下一个
Bộ trước|Previous sample|Muestra anterior|上一个
Bộ sau|Next sample|Muestra siguiente|下一个
Chọn bộ|Choose a sample|Elegir muestra|选择样板
Copy bản phối|Copy my design|Copiar mi diseño|复制我的设计
Lưới 80 bộ|All 80|Ver las 80|全部 80 个
Kiểu điện thoại|Phone view|Vista móvil|手机视图
Bật nhạc|Music on|Activar música|开音乐
Tắt nhạc|Music off|Quitar música|关音乐
Kiểu|Style|Estilo|风格
Trộn|Mix|Mezclar|调整
Phim|Film|Vídeo|短片
Cả 80|All 80|Las 80|全部
Lùi lại|Undo|Deshacer|撤销
Trộn riêng cho bộ đang xem|Adjust this sample|Ajusta esta muestra|调整当前样板
Kiểu trọn gói cho mẫu này|Full style for this sample|Estilo completo para esta muestra|整套风格
Màu|Colour|Color|颜色
Kiểu chữ|Font|Tipografía|字体
Bố cục|Layout|Diseño|版式
Khối, viền|Shapes|Formas|卡片样式
Hoạ nền|Background|Fondo|背景
Hiệu ứng|Effects|Efectos|动效
Nhạc|Music|Música|音乐
(theo kiểu)|(from style)|(del estilo)|（随风格）
Làm cho cả 80|Apply to all 80|Aplicar a las 80|应用到全部
Áp kiểu này cho cả 80|Use this style for all 80|Usar este estilo en las 80|全部使用此风格
Phối giúp cả 80|Mix all 80 for me|Mezclar las 80 por mí|帮我搭配全部
Về bản đầu|Reset|Restablecer|恢复初始
Dán bản phối đã copy|Paste a copied design|Pega un diseño copiado|粘贴已复制的设计
Dán vào đây rồi bấm Mở bản này|Paste here, then press Open|Pega aquí y pulsa Abrir|粘贴后点“打开”
Mở bản này|Open|Abrir|打开
Kiểu đổi giao diện landing page. Phim là file đã dựng, giữ nguyên màu; chỉ khung quanh phim đổi theo kiểu.|Styles change the landing page. Films are finished videos and keep their own colours.|El estilo cambia la landing page. Los vídeos ya están montados y conservan sus colores.|风格只改变落地页；短片为成片，颜色保持不变。
Tất cả|All|Todos|全部
Gu|Signature|Selección|精选
Pastel|Pastel|Pastel|马卡龙
Tối|Dark|Oscuros|深色
Tươi rực|Vivid|Vivos|鲜亮
Tối giản|Minimal|Minimalistas|极简
Tạp chí|Magazine|Revista|杂志
Retro|Retro|Retro|复古
Công nghệ|Tech|Tecnología|科技
Tự nhiên|Natural|Naturales|自然
Đã copy. Dán vào chat là được.|Copied. Paste it into your message.|Copiado. Pégalo en tu mensaje.|已复制，粘贴到聊天里发送即可。
Máy không cho copy tự động: bản phối đang nằm trong ô dưới, chọn hết rồi copy.|Automatic copy is blocked: select all the text in the box below and copy it.|No se pudo copiar: selecciona todo el texto del cuadro y cópialo.|无法自动复制：请全选下方框内文字后复制。
Đã áp cho cả 80 bộ. Bấm Lùi lại nếu muốn bỏ.|Applied to all 80. Press Undo to revert.|Aplicado a las 80. Pulsa Deshacer para revertir.|已应用到全部，可点“撤销”。
Đã phối lại cả 80 bộ.|All 80 have been remixed.|Las 80 se han mezclado.|已重新搭配全部。
Chưa có gì để lùi.|Nothing to undo.|No hay nada que deshacer.|没有可撤销的操作。
Kiểu này để không nhạc; chọn bài ở mục Nhạc.|This style has no music; choose a track under Music.|Este estilo no tiene música; elige una pista en Música.|此风格无音乐，可在“音乐”里选择。
Không thấy bộ nào trong chữ vừa dán.|No sample found in the pasted text.|No se encontró ninguna muestra en el texto.|粘贴的内容里没有样板。
Bố cục gốc của trang|Page's own layout|Diseño original|原版式
Chữ trái, hình phải|Text left, image right|Texto izq., imagen der.|左文右图
Hình trái, chữ phải|Image left, text right|Imagen izq., texto der.|左图右文
Canh giữa|Centred|Centrado|居中
Bìa tạp chí|Magazine cover|Portada de revista|杂志封面
Hình lớn|Big image|Imagen grande|大图
Ô ghép|Tiles|Mosaico|拼格
Mảng màu tràn|Colour block|Bloque de color|大色块
Thẻ đè hình|Card over image|Tarjeta sobre imagen|卡片叠图
Phẳng|Flat|Plano|扁平
Bóng cứng|Hard shadow|Sombra dura|硬阴影
Bóng mềm|Soft shadow|Sombra suave|柔阴影
Kính mờ|Frosted glass|Cristal esmerilado|毛玻璃
Viền mảnh|Thin border|Borde fino|细边框
Bo tròn mập|Chunky rounded|Redondeado|大圆角
Hình dán|Sticker|Pegatina|贴纸
Gạch kiểu báo|Newsprint rules|Líneas de periódico|报纸线条
Viền phát sáng|Glow border|Borde luminoso|发光边框
Đất nặn|Clay|Plastilina|黏土
Trơn|Plain|Liso|纯色
Chấm|Dots|Puntos|圆点
Lưới ô|Grid|Cuadrícula|网格
Quầng màu|Colour glow|Halos de color|色晕
Cực quang|Aurora|Aurora|极光
Sọc chéo|Diagonal stripes|Rayas diagonales|斜纹
Hạt nhiễu|Grain|Grano|颗粒
Ca rô|Checks|Cuadros|格纹
Hình tròn lớn|Big circles|Círculos grandes|大圆
Chân trời|Horizon|Horizonte|地平线
Không|None|Ninguno|无
Giấy màu|Confetti|Confeti|彩纸
Tuyết|Snow|Nieve|雪花
Cánh hoa|Petals|Pétalos|花瓣
Bong bóng|Bubbles|Burbujas|气泡
Sao lấp lánh|Twinkling stars|Estrellas|星光
Bụi sáng|Light dust|Polvo de luz|光尘
Không nhạc|No music|Sin música|无音乐
Vàng tươi|Sunny|Soleado|明快
Mở cửa sổ|Open window|Ventana abierta|开窗
Trò chơi điện tử|Arcade|Videojuego|电玩
Dạo phố|City stroll|Paseo urbano|逛街
Dán hình|Stickers|Pegatinas|贴画
Đất sét|Clay|Plastilina|黏土
Neon|Neon|Neón|霓虹
Tung tăng|Skip along|Saltarín|蹦跳
Chiều nắng|Sunny afternoon|Tarde de sol|午后阳光
Xuân về|Spring is here|Primavera|迎春
Ra biển|To the sea|Al mar|去海边
Giáng Sinh|Christmas|Navidad|圣诞
Đêm muộn|Late night|Noche|深夜
`);
// tên 50 kiểu, theo thứ tự
const kieu = `Signature 1|Selección 1|精选一
Signature 2|Selección 2|精选二
Milk peach|Melocotón|蜜桃牛奶
Cool mint|Menta fresca|清凉薄荷
Vanilla cream|Crema de vainilla|香草奶油
Lavender|Lavanda|薰衣草
Blue cloud|Nube azul|蓝云
Cotton candy|Algodón de azúcar|棉花糖
Peanut butter|Crema de cacahuete|花生酱
Neon night|Noche neón|霓虹夜
Charcoal and lime|Carbón y lima|炭黑青柠
Deep ocean night|Océano nocturno|深海夜
Red velvet|Terciopelo rojo|红丝绒
Late forest|Bosque nocturno|夜林
Midnight purple|Morado medianoche|午夜紫
Black coffee|Café solo|黑咖啡
Orange burst|Naranja explosiva|爆橙
Bright yellow|Amarillo intenso|亮黄
Electric pink|Rosa eléctrico|电光粉
Cobalt|Cobalto|钴蓝
Young leaf|Hoja tierna|嫩叶
Tomato red|Rojo tomate|番茄红
Tropical jade|Jade tropical|热带玉
White gallery|Galería blanca|白色画廊
Grey paper|Papel gris|灰纸
Milk and ink|Leche y tinta|牛奶与墨
Sand|Arena|沙色
One red dot|Un punto rojo|一点红
Mist|Niebla|薄雾
Summer magazine|Revista de verano|夏日杂志
Sunday paper|Diario dominical|周日报纸
Special issue|Número especial|特刊
Emerald|Esmeralda|祖母绿
Fashion house|Casa de moda|时装屋
Cassette|Casete|磁带
70s ice cream|Heladería 70|七十年代冰淇淋
Old desktop|PC antiguo|老电脑
School notebook|Cuaderno escolar|练习本
Home for Tet|Año nuevo lunar|过年
Instant photo|Foto instantánea|拍立得
Control room|Sala de control|控制室
Blueprint|Plano técnico|蓝图
Misty glass|Cristal empañado|雾面玻璃
Silver future|Futuro plateado|银色未来
Orange chip|Chip naranja|橙色芯片
Tea garden|Jardín de té|茶园
Terracotta|Terracota|陶土
Early sea|Mar temprano|清晨海
Snow peak|Cumbre nevada|雪峰
Sunset|Atardecer|日落`.split('\n').map(d => d.split('|'));
// ngành của 80 bộ
const nganh = `LX01|Bridal dressmaking|Vestidos de novia a medida|定制婚纱
LX02|Vintage watch repair|Reparación de relojes antiguos|古董机械表维修
LX03|Made-to-fit wooden dining tables|Mesas de madera a medida|定制实木餐桌
LX04|Quiet stays, rooms by noise level|Alojamiento tranquilo por nivel de ruido|按安静程度选房
LX05|Bespoke perfume|Perfume a medida|定制香水
LX06|Engraved jewellery|Joyas grabadas|刻字首饰
LX07|Rare tea tastings for beginners|Catas de té para principiantes|珍稀茶品鉴
LX08|Fountain pen restoration|Restauración de plumas|老钢笔修复
LX09|Blown glass lamps|Lámparas de vidrio soplado|手工吹制玻璃灯
LX10|Hand-made leather cases|Estuches de piel a mano|手工皮盒
LX11|Tableware in your glaze|Vajilla con tu esmalte|定制釉色餐具
LX12|Hand-embroidered ao dai|Ao dai bordado a mano|手绣奥黛
LX13|Hi-fi listening sessions|Escucha de altavoces hi-fi|音响试听
LX14|Private architecture walks|Paseos de arquitectura privados|私人建筑漫步
LX15|Single-origin cacao gift sets|Cacao de origen para regalo|产地可可礼盒
LX16|Home wardrobe styling|Organización de armario|上门衣橱整理
LX17|Pet-proof upholstery fabrics|Tapicería para casas con gatos|养猫家庭沙发布
LX18|Restored classic test drives|Prueba de coches clásicos|修复老爷车试驾
LX19|Archival family photo prints|Copias de archivo familiares|家庭照片典藏打印
LX20|Chef's table by diet|Mesa del chef según dieta|主厨餐桌忌口定制
NG01|Party staff by the shift|Personal de fiesta por turnos|派对帮手按班次
NG02|VHS tape digitising|Digitalización de cintas VHS|录像带数字化
NG03|Pre-handover flat inspection|Revisión de piso antes de recibirlo|收房验房
NG04|Home office noise check|Medición de ruido en casa|居家办公噪音检测
NG05|Post-surgery cat care|Cuidado de gatos operados|猫咪术后照护
NG06|Water-damaged photo repair|Rescate de fotos húmedas|受潮照片修复
NG07|Office coffee machine service|Mantenimiento de cafeteras|办公室咖啡机保养
NG08|Timed early flower delivery|Flores a hora exacta|定时早晨送花
NG09|Fragile art crating|Embalaje de obras frágiles|易碎画作装箱
NG10|Monthly baby gear loan|Alquiler mensual para bebés|婴儿用品按月借
NG11|Last-minute luggage repair|Arreglo urgente de maletas|赶飞机行李维修
NG12|Lecture subtitling|Subtítulos para clases|课程视频字幕
NG13|Hourly podcast studio|Estudio de pódcast por horas|按小时播客录音棚
NG14|Weekend meal kit for one|Kit de comida para uno|单人周末食材包
NG15|Move-out cleaning|Limpieza de fin de alquiler|退租清洁
NG16|Home sewing machine repair|Reparación de máquinas de coser|家用缝纫机维修
NG17|Home selling studio setup|Montaje de rincón de venta|居家直播角布置
NG18|Bike fitting|Ajuste de bici a tu cuerpo|自行车身形调校
NG19|Event lost and found|Objetos perdidos de eventos|活动失物归还
NG20|Home coffee lessons|Clases de café en casa|居家咖啡课
AD01|Ads: many clicks, few leads|Anuncios: muchos clics, pocos leads|点击多线索少
AD02|Cost per qualified lead|Coste por lead cualificado|合格线索成本
AD03|Ad and landing page mismatch|Anuncio y página no coinciden|广告与落地页不一致
AD04|One submit counted many times|Un envío contado varias veces|一次提交重复计数
AD05|A click is not a form sent|Un clic no es un formulario enviado|点击不等于提交
AD06|Links without campaign tags|Enlaces sin etiquetas|链接缺来源标记
AD07|Clicks and sessions differ|Clics y sesiones no son lo mismo|点击与访问口径不同
AD08|Slow page on phones|Página lenta en el móvil|手机页面慢
AD09|Form dropped at one field|Formulario abandonado en un campo|表单卡在某一栏
AD10|Qualified call rules|Reglas de llamada válida|有效来电规则
AD11|Leads after closing time|Leads fuera de horario|下班后的线索
AD12|Count people, not devices|Contar personas, no equipos|按人而非设备计数
AD13|Analytics vs lead log|Analítica frente al registro|网站数据对账
AD14|Measuring without cookie consent|Medir sin cookies|拒绝 Cookie 时的测量
AD15|New vs returning customers|Clientes nuevos y recurrentes|新客与回头客
AD16|Cost per kept appointment|Coste por cita cumplida|到店预约成本
AD17|Revenue and profit after ads|Ingresos y margen tras anuncios|广告后的利润
AD18|Incremental lift vs holdout|Efecto incremental|广告增量效果
AD19|Small-sample A/B tests|Test A/B con pocos datos|小样本 A/B 测试
AD20|Budget change, not enough data|Cambio de presupuesto sin datos|调预算数据不足
MX01|Custom sofa, fabric swatches|Sofá a medida con muestras|定制沙发寄布样
MX02|Private ring appointment|Cita privada para anillos|订婚戒指私享预约
MX03|Effect paint sample boards|Pintura efecto con muestras|艺术漆色板试样
MX04|Pet boarding room visits|Guardería de mascotas: visita|宠物寄养看房
MX05|Airport pickup quotes|Traslado al aeropuerto|机场接送报价
MX06|Menu food photography|Fotografía de platos|菜单美食摄影
MX07|Climbing gear rental|Alquiler de equipo de escalada|登山装备租赁
MX08|Baking experience seats|Taller de repostería en grupo|烘焙体验订座
MX09|Wedding flowers by budget|Flores de boda por presupuesto|按预算订婚礼花艺
MX10|English for managers|Inglés para directivos|管理者英语试听
MX11|Bakery allergen list|Alérgenos de la panadería|面包店过敏原查询
MX12|Wheelchair route check|Ruta revisada para silla de ruedas|轮椅路线核查
MX13|Waterproof menu printing|Menús resistentes al agua|防水菜单印刷
MX14|Glasses fitted to your nose|Gafas según tu nariz|按鼻梁配镜框
MX15|Candles sized to the room|Velas según la estancia|按房间大小选香薰
MX16|Rooftop table booking|Reserva en terraza|天台餐位预订
MX17|Conservation framing|Enmarcado de conservación|纸本画保护装裱
MX18|Conference greeting staff|Personal de recepción|会议迎宾人员
MX19|Blackout curtains for night shifts|Cortinas opacas para turno de noche|夜班遮光窗帘
MX20|Moving plants, quote|Traslado de plantas|搬家植物运输报价`.split('\n').map(d => d.split('|'));
window.CHU = { D, kieu, nganh: Object.fromEntries(nganh.map(([id, ...v]) => [id, v])) };
})();
