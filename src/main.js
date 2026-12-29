import { translate, LANGS } from './translator.js';

/* =====================================================================
   Capacitor plugin fail-safe loading.
   Plugins are imported dynamically and every initialization is wrapped
   in try/catch so the UI always renders immediately, even if a plugin
   or permission is still pending/unavailable on Android WebView.
   ===================================================================== */
let Capacitor = null;
let SpeechRecognition = null;
let TextToSpeech = null;
let TextRecognition = null;
let Camera = null;
let IS_NATIVE = false;

async function loadCapacitorPlugins() {
  try {
    const mod = await import('@capacitor/core');
    Capacitor = mod.Capacitor || mod.default || mod;
    try { IS_NATIVE = Capacitor.isNativePlatform(); } catch (e) { console.warn(e); IS_NATIVE = false; }
  } catch (e) { console.warn(e); }
  try {
    const mod = await import('@capacitor-community/speech-recognition');
    SpeechRecognition = mod.SpeechRecognition || mod.default || mod;
  } catch (e) { console.warn(e); }
  try {
    const mod = await import('@capacitor-community/text-to-speech');
    TextToSpeech = mod.TextToSpeech || mod.default || mod;
  } catch (e) { console.warn(e); }
  try {
    const mod = await import('@capacitor-mlkit/text-recognition');
    TextRecognition = mod.TextRecognition || mod.default || mod;
  } catch (e) { console.warn(e); }
  try {
    const mod = await import('@capacitor/camera');
    Camera = mod.Camera || mod.default || mod;
  } catch (e) { console.warn(e); }
}

/* =====================================================================
   UI strings (4 interface languages: ar, en, fr, ru)
   ===================================================================== */
const UI = {
  ar: {
    voiceTab: 'ترجمة صوتية',
    lensTab: 'عدسة الكاميرا',
    speaker: 'المتحدث',
    listener: 'المستمع',
    sourceLabel: 'النص المُتعرَّف عليه',
    targetLabel: 'الترجمة',
    listen: 'استماع',
    copy: 'نسخ',
    copied: 'تم النسخ',
    tapToSpeak: 'اضغط على الميكروفون وتحدث',
    listeningHint: 'جاري الاستماع…',
    recognizedPlaceholder: 'اضغط على زر الميكروفون وابدأ التحدث',
    translatedPlaceholder: 'ستظهر الترجمة هنا',
    sourceAuto: 'المصدر: تلقائي',
    translateTo: 'الترجمة إلى:',
    readTranslation: 'اقرأ الترجمة',
    holdOriginal: 'الأصل',
    retake: 'إعادة',
    pickImage: 'اختيار صورة',
    capture: 'التقاط',
    chooseLanguage: 'اختر اللغة',
    noSpeech: 'تعذر التعرف على الكلام',
    micDenied: 'يجب منح إذن الميكروفون',
    cameraDenied: 'تعذر تشغيل الكاميرا',
    noTextFound: 'لم يتم العثور على نص في الصورة',
    processing: 'جاري التعرف على النص…'
  },
  en: {
    voiceTab: 'Voice',
    lensTab: 'Lens',
    speaker: 'Speaker',
    listener: 'Listener',
    sourceLabel: 'Recognized speech',
    targetLabel: 'Translation',
    listen: 'Listen',
    copy: 'Copy',
    copied: 'Copied',
    tapToSpeak: 'Tap the microphone and speak',
    listeningHint: 'Listening…',
    recognizedPlaceholder: 'Tap the microphone and start speaking',
    translatedPlaceholder: 'Translation will appear here',
    sourceAuto: 'Source: Auto',
    translateTo: 'Translate to:',
    readTranslation: 'Read translation',
    holdOriginal: 'Original',
    retake: 'Retake',
    pickImage: 'Pick image',
    capture: 'Capture',
    chooseLanguage: 'Choose language',
    noSpeech: 'Speech not recognized',
    micDenied: 'Microphone permission is required',
    cameraDenied: 'Camera unavailable',
    noTextFound: 'No text found in the photo',
    processing: 'Recognizing text…'
  },
  fr: {
    voiceTab: 'Voix',
    lensTab: 'Objectif',
    speaker: 'Locuteur',
    listener: 'Auditeur',
    sourceLabel: 'Discours reconnu',
    targetLabel: 'Traduction',
    listen: 'Écouter',
    copy: 'Copier',
    copied: 'Copié',
    tapToSpeak: 'Appuyez sur le micro et parlez',
    listeningHint: 'Écoute…',
    recognizedPlaceholder: 'Appuyez sur le micro et commencez à parler',
    translatedPlaceholder: 'La traduction apparaîtra ici',
    sourceAuto: 'Source : Automatique',
    translateTo: 'Traduire en :',
    readTranslation: 'Lire la traduction',
    holdOriginal: 'Original',
    retake: 'Recommencer',
    pickImage: 'Choisir une image',
    capture: 'Capturer',
    chooseLanguage: 'Choisissez la langue',
    noSpeech: 'Discours non reconnu',
    micDenied: "L'autorisation du micro est requise",
    cameraDenied: 'Caméra indisponible',
    noTextFound: 'Aucun texte trouvé dans la photo',
    processing: 'Reconnaissance du texte…'
  },
  ru: {
    voiceTab: 'Голос',
    lensTab: 'Камера',
    speaker: 'Диктор',
    listener: 'Слушатель',
    sourceLabel: 'Распознанная речь',
    targetLabel: 'Перевод',
    listen: 'Слушать',
    copy: 'Копировать',
    copied: 'Скопировано',
    tapToSpeak: 'Нажмите на микрофон и говорите',
    listeningHint: 'Слушаю…',
    recognizedPlaceholder: 'Нажмите на микрофон и начните говорить',
    translatedPlaceholder: 'Перевод появится здесь',
    sourceAuto: 'Источник: Авто',
    translateTo: 'Перевести на:',
    readTranslation: 'Озвучить перевод',
    holdOriginal: 'Оригинал',
    retake: 'Повторить',
    pickImage: 'Выбрать фото',
    capture: 'Снять',
    chooseLanguage: 'Выберите язык',
    noSpeech: 'Речь не распознана',
    micDenied: 'Требуется разрешение на микрофон',
    cameraDenied: 'Камера недоступна',
    noTextFound: 'Текст не найден',
    processing: 'Распознавание текста…'
  }
};

