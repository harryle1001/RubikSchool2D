// ================= v82a · MỘT NÉT VẼ (vòng 3): công trình mốc vẽ vector → pixel 32 màu =================
// REVIEW-r3 (v81): khối Rubik + bệ "THE RUBIK SCHOOL" (v45) và Tháp Rubik 81, trạm cứu hoả, đồn công an (v53c) vẽ vector,
// tô chuyển màu mượt → lệch hẳn nét pixel của atlas v80. Cách làm: sau khi lớp cũ dựng xong ảnh đệm (1 lần), "pixel hoá":
//  · mỗi điểm ảnh → màu gần nhất trong bảng 32 màu (dải chuyển màu thành các bậc màu rõ)
//  · viền 1px tối cùng tông quanh hình (điểm trong suốt sát hình lấy màu tối của điểm bên cạnh)
// Chỉ chạy lúc dựng ảnh đệm (đổi mùa / ngày-đêm), không tốn gì mỗi khung. Atlas v80 chưa sẵn sàng → giữ nguyên ảnh cũ.
function v82aOk(){ return typeof V80A === 'object' && V80A.ok && V80A.near && V80A.palU; }
// màu viền "cùng tông": màu bảng gần nhất với màu gốc tối đi còn ~50%
function v82aDark(p){ const r = (p & 255)*.5, g = ((p >> 8) & 255)*.5, b = ((p >> 16) & 255)*.5;
  return V80A.palU[V80A.near[(((r | 0) >> 3) << 10) | (((g | 0) >> 3) << 5) | ((b | 0) >> 3)]]; }
