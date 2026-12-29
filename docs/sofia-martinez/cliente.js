window.TDN.final.carta = () => "Hola, mi reina hermosa 👑\n\nTe hice este detalle para que nunca dudes de lo mucho que te amo. Sé que a veces peleamos, pero ni en los días difíciles deja de crecer lo que siento por ti, al contrario, cada día te amo más.\n\nEres mi muñeca hermosa, mi orgullo y mi futura doctora 😍 Sé que vas a lograr todo lo que te propongas, porque eres inteligente, fuerte y tienes un corazón enorme. Y yo quiero estar a tu lado para verte cumplir cada uno de tus sueños.\n\nTe amo muchísimo, mi vida. Hoy, mañana y siempre. ❤️";
document.addEventListener('DOMContentLoaded', () => {
  if (document.body.dataset.page !== 'home' || location.search) return;
  const rows = document.querySelector('#rows');
  if (!rows) return;
  const section = document.createElement('section');
  section.className = 'recuerdo-personal';
  section.innerHTML = '<h2>Una mirada que guardo conmigo</h2><p>Nuestro video, para volver a verlo cuando quieras.</p><video controls playsinline preload="metadata" poster="assets/video/recuerdo-sofia.webp" aria-label="Video personal para Sofía"><source src="assets/video/recuerdo-sofia.mp4" type="video/mp4"></video>';
  rows.append(section);
});
