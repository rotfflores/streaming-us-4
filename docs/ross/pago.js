/* Pago pendiente: mientras PAGO_PENDIENTE sea true, todas las páginas mandan a suspendido.html.
   Para reactivar el regalo cuando el cliente pague: cambiar a false (y subir ?v= en los HTML). */
window.PAGO_PENDIENTE = true;
if (window.PAGO_PENDIENTE && !/suspendido\.html$/.test(location.pathname)) location.replace("suspendido.html");