// màu bảng gần nhất với p nhân k (k>1 sáng hơn, k<1 tối hơn)
function v82aMul(p, k){ const r = Math.min(255, (p & 255)*k) | 0, g = Math.min(255, ((p >> 8) & 255)*k) | 0, b = Math.min(255, ((p >> 16) & 255)*k) | 0;
  return V80A.palU[V80A.near[((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3)]]; }
const V82A_WARM = ['#84553a', '#b07a4c', '#d3a46a', '#e6c98a', '#f2dfac', '#fbf1d3'];
// opt.warm: xám → dải kem ấm (bệ trường) · luôn: cạnh sáng trái-trên + bóng phải-dưới cho từng mặt (pixel art, sáng trái-trên)
function v82aPixelize(c, opt){
  if(!c || c._v82 || !v82aOk() || !c.width || !c.height) return c; c._v82 = 1; opt = opt || {};
  const WR = opt.warm ? V82A_WARM.map(h => { const v = parseInt(h.slice(1), 16); return (0xff000000 | ((v & 255) << 16) | (v & 0xff00) | (v >> 16)) >>> 0; }) : null;
  try {
    const g = c.getContext('2d'), W = c.width, H = c.height, im = g.getImageData(0, 0, W, H), u = new Uint32Array(im.data.buffer), PU = V80A.palU, near = V80A.near;
    const a = new Uint8Array(W*H);
    for(let i = 0; i < W*H; i++){ const p = u[i], al = p >>> 24; if(al < 200) continue; a[i] = 1;   // bán trong suốt (bóng đổ, quầng đèn đêm) → giữ nguyên, không đặc hoá
      const r = p & 255, gg = (p >> 8) & 255, b = (p >> 16) & 255, mx = Math.max(r, gg, b), mn = Math.min(r, gg, b);
      if(WR && mx - mn < 40 && mx > 90){ const l = (r*.3 + gg*.59 + b*.11 - 90)/165; u[i] = WR[Math.max(0, Math.min(5, Math.round(l*5)))]; continue; }
      u[i] = PU[near[((p & 0xf8) << 7) | ((p >> 6) & 0x3e0) | ((p >> 19) & 31)]]; }
    // mỗi mặt phẳng: hàng/cột đầu (trên, trái) sáng 1 bậc, hàng/cột cuối (dưới, phải) tối 1 bậc — chỉ mặt đủ rộng (≥ 4px)
    const q = new Uint32Array(u), Y = v => { const r = v & 255, gg = (v >> 8) & 255, b = (v >> 16) & 255; return r*.3 + gg*.59 + b*.11; };
    for(let y = 1; y < H - 1; y++) for(let x = 1; x < W - 1; x++){ const i = y*W + x; if(!a[i]) continue; const p = q[i], l = Y(p); if(l < 40) continue;
      const up = !a[i - W] || Y(q[i - W]) < l - 40, lf = !a[i - 1] || Y(q[i - 1]) < l - 40, dn = !a[i + W] || Y(q[i + W]) < l - 40, rt = !a[i + 1] || Y(q[i + 1]) < l - 40;
      const wide = a[i + 3] && q[i + 3] === p && a[i + 3*W] && q[i + 3*W] === p;
      if((up || lf) && !(dn || rt) && (wide || q[i + 1] === p)) u[i] = v82aMul(p, 1.22);
      else if((dn || rt) && !(up || lf) && (q[i - 1] === p || q[i - W] === p)) u[i] = v82aMul(p, .74); }
    const o = new Uint32Array(u);
    for(let y = 0; y < H; y++) for(let x = 0; x < W; x++){ const i = y*W + x; if(a[i] || (u[i] >>> 24) >= 20) continue;
      const j = x > 0 && a[i - 1] ? i - 1 : x < W - 1 && a[i + 1] ? i + 1 : y > 0 && a[i - W] ? i - W : y < H - 1 && a[i + W] ? i + W : -1;
      if(j >= 0) o[i] = v82aDark(u[j]); }
    im.data.set(new Uint8Array(o.buffer)); g.putImageData(im, 0, 0);
  } catch(e){ console.warn('v82a pixelize', e); }
  return c;
}
function v82aInit(){
  if(typeof V80A !== 'object' || /[?&]nov80a/.test(location.search)) return;
  // v53c: trạm cứu hoả, đồn công an, Tháp Rubik 81 (ảnh đệm theo mùa)
  const px = f0 => function(){ const c = f0.apply(this, arguments); return v82aOk() ? v82aPixelize(c) : c; };
  if(typeof v53cFireSpr === 'function') v53cFireSpr = px(v53cFireSpr);
  if(typeof v53cPoliceSpr === 'function') v53cPoliceSpr = px(v53cPoliceSpr);
  if(typeof v53cTowerSpr === 'function') v53cTowerSpr = px(v53cTowerSpr);
  // v45: khối Rubik + bệ — dựng ở 1 điểm ảnh/đơn vị (không phóng theo DPR), pixel hoá, vẽ không làm mịn
  if(typeof v45Statue === 'function' && typeof v45ParkGeo === 'function'){ const s0 = v45Statue; v45Statue = function(r){
    if(!v82aOk()) return s0.apply(this, arguments);
    const g = v45ParkGeo(r), night = typeof isNight === 'function' && isNight(), key = V45RC.parkKey + night + '|v82', ox = g.cx - g.stepsW/2 - 80, oy = g.base - 380, w = g.stepsW + 160, h = 410;
    if(V45RC.stKey !== key){ V45RC.stKey = key; const c = v45Off(w, h); v45With(c, x => { x.translate(-ox, -oy); v45StatueDraw(r, 's'); }); V45RC.st = v82aPixelize(c, {warm:1}); }
    const sm = ctx.imageSmoothingEnabled; ctx.imageSmoothingEnabled = false; ctx.drawImage(V45RC.st, Math.round(ox), Math.round(oy), w, h); ctx.imageSmoothingEnabled = sm; v45StatueDraw(r, 'f'); }; }
  // bọt sóng cũ (v64p, chấm theo đường bờ tròn ban đầu) → bỏ: atlas v80 đã vẽ bọt theo mép bờ uốn lượn (hết vạch thẳng đứng ở bờ biển)
  if(typeof v64pSurf === 'function' && typeof V64P === 'object'){ const s0 = v64pSurf, E = new Map(); v64pSurf = function(){ if(!v82aOk()) return s0.apply(this, arguments);
    const G0 = V64P.grid; V64P.grid = E; try { return s0.apply(this, arguments); } finally { V64P.grid = G0; } }; }
  // atlas tải xong sau khi các ảnh đệm đã dựng → dựng lại
  const t = setInterval(() => { if(typeof V80A === 'object' && V80A.why){ clearInterval(t); return; } if(!v82aOk()) return; clearInterval(t);
    try { if(typeof V53C === 'object' && V53C.spr) for(const k in V53C.spr) if(/^(fs|ps|tw)/.test(k)) delete V53C.spr[k]; } catch(e){}
    try { if(typeof V45RC === 'object') V45RC.stKey = ''; } catch(e){} }, 400);
}
