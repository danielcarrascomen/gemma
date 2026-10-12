# Pendientes antes de publicar — GEMMA × SABA

Estado de los bloqueadores del §9 del brief. Actualizado 27-ago-2026, ya con los
assets reales integrados y el copy alineado al deck `GEMMA_SABA_Canva_v2_1.pptx`.

---

## Resueltos

| # | Pendiente | Cómo quedó |
|---|---|---|
| 9.1 | Liga de registro | Todos los CTA y el QR apuntan a `https://forms.gle/JVrzkpFffBSz3gms9` (verificada, responde 200). QR generado como asset local (`assets/qr/qr-registro.png`), sin dependencia externa. **Nota:** si el empaque impreso va a decir `gemma.mx/registro`, registrar ese dominio y redirigirlo al form antes de imprenta. |
| 9.5 | Tiempo máximo de uso | Puesto en **12 h** en toda la web (tira de confianza, línea, recolección, FAQ), tomado del deck (láminas 12 y 16) y del packshot. **Confirmar con la Dra.** y verificar que tríptico y ambos empaques digan lo mismo. |
| — | Assets de producto | Integrados: packshot copa (hero y línea), packshot disco (recortado para quitar los typos del render), packshot toallas, 5 recortes del kit, 4 acuarelas en los pasos y 1 en conservación. Todo convertido a WebP: `assets/img/` pesa **381 KB** en total. |

---

## Abiertos — bloquean publicación

### 9.2 · Aviso de privacidad y consentimiento informado
El sitio recolecta datos de salud → aplica la LFPDPPP. Los enlaces `#privacidad` y
`#consentimiento` del footer son anclas vacías. **Acción:** redactar ambos textos y
publicarlos como `privacidad.html` y `consentimiento.html`, luego corregir los `href`
(footer y sección `#registro`).

### 9.3 · Logo del INCan
Va como texto plano al final de `#estudio`. **Acción:** conseguir el vectorial oficial
y la autorización por escrito para uso en sitio público. Sin autorización, se queda como texto.

### 9.4 · Teléfono y horario de contacto
Etiquetas amarillas `[pendiente]` en el footer. El correo `hola@gemma.mx` es
provisional: confirmar que el buzón existe. Buscar `class="pend"` en `index.html`.

### 9.6 · Revisión clínica
Instrucciones, acuarelas y FAQ deben pasar por la Dra. y el comité de ética antes
de publicar. Aplica sobre todo a `#recoleccion`, `#kit` y `#faq`.

### 9.7 · Verificar dos cifras
- **"12 mujeres al día"** (`#problema`) — el deck la atribuye a GLOBOCAN/OMS y así
  quedó citada; confirmar el número exacto en la fuente.
- **"95% de supervivencia"** (`#oportunidad`) — sin fuente en el brief ni el deck.
  Conseguirla o bajar la afirmación.

Ambas tienen un comentario `PENDIENTE §9.7` junto al HTML.

---

## Assets

### En uso (assets/img/, todo WebP, 381 KB)
`packshot-copa` · `packshot-disco` (recorte limpio del render) · `packshot-toallas` ·
`kit-copa` · `kit-tubo` · `kit-guantes` · `kit-toallita` · `kit-bolsa` ·
`acu-manos` · `acu-copa-disco` · `acu-tubo` · `acu-bolsa` · `acu-frio`

### Fuentes originales
- `assets/acuarelas/` — 15 PNG originales descargados de CloudFront (85 MB).
  **No subir al hosting**; es material fuente. El manifiesto completo de los 100+
  assets del proyecto (CloudFront) quedó en la conversación y en el proyecto de Claude.
- El render infográfico del kit (`06-10_disco_0826_8bf6f098`) **no se usa**: tiene
  "menciclable", "Premium studio lighting.", un QR duplicado y el disco con forma
  de copa. La web arma esa sección con los recortes individuales, que están limpios.
- El packshot del disco original trae "Tàlla G" y "Empoque menciclable"; en la web
  va **recortado** a la banda central limpia. Para usar el bote completo hay que
  regenerar el render con el texto corregido.

