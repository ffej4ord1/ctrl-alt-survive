// ── TEXT-TO-SPEECH NARRATION SYSTEM ──────────────────────────────────────
// Uses browser's built-in SpeechSynthesis API — no cost, no installation
// Works in Chrome, Firefox, Edge, Safari

let narrationEnabled = false;
let currentText      = '';
let currentType      = 'narrator'; // 'narrator' | 'alert'
let onSpeakCallback  = null; // fires when speech starts: (text, type) => void

try {
  narrationEnabled = localStorage.getItem('ctrl_alt_narration') === 'true';
} catch {}

export function isNarrationEnabled()  { return narrationEnabled; }
export function getCurrentText()      { return currentText; }
export function getCurrentType()      { return currentType; }

export function onSpeak(cb) {
  onSpeakCallback = cb;
}

export function toggleNarration() {
  narrationEnabled = !narrationEnabled;
  try { localStorage.setItem('ctrl_alt_narration', String(narrationEnabled)); } catch {}
  if (!narrationEnabled) stopNarration();
  return narrationEnabled;
}

export function stopNarration() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  currentText = '';
}

export function speak(text, options = {}, type = 'narrator') {
  if (!narrationEnabled) return;
  if (!window.speechSynthesis) return;
  if (!text) return;

  window.speechSynthesis.cancel();

  const clean = text
    .replace(/[◈◉◆◇◻◌◎◐◑⬡○●]/g, '')
    .replace(/\/\//g, ' ')
    .trim();

  const utterance   = new SpeechSynthesisUtterance(clean);
  utterance.rate    = options.rate   || 0.92;
  utterance.pitch   = options.pitch  || 0.95;
  utterance.volume  = options.volume || 0.9;

  // Pick best available voice
  const voices    = window.speechSynthesis.getVoices();
  const preferred = voices.find(v =>
    v.name.includes('Samantha') ||
    v.name.includes('Karen')    ||
    v.name.includes('Daniel')   ||
    v.name.includes('Google US English') ||
    v.name.includes('Microsoft Aria')    ||
    (v.lang === 'en-US' && v.localService)
  );
  if (preferred) utterance.voice = preferred;

  currentText = text;
  currentType = type;

  // Notify listeners that speech is starting
  if (onSpeakCallback) onSpeakCallback(text, type);

  window.speechSynthesis.speak(utterance);
}

export function speakNarration(parsed) {
  if (!narrationEnabled || !parsed) return;
  const text = parsed.narrative || '';
  if (text) speak(text, { rate: 0.92, pitch: 0.95 }, 'narrator');
}

export function speakAlert(headline) {
  if (!narrationEnabled) return;
  speak(`Breaking news. ${headline}`, { rate: 0.88, pitch: 0.9 }, 'alert');
}

export function speakSituation(text) {
  if (!narrationEnabled) return;
  speak(text, { rate: 0.95, pitch: 1.0 }, 'narrator');
}
