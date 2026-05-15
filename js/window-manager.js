const windows = new Map();
let zIndex = 10;

export function registerWindow(appId, element) {
  windows.set(appId, element);
  const titlebar = element.querySelector('.window-titlebar');
  const closeBtn = element.querySelector('.window-close');

  closeBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    closeWindow(appId);
  });

  titlebar?.addEventListener('mousedown', (e) => {
    if (e.target.closest('.window-close')) return;
    focusWindow(appId);
    startDrag(e, element);
  });

  element.addEventListener('mousedown', () => focusWindow(appId));
}

export function openWindow(appId) {
  const win = windows.get(appId);
  if (!win) return false;

  win.classList.remove('hidden');
  focusWindow(appId);
  return true;
}

export function closeWindow(appId) {
  const win = windows.get(appId);
  if (!win) return;
  win.classList.add('hidden');
  win.classList.remove('focused');
}

export function closeAllWindows() {
  for (const appId of windows.keys()) {
    closeWindow(appId);
  }
}

export function isOpen(appId) {
  const win = windows.get(appId);
  return win && !win.classList.contains('hidden');
}

export function focusWindow(appId) {
  for (const [id, win] of windows) {
    win.classList.toggle('focused', id === appId);
    if (id === appId) {
      zIndex += 1;
      win.style.zIndex = String(zIndex);
    }
  }
}

function startDrag(e, element) {
  const rect = element.getBoundingClientRect();
  const offsetX = e.clientX - rect.left;
  const offsetY = e.clientY - rect.top;

  const onMove = (ev) => {
    const parent = element.offsetParent || document.body;
    const bounds = parent.getBoundingClientRect();
    let left = ev.clientX - bounds.left - offsetX;
    let top = ev.clientY - bounds.top - offsetY;
    left = Math.max(0, Math.min(left, bounds.width - element.offsetWidth));
    top = Math.max(0, Math.min(top, bounds.height - element.offsetHeight));
    element.style.left = `${left}px`;
    element.style.top = `${top}px`;
  };

  const onUp = () => {
    document.removeEventListener('mousemove', onMove);
    document.removeEventListener('mouseup', onUp);
  };

  document.addEventListener('mousemove', onMove);
  document.addEventListener('mouseup', onUp);
}
