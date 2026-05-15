let active = false;
let rafId = null;
let lastSpawn = 0;

function spawnHeart(container, x, y) {
  const heart = document.createElement('span');
  heart.className = 'heart-particle';
  heart.textContent = '♥';
  const drift = (Math.random() - 0.5) * 40;
  heart.style.left = `${x + drift}px`;
  heart.style.top = `${y}px`;
  heart.style.animationDuration = `${2.8 + Math.random() * 1.8}s`;
  heart.style.fontSize = `${6 + Math.random() * 5}px`;
  heart.style.opacity = `${0.15 + Math.random() * 0.2}`;
  container.appendChild(heart);
  heart.addEventListener('animationend', () => heart.remove());
}

function loop(container) {
  if (!active) {
    rafId = null;
    return;
  }
  const now = performance.now();
  if (now - lastSpawn > 180) {
    const rect = container.getBoundingClientRect();
    const x = rect.width * (0.3 + Math.random() * 0.4);
    const y = rect.height * (0.35 + Math.random() * 0.25);
    spawnHeart(container, x, y);
    lastSpawn = now;
  }
  rafId = requestAnimationFrame(() => loop(container));
}

export function initWallHearts() {
  const wallDate = document.querySelector('.wall-date');
  const heartsLayer = document.getElementById('wall-hearts');
  if (!wallDate || !heartsLayer) return;

  wallDate.addEventListener('mouseenter', () => {
    active = true;
    if (!rafId) loop(heartsLayer);
  });

  wallDate.addEventListener('mouseleave', () => {
    active = false;
  });

  wallDate.addEventListener('mousemove', (e) => {
    if (!active) return;
    const now = performance.now();
    if (now - lastSpawn < 120) return;
    const rect = heartsLayer.getBoundingClientRect();
    spawnHeart(heartsLayer, e.clientX - rect.left, e.clientY - rect.top);
    lastSpawn = now;
  });
}
