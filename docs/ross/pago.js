/* Pago pendiente: mientras PAGO_PENDIENTE sea true, todas las páginas mandan a suspendido.html.
   Para suspender otra vez: cambiar a true (y subir ?v= en los HTML). */
window.PAGO_PENDIENTE = false;
(function () {
  var enSuspendido = /suspendido\.html$/.test(location.pathname);
  if (window.PAGO_PENDIENTE && !enSuspendido) location.replace("suspendido.html");
  if (!window.PAGO_PENDIENTE && enSuspendido) location.replace("./?r=" + Date.now());
})();
