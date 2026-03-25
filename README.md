# Gourmet Web Market (GWM)

![Estado](https://img.shields.io/badge/status-activo-2e7d32)
![Tipo](https://img.shields.io/badge/proyecto-frontend-orange)
![Stack](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JS-0d47a1)
![Licencia](https://img.shields.io/badge/licencia-uso%20educativo-lightgrey)

Sitio web de ecommerce gourmet desarrollado como proyecto front-end, con una experiencia visual elegante, catalogo de productos, carrito persistente y paginas corporativas para reforzar marca y confianza.

## Resumen del proyecto

Gourmet Web Market presenta una tienda online orientada a productos premium como jamon iberico, lotes gourmet y vinos de seleccion. El foco esta en una navegacion clara, una interfaz atractiva y una logica de compra simple basada en navegador.

## Caracteristicas destacadas

- Landing page con ofertas principales y llamada a la accion.
- Catalogo de productos con valoraciones y botones de compra.
- Carrito de compra interactivo con contador de unidades.
- Persistencia de carrito en localStorage.
- Pagina Nosotros con historia y propuesta de valor.
- Pagina Contacto con informacion comercial y formulario.
- Estilos responsive para desktop y mobile.

## Stack tecnico

- HTML5
- CSS3
- JavaScript Vanilla
- LocalStorage (Web API)
- Google Fonts

## Estructura del proyecto

```text
.
├── index.html
├── productos.html
├── nosotros.html
├── contacto.html
├── style.css
├── script.js
└── img/
```

## Como ejecutarlo en local

No requiere instalacion de dependencias.

1. Descarga o clona el repositorio.
2. Abre la carpeta del proyecto en VS Code.
3. Ejecuta con servidor local (recomendado).

Opcion recomendada con Live Server:

1. Instala la extension Live Server en VS Code.
2. Abre [index.html](index.html).
3. Click derecho y selecciona Open with Live Server.

Tambien puedes abrir [index.html](index.html) directamente en el navegador.

## Funcionalidad del carrito

- Agrega productos desde [productos.html](productos.html).
- Guarda productos, cantidad e identificador en localStorage.
- Muestra contenido del carrito en tabla desplegable.
- Permite eliminar items individuales.
- Permite vaciar carrito completo.
- Actualiza contador global de unidades automaticamente.

## Valor para portafolio

Este proyecto demuestra:

- Maquetacion semantica multipagina.
- Componentes visuales reutilizables.
- Manejo de eventos en DOM.
- Persistencia de estado en cliente.
- Organizacion de proyecto web sin frameworks.

## Roadmap de mejora

- Conexion del formulario de contacto a backend/API.
- IDs de producto 100 por ciento unicos y normalizados.
- Mejoras de accesibilidad (ARIA, foco, teclado, contraste).
- Mensajeria visual de confirmacion al agregar al carrito.
- Integracion de linting y formateo automatico.
- Test funcional de la logica de carrito.

## Autor

Desarrollado por JJDev.
