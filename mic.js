(() => {
  const film = document.querySelector('#mic video');
  const sound = document.querySelector('#ms-sound');
  const live = location.origin === 'https://tiitime.github.io' && location.pathname.startsWith('/Tii/');
  const counter = ''; // Private GoatCounter site code, never an API token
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