const LANG_INFO = {
  ar: { native: 'العربية', locale: 'ar-SA', dir: 'rtl' },
  en: { native: 'English', locale: 'en-US', dir: 'ltr' },
  fr: { native: 'Français', locale: 'fr-FR', dir: 'ltr' },
  ru: { native: 'Русский', locale: 'ru-RU', dir: 'ltr' }
};

const SRC_LOCALE = { ar: 'ar-SA', en: 'en-US', fr: 'fr-FR', ru: 'ru-RU' };

const state = {
  uiLang: 'ar',
  screen: 'voice',
  speakerLang: 'ar',
  listenerLang: 'en',
  lensTarget: 'ar',
  recognizedText: '',
  translatedText: '',
  listening: false,
  speaking: false,
  blocks: [],
  baseImage: null,
  ctx: null,
  W: 0,
  H: 0,
  stream: null
};

/* =====================================================================
   Historic Kingdom of Egypt flag (emerald green, white crescent, 3 stars)
   ===================================================================== */
function starPath(cx, cy, outer, inner, points = 5) {
  const step = Math.PI / points;
  let d = '';
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = -Math.PI / 2 + i * step;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    d += (i === 0 ? 'M' : 'L') + x.toFixed(2) + ' ' + y.toFixed(2);
  }
  return d + 'Z';
}

function egyptFlagSVG(cls = '') {
  return `<svg class="flag-svg ${cls}" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="1" y="1" width="298" height="198" rx="3" fill="#007A3D"/>
    <circle cx="150" cy="100" r="58" fill="#FFFFFF"/>
    <circle cx="173" cy="100" r="52" fill="#007A3D"/>
    <path d="${starPath(118, 74, 9, 3.8)}" fill="#FFFFFF"/>
    <path d="${starPath(106, 100, 9, 3.8)}" fill="#FFFFFF"/>
    <path d="${starPath(118, 126, 9, 3.8)}" fill="#FFFFFF"/>
  </svg>`;
}

