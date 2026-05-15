import { audio } from '../audio.js';
import { parseChat } from '../utils/chat-parser.js';
import { ASSETS } from '../paths.js';

export const FALLBACK_CHAT = `николь: у нас с тобой год скоро
Стёпа: праздники?
Стёпа: восьмое марта тоже отмечаем, я тебе подарю что-нибудь
николь: и я
Стёпа: я не девочка
Стёпа: а ты моя девочка
Стёпа: моя любимая
николь: а ты у меня любимый, с годовщиной! нам два года`;

let playing = false;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function loadChat() {
  try {
    const res = await fetch(ASSETS.chat);
    if (res.ok) return await res.text();
  } catch {
    /* file:// or missing */
  }
  return FALLBACK_CHAT;
}

async function typeMessage(lineEl, prefixEl, text) {
  await audio.loop('keyboard');
  const cursor = document.createElement('span');
  cursor.className = 'msg-cursor';
  lineEl.appendChild(cursor);

  for (const char of text) {
    cursor.before(document.createTextNode(char));
    await delay(randomBetween(45, 70));
  }

  audio.stopLoop();
  cursor.remove();
  await audio.play('message');
}

export async function startMessages(logEl) {
  if (playing) return;
  playing = true;
  logEl.innerHTML = '';

  const raw = await loadChat();
  const messages = parseChat(raw);

  for (const msg of messages) {
    if (Math.random() < 0.25) {
      await delay(randomBetween(200, 600));
    }

    const line = document.createElement('div');
    line.className = 'msg-line';
    if (Math.random() < 0.15) line.classList.add('glitch-delay');

    const prefix = document.createElement('span');
    prefix.className = `msg-prefix ${msg.speaker === 'Стёпа' || msg.speaker === 'stepa' ? 'stepa' : ''}`;
    prefix.textContent = `${msg.speaker}: `;
    line.appendChild(prefix);
    logEl.appendChild(line);

    await delay(300);
    line.style.opacity = '1';

    await typeMessage(line, prefix, msg.text);
    logEl.scrollTop = logEl.scrollHeight;

    await delay(randomBetween(800, 1500));
  }

  playing = false;
}

export function resetMessages() {
  playing = false;
}
