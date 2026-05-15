const ROOT = new URL('../', import.meta.url);

export function asset(path) {
  return new URL(path, ROOT).href;
}

export const ASSETS = {
  sounds: {
    startup: asset('sounds/startup.mp3'),
    keyboard: asset('sounds/keyboard.mp3'),
    message: asset('sounds/message.mp3'),
    cassette_click: asset('sounds/cassette_click.mp3'),
    shutdown: asset('sounds/shutdown.mp3'),
  },
  music: {
    our_song: asset('music/our_song.mp3'),
  },
  chat: asset('chat/chat_fragments.txt'),
  wallpaper: asset('wallpaper/desktop_wallpaper.svg'),
  screenshots: [
    asset('screenshots/screenshot_01.webp'),
    asset('screenshots/screenshot_02.webp'),
    asset('screenshots/screenshot_03.webp'),
    asset('screenshots/screenshot_04.webp'),
  ],
};
