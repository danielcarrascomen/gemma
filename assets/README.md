# Assets

```
assets/
├── img/         ← 13 WebP optimizados, EN USO en la web (381 KB total)
├── qr/          ← QR del formulario de voluntarias, en uso
└── acuarelas/   ← PNG fuente descargados de CloudFront (85 MB). NO SUBIR AL HOSTING.
```

## img/ — qué es cada archivo

| Archivo | Uso | Origen |
|---|---|---|
| packshot-copa.webp | Hero y tarjeta Copa | 05-12_recorte (CloudFront) |
| packshot-disco.webp | Tarjeta Disco | 05-01, recortado para quitar "Tàlla G" y "menciclable" |
| packshot-toallas.webp | Tarjeta Toallas | 05-13 |
| kit-copa / kit-tubo / kit-guantes / kit-toallita / kit-bolsa .webp | Sección El kit | 05-05 a 05-10 |
| acu-manos.webp | Paso 1 | 02-08 acuarela v2 |
| acu-copa-disco.webp | Paso 2 | 07-15 acuarelas finales v4 |
| acu-tubo.webp | Paso 3 (verter al tubo) | 07-07 |
| acu-bolsa.webp | Paso 4 (traslado en frío) | 07-13 |
| acu-frio.webp | Regla de conservación | 07-14 |

## Regenerar un WebP

```python
from PIL import Image
im = Image.open("fuente.png").convert("RGBA")
im.thumbnail((900, 900), Image.LANCZOS)
im.save("assets/img/nombre.webp", "WEBP", quality=84, method=6)
```

## El QR

`qr/qr-registro.png` apunta a `https://forms.gle/JVrzkpFffBSz3gms9`.
Si cambia la liga, regenerarlo:

```bash
curl -o assets/qr/qr-registro.png   "https://api.qrserver.com/v1/create-qr-code/?size=600x600&margin=0&data=<URL-CODIFICADA>"
```

y actualizar el texto visible bajo el QR (`.registro__url` en index.html).

## Assets descartados

- Render infográfico del kit (06-10): 4 errores de texto/forma. La web usa los
  recortes individuales en su lugar.
- Bote V·disc completo: typos en las bandas superior e inferior; en la web va
  recortado a la banda central limpia.
