import {
  registerWindow,
  openWindow,
  isOpen,
  focusWindow,
  closeWindow,
} from './window-manager.js';
import { startMessages, resetMessages } from './apps/messages.js';
import { initGallery, startGallery, stopGallery } from './apps/gallery.js';
import { initCassette, stopCassette } from './apps/cassette.js';
import { runShutdown } from './apps/shutdown.js';

let shuttingDown = false;

export function initDesktop() {
  const messagesWin = document.getElementById('win-messages');
  const galleryWin = document.getElementById('win-gallery');
  const cassetteWin = document.getElementById('win-cassette');

  registerWindow('messages', messagesWin);
  registerWindow('gallery', galleryWin);
  registerWindow('cassette', cassetteWin);

  const messagesLog = document.getElementById('messages-log');
  const gallerySlides = document.getElementById('gallery-slides');
  const galleryCaption = document.getElementById('gallery-caption');
  const playBtn = document.getElementById('cassette-play');
  const reelLeft = document.getElementById('reel-left');
  const reelRight = document.getElementById('reel-right');

  initGallery(gallerySlides, galleryCaption);
  initCassette(playBtn, reelLeft, reelRight);

  document.querySelectorAll('.desktop-icon').forEach((icon) => {
    icon.addEventListener('click', () => {
      if (shuttingDown) return;
      const app = icon.dataset.app;

      if (app === 'shutdown') {
        shuttingDown = true;
        runShutdown();
        return;
      }

      if (isOpen(app)) {
        focusWindow(app);
        return;
      }

      openWindow(app);

      if (app === 'messages') {
        resetMessages();
        startMessages(messagesLog);
      } else if (app === 'gallery') {
        startGallery(gallerySlides, galleryCaption);
      }
    });
  });

  document.querySelectorAll('.window-close').forEach((btn) => {
    btn.addEventListener('click', () => {
      const win = btn.closest('.retro-window');
      const app = win?.dataset.app;
      if (app === 'gallery') stopGallery();
      if (app === 'cassette') stopCassette(reelLeft, reelRight);
    });
  });
}
