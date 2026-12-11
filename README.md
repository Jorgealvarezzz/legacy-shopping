# Legacy Shopping

Tienda en línea de demostración de ropa y balones de baloncesto Legacy, desde Aguascalientes. Proyecto del Taller de Proyecto Social Integrador. Autor y responsable: Jorge Álvarez.

Sitio publicado: https://jorgealvarezzz.github.io/legacy-shopping/

## Cómo ejecutarlo en una computadora

1. Descarga o clona el repositorio.
2. En la carpeta del proyecto ejecuta `python3 -m http.server 8000`.
3. Abre http://localhost:8000/ en el navegador.

No requiere instalar dependencias, base de datos ni claves.

## Imágenes de producto

Por el momento la tienda no cuenta con fotografías de los productos fabricados. Los diseños se están creando y se desarrollan de la mano de la materia de ADN. Las imágenes del sitio son renders de esos diseños propios y funcionan como adelanto de lo que se espera tener.

## Páginas

| Página | Archivo | Indexable |
|---|---|---|
| Inicio | index.html | Sí |
| Catálogo con búsqueda y filtro | catalogo.html | Sí |
| Categorías | uniformes.html, playeras.html, sudaderas-y-chamarras.html, balones.html | Sí |
| Fichas de producto (10) | producto-*.html | Sí |
| Comunidad | comunidad.html | Sí |
| Carrito | carrito.html | No (noindex) |
| Cierre del pedido | cierre.html | No (noindex) |

## Qué funciona, qué está simulado y qué está pendiente

- Funciona en el navegador: catálogo, búsqueda, filtro por categoría, galería de fotos, selección de talla, cantidad, carrito guardado en el navegador (localStorage), edición y eliminación de líneas, cálculo de envío, IVA y aportación, validación de formularios.
- Simulado: existencias, pago (tarjeta de prueba 4242 4242 4242 4242), envío, folio del pedido y aportación del 3%. No se cobra dinero ni se guardan datos de tarjeta.
- Pendiente: servidor con Spring Boot y PostgreSQL, inventario real, pasarela de pago autorizada, cuentas de usuario y fotografías del producto fabricado.

## Registro de cambios

| Versión | Fecha | Cambio | Responsable |
|---|---|---|---|
| 1.0 | 30 oct 2026 | Interfaz básica: inicio, catálogo, 4 productos, carrito y cierre simulado | Jorge Álvarez |
| 2.0 | 11 dic 2026 | Páginas de categoría, cantidad en la ficha, Vaciar carrito, resumen en el checkout, validación de nombre y código postal, favicon, página 404, títulos y descripciones nuevos | Jorge Álvarez |
| 2.1 | 11 dic 2026 | Catálogo con los 10 diseños propios de Legacy en 4 categorías, galería de fotos, imágenes optimizadas en 400 y 800 px | Jorge Álvarez |
