const LINES = [
  'scanning system...',
  'detecting user signature...',
  'loading memory archive...',
  'subject identified: Стёпа',
  'initializing shared session...',
];

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function typeLine(el, text) {
  el.textContent = '';
  const cursor = document.createElement('span');
  cursor.className = 'scan-cursor';
  el.appendChild(cursor);

  for (const char of text) {
    cursor.before(document.createTextNode(char));
    await delay(28 + Math.random() * 22);
  }

  cursor.remove();
}

export async function runBootScan() {
  const overlay = document.getElementById('scan-overlay');
  const lineEl = document.getElementById('scan-line');
  const barFill = document.getElementById('scan-bar-fill');
  if (!overlay || !lineEl || !barFill) return;

  const barDuration = 3200;
  const barStart = performance.now();
  const tickBar = () => {
    const t = Math.min(1, (performance.now() - barStart) / barDuration);
    barFill.style.width = `${t * 100}%`;
    if (t < 1) requestAnimationFrame(tickBar);
  };
  requestAnimationFrame(tickBar);

  for (const line of LINES) {
    await typeLine(lineEl, line);
    await delay(350);
  }

  await delay(Math.max(0, barDuration - (LINES.length * 500) + 400));

  overlay.classList.add('fade-out');
  await delay(1200);
  overlay.remove();
}
