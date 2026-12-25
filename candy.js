(() => {
  const canvas = document.querySelector('#candyRain');
  const button = document.querySelector('#candyButton');
  const ctx = canvas.getContext('2d');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const cream = '#fff5d8';
  const [red, mint, gold, pink] = ['#ed3749', '#13ab8c', '#ffad1d', '#f4749c'];
  const random = (a, b) => a + Math.random() * (b - a);

  // Paint each design once at high resolution, including the highlights and folds.
  function sprite(paint, color) {
    const image = document.createElement('canvas');
    image.width = image.height = 256;
    const pen = image.getContext('2d');
    pen.translate(128, 128);
    pen.scale(2, 2);
    pen.lineCap = pen.lineJoin = 'round';
    paint(pen, color);
    return image;
  }

  function outline(pen, path, color, width) {
    pen.strokeStyle = color;
    pen.lineWidth = width;
    pen.stroke(path);
  }

  function glaze(pen, path, color, stripes) {
    outline(pen, path, '#56201f55', 6);
    outline(pen, path, cream, 4);
    pen.fillStyle = color;
    pen.fill(path);
    pen.save();
    pen.clip(path);
    stripes();
    outline(pen, path, '#87263538', 5);
    pen.restore();
  }

  function cane(pen, color) {
    const hook = new Path2D('M-22 42 V-20 A27 27 0 0 1 32 -20 A9 9 0 0 1 14 -20 A9 9 0 0 0 -4 -20 V42 A9 9 0 0 1 -22 42Z');
    glaze(pen, hook, color, () => {
      const bands = new Path2D('M-30 -21 L-1 -33 M-14 -51 L0 -25 M12 -53 L6 -25 M34 -38 L11 -26 M34 -17 L10 -22');
      for (let y = -3; y < 55; y += 18) {
        bands.moveTo(-24, y);
        bands.lineTo(-2, y - 10);
      }
      outline(pen, bands, cream, 9);
      outline(pen, new Path2D('M-17 39 V-20 A22 22 0 0 1 13 -40'), '#ffffff99', 3);
    });
  }

  function peppermint(pen, color) {
    const disk = new Path2D();
    disk.arc(0, 0, 29, 0, 2 * Math.PI);
    glaze(pen, disk, cream, () => {
      pen.fillStyle = color;
      for (let i = 0; i < 6; i++) {
        pen.beginPath();
        pen.moveTo(0, 0);
        pen.bezierCurveTo(8, -14, 20, -13, 30, 0);
        pen.arc(0, 0, 30, 0, Math.PI / 6);
        pen.rotate(Math.PI / 6);
        pen.bezierCurveTo(20, -13, 8, -14, 0, 0);
        pen.fill();
        pen.rotate(Math.PI / 6);
      }
      outline(pen, new Path2D('M-21 -5 Q-17 -19 -4 -21'), '#ffffffa8', 5);
    });
  }

  function bonbon(pen, color) {
    const tail = new Path2D('M-19 -3 Q-33 -16 -47 -16 L-43 -6 L-50 0 L-44 6 L-47 16 Q-32 16 -19 3Z');
    for (const direction of [1, -1]) {
      pen.save();
      pen.scale(direction, 1);
      glaze(pen, tail, color, () => {
        outline(pen, new Path2D('M-43 -9 L-24 0 L-43 9'), '#fff3ca99', 4);
        outline(pen, new Path2D('M-41 1 L-24 0'), '#94373866', 3);
      });
      pen.restore();
    }
    const center = new Path2D();
    center.ellipse(0, 0, 26, 18, 0, 0, Math.PI * 2);
    glaze(pen, center, color, () => {
      outline(pen, new Path2D('M-20 16 Q-15 -8 -3 -22 M-2 22 Q3 0 18 -16'), cream, 9);
      outline(pen, new Path2D('M-16 -7 Q-11 -12 -5 -12'), '#ffffffae', 4);
    });
  }

  const redCane = sprite(cane, red);
  const designs = [
    redCane, redCane, sprite(cane, mint),
    ...[red, mint, pink].map(color => sprite(peppermint, color)),
    ...[red, mint, gold, pink].map(color => sprite(bonbon, color))
  ];
  let pieces = [];
  let width, height, frame, timer;

  function resize() {
    const scale = Math.min(devicePixelRatio, 2);
    const oldWidth = width;
    const oldHeight = height;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return clear();
    for (const piece of pieces) {
      piece.x *= width / oldWidth;
      piece.vx *= width / oldWidth;
      piece.y *= height / oldHeight;
      piece.vy *= height / oldHeight;
      piece.gravity *= height / oldHeight;
    }
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.imageSmoothingQuality = 'medium';
  }

  function clear() {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    frame = null;
    pieces = [];
    ctx.clearRect(0, 0, width, height);
  }

  function draw(piece, x, y, angle, opacity = 1) {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.translate(x, y);
    ctx.rotate(angle);
    const side = piece.size * 1.28;
    ctx.drawImage(piece.image, -side / 2, -side / 2, side, side);
    ctx.restore();
  }

  function animate(now) {
    ctx.clearRect(0, 0, width, height);
    pieces = pieces.filter(piece => {
      const t = (now - piece.start) / 1000;
      if (t < 0) return true;
      if (t >= piece.end) return false;

      const fallen = Math.min(piece.impact, t);
      const bounce = Math.min(0.4, t - fallen);
      const travel = fallen + bounce * 0.45;
      const x = piece.x + piece.vx * travel + 15 * Math.sin(travel * 3);
      const y = piece.y + piece.vy * fallen + piece.gravity * fallen ** 2 / 2
        - height * bounce * (0.4 - bounce);
      const opacity = piece.end === piece.impact ? 1 : Math.min(1, (piece.end - t) * 2);
      draw(piece, x, y, piece.angle + piece.spin * travel, opacity);
      return true;
    });
    frame = pieces.length ? requestAnimationFrame(animate) : null;
  }

  function sprinkle() {
    if (!frame) {
      clearTimeout(timer);
      resize();
    }
    if (!width || !height) return;
    const now = performance.now();
    const offset = Math.random();
    const origin = button.getBoundingClientRect();
    const size = Math.min(60, 33 + width * 0.022);
    const count = Math.max(52, Math.min(220, Math.round(width * height * 0.54 / size ** 2)));
    const burst = Math.round(Math.sqrt(count));
    const keepEvery = Math.max(2, Math.round(count * size / (width * 1.8)));

    for (let i = 0; i < count; i++) {
      const image = designs[Math.floor(Math.random() * designs.length)];
      const piece = { image, size: size * random(0.65, 1.28), angle: random(0, Math.PI * 2) };
      if (reducedMotion.matches) {
        if (i % 2 === 0) draw(piece, random(0, width), random(0, height), piece.angle);
        continue;
      }

      // A handful shoot out of the button while the rest tumble in from above.
      const launch = i < burst;
      // Golden-ratio spacing spreads every short burst across the whole sky.
      const x = launch ? origin.left + origin.width / 2 : width * ((offset + i * 0.618034) % 1);
      const y = launch ? origin.top + origin.height / 2 : -piece.size / 2;
      const gravity = height * (launch ? 2.4 : random(0.42, 0.78));
      const vy = launch ? -Math.sqrt(2 * gravity * y * random(0.28, 0.95)) : height * random(0.2, 0.5);
      const vx = launch ? (random(0, width) - x) / 1.4 : random(-48, 48);
      const delay = launch ? 0 : 2.73 * (i - burst) / (count - burst) + random(-0.35, -0.21);
      const stays = i % keepEvery === 0;
      const floor = stays ? height - piece.size * random(0.06, 0.55) : height + piece.size;
      const impact = (Math.sqrt(vy * vy + 2 * gravity * (floor - y)) - vy) / gravity;
      pieces.push({
        ...piece, x, y, vx, vy, gravity, impact,
        start: now + delay * 1000,
        spin: random(-4.6, 4.6),
        end: stays ? impact + random(1.2, 2.2) : impact
      });
    }
    if (reducedMotion.matches) {
      timer = setTimeout(clear, 1800);
    } else {
      pieces = pieces.slice(-Math.floor(count * 1.5));
      if (!frame) frame = requestAnimationFrame(animate);
    }
  }

  button.addEventListener('click', sprinkle);
  window.addEventListener('resize', () => frame ? resize() : clear());
  window.addEventListener('pagehide', clear);
  reducedMotion.addEventListener('change', clear);
})();
