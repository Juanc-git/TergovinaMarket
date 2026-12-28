# TergovinaMarket

## Descripción del proyecto

TergovinaMarket es un proyecto de tienda online desarrollado como trabajo final del curso de Front-End.

El objetivo es aplicar los conocimientos adquiridos durante la cursada mediante la creación de un sitio web dinámico, interactivo y adaptable a diferentes dispositivos.

La página permite consultar un catálogo de productos, agregarlos a un carrito de compras, modificar sus cantidades y calcular el importe total. También incluye un formulario de contacto para que los usuarios puedan enviar consultas.

El nombre TergovinaMarket está inspirado en la palabra eslovena *trgovina*, que significa tienda o comercio.

## Tecnologías utilizadas

- **HTML5:** estructura semántica y organización de las páginas.
- **CSS3:** estilos visuales, Flexbox, Grid y Media Queries.
- **JavaScript:** funciones, eventos, manipulación del DOM y lógica del carrito.
- **Fetch API:** obtención de productos desde una API REST.
- **LocalStorage:** almacenamiento del carrito en el navegador.
- **Formspree:** recepción de mensajes del formulario de contacto.
- **Google Fonts:** tipografía utilizada en el diseño.

## Estructura del proyecto

El sitio está organizado en cuatro páginas HTML:

- `index.html`: página principal con la presentación de la tienda y reseñas demostrativas.
- `productos.html`: catálogo de productos cargados dinámicamente.
- `carrito.html`: visualización y administración del carrito de compras.
- `contacto.html`: formulario de contacto.

Además, contiene los siguientes archivos:

- `styles.css`: estilos generales y diseño responsive.
- `script.js`: funcionalidades e interactividad del sitio.
- `README.md`: documentación del proyecto.

## Funcionalidades principales

### Catálogo de productos

Los productos se obtienen desde la API REST pública DummyJSON mediante `fetch()` y `async/await`.

La información recibida se procesa en JavaScript y se muestra dinámicamente en tarjetas que incluyen imágenes, nombres, precios y botones para agregar productos al carrito.

### Carrito de compras

El usuario puede:

- Agregar productos desde el catálogo.
- Visualizar los artículos seleccionados.
- Aumentar o disminuir las cantidades.
- Eliminar productos.
- Consultar el subtotal de cada artículo.
- Visualizar el total de la compra.

El carrito utiliza `localStorage`, por lo que los productos seleccionados se conservan al actualizar la página o cerrar el navegador.

### Formulario de contacto

La página de contacto incluye campos para nombre, correo electrónico y mensaje.

JavaScript valida los datos ingresados y utiliza Formspree para enviar las consultas. También muestra mensajes de confirmación o error según el resultado del envío.

### Diseño responsive

El sitio utiliza Flexbox para organizar las tarjetas de productos y CSS Grid para distribuir las reseñas.

Mediante Media Queries, el diseño se adapta a diferentes tamaños de pantalla, incluyendo computadoras, tablets y teléfonos móviles.

## Cómo ejecutar el proyecto

1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Abrir `index.html` en un navegador web o ejecutar el proyecto mediante un servidor local, como Live Server.
4. Utilizar el menú de navegación para recorrer las distintas páginas.

Para cargar los productos y enviar consultas es necesario contar con conexión a Internet.

## Objetivo académico

Este proyecto permite poner en práctica conceptos de desarrollo Front-End, especialmente la estructura semántica de HTML, los estilos CSS, el diseño responsive, la programación con JavaScript, la manipulación del DOM, los eventos, las promesas y el consumo de una API REST.

También se aplica el almacenamiento local para conservar información entre páginas y sesiones del navegador.

## Aclaración

TergovinaMarket es un proyecto desarrollado con fines educativos. Los productos y sus precios son datos de demostración proporcionados por una API externa.

El carrito permite simular una compra, pero no procesa pagos reales ni genera pedidos comerciales.

Las reseñas incluidas en la página principal son ejemplos utilizados para demostrar el diseño con CSS Grid.