---

## Restricciones de mensaje (§8) — aplicadas

- **Tamizaje, no diagnóstico**: hero, `#cuatro-condiciones`, `#seguridad`, FAQ y footer.
  En ningún lugar dice "detecta cáncer"; siempre "biomarcadores asociados".
- **FDA**: siempre aclarado que certifica el **material/insumo**, no la prueba
  (tira de confianza, `#seguridad`, FAQ, footer).
- **81%/85%**: atribuidos a *Biomolecules* 2024, estudio ajeno, sobre endometriosis;
  con nota de que GEMMA no tiene cifras propias (tarjeta y FAQ).
- **PromarkerEndo**: recuadro "lo que no es antecedente" en `#evidencia`.
- **60% de costos**: solo en `#socios`, etiquetado como estimación no validada.
- **Nunca el nombre en la muestra**: `#recoleccion`, `#estudio`, FAQ, tira de confianza.
- **Sin lubricante**: no aparece en kit ni pasos.
- **≈ 4 °C, nunca congelador**: `#recoleccion` (con acuarela) y FAQ.

---

## Cómo subirlo (hosting)

Sitio 100 % estático, sin build. Subir estos archivos y nada más:

```
index.html
css/styles.css
js/main.js
assets/img/*.webp        (13 archivos, 381 KB)
assets/qr/qr-registro.png
```

**No subir:** `assets/acuarelas/` (85 MB de fuentes), `PENDIENTES.md`, `assets/README.md`.

Opciones rápidas:
- **Netlify / Vercel / Cloudflare Pages:** arrastrar la carpeta (sin `assets/acuarelas`)
  o conectar un repo. Cero configuración.
- **GitHub Pages:** repo con estos archivos, Settings → Pages → rama main.
- Con dominio propio (`gemma.mx`): apuntar el DNS al hosting elegido y actualizar
  la URL canónica y `og:image` a la URL absoluta.

Única dependencia externa en runtime: Google Fonts. Todo lo demás es local.

---

# Actualizacion 12-oct-2026 — videos y guia de participantes

## Lo que se agrego

| Archivo | Que es |
|---|---|
| `guia.html` | Guia de participantes: 3 pasos (registro -> copa o disco -> biblioteca de videos). Lleva `noindex`. |
| `css/video.css` | Estilos del reproductor y de la guia. La cargan `index.html` y `guia.html`. |
| `js/guia.js` | Pasos, eleccion y progreso (localStorage). Degrada si falla JS. |
| `videos/*.mp4` | 9 videos para web: H.264, 720x1280 (el 16:9 a 1280x720), CRF 26, `+faststart`. **53 MB en total.** |
| `assets/img/vid-*.webp` | 9 caratulas, 166 KB en total. |

En `index.html`: liga a `css/video.css`, seccion **«Que es GEMMA»** con el video
institucional debajo del hero, y tres ligas a la guia (menu, final de «Como se pone», pie).

### Los videos

| Archivo | Contenido | Duracion | Peso |
|---|---|---|---|
| `gemma-que-es.mp4` | Institucional (16:9) | 1:29 | 2.4 MB |
| `esterilizacion.mp4` | Esterilizacion y pasos previos | 3:07 | 1.8 MB |
| `copa-1-es-para-ti.mp4` | ¿La copa es para ti? | 2:03 | 10.7 MB |
| `copa-2-dobleces.mp4` | Los tres dobleces | 1:00 | 6.4 MB |
| `copa-3-posiciones.mp4` | Posiciones y colocacion | 0:46 | 3.4 MB |
| `copa-4-quedo-bien.mp4` | Como saber que quedo bien | 0:48 | 4.5 MB |
| `copa-5-retirarla.mp4` | Retirarla sin que duela | 2:08 | 10.8 MB |
| `disco-guia.mp4` | El disco: ponerlo y quitarlo | 3:28 | 13 MB |
| `disco-pros-contras.mp4` | Corte 1:50-3:28 del anterior | 1:38 | 2.2 MB |

