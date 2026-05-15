export function parseChat(text) {
  const lines = text.split(/\r?\n/);
  const messages = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const match = trimmed.match(/^(николь|Стёпа|me|stepa):\s*(.+)$/);
    if (match) {
      messages.push({
        speaker: match[1],
        text: match[2].trim(),
      });
    }
  }

  return messages;
}
