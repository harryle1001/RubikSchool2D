// v81l · chụp ánh sáng / thời tiết ở nhiều thời điểm × 3 bậc đồ hoạ (+ GPU) và đo FPS đứng yên.
// Dùng: node tools/art/v81l-shots.js <thư-mục-ra> [phone|desktop|both] [nov81l]
//   URL (mặc định http://localhost:8763/) — máy chủ: node tools/build/serve.js . 8763
//   nov81l → thêm ?nov81l (ảnh "trước", cùng code nhưng tắt lớp v81l).
// Chặn Firebase, nhân vật thử qua __dbg (không tạo tài khoản thật), ghim giờ + thời tiết mỗi khung, ẩn HUD khi chụp.
// Chạy bằng card đồ hoạ thật (ANGLE D3D11), bỏ trần 60 khung/giây để thấy phần dư; điện thoại ghìm CPU ×4.
// Ghi <thư-mục-ra>/fps.json + ảnh <cảnh>-<bậc>-<máy>.png.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const OUT = path.resolve(process.argv[2] || 'v81l-shots'); fs.mkdirSync(OUT, { recursive: true });
const WHICH = process.argv[3] || 'both', OFF = process.argv.includes('nov81l');
const URL = (process.env.URL || 'http://localhost:8763/') + (OFF ? '?nov81l' : '');
const sleep = ms => new Promise(r => setTimeout(r, ms));
// cảnh: [tên, phút trong ngày, thời tiết, mùa]
const SCENES = [['trua', 720, 'nang', 'ha'], ['hoanghon', 1062, 'nang', 'ha'], ['dem', 1290, 'nang', 'ha'], ['mua', 1000, 'mua', 'ha'], ['thu', 840, 'gio', 'thu'], ['tuyet', 900, 'tuyet', 'dong']];
const SPOT = { x: 9660, y: 14930, z: 1 };   // phố: đèn đường, nhà, đường đá
const TIERS = [['muot', 0, 'low'], ['canbang', 1, 'low'], ['dep', 2, 'low'], ['dep-gpu', 2, 'gpu']];
const DEV = { phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 } };
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--disable-frame-rate-limit', '--disable-gpu-vsync'] });
  const res = {};
  for (const dk of (WHICH === 'both' ? ['desktop', 'phone'] : [WHICH])) {
    const ctx = await b.newContext(DEV[dk]);
    await ctx.route(/gstatic\.com\/firebasejs|googleapis\.com|firebaseio\.com|firebaseapp\.com/, r => r.abort());
    const page = await ctx.newPage(); const errs = [];
    page.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) errs.push(m.text()); }); page.on('pageerror', e => errs.push(String(e)));
    await page.goto(URL, { waitUntil: 'load', timeout: 90000 }); await sleep(4000);
    await page.evaluate(() => window.__dbg('PROF = newProfile("QA", Object.assign({}, PRESETS[0].look,{preset:PRESETS[0].n})); enterGame();'));
    await sleep(5000);
    if (dk === 'phone') { const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 }); }
    await page.addStyleTag({ content: 'body *{visibility:hidden !important} #world,#v78wGl{visibility:visible !important}' });
    const gpu = await page.evaluate(() => { try { const g = document.createElement('canvas').getContext('webgl2'), d = g.getExtension('WEBGL_debug_renderer_info'); return g.getParameter(d.UNMASKED_RENDERER_WEBGL); } catch (e) { return 'không có WebGL2'; } });
    console.log(dk, 'GPU:', gpu);
    await page.evaluate(() => window.__dbg(`const __r0 = render; render = function(){ const L = window.__L; if(L){ cam.x = L[0]; cam.y = L[1]; cam.z = L[2]; try{ cam.tz = L[2]; }catch(e){} clock = L[3]; if(weather !== L[4]) weather = L[4]; fade = 0; } return __r0.apply(this, arguments); };
      try{ V25.mode = 'stop'; }catch(e){} try{ V70F.auto = false; }catch(e){} 1`));
    res[dk] = { gpu, scenes: {} };
    for (const [sn, min, wx, se] of SCENES) {
      await page.evaluate(([x, y, se]) => window.__dbg(`try{ if(season !== '${se}') setSeason('${se}', true); }catch(e){} PLAYER.x=${x}+V46E; PLAYER.y=${y}; PLAYER.v46p=null; PLAYER._z=null; PLAYER.v46t=null; try{ v78sSt().on = false; }catch(e){} try{ for(let i = 1; i <= 6; i++) v78wZoneColor(i, 1, true); }catch(e){} 1`), [SPOT.x, SPOT.y, se]);
      await page.evaluate(a => { window.__L = a; }, [SPOT.x, SPOT.y, SPOT.z, min, wx]); await sleep(3000);   // nướng lại ô nền sau khi đổi mùa
      res[dk].scenes[sn] = {};
      for (const [tn, q, g] of TIERS) {
        if (dk === 'phone' && g === 'gpu') continue;
        await page.evaluate(([q, g]) => window.__dbg(`try{ V70F.auto = false; V70F.q = ${q}; v70fApply(); }catch(e){} try{ v78wSetMode('${g}'); }catch(e){} 1`), [q, g]);
        await sleep(2600);
        const fps = await page.evaluate(() => new Promise(r => { let n = 0, t0 = performance.now(), worst = 0, last = t0; const f = t => { n++; worst = Math.max(worst, t - last); last = t; if (t - t0 < 4000) requestAnimationFrame(f); else r({ fps: Math.round(n*10000/(t - t0))/10, worst: Math.round(worst) }); }; requestAnimationFrame(f); }));
        const on = await page.evaluate(() => ({ gpu: !!(window.__v78w && window.__v78w.on && window.__v78w.shown), v81l: window.__v81l ? Object.assign({}, window.__v81l.stat, { ms: Math.round(window.__v81l.stat.ms*100)/100 }) : null }));
        res[dk].scenes[sn][tn] = Object.assign(fps, on);
        await page.screenshot({ path: path.join(OUT, `${sn}-${tn}-${dk}.png`) });
        console.log(dk, sn, tn, JSON.stringify(res[dk].scenes[sn][tn]));
      }
    }
    res[dk].errors = errs.slice(0, 10); console.log(dk, 'lỗi console:', errs.length, errs.slice(0, 3));
    await ctx.close();
  }
  fs.writeFileSync(path.join(OUT, 'fps.json'), JSON.stringify(res, null, 1)); await b.close();
})();
