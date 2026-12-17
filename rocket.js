// One pixel renderer and one scroll timeline for the desktop and mobile launchers.
(() => {
  "use strict";

  function pilot(g, mid, base, header, mobile, light, clock, flight, visibility = 1, hover = 0) {
    const motion = flight >= 0;
    const q = mobile ? 1 : 1.4;
    const limit = x => Math.max(0, Math.min(1, x));
    const ease = x => 0.5-0.5*Math.cos(limit(x)*Math.PI);
    const lerp = (a, b, x) => a+(b-a)*x;
    const { round, sin, cos, PI } = Math;
    const v = limit((flight-0.16)/1.08);
    const ign = ease((flight-0.05)/0.112);
    const lift = v*v*(1.7-0.7*v);
    const hold = motion ? 0 : sin(PI*clock*0.92)*1.15-2*hover;
    const dx = motion && flight > 0.064 && flight < 0.205 ? 0.85*sin(118*clock) : 0;
    const dy = hold+3*(ease(flight/0.136)-ease((flight-0.136)/0.162))+5*(1-visibility);
    const y = lerp(base+q*dy, header-48, lift);
    const x = mid+dx;
    const ink = light ? '#162a20' : '#0b1015', lime = light ? '#53982d' : '#c8fb83', glow = light ? '#478222' : '#bafb77';
    const shade = light ? '#316b24' : '#72a642', white = '#f6f8f3', silver = '#b2c6cc', dark = '#516776';
    const px = g.getTransform().a;
    let grid = px;
    const snap = x => round(x*grid)/grid;
    const rect = (x, y, w, h, c) => {
      g.fillStyle = c;
      g.fillRect(snap(x), snap(y), snap(x+w)-snap(x), snap(y+h)-snap(y));
    };
    const glowAt = (x, y, r, k) => {
      const grad = g.createRadialGradient(x, y, 0, x, y, r);
      grad.addColorStop(0, 'rgba(162, 255, 78, '+k+')');
      grad.addColorStop(1, 'rgba(164, 255, 68, 0)');
      rect(x-r, y-r, r*2, r*2, grad);
    };
    g.save();
    g.globalAlpha = visibility;
    if (motion) {
      const r = limit(flight/0.37);
      if (r < 1) {
        g.save();
        g.globalAlpha = 0.54*(1-r);
        g.lineWidth = 1;
        g.strokeStyle = glow;
        g.beginPath();
        g.arc(mid, base, (10+11*ease(r))*q, 0, 2*PI);
        g.stroke();
        g.restore();
      }
      if (flight > 0.12 && flight < 0.73) {
        for (let i = 0; i < 12; i++) {
          const a = limit((flight-0.12-(i%3)*0.033)/0.45);
          const w = round((4+i%3)*q*(1-a*0.72));
          g.globalAlpha = sin(PI*a)*0.78;
          rect(round(mid+q*(i%2 ? 1 : -1)*(3+14*a+(i%5)*1.7)-w/2), round(base+q*(15+4*(i%3)-a*(12+i%4*4))), w, w, i%3 ? glow : silver);
        }
      }
      for (let i = 0; i < 53; i++) {
        const born = 0.16+i*0.019, age = flight-born;
        if (age <= 0 || age > 0.245) continue;
        const s = age/0.245, ip = limit((born-0.16)/1.08);
        const pos = lerp(base, header-48, ip*ip*(1.7-0.7*ip))+q*(11+19*s);
        const spread = sin(i*12.9)*q*(1+10*s);
        const size = 1+(i%2)*q;
        g.globalAlpha = 0.88*(1-s)*(1-ease((flight-1.25)/0.12));
        rect(round(mid+spread-size*0.5), round(pos), round(size), round(size*(1+1.6*ip)), i%3 ? glow : light ? '#80b87f' : white);
      }
      g.globalAlpha = 1;
      if (flight > 1.167) {
        for (let i = 0; i < 5; i++) {
          const u = limit((flight-1.167-0.031*i)/0.405);
          const cx = round(mid+cos(i*2.6)*q*(5+10*u));
          const cy = round(header+8+q*(12+i*3)*u);
          const k = round(sin(PI*u)*q*(i%2 ? 2 : 3));
          if (k < 1) continue;
          g.globalAlpha = sin(PI*u);
          rect(cx-k, cy, k*2+1, 1, glow);
          rect(cx, cy-k, 1, k*2+1, glow);
          rect(cx, cy, 1, 1, light ? shade : white);
        }
        g.globalAlpha = 1;
      }
    }
    g.translate(snap(x), snap(y));
    g.scale(q, q); grid = q*px;
    if (hover && !motion) glowAt(0, 0, 19, hover*0.16);
    if (ign) {
      const end = round((8+3*sin(clock*61)+10*v)*ign);
      glowAt(0, 13, 14, ign*0.48);
      for (let j = 0; j < end; j++) {
        const w = Math.max(1, Math.ceil(3*(1-j/end)));
        rect(-w, 12+j, w*2, 1, light ? (j/end > 0.56 ? '#449235' : '#82bd29') : j/end > 0.56 ? '#81cc40' : '#c7ff63');
        if (w > 1) rect(1-w, 12+j, w*2-2, 1, '#fffddb');
      }
    }
    // 20 by 26 pixel body, with dark outline on either theme.
    for (const side of [-1, 1]) {
      for (let row = 0; row < 10; row++) {
        const w = Math.min(5, 2+Math.floor(row/2));
        const xx = side < 0 ? -5-w : 5;
        rect(xx, row+1, w, 1, ink);
        if (row > 0 && row < 9) rect(xx+1, row+1, w-2, 1, row >= 7 ? shade : lime);
      }
    }
    for (let j = 0; j < 24; j++) {
      const w = [1, 2, 3, 4, 4, 5, 5, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 6, 6, 5, 5][j];
      rect(-w, j-13, w*2, 1, ink);
      if (!j || j === 23)continue;
      const cap = j < 8 || j === 20, body = j > 20 ? dark : cap ? lime : white;
      rect(1-w, j-13, w*2-2, 1, body);
      if (w > 3) rect(w-3, j-13, 2, 1, j > 20 ? '#334456' : cap ? shade : silver);
      if (j > 2 && j < 7) rect(2-w, j-13, 1, 1, light ? '#cbff96' : '#edffba');
    }
    rect(-4, 10, 8, 3, ink);
    rect(-3, 10, 6, 2, '#647980');
    rect(-2, 10, 3, 1, silver);
    rect(-4, -5, 8, 11, dark);
    rect(-5, -4, 10, 9, dark);
    rect(-3, -4, 6, 9, '#99ecf4');
    rect(-4, -3, 8, 7, '#75c4db');
    // Pilot ears, face, two amber eyes and a little pink nose.
    rect(-4, -4, 1, 4, ink);
    rect(3, -4, 1, 4, ink);
    rect(-3, -3, 1, 3, ink);
    rect(2, -3, 1, 3, ink);
    rect(-2, -2, 4, 1, ink);
    rect(-4, -1, 8, 5, ink);
    rect(-3, 3, 6, 2, ink);
    const blink = !motion && (clock+1.96)%2.83 < 0.105;
    for (const xx of [-3, 1]) rect(xx, blink ? 1 : 0, 2, blink ? 1 : 2, '#ffdf75');
    rect(-1, 2, 2, 1, '#ff9f94');
    g.restore();
    if (motion) return { x, y };
  }

  // The same black cat as the porthole, now with paws and a waving tail.
  const kitten = [
    '..##........##..',
    '..#p#......#p#..',
    '..#pp######pp#..',
    '..###########s..',
    '.############s#.',
    '.##YY######YYs#.',
    '.##YY######YYs#.',
    '.######pp####s#.',
    '..####w##w##s#..',
    '...##########...',
    '....#ggYYgg#....',
    '....##wwwws#....',
    '....##wwwws#....',
    '....###ww#s#....',
    '.....######.....'
  ];
  const fur = { '#': '#10141c', s: '#374655', p: '#ff9f94', Y: '#ffde73', w: '#f5f7ee', g: '#bcf575' };
  const burstDuration = 1.08;

  // Rotate the finished sprite rather than its individual pixels to avoid seams.
  function drawKitten(g, sprite, t, mobile, light) {
    const art = sprite.getContext("2d");
    art.clearRect(0, 0, sprite.width, sprite.height);
    const beat = Math.sin(t * 23);
    const pixelSize = mobile ? 1.64 * 0.80 : 2.03 * 0.75;
    const size = pixelSize * (0.45 + 0.55 * ease(t / 0.12)) * (1 - 0.65 * ease((t - 0.8) / 0.2));
    const pixel = (x, y, w, h, color) => {
      art.fillStyle = color;
      art.fillRect(x + 11, y + 10, w, h);
    };
    g.save();
    // One tumble with a moment to see the startled face at either end.
    g.rotate(-0.34 - Math.PI * 2 * ease((t - 0.08) / 0.76) + 0.16 * beat);
    g.scale(size, size);
    g.globalAlpha = 1 - ease((t - 0.79) / 0.21);
    const edge = light ? '#162a20' : '#d9eace';
    // Silhouette first, then paint over the joins so the sprite stays legible.
    for (const border of [1, 0]) {
      const block = (x, y, w, h, color) =>
        pixel(x - border, y - border, w + 2 * border, h + 2 * border, border ? edge : color);
      for (let i = 0; i < 9; i++) {
        const curl = Math.round(1.8 * Math.sin(i * 0.55 + t * 18));
        block(2 + i, 5 + curl - Math.max(0, i - 5), 2, 2, i === 8 ? fur.w : fur['#']);
      }
      for (const sign of [-1, 1]) {
        const kick = Math.round(1.4 * beat * sign);
        block(sign * 6 - 2, 2 + kick, 4, 2, fur['#']);
        block(sign * 8 - 1, 1 + kick, 2, 2, fur.w);
        block(sign * 3 - 1, 5, 2, 3 + kick, fur['#']);
        block(sign * 4 - 1, 7 + kick, 2, 2, fur.w);
      }
      kitten.forEach((row, y) => {
        for (let i = 0; i < row.length;) {
          let end = i + 1;
          while (row[end] === row[i]) end++;
          if (fur[row[i]]) block(i - 8, y - 8, end - i, 1, fur[row[i]]);
          i = end;
        }
      });
    }
    g.imageSmoothingEnabled = false;
    g.drawImage(sprite, -11, -10);
    g.restore();
  }

  function drawBurst(g, burst, t, light) {
    const { width, height, x, y, mobile } = burst;
    const scale = mobile ? 0.82 : 1;
    const { cos, sin, round, PI, sqrt, min, max } = Math;
    g.clearRect(0, 0, width, height);
    g.save();
    g.translate(round(x), round(y));
    const box = (x, y, w, h, color) => {
      g.fillStyle = color;
      g.fillRect(round(x - w / 2), round(y - h / 2), w, h);
    };
    const spark = (x, y, r, color) => {
      box(x, y, r * 2 + 1, 2, color);
      box(x, y, 2, r * 2 + 1, color);
      box(x, y, 2, 2, '#fffce0');
    };

    // Stepped pixels in three layers: hot core, orange rim, then drifting smoke.
    if (t < 0.58) {
      const puff = (cx, cy, radius, color) => {
        const r = round(radius / 3);
        for (let i = -r; i <= r; i++) {
          const span = round(sqrt(r * r - i * i));
          box(cx, cy + i * 3, 3 * (span * 2 + 1), 3, color);
        }
      };
      const spread = scale * (1 - (1 - min(1, t / 0.45)) ** 3);
      g.globalAlpha = 0.65 * (1 - ease((t - 0.18) / 0.4));
      for (let i = 0; i < 8; i++) {
        const a = i * PI / 4 + 0.13;
        const r = spread * (29 + i % 3 * 7);
        puff(r * cos(a), r * sin(a) - 40 * t, (11 + i % 3 * 3) * scale * (1 - t), light ? '#77908c' : '#819196');
      }
      if (t < 0.31) {
        const grow = scale * (0.42 + 0.58 * ease(t / 0.095));
        g.globalAlpha = 1 - ease((t - 0.16) / 0.15);
        // Short, stepped rays shoot out ahead of the expanding cloud.
        for (let i = 0; i < 9; i++) {
          const a = i * 2 * PI / 9 + 0.12;
          const length = grow * (37 + 9 * (i % 3)) * (1 - ease((t - 0.095) / 0.13));
          for (let j = 0; j < 8; j++) {
            const d = length * (0.55 + 0.06 * j);
            const size = 8 - j;
            box(cos(a) * d, sin(a) * d, size, size, j < 4 ? '#ffb130' : '#fff198');
          }
        }
        const colors = ['#e45727', '#ffad30', '#fff493', '#ffffee'];
        for (let j = 0; j < colors.length; j++) {
          const r = grow * (1 - ease((t - 0.11 + 0.025 * j) / 0.19));
          if (r < 0.06) continue;
          for (let i = 0; i < 7; i++) {
            const a = i * PI * 2 / 7;
            const d = (14 + i % 3 * 3) * r;
            puff(d * cos(a), d * sin(a), (13 - j * 3) * r, colors[j]);
          }
          puff(0, 0, (18 - j * 2) * r, colors[j]);
        }
      }
    }
    // Fixed directions keep the fragments on continuous paths across frames.
    const debris = ['#bafb77', '#ffb131', '#c6e0e5', '#ff793b', '#ffe977'];
    for (let i = 0; i < 27; i++) {
      const age = t / (0.42 + 0.062 * (i % 7));
      if (age >= 1) continue;
      const a = 2.4 * i;
      const d = scale * (13 + (56 + 17 * (i % 6)) * age * (2 - age));
      const px = d * cos(a) - 28 * t;
      const py = d * sin(a) + 210 * t * t;
      g.globalAlpha = 1 - ease((age - 0.54) / 0.46);
      if (i % 5 === 0) {
        g.save();
        g.translate(px, py);
        g.rotate(a + t * (i % 2 ? 10 : -8));
        box(0, 0, 7, 10, '#26373b');
        box(0, 0, 5, 8, i % 2 ? '#adf171' : '#f4f5ec');
        box(0, 3, 5, 2, '#73959c');
        g.restore();
      } else if (i % 4 === 0) {
        spark(px, py, 2 + i % 3, debris[i % 5]);
      } else {
        const size = round(2 + (1 - age) * (i % 4 + 1));
        box(px, py, size, size, debris[i % 5]);
      }
    }

    // Derive the vertical impulse from the headroom at the point of impact.
    const rise = min(108 * scale, max(0, y - 33));
    const drop = min(200 * scale, height - y + 32);
    const fall = sqrt(rise) + sqrt(drop);
    const range = min(x - 32, 236 * scale);
    const catX = u => -range * u * (1.38 - 0.38 * u);
    const catY = u => (fall * u - sqrt(rise)) ** 2 - rise;
    const u = min(1, t / burstDuration);
    for (let i = 1; i <= 5; i++) {
      const back = u - i * 0.055;
      if (back < 0) continue;
      g.globalAlpha = (1 - i / 6) * (1 - ease((u - 0.76) / 0.24));
      spark(catX(back), catY(back) + 6 * sin(i * 5), 4 - round(i / 2), light ? '#52852e' : '#c8fb83');
    }
    g.translate(round(catX(u)), round(catY(u)));
    drawKitten(g, burst.sprite, u, mobile, light);
    g.restore();
  }

  // elapsed = seconds since the control became visible; opening counts from the first tap.
  // Unfolding never starts the flight, even if left open indefinitely.
  function drawEdgeDock(g, right, cy, header, clock, elapsed, opening, light = false, available = 18) {
    const clamp = x => Math.min(1, Math.max(x, 0)), ease = x => 0.5-0.5*Math.cos(Math.PI*clamp(x));
    const tap = opening >= 0, leave = clamp(opening/0.275);
    const dock = ease((elapsed-0.45)/0.485)*(1-ease(leave));
    const appear = ease(elapsed/0.19);
    const width = Math.min(available, 18);
    const inset = width/2, origin = right - 25 - 9 * ease(leave);
    const boost = 1.9*Math.sin(leave*Math.PI)*Math.sin(leave*0.79*Math.PI);
    const x = origin+(25-inset)*dock-boost, y = cy+6*dock+4*(1-appear);
    const dark = light ? '#24432b' : '#101718', trim = light ? '#6c9659' : '#739c58';
    const accent = light ? '#387423' : '#c8fb83';
    const tapPulse = clamp(opening/0.36);
    const fade = 1-ease(opening/0.225);
    const open = ease((elapsed-0.37)/0.35)*fade;
    const clipOut = 1-ease((dock-0.56)/0.44);
    g.save(); g.globalAlpha = appear;
    if (open > 0) {
      const h = 44, l = right-width*open;
      g.save();
      g.globalAlpha *= open;
      g.beginPath();
      g.roundRect(l+0.5, cy-h/2+0.5, width+14, h-1, 10);
      g.fillStyle = light ? '#f0f8e9' : '#243324';
      g.fill();
      g.lineWidth = 1;
      g.strokeStyle = tap ? accent : trim;
      g.stroke();
      g.restore();
    }
    if (tapPulse > 0 && tapPulse < 1) {
      g.save();
      g.globalAlpha = 0.51*(1-tapPulse);
      g.beginPath();
      g.arc(right-inset, cy, 7+17*tapPulse, 0, Math.PI*2);
      g.fillStyle = light ? '#9dc677' : '#7aa85e';
      g.fill();
      g.strokeStyle = accent;
      g.stroke();
      g.restore();
    }
    // Fold the fins and fairing into the slot; keep the same pilot visible.
    if (opening < 0.275) {
      if (clipOut >= 0.46) {
        const radius = 5+10*clamp((clipOut-0.46)/0.54);
        g.save();
        g.beginPath();
        g.roundRect(x-radius, y-radius, 2*radius, 2*radius, 3);
        g.clip();
        pilot(g, x, y, header, true, light, clock, -1, appear, 0);
        g.restore();
      } else {
        g.save();
        g.translate(Math.round(x), Math.round(cy+6*dock));
        const rect = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
        // Up chevron, one clear cue for the return action.
        for (let i = 0; i < 5; i++) {
          rect(-i-1, -17+i, 2, 2, accent);
          rect(i-1, -17+i, 2, 2, accent);
        }
        rect(-1, -16, 2, 6, accent);
        // Porthole.
        rect(-5, -7, 10, 14, dark);
        rect(-7, -5, 14, 10, dark);
        rect(-4, -6, 8, 12, '#99d4d5');
        rect(-6, -4, 12, 8, '#79acb9');
        rect(-5, -5, 10, 10, '#b4edf3');
        rect(-5, -7, 1, 8, '#101217');
        rect(4, -7, 1, 8, '#101217');
        rect(-4, -6, 1, 5, '#101217');
        rect(3, -6, 1, 5, '#101217');
        rect(-3, -5, 1, 5, '#101217');
        rect(2, -5, 1, 5, '#101217');
        rect(-4, -4, 1, 2, '#c38e95');
        rect(3, -4, 1, 2, '#c38e95');
        rect(-2, -3, 4, 1, '#101217');
        rect(-3, -3, 1, 3, '#101217');
        rect(2, -3, 1, 3, '#101217');
        rect(-5, -2, 10, 6, '#101217');
        rect(-4, 3, 8, 2, '#101217');
        const blink = !tap && (elapsed-1.48)%3.48 >= 0 && (elapsed-1.48)%3.48 < 0.126;
        for (const sx of [-3, 1]) rect(sx, blink ? 1 : 0, 2, blink ? 1 : 2, '#ffde73');
        rect(-1, 2, 2, 1, '#fc958a');
        for (const paw of [-5, 2]) {
          rect(paw-1, 4, 5, 3, '#101217');
          rect(paw, 4, 3, 2, '#ced6cb');
        }
        g.restore();
      }
    } else {
      pilot(g, origin, cy, header, true, light, clock, -1, 1, 0.6);
    }
    g.restore();
  }

  const ease = value => 0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, Math.min(1, value)));
  const button = document.querySelector(".back-top");
  const header = document.querySelector(".site-header");
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!button || !header || !ctx?.roundRect || !ctx.getTransform) return;

  const mobile = matchMedia("(max-width: 700px)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const contrast = matchMedia("(forced-colors: active)");
  const root = document.documentElement;
  const idleDelay = 2000;
  // Seconds relative to ignition. Only a confirmed launch starts this clock.
  const scrollStart = 0.145;
  const scrollDuration = 1.123;
  const flightEnd = 1.74;
  let expandedAt = null;
  let flight = null;
  let burst = null;
  let shownAt = 0;
  let frame = 0;
  let fadeTimer = 0;
  let hovered = false;
  let geometry;
  let needsLayout = true;
  let checkLinks = true;

  // Keep the original link, including its translated label and keyboard support.
  canvas.className = "rocket-path";
  canvas.setAttribute("aria-hidden", "true");
  button.classList.add("rocket");
  button.hidden = true;
  document.body.append(button, canvas);

  function syncControl() {
    const english = root.lang === "en";
    const collapsed = mobile.matches && expandedAt === null;
    if (mobile.matches) {
      button.setAttribute("role", "button");
      button.setAttribute("aria-expanded", String(!collapsed));
    } else {
      button.removeAttribute("role");
      button.removeAttribute("aria-expanded");
    }
    button.setAttribute("aria-label", collapsed
      ? (english ? "Show back-to-top rocket" : "展开返回顶部火箭")
      : (english ? "Back to top" : "返回顶部"));
  }

  function closeDock() {
    if (expandedAt === null) return;
    expandedAt = null;
    shownAt = performance.now() - 450;
    checkLinks = true;
    syncControl();
    wake();
  }

  function invalidate() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(draw);
  }

  function wake() {
    clearTimeout(fadeTimer);
    button.classList.remove("reading");
    if (!flight && !burst && !hovered && !button.hidden && !button.matches(":focus-visible")) {
      fadeTimer = setTimeout(() => {
        button.classList.add("reading");
        invalidate();
      }, idleDelay);
    }
    invalidate();
  }

  function sizeCanvas() {
    const area = canvas.getBoundingClientRect();
    const scale = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(area.width * scale);
    canvas.height = Math.round(area.height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    return area;
  }

  function measure() {
    // The open button translates horizontally. Use its untransformed edge
    // for drawing so a resize never applies that offset twice.
    const rect = button.getBoundingClientRect();
    const area = sizeCanvas();
    geometry = {
      width: area.width, height: area.height, top: header.offsetHeight,
      right: button.offsetLeft + rect.width - area.left, x: rect.left + rect.width / 2 - area.left,
      y: rect.top + rect.height / 2, left: button.offsetLeft
    };
    needsLayout = false;
    checkLinks = true;
  }

  function protectLinks() {
    const { left, y } = geometry;
    const overlaps = mobile.matches && !contrast.matches && [-17, 0, 17].some(offset =>
      document.elementsFromPoint(left + 6, y + offset).some(el =>
        el !== button && el.closest("a, button, summary, input, select, textarea, [role=button]")
      )
    );
    button.classList.toggle("over-link", overlaps);
    checkLinks = false;
  }

  function draw(now) {
    frame = 0;
    // User scrolling can cross the launch threshold while the cat is airborne.
    if (burst) {
      const age = Math.max(0, (now - burst.start) / 1000);
      if (age < burstDuration) {
        drawBurst(ctx, burst, age, root.dataset.theme === "light");
        invalidate();
        return;
      }
      clearBurst();
    }
    if (flight) {
      const t = (now - flight.start) / 1000;
      if (t >= scrollStart && !flight.arrived) {
        const progress = ease((t - scrollStart) / scrollDuration);
        window.scrollTo({ top: Math.round(flight.offset * (1 - progress)), behavior: "instant" });
        flight.arrived = progress === 1;
      }
      if (t >= flightEnd) finish();
    }
    const threshold = Math.min(innerHeight * 0.7, root.scrollHeight - root.clientHeight);
    if (!flight && (scrollY <= 0 || scrollY + 1 < threshold)) {
      closeDock();
      button.hidden = true;
      clearTimeout(fadeTimer);
      hovered = false;
      return;
    }
    if (button.hidden) {
      button.hidden = false;
      shownAt = now;
      needsLayout = true;
      wake();
    }
    if (needsLayout) measure();
    if (!flight && checkLinks) protectLinks();
    const { width, height, top, right, x, y } = geometry;
    const elapsed = reduced.matches ? 1 : (now - shownAt) / 1000;
    const opening = expandedAt === null ? -1 :
      reduced.matches ? 1 : Math.max(0, (now - expandedAt) / 1000);
    const flying = flight ? Math.max(0, (now - flight.start) / 1000) : -1;
    const light = root.dataset.theme === "light";
    const clock = reduced.matches ? 0 : now / 1000;
    ctx.clearRect(0, 0, width, height);
    if (mobile.matches && !flight) {
      drawEdgeDock(ctx, right, y, top, clock, elapsed, opening, light, innerWidth <= 360 ? 14 : 18);
    } else if (flight) {
      flight.point = pilot(ctx, mobile.matches ? right - 34 : x, y, top, mobile.matches, light, clock, flying);
    } else {
      pilot(ctx, x, y, top, false, light, clock, -1, Math.min(1, elapsed / 0.19), +hovered);
    }
    // Once dimmed, leave the pixels alone until the reader interacts again.
    const animateIdle = !reduced.matches && !contrast.matches &&
      !button.classList.contains("reading") && (!mobile.matches || elapsed < 1.65 || (opening >= 0 && opening < 0.4));
    if (flight || animateIdle) invalidate();
  }

  function finish() {
    flight = null;
    if (location.hash && location.hash !== button.hash) {
      history.replaceState(history.state, "", button.hash);
    }
    const main = document.getElementById("main");
    if (main) {
      main.tabIndex = -1;
      main.focus({ preventScroll: true });
    }
  }

  function clearBurst() {
    burst = null;
    canvas.classList.remove("bursting");
    needsLayout = true;
  }

  function cancelMotion() {
    closeDock();
    if (burst) clearBurst();
    flight = null;
    checkLinks = true;
    wake();
  }

  function interrupt() {
    closeDock();
    if (!flight) return;
    const { point, arrived } = flight;
    flight = null;
    checkLinks = true;
    // Use the last painted frame, not the scroll position after the gesture.
    const x = point?.x ?? (mobile.matches ? geometry.right - 34 : geometry.x);
    const y = point?.y ?? geometry.y;
    if (!arrived && y >= geometry.top - 12 && !reduced.matches && !contrast.matches) {
      button.hidden = true;
      hovered = false;
      canvas.classList.add("bursting");
      const { width, height } = sizeCanvas();
      const sprite = document.createElement("canvas");
      sprite.width = 24;
      sprite.height = 22;
      burst = {
        sprite,
        start: performance.now(), mobile: mobile.matches,
        width, height, x: width - geometry.width + x, y
      };
    }
    wake();
  }

  button.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (burst) return;
    if (flight) return interrupt();
    if (mobile.matches && expandedAt === null) {
      expandedAt = performance.now();
      syncControl();
      wake();
      return;
    }
    closeDock();
    if (reduced.matches || contrast.matches) {
      window.scrollTo({ top: 0, behavior: "instant" });
      finish();
    } else {
      flight = { start: performance.now(), offset: scrollY };
    }
    wake();
  });

  button.addEventListener("pointerenter", event => {
    hovered = event.pointerType === "mouse";
    wake();
  });
  button.addEventListener("pointerleave", () => { hovered = false; wake(); });
  for (const type of ["focus", "pointerdown"]) button.addEventListener(type, wake);
  button.addEventListener("blur", () => { closeDock(); wake(); });
  window.addEventListener("scroll", () => {
    if (flight || burst) return;
    closeDock();
    checkLinks = true;
    if (button.hidden) invalidate();
    else wake();
  }, { passive: true });

  // Never fight a reader who changes direction or uses another control.
  window.addEventListener("wheel", interrupt, { passive: true, capture: true });
  window.addEventListener("pointerdown", e => {
    if (flight || !button.contains(e.target)) interrupt();
  }, { passive: true, capture: true });
  window.addEventListener("keydown", e => {
    if (e.target === button && (e.key === "Enter" || (mobile.matches && e.key === " "))) {
      if (e.repeat || e.key === " ") e.preventDefault();
      if (!e.repeat && e.key === " ") button.click();
      return;
    }
    if (flight || expandedAt !== null) cancelMotion();
  });
  window.addEventListener("resize", () => { needsLayout = true; invalidate(); });
  for (const query of [mobile, reduced, contrast]) {
    query.addEventListener("change", () => { cancelMotion(); syncControl(); needsLayout = true; });
  }
  window.addEventListener("pagehide", cancelMotion);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
      cancelMotion();
    } else wake();
  });
  new MutationObserver(invalidate).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  document.addEventListener("portfolio:languagechange", () => { syncControl(); needsLayout = true; invalidate(); });
  window.addEventListener("pageshow", invalidate);
  syncControl();
  invalidate();
})();