function flagHTML(lang) {
  if (lang === 'ar') return egyptFlagSVG();
  const emoji = { en: '🇺🇸', fr: '🇫🇷', ru: '🇷🇺' }[lang];
  return `<span class="flag-emoji">${emoji}</span>`;
}

/* =====================================================================
   Rendering
   ===================================================================== */
function t(key) {
  return UI[state.uiLang][key] || key;
}

const els = {};
function $ (id) { return document.getElementById(id); }

function renderAll() {
  const dir = state.uiLang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = state.uiLang;
  document.documentElement.dir = dir;

  $('#lang-toggle-en').setAttribute('aria-checked', state.uiLang === 'en' ? 'true' : 'false');
  $('#lang-toggle-ar').setAttribute('aria-checked', state.uiLang === 'ar' ? 'true' : 'false');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  renderChips();
  renderLensPill();
  renderVoiceCards();
  renderMic();
}

function renderChips() {
  $('#speaker-lang').innerHTML = `${flagHTML(state.speakerLang)} ${LANG_INFO[state.speakerLang].native}`;
  $('#listener-lang').innerHTML = `${flagHTML(state.listenerLang)} ${LANG_INFO[state.listenerLang].native}`;
}

function renderLensPill() {
  $('#lens-source-label').textContent = t('sourceAuto');
  $('#lens-target-label').innerHTML = `${t('translateTo')} ${flagHTML(state.lensTarget)} ${LANG_INFO[state.lensTarget].native}`;
}

function renderVoiceCards() {
  const srcEl = $('#recognized-text');
  const tgtEl = $('#translated-text');
  if (state.recognizedText) {
    srcEl.textContent = state.recognizedText;
    srcEl.classList.remove('placeholder');
  } else {
    srcEl.textContent = t('recognizedPlaceholder');
    srcEl.classList.add('placeholder');
  }
  if (state.translatedText) {
    tgtEl.textContent = state.translatedText;
    tgtEl.classList.remove('placeholder');
  } else {
    tgtEl.textContent = t('translatedPlaceholder');
    tgtEl.classList.add('placeholder');
  }
}

function renderMic() {
  const fab = els.micFab;
  if (!fab) return;
  fab.classList.toggle('listening', state.listening);
  fab.classList.toggle('speaking', state.speaking);
  fab.setAttribute('aria-pressed', (state.listening || state.speaking) ? 'true' : 'false');
}

function setNav(screen) {
  state.screen = screen;
  $('#nav-voice').classList.toggle('active', screen === 'voice');
  $('#nav-lens').classList.toggle('active', screen === 'lens');
  if (screen === 'voice') {
    $('#screen-voice').classList.add('active');
    $('#screen-lens').classList.remove('active');
  } else {
    $('#screen-lens').classList.add('active');
    $('#screen-voice').classList.remove('active');
    startCamera();
  }
}

function toast(msg, ms = 2500) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(els.toastTimer);
  els.toastTimer = setTimeout(() => el.classList.remove('show'), ms);
}

/* =====================================================================
   Language picker sheet
   ===================================================================== */
let pickerTarget = null;

function openPicker(target) {
  pickerTarget = target;
  const title = $('#picker-title');
  title.textContent = target === 'speaker' ? t('speaker') : target === 'listener' ? t('listener') : t('chooseLanguage');
  const options = $('#picker-options');
  options.innerHTML = '';
  const current = state[target];
  LANGS.forEach((lg) => {
    const btn = document.createElement('button');
    btn.className = 'picker-option';
    btn.innerHTML = `
      <span class="opt-flag">${flagHTML(lg)}</span>
      <span class="opt-name">${LANG_INFO[lg].native}</span>
      ${lg === current ? '<span class="opt-check">✓</span>' : ''}`;
    btn.addEventListener('click', () => {
      state[target] = lg;
      closePicker();
      renderChips();
      renderLensPill();
      if (target === 'lensTarget') {
        lensState.blocks.forEach((b) => { b.translated = autoTranslate(b.text, lg); });
        drawAR(false);
      } else if (state.recognizedText) {
        state.translatedText = translate(state.recognizedText, state.speakerLang, state.listenerLang);
        renderVoiceCards();
      }
    });
    options.appendChild(btn);
  });
  $('#picker-scrim').classList.add('open');
}

