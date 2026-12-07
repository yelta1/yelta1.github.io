// ===== Текст признания (можно поменять) =====
const MESSAGE =
  'Это официальное уведомление о том, что я тебя очень сильно люблю 💗\n' +
  'И ещё — я ужасно по тебе скучаю.\n' +
  'Каждую минуту, каждый день, даже когда ты рядом 🥺\n' +
  'Ты самое милое, что есть в моей жизни 🎀';

const HEARTS = ['💗', '💕', '💖', '💘', '💞', '🩷', '🎀', '✨'];
const MISS_PHRASES = [
  'Скучание принято 💌',
  'Я скучаю сильнее 😤💗',
  'Отправлено +1000 обнимашек 🤗',
  'Сердечко зарядилось 🔋💖',
  'Ну всё, хочу к тебе 🥺',
  'Ты моя самая любимая 🎀',
];
const KISS_PHRASES = ['Чмок доставлен 💋', 'Ещё один чмок 😘', 'Чмоков слишком много… нет, не бывает 💋'];

const $ = (id) => document.getElementById(id);

// ===== Часы на локскрине =====
function tick() {
  const now = new Date();
  $('time').textContent = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  $('date').textContent = now.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' });
}
tick();
setInterval(tick, 1000);

// ===== Плавающие сердечки на фоне =====
function spawnFloatingHeart() {
  const h = document.createElement('span');
  h.className = 'float-heart';
  h.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
  h.style.left = Math.random() * 100 + 'vw';
  h.style.fontSize = 14 + Math.random() * 22 + 'px';
  h.style.animationDuration = 6 + Math.random() * 6 + 's';
  $('hearts-bg').appendChild(h);
  setTimeout(() => h.remove(), 13000);
}
setInterval(spawnFloatingHeart, 450);

// ===== Взрыв сердечек =====
function burst(x, y, count = 18, set = HEARTS) {
  for (let i = 0; i < count; i++) {
    const b = document.createElement('span');
    b.className = 'burst';
    b.textContent = set[Math.floor(Math.random() * set.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist = 80 + Math.random() * 140;
    b.style.left = x + 'px';
    b.style.top = y + 'px';
    b.style.fontSize = 18 + Math.random() * 16 + 'px';
    b.style.setProperty('--x', Math.cos(angle) * dist + 'px');
    b.style.setProperty('--y', Math.sin(angle) * dist + 'px');
    b.style.setProperty('--r', (Math.random() * 120 - 60) + 'deg');
    document.body.appendChild(b);
    setTimeout(() => b.remove(), 1300);
  }
}

function toast(text) {
  const t = $('toast');
  t.textContent = text;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), 1800);
}

function vibrate(ms = 30) {
  if (navigator.vibrate) navigator.vibrate(ms);
}

function show(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  $(id).classList.add('active');
}

// ===== Шаг 1: клик по уведомлению =====
$('notif').addEventListener('click', (e) => {
  vibrate(40);
  burst(e.clientX, e.clientY, 14);
  setTimeout(() => show('envelope-screen'), 350);
});

// ===== Шаг 2: открытие конверта =====
let opened = false;
$('envelope').addEventListener('click', (e) => {
  if (opened) return;
  opened = true;
  vibrate([30, 40, 30]);
  $('envelope').classList.add('open');
  burst(e.clientX, e.clientY, 24);
  setTimeout(() => {
    show('card-screen');
    startTyping();
  }, 1300);
});

// ===== Шаг 3: печать текста + шкала =====
function startTyping() {
  const el = $('typed');
  let i = 0;
  (function type() {
    if (i <= MESSAGE.length) {
      el.textContent = MESSAGE.slice(0, i++);
      setTimeout(type, MESSAGE[i - 2] === '\n' ? 350 : 38);
    } else {
      el.classList.add('done');
      fillMeter();
    }
  })();
}

function fillMeter() {
  $('meter-fill').style.width = '100%';
  let v = 0;
  const target = 999;
  const timer = setInterval(() => {
    v += Math.ceil((target - v) / 12) || 1;
    if (v >= target) {
      v = target;
      clearInterval(timer);
      $('meter-val').textContent = '∞ %';
      toast('Шкала сломалась от любви 💥💗');
      return;
    }
    $('meter-val').textContent = v + '%';
  }, 60);
}

// ===== Кнопки =====
let missCount = 0;
$('miss-btn').addEventListener('click', (e) => {
  missCount++;
  vibrate(25);
  burst(e.clientX, e.clientY, 22);
  toast(MISS_PHRASES[(missCount - 1) % MISS_PHRASES.length]);
  $('counter').textContent = `Ты скучала уже ${missCount} ${plural(missCount, ['раз', 'раза', 'раз'])} 🥺💗`;
});

let kissCount = 0;
$('kiss-btn').addEventListener('click', (e) => {
  kissCount++;
  vibrate(20);
  burst(e.clientX, e.clientY, 16, ['💋', '😘', '💗']);
  toast(KISS_PHRASES[(kissCount - 1) % KISS_PHRASES.length]);
});

// Тап по фото — тоже сердечки
$('photo').addEventListener('click', (e) => burst(e.clientX, e.clientY, 12));

function plural(n, forms) {
  const n10 = n % 10, n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return forms[0];
  if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return forms[1];
  return forms[2];
}
