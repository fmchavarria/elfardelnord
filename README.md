# El Far del Nord · Revisión 13/12/2026

Web estática en catalán (`index.html`), castellano (`es/index.html`) e inglés (`en/index.html`). No necesita compilación ni dependencias locales. Se conservan el diseño, los estilos, las fotografías utilizadas en la página, la navegación responsive y el sistema de preferencias.

## Revisión
- Descomprime la carpeta y abre `index.html`, o ejecuta `python3 -m http.server 8000` desde su interior y visita `http://localhost:8000/`.
- Para GitHub Pages sustituye los archivos de la raíz del repositorio por el contenido de esta carpeta, conservando las carpetas `assets`, `es` y `en`. Elimina archivos anteriores que ya no correspondan (en particular la plantilla de menú si estaba pública). Conserva una copia de seguridad.
- Los tres HTML incluyen `noindex,nofollow` intencionadamente para la vista previa. No activar indexación mientras la demo conviva con la web oficial.

## Cambios
- La frase de los 10 sitios emblemáticos no existía en el ZIP recibido; se conserva la redacción discreta existente.
- Retirada temporal de la historia y de los enlaces a ella en las tres versiones. El HTML original y la imagen de Ramón se entregan aparte, junto con las plantillas de carta/menú no oficiales. No subir ese respaldo al hosting público.
- «Reserves» en cabecera, menú móvil y botón flotante catalanes. Se mantiene la llamada a reservar en el resto de botones. El enlace original de Google tiene ahora `?hl=ca`, `?hl=es` o `?hl=en` según el idioma; el servicio externo puede respetar o no esa preferencia, verificarlo en un navegador real. No se ha realizado ninguna reserva.
- Localización de etiquetas accesibles, textos alternativos y metadatos de imagen; formato decimal inglés. Horario del viernes en JSON-LD alineado con el horario visible (00:30), pendiente de confirmación por el restaurante.
- Se ha quitado del cuadro de preferencias una frase de edición pendiente, no se ha creado una política legal definitiva. No se han añadido etiquetas de analítica ni publicidad.

## Antes de migrar al dominio definitivo
1. Obtener la aprobación final de la web sin la historia y confirmar horarios, precio del menú, valoraciones y datos de contacto. Probar reservas en los tres idiomas desde móvil y ordenador, sin necesidad de confirmar una reserva.
2. Completar y enlazar los textos legales reales (aviso legal, privacidad, cookies o almacenamiento según corresponda); verificar también las fuentes de Google Fonts y cualquier servicio de terceros. Ver `CONSENT-README.md`. No se dispone de los datos legales ni de identificadores de analítica.
3. Elegir hosting estático y obtener acceso al gestor DNS. Hacer copia de la web de Framer y del estado de DNS. Revisar las rutas antiguas para configurar redirecciones 301 cuando proceda.
4. Confirmar si el dominio canónico será `www.elfardelnord.com` (el configurado en la web original) o `elfardelnord.com`. Mantener coherentes canonical, hreflang, Open Graph, JSON-LD, sitemap y robots. Configurar redirección de la variante secundaria a la principal y HTTPS.
5. Subir solo los archivos web de la versión final: `index.html`, `es/`, `en/`, `assets/`, `robots.txt`, `sitemap.xml` y `_headers` si el hosting lo admite. La versión PUBLICACION suministrada ya tiene `index,follow` en los tres HTML, para usar solo en el dominio definitivo después de las comprobaciones. Si se publica desde esta versión de revisión, sustituir `noindex,nofollow` por `index,follow` en los tres HTML antes de ponerla en producción.
6. Configurar DNS según el hosting, conservando MX/TXT del correo y otros servicios. Verificar HTTPS, páginas, enlaces, recursos, reservas, preferencias y redirecciones. Enviar sitemap en Search Console y comprobar indexabilidad (sin cabecera HTTP X-Robots-Tag noindex).
7. Solo después de comprobar el dominio definitivo, cancelar la renovación de Framer antes del 10/02/2027 (según conversación; confirmar fecha en la cuenta y no cancelar dominio/correo por error).

El archivo `_headers` está previsto para Netlify/Cloudflare Pages; adaptar caché/headers al hosting seleccionado. No se ha modificado GitHub, DNS ni la web en directo.

## Validación de esta entrega
Comprobadas las referencias locales y anclas de los tres HTML, los 24 enlaces de reserva y sus parámetros de idioma, y los datos JSON-LD. El entorno bloqueó la navegación local de Chromium, por lo que queda pendiente una prueba visual y funcional completa en navegador, incluidas las fuentes externas y el formulario de Google.

V6: incluye 404.html en la raíz (GitHub Pages y Netlify la usan para rutas inexistentes). La página 404 elige catalán por defecto, castellano para /es/ e inglés para /en/; en GitHub Pages contempla la ruta del repositorio. La página puede abrirse directamente para revisar el diseño; una ruta inexistente en un servidor local genérico no servirá necesariamente el 404 personalizado.
Las páginas gracies.html, es/gracias.html y en/thank-you.html muestran una confirmación simulada tras validar todos los campos. No se envían ni guardan datos; se usan enlaces relativos compatibles con archivos locales y GitHub Pages.