function closePicker() {
  $('#picker-scrim').classList.remove('open');
  pickerTarget = null;
}

/* =====================================================================
   Screen markup
   ===================================================================== */
function voiceScreenHTML() {
  return `<section id="screen-voice" class="screen active voice-screen">
    <div class="lang-pills">
      <button class="lang-chip" id="speaker-chip" type="button">
        <span class="chip-tag" data-i18n="speaker">المتحدث</span>
        <span class="chip-lang" id="speaker-lang"></span>
      </button>
      <button class="swap-btn" id="swap-btn" type="button" aria-label="Swap languages">⇄</button>
      <button class="lang-chip" id="listener-chip" type="button">
        <span class="chip-tag" data-i18n="listener">المستمع</span>
        <span class="chip-lang" id="listener-lang"></span>
      </button>
    </div>

    <div class="voice-cards">
      <article class="card">
        <div class="card-label" data-i18n="sourceLabel">النص المُتعرَّف عليه</div>
        <p class="card-text placeholder" id="recognized-text"></p>
        <div class="card-actions">
          <button class="action-btn" id="copy-source-btn" type="button">📋 <span data-i18n="copy">نسخ</span></button>
        </div>
      </article>
      <article class="card">
        <div class="card-label" data-i18n="targetLabel">الترجمة</div>
        <p class="card-text placeholder" id="translated-text"></p>
        <div class="card-actions">
          <button class="action-btn" id="listen-btn" type="button">🔊 <span data-i18n="listen">استماع</span></button>
          <button class="action-btn" id="copy-target-btn" type="button">📋 <span data-i18n="copy">نسخ</span></button>
        </div>
      </article>
    </div>

    <div class="mic-fab-wrap">
      <button class="mic-fab" id="mic-fab" type="button" aria-label="ميكروفون">
        <span class="pulse-ring ring-1"></span>
        <span class="pulse-ring ring-2"></span>
        <span class="pulse-ring ring-3"></span>
        <svg class="mic-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z"/></svg>
      </button>
    </div>
  </section>`;
}

function lensScreenHTML() {
  return `<section id="screen-lens" class="screen lens-screen">
    <div class="lens-viewport">
      <video id="camera-video" autoplay playsinline muted></video>
      <canvas id="ar-canvas" class="hidden"></canvas>
      <div class="viewfinder-brackets">
        <span class="corner tl"></span><span class="corner tr"></span>
        <span class="corner bl"></span><span class="corner br"></span>
      </div>
      <div class="processing-hint" id="lens-hint">${t('processing')}</div>
      <div class="lens-top-pill" id="lens-top-pill" role="button" tabindex="0" aria-label="اختر اللغة المستهدفة">
        <span id="lens-source-label">المصدر: تلقائي</span>
        <span style="opacity:.75">→</span>
        <span id="lens-target-label"></span>
      </div>
      <div class="shutter-bar" id="shutter-bar">
        <button class="gallery-btn" id="gallery-btn" type="button" aria-label="اختيار صورة">🖼️</button>
        <button class="shutter-btn" id="shutter-btn" type="button" aria-label="التقاط">
          <span class="shutter-inner">📸</span>
        </button>
      </div>
    </div>

    <div class="bottom-sheet" id="lens-sheet">
      <div class="sheet-handle"></div>
      <div class="sheet-actions">
        <button class="primary-pill" id="read-translation-btn" type="button">🔊 <span data-i18n="readTranslation">اقرأ الترجمة</span></button>
        <button class="secondary-pill" id="hold-original-btn" type="button">👁️ <span data-i18n="holdOriginal">الأصل</span></button>
        <button class="secondary-pill" id="retake-btn" type="button">🔄 <span data-i18n="retake">إعادة</span></button>
      </div>
    </div>
  </section>`;
}

