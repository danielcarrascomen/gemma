/* GEMMA — guía de participantes.
   Wizard de 3 pasos + biblioteca de videos según el dispositivo elegido.
   Sin dependencias. Si JS falla, los tres pasos quedan visibles uno tras otro. */

(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var COMUN = [
    { id: 'est', n: 'Antes de empezar', t: 'Esterilización y pasos previos', d: '3:07',
      src: 'videos/esterilizacion.mp4', post: 'assets/img/vid-esterilizacion.webp',
      nota: 'Sin narración · con texto en pantalla', mudo: true }
  ];

  var COPA = [
    { id: 'c1', n: 'Parte 1 de 5', t: '¿La copa es para ti?', d: '2:03',
      src: 'videos/copa-1-es-para-ti.mp4', post: 'assets/img/vid-copa-1.webp' },
    { id: 'c2', n: 'Parte 2 de 5', t: 'Los tres dobleces', d: '1:00',
      src: 'videos/copa-2-dobleces.mp4', post: 'assets/img/vid-copa-2.webp' },
    { id: 'c3', n: 'Parte 3 de 5', t: 'Las posiciones y cómo colocarla', d: '0:46',
      src: 'videos/copa-3-posiciones.mp4', post: 'assets/img/vid-copa-3.webp' },
    { id: 'c4', n: 'Parte 4 de 5', t: 'Cómo saber que quedó bien', d: '0:48',
      src: 'videos/copa-4-quedo-bien.mp4', post: 'assets/img/vid-copa-4.webp' },
    { id: 'c5', n: 'Parte 5 de 5', t: 'Retirarla sin que duela', d: '2:08',
      src: 'videos/copa-5-retirarla.mp4', post: 'assets/img/vid-copa-5.webp' }
  ];

  var DISCO = [
    { id: 'd1', n: 'Guía completa', t: 'El disco: ponerlo y quitarlo', d: '3:28',
      src: 'videos/disco-guia.mp4', post: 'assets/img/vid-disco.webp' }
  ];

  var CIERRE = [
    { id: 'fin', n: 'Al final', t: 'Entregar tu muestra', d: 'Por grabar', soon: true }
  ];

  var LS = 'gemma-guia';
  var estado = { elige: null, vistos: {} };

  try {
    var raw = localStorage.getItem(LS);
    if (raw) {
      var prev = JSON.parse(raw);
      if (prev && typeof prev === 'object') {
        estado.elige = prev.elige || null;
        estado.vistos = prev.vistos || {};
      }
    }
  } catch (e) { /* modo privado o storage bloqueado: seguimos sin memoria */ }

  function guardar() {
    try { localStorage.setItem(LS, JSON.stringify(estado)); } catch (e) {}
  }

  var $ = function (id) { return document.getElementById(id); };

  /* ── Navegación entre pasos ── */
  function ir(n) {
    [1, 2, 3].forEach(function (i) {
      var sec = $('paso' + i);
      if (sec) sec.classList.toggle('is-active', i === n);
    });
    /* los elementos con animación de entrada no se revelan si nacieron ocultos */
    var act = $('paso' + n);
    if (act) {
      act.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-in'); });
    }
    window.scrollTo(0, 0);
    if (history.replaceState) history.replaceState(null, '', '#paso' + n);
  }

  document.querySelectorAll('[data-ir]').forEach(function (b) {
    b.addEventListener('click', function () { ir(parseInt(b.dataset.ir, 10)); });
  });

  document.querySelectorAll('[data-elige]').forEach(function (b) {
    b.addEventListener('click', function () {
      estado.elige = b.dataset.elige;
      guardar();
      pintar();
      ir(3);
    });
  });

  /* ── Biblioteca ── */
  function lista() {
    var arr = COMUN.slice();
    if (estado.elige === 'copa' || estado.elige === 'ambos') arr = arr.concat(COPA);
    if (estado.elige === 'disco' || estado.elige === 'ambos') arr = arr.concat(DISCO);
    return arr.concat(CIERRE);
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function pintar() {
    var nombre = { copa: 'La copa', disco: 'El disco', ambos: 'Copa y disco' }[estado.elige] || '';
    $('bibEyebrow').textContent = nombre ? 'Tu guía · ' + nombre : 'Tu guía';
    $('bibSub').textContent = estado.elige === 'ambos'
      ? 'Te dejamos los dos para que compares con calma. Cuando decidas, quédate con uno.'
      : 'Grabados con la ginecóloga del protocolo. Velos en orden; el primero aplica para los dos dispositivos.';

    var L = lista(), html = '';

    L.forEach(function (v) {
      var visto = !!estado.vistos[v.id];
      html += '<details class="vid' + (visto ? ' is-visto' : '') + (v.soon ? ' is-soon' : '') +
        '" data-id="' + v.id + '"' + (v.soon ? ' data-soon="1"' : '') + '>' +
        '<summary>' +
        (v.post
          ? '<img class="vid__thumb" src="' + v.post + '" alt="" width="62" height="84" loading="lazy">'
          : '<span class="vid__thumb"></span>') +
        '<span class="vid__meta">' +
        '<span class="vid__n">' + esc(v.n) + '</span>' +
        '<span class="vid__t">' + esc(v.t) + '</span>' +
        '<span class="vid__d">' + esc(v.d) +
        (v.flag ? '<span class="vid__flag">' + esc(v.flag) + '</span>' : '') +
        (v.nota ? '<span class="vid__flag is-soft">' + esc(v.nota) + '</span>' : '') +
        (v.soon ? '<span class="vid__flag is-soft">Aún no existe</span>' : '') +
        '</span></span>' +
        (v.soon ? '' : '<span class="vid__chev" aria-hidden="true">›</span>') +
        '</summary>' +
        (v.soon ? '' :
          '<div class="vid__body">' +
          '<video controls preload="none" playsinline poster="' + v.post + '">' +
          '<source src="' + v.src + '" type="video/mp4">' +
          (v.mudo ? '' : '<track kind="captions" srclang="es" label="Español" src="' +
            v.src.replace('videos/', 'subtitulos/').replace('.mp4', '.vtt') + '" default>') +
          'Tu navegador no puede reproducir este video.</video>' +
          '<div class="vid__acc"><button class="vid__visto" type="button">' +
          (visto ? '✓ Visto' : 'Marcar como visto') + '</button></div>' +
          '</div>') +
        '</details>';
    });

    $('bib').innerHTML = html;

    $('bib').querySelectorAll('.vid').forEach(function (d) {
      if (d.dataset.soon) {
        d.addEventListener('click', function (e) { e.preventDefault(); });
        return;
      }
      var btn = d.querySelector('.vid__visto');
      if (btn) {
        btn.addEventListener('click', function () {
          var id = d.dataset.id;
          estado.vistos[id] = !estado.vistos[id];
          guardar();
          d.classList.toggle('is-visto', !!estado.vistos[id]);
          btn.textContent = estado.vistos[id] ? '✓ Visto' : 'Marcar como visto';
          progreso();
        });
      }
      /* al cerrar la tarjeta, pausamos el video */
      d.addEventListener('toggle', function () {
        if (d.open) return;
        var vd = d.querySelector('video');
        if (vd && !vd.paused) vd.pause();
      });
    });

    /* un solo video sonando a la vez */
    $('bib').querySelectorAll('video').forEach(function (v) {
      v.addEventListener('play', function () {
        $('bib').querySelectorAll('video').forEach(function (o) {
          if (o !== v && !o.paused) o.pause();
        });
      });
    });

    progreso();
  }

  function progreso() {
    var L = lista().filter(function (v) { return !v.soon; });
    var vistos = L.filter(function (v) { return estado.vistos[v.id]; }).length;
    var pct = L.length ? (vistos / L.length * 100) : 0;
    $('bibFill').style.width = pct + '%';
    $('bibTxt').textContent = vistos + ' de ' + L.length + ' vistos';
  }

  /* ── Arranque ── */
  pintar();

  var hash = window.location.hash;
  if (hash === '#paso2') ir(2);
  else if (hash === '#paso3' && estado.elige) ir(3);
  else if (estado.elige) ir(3);   /* ya eligió antes: la mandamos a sus videos */
  else ir(1);

})();
