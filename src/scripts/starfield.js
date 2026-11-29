(function () {
  const still = /\bstill=1\b/.test(location.search);
  if (still) document.documentElement.classList.add("still");

  const canvas = document.getElementById("starfield");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduce =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches || still;

  let stars = [];
  let meteors = [];
  let w = 0;
  let h = 0;
  let dpr = 1;
  let lastSpawn = 0;
  let spawnEvery = 2200;
  let raf = 0;
  let prev = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedStars();
    if (reduce) {
      meteors = [];
      paintStatic();
    }
  }

  function seedStars() {
    const count = Math.floor((w * h) / 4500);
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h * 0.78,
        r: Math.random() * 1.4 + 0.3,
        a: Math.random() * 0.55 + 0.25,
        tw: Math.random() * Math.PI * 2,
        sp: 0.4 + Math.random() * 1.2,
      });
    }
  }

  function spawnMeteor() {
    const fromLeft = Math.random() > 0.35;
    const x = fromLeft
      ? Math.random() * w * 0.7
      : w * (0.3 + Math.random() * 0.7);
    const y = Math.random() * h * 0.35;
    const len = 90 + Math.random() * 140;
    const speed = 0.55 + Math.random() * 0.45;
    const angle = fromLeft
      ? (18 + Math.random() * 22) * (Math.PI / 180)
      : (155 + Math.random() * 18) * (Math.PI / 180);
    meteors.push({
      x,
      y,
      vx: Math.cos(angle) * speed * 14,
      vy: Math.sin(angle) * speed * 14,
      len,
      life: 0,
      max: 0.55 + Math.random() * 0.45,
      bright: 0.75 + Math.random() * 0.25,
    });
  }

  function drawStars(t) {
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const twinkle = reduce
        ? 1
        : 0.65 + 0.35 * Math.sin(t * 0.0018 * s.sp + s.tw);
      ctx.beginPath();
      ctx.fillStyle = `rgba(236, 242, 255,${s.a * twinkle})`;
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawMeteors(dt) {
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.life += dt;
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      const fade = 1 - m.life / m.max;
      if (fade <= 0 || m.x < -200 || m.x > w + 200 || m.y > h * 0.85) {
        meteors.splice(i, 1);
        continue;
      }
      const nx = m.vx / (Math.hypot(m.vx, m.vy) || 1);
      const ny = m.vy / (Math.hypot(m.vx, m.vy) || 1);
      const x2 = m.x - nx * m.len;
      const y2 = m.y - ny * m.len;
      const grad = ctx.createLinearGradient(m.x, m.y, x2, y2);
      grad.addColorStop(0, `rgba(255, 252, 235,${0.95 * fade * m.bright})`);
      grad.addColorStop(0.2, `rgba(214, 255, 75,${0.55 * fade})`);
      grad.addColorStop(1, "rgba(214, 255, 75, 0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.beginPath();
      ctx.fillStyle = `rgba(255, 255, 245,${0.9 * fade})`;
      ctx.arc(m.x, m.y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function paintStatic() {
    ctx.clearRect(0, 0, w, h);
    drawStars(0);
    // One calm streak so still / reduced-motion still reads as “shooting star”
    ctx.lineWidth = 1.4;
    ctx.lineCap = "round";
    const sx = w * 0.62;
    const sy = h * 0.18;
    const ex = sx + w * 0.18;
    const ey = sy + h * 0.12;
    const g = ctx.createLinearGradient(sx, sy, ex, ey);
    g.addColorStop(0, "rgba(255, 252, 235, 0.7)");
    g.addColorStop(0.35, "rgba(214, 255, 75, 0.4)");
    g.addColorStop(1, "rgba(214, 255, 75, 0)");
    ctx.strokeStyle = g;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, ey);
    ctx.stroke();
  }

  function frame(t) {
    const dt = Math.min(0.05, (t - prev) / 1000 || 0.016);
    prev = t;
    ctx.clearRect(0, 0, w, h);
    drawStars(t);
    if (t - lastSpawn > spawnEvery) {
      spawnMeteor();
      if (Math.random() > 0.55) spawnMeteor();
      lastSpawn = t;
      spawnEvery = 1600 + Math.random() * 2200;
    }
    drawMeteors(dt);
    raf = requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);

  if (!reduce) {
    lastSpawn = -spawnEvery;
    raf = requestAnimationFrame(frame);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else {
        prev = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
  }
})();
