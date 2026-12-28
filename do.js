// Đo hành vi trong hai bàn phối, gửi qua w17Track của portfolio (cùng GA4, cùng lựa chọn cookie của khách).
// Chỉ gửi mã ngắn (mã mẫu, mã gu), không gửi chữ khách gõ. trigger=user: khách tự chọn; trigger=auto: trang tự chạy.
(() => {
  const BAN = document.documentElement.dataset.ban;
  const ma = (v) => String(v).replace(/[^A-Za-z0-9_.-]/g, '_').slice(0, 40);
  const ev = (ten, p = {}) => {
    const o = { board: BAN };
    for (const k in p) if (p[k] !== undefined && p[k] !== null && p[k] !== '') o[k] = ma(p[k]);
    try { if (parent !== window && parent.w17Track) parent.w17Track(ten, o); } catch (e) {}
  };

  // Mẫu đang xem + số giây thật sự nhìn (tab đang mở và bàn phối nằm trong màn hình)
  let mauNay = '', cach = 'auto', giay = 0, moc = [], thay = true;
  // khách cuộn qua chỗ khác của portfolio: dừng phim và nhạc, quay lại thì chạy tiếp
  let tamDung = [];
  new IntersectionObserver((a) => {
    const n = a[a.length - 1].isIntersecting; if (n === thay) return; thay = n;
    const m = [document.getElementById('pc'), document.getElementById('am')].filter((v) => v && v.getAttribute('src'));
    if (!n) { tamDung = m.filter((v) => !v.paused); tamDung.forEach((v) => v.pause()); } else { tamDung.forEach((v) => v.play().catch(() => {})); tamDung = []; }
  }).observe(document.documentElement);
  document.addEventListener('play', (e) => { if (!thay && e.target.id === 'am') e.target.pause(); }, true);
  const mau = (id) => {
    if (id === mauNay) return;
    mauNay = id; giay = 0; moc = [10, 30, 60, 180]; cach = DO.tuDong ? 'auto' : 'user';
    if (id) ev('sample_select', { sample_id: id, trigger: cach });
  };
  setInterval(() => {
    if (!mauNay || !moc.length || !thay || document.hidden) return;
    if (++giay >= moc[0]) ev('sample_dwell', { sample_id: mauNay, seconds: moc.shift(), trigger: cach });
  }, 1000);

  // Phim: lượt phát và phần đã xem thật (cộng các đoạn đã phát, tua không tính). Đoạn xem lướt "-x" không tính là phát.
  const phim = new WeakMap();
  const maPhim = (v) => { const m = /\/(p|v)\/([A-Za-z0-9]+)\.mp4/.exec(v.currentSrc || ''); return m ? (m[1] === 'v' ? 'intro_' : '') + m[2] : ''; };
  const daXem = (v) => { let s = 0; for (let i = 0; i < v.played.length; i++) s += v.played.end(i) - v.played.start(i); return v.duration ? s / v.duration * 100 : 0; };
  const cachPhim = (v, id) => (id.startsWith('intro_') ? 'auto' : v.id === 'pc' ? cach : 'user');
  const phat = (v) => {
    const id = maPhim(v); if (!id) return null;
    let t = phim.get(v);
    if (!t || t.id !== id) {
      phim.set(v, t = { id, moc: id.startsWith('intro_') ? [] : [25, 50, 75, 95] });
      ev('sample_video_play', { video_id: id, trigger: cachPhim(v, id) });
    }
    return t;
  };
  const nghe = (doc) => {
    const media = (e) => e.target && e.target.tagName === 'VIDEO' && e.target;
    doc.addEventListener('playing', (e) => { const v = media(e); if (v) phat(v); }, true);
    doc.addEventListener('timeupdate', (e) => {
      const v = media(e), t = v && !v.paused && phat(v); if (!t) return;
      const x = daXem(v);
      while (t.moc.length && x >= t.moc[0]) { const m = t.moc.shift(); ev('sample_video_progress', { video_id: t.id, percent: m === 95 ? 100 : m, trigger: cachPhim(v, t.id) }); }
    }, true);
    doc.addEventListener('pointerdown', (e) => { const v = media(e); if (v && v.id === 'pc' && e.isTrusted) cach = 'user'; }, true);
    doc.addEventListener('volumechange', (e) => {
      const v = media(e), t = v && phim.get(v); if (!t || v.muted || t.tieng || v.id !== 'pc') return;
      t.tieng = true; ev('sample_video_unmute', { video_id: t.id });
    }, true);
    doc.addEventListener('click', bam, true);
    doc.addEventListener('change', (e) => {
      const s = e.target.closest && e.target.closest('#mon select');
      if (s) ev('sample_style', { sample_id: mauNay, style_type: s.dataset.m, style_id: s.value });
    }, true);
  };

  // Bấm trong bàn phối
  function bam(e) {
    const n = e.target.closest ? e.target.closest('a[href],button') : null;
    if (!n || !e.isTrusted) return;
    const d = n.dataset, trong = (s) => n.closest(s);
    if (/^https:\/\/zalo\.me\//.test(n.getAttribute('href') || '')) return ev('contact_zalo_click', { link_location: 'mau_' + BAN, sample_id: mauNay });
    if (n.id === 'copy') return ev('sample_design_copy', { sample_id: mauNay });
    if (BAN === 'landing') {
      if (trong('#gu')) return ev('sample_style', { sample_id: mauNay, style_type: 'gu', style_id: +d.g + 1 });
      if (trong('#mauo')) return ev('sample_style', { sample_id: mauNay, style_type: 'mau', style_id: +d.v + 1 });
      if (trong('#nhom')) return ev('sample_filter', { filter_id: [...n.parentNode.children].indexOf(n) });
      return;
    }
    // bàn video: khung ngoài
    if (d.u) return ev('sample_style', { style_type: 'gu', style_id: +d.u + 1 });
    if (d.r) return ev('sample_style', { style_type: 'goc', style_id: d.r });
    if (d.g && trong('#mon')) return ev('sample_style', { style_type: 'goi_y', style_id: +d.g + 1 });
    if (d.i && trong('#mon')) { const t = document.querySelector('#the [aria-selected=true]'); return ev('sample_style', { style_type: t && t.dataset.t, style_id: d.i }); }
    // bàn video: trang trưng phim bên trong
    if (trong('#loc')) return ev('sample_filter', { filter_id: d.k || 'tat_ca' });
    const p = trong('.phim'), id = p ? p.dataset.id : trong('#mini') && d.id;
    if (!id) return;
    if (d.y) return ev(n.getAttribute('aria-pressed') === 'true' ? 'sample_unlike' : 'sample_like', { sample_id: id });
    DO.tuDong = false; mau(id);
    if (n.classList.contains('mo')) ev('sample_landing_open', { sample_id: id });
  }

  // Trong landing page mẫu: khách cuộn tới đâu, bấm loại nút nào
  const trang = (khung, id) => {
    const gan = () => {
      let doc; try { doc = khung.contentDocument; } catch (e) {}
      if (!doc || !doc.body || doc.__do || doc.URL === 'about:blank') return;
      doc.__do = true;
      const moc = [50, 90], ten = id();
      doc.addEventListener('click', (e) => {
        const n = e.isTrusted && e.target.closest && e.target.closest('a,button,input,select,label');
        if (n) { cach = 'user'; ev('sample_page_click', { sample_id: ten, element: n.closest('.btn') ? 'cta' : n.closest('.o') ? 'option' : 'other' }); }
      }, true);
      doc.defaultView.addEventListener('scroll', () => {
        const h = doc.documentElement, x = (h.scrollTop + h.clientHeight) / h.scrollHeight * 100;
        while (moc.length && h.scrollTop > 0 && x >= moc[0]) ev('sample_page_scroll', { sample_id: ten, percent: moc.shift() });
      }, { passive: true });
    };
    khung.addEventListener('load', gan); gan();
  };

  // Bàn video: trang trưng phim nằm trong iframe, đổi mỗi lần khách đổi trang gốc
  const khungNgoai = (f) => {
    nghe(document);
    const gan = () => {
      const doc = f.contentDocument;
      if (!doc || !doc.body || doc.__do || doc.URL === 'about:blank') return;
      doc.__do = true; nghe(doc); mau('');
      // rê chuột xem lướt hơn 1 giây = có để ý
      let hen, cu = '';
      doc.addEventListener('pointerover', (e) => {
        const p = e.pointerType === 'mouse' && e.target.closest && e.target.closest('.phim'), id = p ? p.dataset.id : '';
        if (id === cu) return;
        cu = id; clearTimeout(hen); if (id) hen = setTimeout(() => ev('sample_preview', { sample_id: id }), 1000);
      });
      const hop = doc.getElementById('hop');
      if (hop) {
        hop.addEventListener('close', () => { if (!hop.open) mau(''); });
        new MutationObserver((a) => {
          for (const m of a) for (const n of m.addedNodes) {
            if (n.tagName === 'IFRAME') trang(n, () => mauNay);
            if (n.tagName === 'VIDEO' && !mauNay) { const id = (/\/([MN]\d\d)\.mp4/.exec(n.src) || [])[1]; if (id) { DO.tuDong = false; mau(id); } }
          }
        }).observe(hop, { childList: true });
      }
    };
    f.addEventListener('load', gan); gan();
  };
  window.DO = { tuDong: true, ev, mau, nghe, trang, khungNgoai };
})();
