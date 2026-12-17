# Sitio web de Toki

Sitio estático (HTML, CSS y JavaScript, sin dependencias ni base de datos). Funciona en cualquier hosting.

## Antes de publicar

Abre `js/config.js` y reemplaza todo lo que diga **PENDIENTE**:

| Campo | Ejemplo |
|---|---|
| `whatsapp` | `524431234567` (52 + 10 dígitos, sin espacios) |
| `email` | `hola@tokinfc.com` |
| `instagram`, `facebook`, `tiktok` | enlaces completos a los perfiles |
| `horario` | `Lunes a sábado · 10:00 a 19:00` |

Mientras un dato diga PENDIENTE, el sitio lo oculta solo: sin WhatsApp no se muestra el botón flotante, sin redes no salen los íconos y, si no hay ni WhatsApp ni correo, el formulario se cambia por un aviso de "Muy pronto". En cuanto llenen el dato, aparece sin tocar nada más.

Los precios están en `index.html`, en la sección `<!-- PLANES -->`. Los textos de precios del asistente de chat están en `js/asistente.js` (respuestas `precios` y `cotizar`).

## Estructura

```
index.html        Página principal
css/styles.css    Estilos e identidad (colores en :root)
js/config.js      Datos de contacto (lo único que hay que editar)
js/main.js        Menú móvil, enlaces de WhatsApp y formulario
assets/           Logo en versión oscura y clara
favicon.svg       Ícono de la pestaña
```

## Cómo subirlo

- **Netlify (gratis, lo más rápido):** entra a app.netlify.com/drop y arrastra la carpeta completa.
- **GitHub Pages (actual):** publicado desde este repo en https://toki.oscore.com.mx (archivo `CNAME`; DNS en Cloudflare: `toki` CNAME → `tokitap.github.io`, sin proxy).
- **Hosting con cPanel (Hostinger, etc.):** sube el contenido de la carpeta a `public_html`.

Después conecta su dominio desde el panel del hosting.

## Notas

- El formulario no necesita servidor: arma el mensaje y abre WhatsApp con el texto listo.
- La tipografía (Poppins) se carga de Google Fonts.
- Los colores de la marca están como variables al inicio de `css/styles.css`.

## Asistente del sitio (sin IA)

`js/asistente.js` es un chat programado: responde con botones y palabras clave, sin costo por uso y sin servidor.
- Las respuestas están en el objeto `R`; las palabras que las activan, en `INTENTOS`.
- "Agendar visita" pide nombre, negocio, tipo, interés y cuándo, y abre WhatsApp con el resumen.
- Si cambian precios u horarios de visita en el bot de WhatsApp (`catalogo.yaml`, `agenda.yaml`), hay que cambiarlos aquí también.
