/* Contador de visitas de iberico.martinva.org, con GoatCounter: sin cookies y sin guardar direcciones IP.
   CODIGO es el nombre de la cuenta: https://CODIGO.goatcounter.com. Vacío = no se cuenta nada.
   Además de las páginas vistas cuenta dos sucesos: «lee» (30 s con la página a la vista) y «sale» (clic en un enlace externo o en un PDF).
   Para no contar las visitas propias: abrir una vez https://iberico.martinva.org/#toggle-goatcounter en cada navegador. */
(function () {
  var CODIGO = 'iberico';
  if (!CODIGO || location.hostname !== 'iberico.martinva.org') return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + CODIGO + '.goatcounter.com/count');
  document.head.appendChild(s);

  function suceso(ruta, titulo) {
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: ruta, title: titulo, event: true });
  }

  // clics hacia fuera (DOI, GitHub, ORCID, Hesperia...) y PDF
  function clic(ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a || !/^https?:$/.test(a.protocol)) return;
    if (a.hostname === location.hostname && !/\.pdf$/i.test(a.pathname)) return;
    suceso('sale: ' + a.hostname + a.pathname, (a.textContent || '').trim().slice(0, 100));
  }
  document.addEventListener('click', clic);
  document.addEventListener('auxclick', function (ev) { if (ev.button === 1) clic(ev); });

  // lectura: 30 segundos con la página a la vista
  var seg = 0, reloj = setInterval(function () {
    if (document.visibilityState !== 'visible' || ++seg < 30) return;
    clearInterval(reloj);
    suceso('lee: ' + location.pathname, document.title);
  }, 1000);
})();
