/* Démarrage : charge après tous les modules et contenus */
function boot() {
  indexBank();
  loadLocal();
  const h = location.hash.slice(1);
  UI.screen = (TAB_OF[h] && h !== 'settings' && S.updatedAt) ? h : 'opening';
  render();
  if (window.Intro) Intro.siBesoin();
  initCloud();
}

/* Application laissée ouverte (icône sur l'écran d'accueil) : au réveil, on repart de la mission du jour.
   Un examen blanc, un test ou une série libre en cours ne sont pas interrompus. */
let bootDay = dayStr();
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible' || dayStr() === bootDay) return;
  if ((UI.screen === 'run' && RUN && RUN.mode !== 'today') || ['swrun', 'plsw'].includes(UI.screen)) return;
  bootDay = dayStr(); Voice.stop(); RUN = null; if (window.Intro) Intro.siBesoin(); go('opening');
});

boot();
