const FINAL = {
  days: 730,
  hours: 17520,
  minutes: 1051200,
  seconds: 63072000,
};

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function easeOutCubic(t) {
  return 1 - (1 - t) ** 3;
}

function lerp(a, b, t) {
  return Math.floor(a + (b - a) * t);
}

export async function runShutdownTimeSequence() {
  const overlay = document.getElementById('shutdown-time-overlay');
  const grid = document.getElementById('shutdown-time-grid');
  const daysEl = document.getElementById('time-days');
  const hoursEl = document.getElementById('time-hours');
  const minsEl = document.getElementById('time-mins');
  const secsEl = document.getElementById('time-secs');
  if (!overlay || !grid || !daysEl) return;

  overlay.hidden = false;
  grid.classList.remove('locked');

  const duration = 5500;
  const start = performance.now();

  return new Promise((resolve) => {
    const tick = (now) => {
      const elapsed = now - start;
      const rawT = Math.min(1, elapsed / duration);
      const t = easeOutCubic(rawT);
      const speed = 1 - t;
      const jitter = () => Math.floor(Math.random() * (500 + speed * 8000));

      if (rawT < 1) {
        daysEl.innerHTML = String(lerp(0, FINAL.days, t) + jitter() % 200).padStart(4, '0');
        hoursEl.innerHTML = String(lerp(0, FINAL.hours, t) + jitter() % 500).padStart(4, '0');
        minsEl.innerHTML = String(lerp(0, FINAL.minutes, t) + jitter() % 800).padStart(4, '0');
        secsEl.innerHTML = String(lerp(0, FINAL.seconds, t) + jitter() % 1200).padStart(4, '0');
        requestAnimationFrame(tick);
      } else {
        daysEl.innerHTML = String(FINAL.days).padStart(4, '0');
        hoursEl.innerHTML = String(FINAL.hours).padStart(4, '0');
        minsEl.innerHTML = String(FINAL.minutes).padStart(4, '0');
        secsEl.innerHTML = String(FINAL.seconds).padStart(4, '0');
        grid.classList.add('locked');
        delay(3500).then(() => {
          overlay.classList.add('fade-out');
          delay(1200).then(() => {
            overlay.hidden = true;
            overlay.classList.remove('fade-out');
            grid.classList.remove('locked');
            resolve();
          });
        });
      }
    };
    requestAnimationFrame(tick);
  });
}
