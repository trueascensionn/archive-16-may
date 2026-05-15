import { audio } from '../audio.js';
import { closeAllWindows } from '../window-manager.js';
import { stopGallery } from './gallery.js';
import { stopCassette } from './cassette.js';
import { runShutdownTimeSequence } from '../shutdown-time.js';

export async function runShutdown() {
  closeAllWindows();
  document.body.classList.add('shutting-down');

  const reelLeft = document.getElementById('reel-left');
  const reelRight = document.getElementById('reel-right');
  stopGallery();
  stopCassette(reelLeft, reelRight);

  await runShutdownTimeSequence();

  await audio.play('shutdown');

  const crtScreen = document.getElementById('crt-screen');
  const crtMonitor = document.getElementById('crt-monitor');
  const desktop = document.getElementById('desktop');

  desktop?.classList.remove('visible');
  crtScreen?.classList.add('crt-collapse');

  await delay(2800);

  if (crtMonitor) crtMonitor.style.opacity = '0';

  await delay(500);

  const finalOverlay = document.getElementById('final-overlay');
  if (finalOverlay) {
    finalOverlay.hidden = false;
    finalOverlay.classList.add('visible');
    document.body.classList.add('final-state');
  }
}

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
