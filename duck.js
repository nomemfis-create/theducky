// Общие помощники сайта THE DUCK LITE
const DUCK = {
  api: 'https://the-ducky-vpn.rusdoxx.workers.dev',
  bot: 'THE_DUCKY_VPS_BOT',
  plans: [
    { id: 'm1', title: '1 месяц', days: 30, rub: 50, stars: 35, save: 0 },
    { id: 'm3', title: '3 месяца', days: 90, rub: 100, stars: 70, save: 33 },
    { id: 'y1', title: '1 год', days: 365, rub: 250, stars: 175, save: 58 },
  ],
  links: {
    android: 'https://github.com/nomemfis-create/theducky/releases/latest/download/TheDuckLite-android.apk',
    windows: 'https://github.com/nomemfis-create/theducky/releases/latest/download/TheDuckLite-Setup.exe',
  },
};
DUCK.root = new URL('.', document.currentScript.src).href;
DUCK.e = (n, cls = '') => `<img class="emo ${cls}" src="${DUCK.root}assets/emoji/${n}.png" alt="">`;
DUCK.tg = (p) => `https://t.me/${DUCK.bot}${p ? '?start=' + p : ''}`;
DUCK.esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
DUCK.date = (t) => new Date(t * 1000).toLocaleDateString('ru-RU', { timeZone: 'Europe/Moscow' });
DUCK.gb = (b) => { const v = b / 1073741824; return (v >= 100 ? Math.round(v) : Math.round(v * 10) / 10).toString().replace('.', ','); };
DUCK.days = (t) => Math.max(0, Math.ceil((t * 1000 - Date.now()) / 86400000));
DUCK.plural = (n, a, b, c) => { const x = Math.abs(n) % 100, y = x % 10; return x > 10 && x < 20 ? c : y > 1 && y < 5 ? b : y === 1 ? a : c; };
DUCK.call = async (path, body, timeout = 12000) => {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), timeout);
  try {
    const r = await fetch(DUCK.api + path, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), signal: ctl.signal } : { signal: ctl.signal });
    const j = await r.json().catch(() => ({ ok: false, message: 'Сервер ответил странно' }));
    return j;
  } catch (e) {
    return { ok: false, offline: true, message: 'Сервер не отвечает. Попробуй ещё раз или купи через Telegram-бота.' };
  } finally { clearTimeout(t); }
};
DUCK.toast = (text) => {
  let el = document.querySelector('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = text;
  el.classList.add('on');
  clearTimeout(DUCK._tt);
  DUCK._tt = setTimeout(() => el.classList.remove('on'), 2600);
};
DUCK.copy = async (text) => {
  try { await navigator.clipboard.writeText(text); DUCK.toast('Скопировано'); }
  catch { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); DUCK.toast('Скопировано'); }
};
DUCK.status = { active: 'активна', expired: 'закончилась', quota: 'лимит на месяц исчерпан', banned: 'заблокирована' };