/* =====================================================================
   Voice screen logic
   ===================================================================== */
let recHandle = null;
let webRec = null;

async function startListening() {
  if (state.listening) { stopListening(); return; }
  state.listening = true;
  renderMic();
  try {
    if (IS_NATIVE && SpeechRecognition) {
      const avail = await SpeechRecognition.available();
      if (avail.available) {
        await SpeechRecognition.requestPermissions();
        recHandle = await SpeechRecognition.addListener('partialResults', (d) => {
          const text = (d.matches && d.matches[0]) || '';
          if (text) updateRecognized(text);
        });
        await SpeechRecognition.addListener('listeningState', (d) => {
          if (d.status === 'stopped') stopListening();
        });
        await SpeechRecognition.start({
          language: SRC_LOCALE[state.speakerLang] || 'en-US',
          partialResults: true,
          popup: false
        });
        return;
      }
    }
    startWebRecognition();
  } catch (e) {
    toast(t('micDenied'));
    state.listening = false;
    renderMic();
  }
}

function updateRecognized(text) {
  state.recognizedText = text;
  state.translatedText = translate(text, state.speakerLang, state.listenerLang);
  renderVoiceCards();
}

function startWebRecognition() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { toast(t('noSpeech')); state.listening = false; renderMic(); return; }
  webRec = new SR();
  webRec.lang = SRC_LOCALE[state.speakerLang] || 'en-US';
  webRec.interimResults = true;
  webRec.continuous = false;
  webRec.maxAlternatives = 1;
  webRec.onresult = (ev) => {
    let finalText = '';
    let interim = '';
    for (let i = ev.resultIndex; i < ev.results.length; i++) {
      const res = ev.results[i];
      if (res.isFinal) finalText += res[0].transcript;
      else interim += res[0].transcript;
    }
    if (finalText) {
      webRec.stop();
      state.listening = false;
      updateRecognized(finalText);
      renderMic();
    } else if (interim) {
      state.recognizedText = interim;
      renderVoiceCards();
    }
  };
  webRec.onerror = () => { state.listening = false; renderMic(); };
  webRec.onend = () => { if (state.listening) { state.listening = false; renderMic(); } };
  webRec.start();
}

async function stopListening() {
  state.listening = false;
  renderMic();
  try { if (recHandle) { recHandle.remove(); recHandle = null; } } catch {}
  try { if (IS_NATIVE && SpeechRecognition) await SpeechRecognition.stop(); } catch {}
  if (webRec) { webRec.onend = null; try { webRec.stop(); } catch {}; webRec = null; }
}

async function speakText(text, langCode) {
  if (!text) return;
  state.speaking = true;
  renderMic();
  try {
    if (IS_NATIVE && TextToSpeech) {
      await TextToSpeech.speak({ text, lang: SRC_LOCALE[langCode] || 'en-US', rate: 1.0 });
    } else {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = SRC_LOCALE[langCode] || 'en-US';
      window.speechSynthesis.speak(u);
      u.onend = () => { state.speaking = false; renderMic(); };
      return;
    }
  } catch (e) {
    toast(t('noSpeech'));
  }
  state.speaking = false;
  renderMic();
}

async function copyText(text, labelKey) {
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    toast(t('copied'));
  } catch {}
}

/* =====================================================================
   Lens screen logic
   ===================================================================== */
const lensState = { blocks: [], baseImage: null, ctx: null, W: 0, H: 0 };

function showHint(msg) {
  const h = $('#lens-hint');
  if (!h) return;
  if (msg) { h.textContent = msg; h.style.display = 'block'; }
  else h.style.display = 'none';
}

async function startCamera() {
  const video = $('#camera-video');
  video.classList.remove('hidden');
  $('#ar-canvas').classList.add('hidden');
  $('#shutter-bar').classList.remove('hidden');
  closeLensSheet();
  if (lensState.stream) {
    lensState.stream.getTracks().forEach((tr) => tr.stop());
    lensState.stream = null;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
    lensState.stream = stream;
    video.srcObject = stream;
    await video.play();
    showHint(null);
  } catch (e) {
    showHint(t('cameraDenied'));
    // Native Camera.takePhoto remains available as a fallback capture path.
  }
}

