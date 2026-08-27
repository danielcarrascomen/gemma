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
