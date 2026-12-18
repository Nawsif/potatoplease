(() => {
  "use strict";
  const M = window.Module, q = new URLSearchParams(location.search);
  const tiers = [540, 648, 720, 900, 1080, 1440, 2160];
  const fixed = {performance: 540, smooth:648, balanced:720, enhanced:900, sharp:1080, high:1440, "4k":2160};
  const requested = q.get("quality");
  const preset = Object.hasOwn(fixed, requested) ? fixed[requested] : undefined;
  const ceiling = requested === "ultra" ? 2160 : 1080;
  let height, changeAt = 0, samples = [], began = 0, last = 0, prior = 0;
  const set = h => {
    if (height === h) return;
    const w = Math.round(h * 16/9 / 2) * 2;
    height = h;
    M.canvas.width = w; M.canvas.height = h;
    for (const [name, value] of [["-screen-width",w],["-screen-height",h]]) {
      const i = M.arguments.indexOf(name);
      if (i >= 0) M.arguments[i+1] = String(value);
    }
    if (M.uewInput && M.uewPresents) M.uewInput.push([7,w,h,0,0]);
    samples = []; changeAt = performance.now();
  };
  set(preset || (ceiling === 2160 ? 2160 : 720));
  M.uewPotatoQuality = {get height(){return height;}, automatic:!preset};
  if (preset) return;
  setInterval(() => {
    const now = performance.now(), frames = M.uewPresents || 0;
    const playing = !document.hidden && document.hasFocus() && document.pointerLockElement === M.canvas
      && !(M.uewFiles?.pending?.size > 2);
    if (!playing) { samples=[]; began=0; prior=frames; last=now; return; }
    if (!began) began = now;
    const elapsed=now-last, fps=(frames-prior)*1000/elapsed;
    prior=frames; last=now;
    if (!(elapsed >= 1650 && elapsed < 3300 && fps >= 4)) return;
    samples.push(fps); if (samples.length>8) samples.shift();
    if (now-began<12000 || now-changeAt<14000) return;
    const at=tiers.indexOf(height), mean=samples.reduce((a,b)=>a+b,0)/samples.length;
    if (samples.length>=4 && mean < 44 && samples.slice(-3).every(v=>v<48) && at>0) set(tiers[at-1]);
    else if (samples.length===8 && mean>57 && samples.every(v=>v>53) && height<ceiling
       && (requested === "ultra" || Math.max(720,M.canvas.clientHeight * devicePixelRatio) >= tiers[at+1])) set(tiers[at+1]);
  },2000);
})();