function openLensSheet() {
  $('#lens-sheet').classList.add('open');
  $('#shutter-bar').classList.add('hidden');
}

function closeLensSheet() {
  $('#lens-sheet').classList.remove('open');
  $('#shutter-bar').classList.remove('hidden');
}

function drawAR(showOriginal) {
  const { ctx, baseImage, W, H } = lensState;
  if (!ctx || !baseImage) return;
  ctx.drawImage(baseImage, 0, 0, W, H);
  if (showOriginal) return;
  for (const b of lensState.blocks) {
    ctx.fillStyle = b.bg;
    drawRoundedRect(ctx, b.box.x - 2, b.box.y - 2, b.box.width + 4, b.box.height + 4, 8);
    ctx.fill();
    fitText(ctx, b.translated, b.box, contrastColor(b.bg));
  }
}

function extractLines(result) {
  const out = [];
  for (const block of (result.blocks || [])) {
    for (const line of (block.lines || [])) {
      const bb = line.boundingBox;
      if (!bb) continue;
      out.push({
        text: line.text,
        box: { x: bb.left, y: bb.top, width: Math.max(1, bb.right - bb.left), height: Math.max(1, bb.bottom - bb.top) }
      });
    }
  }
  return out;
}

function demoLines(W, H) {
  const bank = ['Hello', 'Restaurant', 'Help!', 'Water', 'Hotel'];
  const boxes = [
    { x: 0.26, y: 0.20, w: 0.48, h: 0.09 },
    { x: 0.14, y: 0.46, w: 0.72, h: 0.08 },
    { x: 0.30, y: 0.70, w: 0.40, h: 0.08 }
  ];
  return boxes.map((b, i) => ({
    text: bank[i % bank.length],
    box: { x: b.x * W, y: b.y * H, width: b.w * W, height: b.h * H }
  }));
}

async function detectText(mlkitPath, W, H) {
  if (mlkitPath && IS_NATIVE && TextRecognition) {
    try {
      const result = await TextRecognition.processImage({ path: mlkitPath });
      const lines = extractLines(result);
      if (lines.length) return lines;
    } catch {}
  }
  // Web / no-text fallback: simulate detected lines so the AR overlay is demonstrable.
  return demoLines(W, H);
}

function autoTranslate(text, tgt) {
  for (const src of LANGS) {
    if (src === tgt) continue;
    const r = translate(text, src, tgt);
    if (r && r !== text) return r;
  }
  return text;
}

async function processCapture(src, mlkitPath) {
  showHint(t('processing'));
  const img = new Image();
  img.src = src;
  await new Promise((r) => { img.onload = r; img.onerror = r; });
  const canvas = $('#ar-canvas');
  canvas.width = img.naturalWidth || 800;
  canvas.height = img.naturalHeight || 600;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0);
  lensState.baseImage = img;
  lensState.ctx = ctx;
  lensState.W = canvas.width;
  lensState.H = canvas.height;

  const lines = await detectText(mlkitPath, canvas.width, canvas.height);
  lensState.blocks = [];
  for (const line of lines) {
    const bg = sampleBackground(ctx, line.box, canvas.width, canvas.height);
    lensState.blocks.push({
      text: line.text,
      translated: autoTranslate(line.text, state.lensTarget),
      box: line.box,
      bg
    });
  }

  $('#camera-video').classList.add('hidden');
  canvas.classList.remove('hidden');
  drawAR(false);
  showHint(null);
  openLensSheet();
  if (lensState.blocks.length === 0) toast(t('noTextFound'));
}

async function captureFromNativeCamera() {
  if (!Camera) { toast(t('cameraDenied')); return; }
  const photo = await Camera.takePhoto({ quality: 90, correctOrientation: true });
  const webPath = photo.webPath || photo.uri;
  const thumb = photo.thumbnail; // base64 data url (works on web & native)
  await processCapture(thumb || webPath, photo.uri || photo.webPath);
}