Los masters siguen en 1080x1920; estos son copias para web. **Si el repo crece, mover
`videos/` a un CDN** y dejar en el repo solo las caratulas. Agregar `videos/` a la lista
de «que subir al hosting» mas abajo.

## El registro

**No se hizo un formulario propio.** El sitio ya manda a `forms.gle/JVrzkpFffBSz3gms9`,
que es la liga del QR y del empaque: dos formularios serian dos bases de datos.
El paso 1 de `guia.html` presenta ese mismo formulario.

**Faltan 6 preguntas en ese Google Form:**

1. ¿Tu ciclo es regular? — Si / No / No estoy segura
2. ¿Cuando empezo tu ultima menstruacion? — fecha
3. ¿Cuantos dias te dura el sangrado? — 3 o menos / 4 a 5 / 6 o mas
4. ¿Ya usas copa o disco? — Nunca / Uso copa / Uso disco / Lo intente y lo deje
5. ¿Has tenido un parto vaginal? — Si / No (define la talla)
6. **¿Te duele la penetracion o el Papanicolaou?** — Si / No / No lo se
   (criterio de exclusion que da la ginecologa en el video de la copa; hoy nadie lo
   pregunta antes de mandar un kit)

## Correcciones a este archivo

- El **9.2 ya no esta abierto**: `privacidad.html` y `consentimiento.html` existen y
  estan enlazados desde el pie y desde `#registro`. Falta revision legal, no redaccion.
- Las secciones `#problema`, `#oportunidad`, `#kit`, `#socios`, `#seguridad` y
  `#recoleccion` **ya no existen** en `index.html` (la pagina se acorto a version de
  producto). ~~Con eso, el 9.7 ya no aplica a la web~~ **Corregido el 12-oct:** el 9.7
  vuelve a estar abierto, porque el video institucional (`gemma-que-es.mp4`, embebido en
  `index.html#video`) dice en voz las dos cifras. Ver «Lo que dicen los videos» abajo.

## Pendientes nuevos

1. **Voz de la doctora** para `esterilizacion.mp4`. Hoy se publica mudo; en la guia va
   marcado «Sin narración · con texto en pantalla» (etiqueta neutra). Se deja visible: son
   láminas con texto y se entiende sin voz. Al tener audio, quitar `mudo` y `nota` en
   `js/guia.js` y generar su `.vtt`.
2. **Video de cierre**: que hacer con la muestra ya tomada (traslado, horarios, a quien
   avisar). No existe.
3. Las **6 preguntas** del Google Form.
4. Las **«12 h»** aparecen 5 veces en `index.html` y siguen sin confirmacion de la Dra.
   Los videos no dicen «12 h»; si dicen otras cifras (ver abajo).
5. **Material por producir: comparativo corto copa vs. disco (~1:30)** hecho para el
   paso 2 de `guia.html`. Hoy se usan dos piezas que existen pero no se hicieron para
   comparar: `copa-1-es-para-ti.mp4` (2:03, explica tallas y criterios) contra
   `disco-pros-contras.mp4` (1:38, corte de otro video, empieza a media idea). Duracion
   y formato distintos. Se quedan asi hasta que exista el comparativo.

---

# Revision del 12-oct-2026 — QA visual, subtitulos y contenido de los videos

## QA visual (390 px y 1440 px)

Wizard recorrido completo: registro, copa, disco y «todavia no se». Los 9 videos
cargan (HTTP 200, H.264 reproduce), el progreso y «Marcar como visto» funcionan y
sobreviven a la recarga, cerrar una tarjeta pausa su video. Sin desbordes horizontales
ni errores de consola. Arreglado:

- Boton «Ya me registre, continuar» y «Todavia no se»: eran blanco sobre crema
  (invisibles). `.btn--ghost` de styles.css esta pensado para fondo oscuro.
- Texto legal bajo «Abrir el formulario» (aviso de privacidad, consentimiento): tambien
  blanco sobre blanco. Era invisible.
