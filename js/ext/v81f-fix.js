// ================= v81f · SỬA LỖI VÒNG 1 (Antigravity test-web v80) + CHẾ ĐỘ KHÁCH THỬ (?khach=1) =================
// Lớp cuối: chỉ đè/bọc, không sửa tay file cũ. Số đo theo φ = 1.618: chữ 10/16/26, khoảng cách 6/10/16/26/42/68.
// L01 màn đăng nhập ngang 844×390 · L02 chế độ khách thử · L03 chip "bạn online" đè mini game · L04 nút giờ vô tác dụng
// L05 nút trên đè chữ HUD arcade · L06 nhãn phím piano · L07 nút bị cắt khi ngang 390 · L08 hàng nút menu 1440×900
// L09 tên NPC chồng nhau · L10 bản đồ nhỏ (ô tìm, nút ✕, chữ 13px)
const V81F = {guest:false, local:false, used:[], gio:null};
V81F.local = location.protocol === 'file:' || /^(localhost|127(\.\d{1,3}){3}|\[::1\])$/.test(location.hostname);

// ---------- L02 · chế độ khách thử: CHỈ chạy trên máy mình (localhost / 127.x / file:), không ghi gì lên máy chủ ----------
//   ?khach=1            vào thẳng thế giới bằng nhân vật "Khách thử" (đi bộ, vào nhà, nhảy, cửa hàng, mini game…)
//   ?khach=1&gio=19:30  khoá giờ trong game ở 19:30 (thử cảnh tối); bỏ gio để chạy theo giờ máy
// Không ghi tài khoản (ACC_NAME = null nên saveProfile thoát sớm), không bật online (ONLINE.tried), chặn db/room của claude.use.
(function v81fGuestGate(){
  if(!V81F.local) return;
  let q; try { q = new URLSearchParams(location.search); } catch(e){ return; }
  if(!/^(1|true|yes)$/i.test(q.get('khach') || '')) return;
  V81F.guest = true;
  const g = /^(\d{1,2})[:h.](\d{2})$/.exec(q.get('gio') || ''); if(g) V81F.gio = [Math.min(23, +g[1]), Math.min(59, +g[2])];
  try { if(window.claude && typeof claude.use === 'function'){ const u0 = claude.use.bind(claude); claude.use = name => (name === 'db' || name === 'room' || name === 'user') ? Promise.resolve(null) : u0(name); } } catch(e){}
})();
function v81fGuestStart(){
  if(!V81F.guest || PROF || typeof newProfile !== 'function' || typeof enterGame !== 'function') return;
  try { if(typeof ONLINE !== 'undefined') ONLINE.tried = true; } catch(e){}
  PROF = newProfile('Khách thử', Object.assign({}, PRESETS[0].look, {preset:PRESETS[0].n}));
  try { if(typeof v78fTitleHide === 'function') v78fTitleHide(); } catch(e){}
  try { if(typeof hideModal === 'function') hideModal(); } catch(e){}
  enterGame(true);
  try { toast('Chế độ khách thử (chỉ trên máy này): không lưu, không online.'); } catch(e){}
  document.documentElement.dataset.khach = '1';
}
if(V81F.guest){
  // không cho cửa đăng nhập bật lên lại khi đang là khách thử (ext7Init mở sau 900 ms)
  if(typeof openLogin === 'function'){ const ol0 = openLogin; openLogin = function(){ if(V81F.guest && PROF) return; return ol0.apply(this, arguments); }; }
  // khoá giờ: rsNow là nguồn giờ thật của game (v76o); cộng độ lệch để đồng hồ vẫn chạy
  if(V81F.gio && typeof rsNow === 'function'){ const d = new Date(); d.setHours(V81F.gio[0], V81F.gio[1], 0, 0); const off = d.getTime() - Date.now(); rsNow = function(){ return Date.now() + off; }; }
}

// ---------- L04 · menu "Thời gian": bỏ các nút không dùng được (game chạy giờ thật, v76t) ----------
if(typeof v39Sub === 'function'){
  const sub0 = v39Sub;
  v39Sub = function(kind){
    if(kind === 'time' && typeof V76T !== 'undefined'){
      const gio = V81F.gio ? `${String(V81F.gio[0]).padStart(2, '0')}:${String(V81F.gio[1]).padStart(2, '0')}` : '';
      return [{ic:'clock', en:'Real time', vi: gio ? 'Giờ thử ' + gio + ' (khách thử)' : 'Giờ thật, giống nhau cho mọi người', grp:'system', on:true, stay:true, f:() => { try { toast('⏰ Giờ trong game chạy theo giờ thật, giống nhau cho mọi người chơi.'); } catch(e){} }}];
    }
    return sub0.apply(this, arguments);
  };
}

// ---------- L05 · arcade: nút góc trên không đè chữ HUD (chừa 120px trên cho máy tính, 148px hai bên cho cột nút khi ngang trên cảm ứng) ----------
if(typeof v44Fit === 'function'){
  const fit0 = v44Fit;
  v44Fit = function(){
    const r = fit0.apply(this, arguments);
    try {
      const cv = document.getElementById('arcCv'), b = document.body; if(!cv || !b.classList.contains('v44arc')) return r;
      const W = innerWidth, H = innerHeight, port = H > W, side = b.classList.contains('v44side');
      const w = parseFloat(cv.style.width) || cv.clientWidth, h = parseFloat(cv.style.height) || cv.clientHeight; if(!w || !h) return r;
      const k = Math.min(1, (W - (side ? 148 : 0))/w, (H - (port || side ? 0 : 120))/h);
      if(k < 1){ cv.style.width = Math.floor(w*k) + 'px'; cv.style.height = Math.floor(h*k) + 'px'; }
    } catch(e){}
    return r;
  };
}