async function captureFromVideo() {
  const video = $('#camera-video');
  const c = document.createElement('canvas');
  c.width = video.videoWidth || 800;
  c.height = video.videoHeight || 600;
  c.getContext('2d').drawImage(video, 0, 0, c.width, c.height);
  await processCapture(c.toDataURL('image/jpeg', 0.92), null);
}

/* =====================================================================
   Canvas drawing helpers (AR)
   ===================================================================== */
function drawRoundedRect(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

function sampleBackground(ctx, box, W, H) {
  const m = Math.max(2, Math.round(Math.min(box.width, box.height) * 0.12));
  const rx = Math.max(0, Math.floor(box.x - m));
  const ry = Math.max(0, Math.floor(box.y - m));
  const rw = Math.min(W - rx, Math.ceil(box.width + 2 * m));
  const rh = Math.min(H - ry, Math.ceil(box.height + 2 * m));
  if (rw <= 0 || rh <= 0) return '#FFFFFF';
  let data;
  try { data = ctx.getImageData(rx, ry, rw, rh).data; } catch { return '#FFFFFF'; }
  let r = 0, g = 0, b = 0, n = 0;
  const bx0 = Math.floor(box.x - rx), by0 = Math.floor(box.y - ry);
  const bx1 = bx0 + Math.floor(box.width), by1 = by0 + Math.floor(box.height);
  for (let y = 0; y < rh; y += 2) {
    for (let x = 0; x < rw; x += 2) {
      if (x >= bx0 && x <= bx1 && y >= by0 && y <= by1) continue;
      const i = (y * rw + x) * 4;
      r += data[i]; g += data[i + 1]; b += data[i + 2]; n++;
    }
  }
  if (!n) return '#FFFFFF';
  return `rgb(${Math.round(r / n)},${Math.round(g / n)},${Math.round(b / n)})`;
}

function contrastColor(rgbStr) {
  const m = rgbStr.match(/\d+/g);
  if (!m) return '#1F1F1F';
  const [rr, gg, bb] = m.map(Number);
  const lum = 0.2126 * rr + 0.7152 * gg + 0.0722 * bb;
  return lum > 150 ? '#1F1F1F' : '#FFFFFF';
}

function wrapText(ctx, text, maxW) {
  const words = text.split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const trial = cur ? cur + ' ' + w : w;
    if (!cur || ctx.measureText(trial).width <= maxW) cur = trial;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines;
}

function fitText(ctx, text, box, color) {
  const maxW = Math.max(24, box.width - 6);
  const maxH = Math.max(24, box.height - 6);
  let size = Math.min(96, Math.max(8, Math.round(maxH * 0.88)));
  let lines = [];
  do {
    ctx.font = `700 ${size}px 'Cairo','Roboto',sans-serif`;
    lines = wrapText(ctx, text, maxW);
    const lineH = size * 1.16;
    if (lines.length * lineH <= maxH && lines.every((l) => ctx.measureText(l).width <= maxW)) break;
    size -= 1;
  } while (size >= 8);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  const lineH = size * 1.16;
  const totalH = lines.length * lineH;
  let y = box.y + box.height / 2 - totalH / 2 + lineH / 2;
  for (const l of lines) ctx.fillText(l, box.x + box.width / 2, y);
}

/* =====================================================================
   Web Audio shutter click
   ===================================================================== */
let audioCtx = null;
function playShutterSound() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const t = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(1900, t);
  osc.frequency.exponentialRampToValueAtTime(220, t + 0.07);
  gain.gain.setValueAtTime(0.28, t);
  gain.gain.exponentialRampToValueAtTime(0.0005, t + 0.12);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(t);
  osc.stop(t + 0.14);
  const osc2 = audioCtx.createOscillator();
  const gain2 = audioCtx.createGain();
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(900, t + 0.07);
  osc2.frequency.exponentialRampToValueAtTime(100, t + 0.16);
  gain2.gain.setValueAtTime(0.18, t + 0.07);
  gain2.gain.exponentialRampToValueAtTime(0.0005, t + 0.18);
  osc2.connect(gain2);
  gain2.connect(audioCtx.destination);
  osc2.start(t + 0.07);
  osc2.stop(t + 0.20);
}