- «¿Con cual te quedas?»: amarillo sobre crema, sin contraste. Ahora navy.
- QR del paso 1 descentrado en movil.
- Un solo video suena a la vez en la biblioteca.
- `guia.html` ya tiene og:title, og:description, og:image (URL absoluta de Pages).

## Subtitulos

`subtitulos/*.vtt`, 8 archivos, con `<track kind="captions" srclang="es" default>`.
Transcritos del audio con Whisper large-v3 (local). `esterilizacion.mp4` no lleva: no
tiene pista de audio. Estan en `subtitulos/` y no en `videos/` para que se queden en el
repo aunque los mp4 se muden a un CDN.

Solo se corrigio ortografia de terminos conocidos (cervicouterino, GEMMA, Papanicolaou,
cervix, «elijas», «le cabe»). **Falta una pasada humana con audio** para:

- `gemma-que-es` ~0:36: una palabra suelta «bajo.» antes de «En Mexico…».
- `gemma-que-es` cierre: se transcribio «Detecta tiempo»; quedo «Detecta a tiempo».
- `copa-3-posiciones` ~0:38: «aplicas hace un poco» (frase incompleta).
- `copa-5-retirarla` ~0:58: «Entonces su principal introduccion» (no tiene sentido).
- `disco-guia` ~0:37: «se anclea el pubis».

## Lo que dicen los videos — revisar con la Dra. antes de publicar

**Bloqueantes:**

1. **`gemma-que-es.mp4` (video de portada) dice cifras sin fuente y lenguaje de
   deteccion:** «mueren 12 mujeres al dia por cancer cervicouterino», «4 de cada 10
   mujeres nunca se la han hecho», «Detectado a tiempo, la supervivencia supera el 95%»,
   «recibe tu resultado» y cierra con «Detecta a tiempo». Las dos primeras cifras y el 95%
   son exactamente el 9.7. «Recibe tu resultado» promete un resultado individual en un
   estudio de validacion. **Decidido el 12-oct: la seccion `#video` de `index.html`
   queda oculta** (envuelta en `<template id="video-pendiente">`) hasta que se reedite la
   voz. El mp4 y su `.vtt` siguen en el repo; para reactivarla, quitar el `<template>`.
2. **Lubricante.** `copa-3-posiciones.mp4` dice «vas a ocupar un poco de lubricante que se
   te haya indicado». La regla del §8 es «sin lubricante». Confirmar con la Dra. cual es
   la instruccion correcta para no contaminar la muestra.
3. **Actividad sexual con el disco.** `disco-guia.mp4` dice que con el disco se puede
   tener actividad sexual, *pero no durante la toma de muestra* («en las horas indicadas
   en el manual»). El corte `disco-pros-contras.mp4` deja fuera esa aclaracion y la guia
   (paso 2) la lista como «A favor» sin matiz. Proponer texto con la Dra.

**De edicion:**

4. Cortes a media frase: `copa-3` empieza «y ahora si seguimos…» y termina en medio de
   la instruccion; `copa-4` empieza «como cuales son sus pros…» y termina «los contras es
   que es un poquito mas dificil»; `copa-5` termina con «Para el disco es importante
   saber que es un poquito mas sencillo porque…».
5. `copa-2-dobleces.mp4` explica los tres dobleces dos veces (dos tomas pegadas).
6. Cifras que si estan en los videos: tubo de **50 ml** (`copa-5`, voz), hervir **4 a 5
   minutos** y refrigerador **≈ 4 °C** (`esterilizacion`, texto en pantalla). Confirmar.

**Corregido en la guia:** la copa tenia «Se retira jalando el tallo» como ventaja. El
video `copa-5` dice lo contrario: «nunca jales directamente del tallo», hay que romper el
vacio. Se quito la viñeta.

## Hosting

Agregar a la lista de «que subir»: `guia.html`, `css/video.css`, `js/guia.js`,
`videos/` (53 MB) y `subtitulos/` (19 KB).
