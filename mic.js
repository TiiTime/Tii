(() => {
  const film = document.querySelector('#mic video');
  const sound = document.querySelector('#ms-sound');
  const live = location.origin === 'https://tiitime.github.io' && location.pathname.startsWith('/Tii/');
  const counter = 'tiitime';
  function refresh(){
    sound.textContent = film.muted ? window.TiiI18n.t.soundOn : window.TiiI18n.t.soundOff;
    sound.setAttribute('aria-pressed',String(!film.muted));
  }
  refresh();
  film.addEventListener('volumechange',refresh);
  document.addEventListener('tii-lang',refresh);
  sound.onclick = () => {
    film.muted = !film.muted;
    if (!film.muted) film.play().catch(()=>{});
  };
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData) {
    film.muted = true;
    film.play().catch(()=>{});
  }
  if (!live || !counter || navigator.globalPrivacyControl) return;
  const script = document.createElement('script');
  script.dataset.goatcounter = 'https://' + counter + '.goatcounter.com/count';
  script.src = 'https://gc.zgo.at/count.js';
  script.async = true;
  document.head.append(script);
})();

(() => {
  const values = new Map();
  function show() {
    const format = new Intl.NumberFormat(document.documentElement.lang);
    for (const [id, value] of values) {
      const field = document.getElementById(id);
      field.textContent = format.format(value);
      const label = value === 1 ? id + "One" : id;
      field.nextElementSibling.textContent = window.TiiI18n.t[label];
    }
  }
  document.addEventListener('tii-lang', show);
  async function read(url) {
    const response = await fetch(url, {credentials: 'omit', referrerPolicy: 'no-referrer'});
    if (!response.ok) throw new Error('Counter unavailable');
    return response.json();
  }
  async function visits() {
    const {count} = await read('https://tiitime.goatcounter.com/counter/%2FTii.json');
    const digits = String(count).replace(/[^0-9]/g, '');
    if (!digits) throw new Error('Invalid counter');
    return Number(digits);
  }
  async function downloads() {
    let total = 0;
    for (let page = 1; ; page++) {
      const releases = await read('https://api.github.com/repos/TiiTime/MicSwitcher/releases?per_page=100&page=' + page);
      for (const release of releases) {
        for (const asset of release.assets) {
          if (asset.name === 'MicSwitcher.exe') total += asset.download_count;
        }
      }
      if (releases.length < 100) return total;
    }
  }
  for (const [id, get] of Object.entries({visits, downloads})) {
    get().then(value => {
      if (Number.isSafeInteger(value) && value >= 0) {
        values.set(id, value);
        show();
      }
    }).catch(() => { /* Keep the dash if a service is unavailable. */ });
  }
})();