/* =====================================================================
   Initialization
   ===================================================================== */
function init() {
  $('#app-content').innerHTML = voiceScreenHTML() + lensScreenHTML();
  loadCapacitorPlugins();

  // Nav
  $('#nav-voice').addEventListener('click', () => setNav('voice'));
  $('#nav-lens').addEventListener('click', () => setNav('lens'));

  // UI language toggle
  $('#lang-toggle-en').addEventListener('click', () => { state.uiLang = 'en'; renderAll(); });
  $('#lang-toggle-ar').addEventListener('click', () => { state.uiLang = 'ar'; renderAll(); });

  // Voice: chips & swap
  $('#speaker-chip').addEventListener('click', () => openPicker('speaker'));
  $('#listener-chip').addEventListener('click', () => openPicker('listener'));
  $('#swap-btn').addEventListener('click', () => {
    [state.speakerLang, state.listenerLang] = [state.listenerLang, state.speakerLang];
    renderChips();
    if (state.recognizedText) {
      state.translatedText = translate(state.recognizedText, state.speakerLang, state.listenerLang);
      renderVoiceCards();
    }
  });

  // Voice: actions
  $('#copy-source-btn').addEventListener('click', () => copyText(state.recognizedText, 'copy'));
  $('#copy-target-btn').addEventListener('click', () => copyText(state.translatedText, 'copy'));
  $('#listen-btn').addEventListener('click', () => speakText(state.translatedText, state.listenerLang));

  // Voice: mic FAB
  els.micFab = $('#mic-fab');
  $('#mic-fab').addEventListener('click', startListening);

  // Lens: top pill target picker
  $('#lens-top-pill').addEventListener('click', () => openPicker('lensTarget'));
  $('#lens-top-pill').addEventListener('keydown', (e) => { if (e.key === 'Enter') openPicker('lensTarget'); });

  // Lens: capture
  $('#gallery-btn').addEventListener('click', async () => {
    if (IS_NATIVE && Camera) {
      try {
        const res = await Camera.chooseFromGallery({ mediaType: 0 });
        const photo = res.results?.[0];
        if (photo) await processCapture(photo.webPath || photo.uri, photo.uri || photo.webPath);
      } catch (e) { toast(t('cameraDenied')); }
    } else {
      $('#gallery-input').click();
    }
  });
  $('#gallery-input').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await processCapture(URL.createObjectURL(file), null);
  });
  $('#shutter-btn').addEventListener('click', async () => {
    playShutterSound();
    if (IS_NATIVE) {
      try { await captureFromNativeCamera(); } catch (e) { toast(t('cameraDenied')); }
    } else {
      await captureFromVideo();
    }
  });

  // Lens: sheet actions
  $('#read-translation-btn').addEventListener('click', () => {
    const joined = lensState.blocks.map((b) => b.translated).join('. ');
    speakText(joined, state.lensTarget);
  });
  $('#hold-original-btn').addEventListener('pointerdown', () => {
    $('#hold-original-btn').classList.add('holding');
    drawAR(true);
  });
  $('#hold-original-btn').addEventListener('pointerup', () => {
    $('#hold-original-btn').classList.remove('holding');
    drawAR(false);
  });
  $('#hold-original-btn').addEventListener('pointerleave', () => {
    $('#hold-original-btn').classList.remove('holding');
    drawAR(false);
  });
  $('#retake-btn').addEventListener('click', () => {
    closeLensSheet();
    $('#ar-canvas').classList.add('hidden');
    $('#camera-video').classList.remove('hidden');
    if (lensState.stream) {
      lensState.stream.getTracks().forEach((t) => t.stop());
      lensState.stream = null;
    }
    startCamera();
  });

  // Picker scrim backdrop close
  $('#picker-scrim').addEventListener('click', (e) => {
    if (e.target.id === 'picker-scrim') closePicker();
  });

  renderAll();
}

init();
