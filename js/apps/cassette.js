import { audio } from '../audio.js';

let playing = false;
let playBtnRef = null;

export function initCassette(playBtn, reelLeft, reelRight) {
  playBtnRef = playBtn;
  playBtn.addEventListener('click', async () => {
    if (playing) return;
    playing = true;
    playBtn.disabled = true;

    await audio.play('cassette_click');
    await delay(400);

    reelLeft.classList.add('spinning');
    reelRight.classList.add('spinning');
    document.body.classList.add('playing');

    await audio.playMusic('our_song');
  });
}

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export function stopCassette(reelLeft, reelRight) {
  playing = false;
  if (playBtnRef) playBtnRef.disabled = false;
  reelLeft?.classList.remove('spinning');
  reelRight?.classList.remove('spinning');
  document.body.classList.remove('playing');
  audio.stopMusic('our_song');
}
