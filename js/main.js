import { audio, setupAudioUnlock } from './audio.js';
import { initDesktop } from './desktop.js';
import { runBootScan } from './boot-scan.js';
import { initWallHearts } from './wall-hearts.js';

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function runBoot() {
  const bootOverlay = document.getElementById('boot-overlay');
  const desktop = document.getElementById('desktop');

  audio.preload();
  setupAudioUnlock();

  await runBootScan();

  await delay(300);
  await audio.play('startup');

  await delay(4000);

  bootOverlay?.classList.add('fade-out');
  desktop?.classList.remove('hidden');
  desktop?.classList.add('visible');

  await delay(2000);
  bootOverlay?.remove();
}

initDesktop();
initWallHearts();
runBoot();