// ---------- L06 · phím piano: mỗi nhãn một dòng, không chồng lên nhau ----------
if(typeof buildKeys === 'function'){
  const bk0 = buildKeys;
  buildKeys = function(){
    const r = bk0.apply(this, arguments);
    try { document.querySelectorAll('#pkeys .pk .kl').forEach(s => { const t = s.textContent.trim().split(/\s+/).filter(Boolean); if(t.length < 2) return; s.textContent = ''; t.forEach(x => { const i = document.createElement('i'); i.textContent = x; s.appendChild(i); }); s.classList.add('v81fStack'); }); } catch(e){}
    return r;
  };
}

// ---------- L09 · tên NPC: xếp lại khi hai tên đè nhau (đẩy tên đến sau lên trên) ----------
if(typeof v53vPill === 'function' && typeof v53vLabels === 'function'){
  let used = [];
  const lab0 = v53vLabels, pill0 = v53vPill;
  v53vLabels = function(){ used = []; return lab0.apply(this, arguments); };
  v53vPill = function(text, sx, sy, bg){
    let y = sy;
    try {
      ctx.font = '700 16px Nunito, "Be Vietnam Pro", sans-serif'; const w = Math.ceil(ctx.measureText(text).width) + 16, H = 26;
      for(let n = 0; n < 6; n++){ const hit = used.some(u => Math.abs(u.x - sx) < (u.w + w)/2 + 2 && Math.abs(u.y - y) < H); if(!hit) break; y -= H; }
      used.push({x:sx, y, w});
    } catch(e){}
    return pill0.call(this, text, sx, y, bg);
  };
}

// ---------- CSS ----------
function v81fCss(){
  if(document.getElementById('v81fCss')) return;
  const s = document.createElement('style'); s.id = 'v81fCss';
  s.textContent = `
/* L01: đăng nhập / tạo nhân vật luôn cuộn được, nút không bị nén */
#mLogin .mbox,#mCreator .mbox{overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
#mLogin .mbox>*,#mCreator .mbox>*{flex-shrink:0}
@media (max-height:500px){
  #mLogin .v32logo,#mLogin .login .legend{display:none}
  #mLogin .login{display:grid;grid-template-columns:1fr 1fr;gap:6px 16px;align-items:end}
  #mLogin .login>.now,#mLogin .login>.row{grid-column:1/-1}
  #mLogin .login>.now{margin:0;font-size:14px}
  #mLogin .login>.row{gap:10px}
}
/* L03: chip "n bạn online" nằm dưới mọi bảng/mini game (trước đây z-index 55 > 50 nên đè lên) */
body:has(.modal:not([hidden])) #v76gChip{display:none!important}
/* L06: nhãn phím máy tính xếp dọc */
#pkeys .kl.v81fStack{display:flex;flex-direction:column;align-items:center;gap:0;font-size:11px;line-height:1.1;margin-bottom:6px}
#pkeys .kl.v81fStack i{font-style:normal}
/* L07: ngang ≤500px — bàn cờ | bảng điều khiển hai cột, bảng cuộn được, không đẩy nút ra ngoài màn hình */
@media (orientation:landscape) and (max-height:500px){
  body.v44fs :is(#mCaro,#mGo,#mC4) .chesswrap{flex-wrap:nowrap;gap:16px}
  body.v44fs :is(#mCaro,#mGo,#mC4) .cboardwrap{flex:0 0 auto;width:min(calc(100dvh - 76px),58vw);max-width:none}
  body.v44fs :is(#mCaro,#mGo,#mC4,#mPaint,#mZen) :is(.cside,.arcside){flex:1 1 0;min-width:0;max-height:calc(100dvh - 76px);overflow-y:auto}
  body.v44fs :is(#mPaint,#mZen) .arcwrap{flex-wrap:nowrap;gap:16px}
  body.v44fs #mPaint .arcmain{flex:0 0 auto;width:min(calc((100dvh - 76px)*1.5),58vw)}
  body.v44fs #mZen .arcmain{flex:0 0 auto;width:min(calc((100dvh - 76px)*1.81),58vw)}
  body.v44fs :is(#mPaint,#mZen) :is(#paintCv,#zenCv){width:100%;max-width:none}
}
/* L08: hàng nút menu trên máy tính cao đủ 44px */
@media (pointer:fine) and (min-width:1000px){#stage .quick button,#stage .quick select{min-height:44px}}
/* L10: bản đồ nhỏ — ô tìm không bị nén, ✕ đủ 44px, chữ ≥ 14px */
.v39cred{font-size:14px}
#v32MapClose{min-width:44px;flex:0 0 auto}
@media (max-width:520px){
  #v32MapListBtn{font-size:0;padding:0 16px;flex:0 0 auto}#v32MapListBtn::before{content:'☰';font-size:18px}
  #v48mBtn{flex:0 0 auto;padding:0 16px}#v48mBtn span{display:none}
}
`;
  document.head.appendChild(s);
}

function v81fInit(){
  v81fCss();
  if(V81F.guest) setTimeout(() => { try { v81fGuestStart(); } catch(e){ console.warn('v81f khách thử', e); } }, 700);
  if(V81F.local) window.__v81f = V81F;
}
// tự khởi động ngay sau lớp cuối hiện có (v80a → v81l → v81f), không đụng js/main.js
if(typeof v80aInit === 'function'){ const v81fPrev = v80aInit; v80aInit = function(){ try { return v81fPrev.apply(this, arguments); } finally { try { v81fInit(); } catch(e){ console.warn('v81f', e); } } }; }
else try { v81fInit(); } catch(e){}
