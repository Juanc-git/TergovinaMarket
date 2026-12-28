
// ==========================================
// TERGOVINAMARKET - PROYECTO FINAL
// JavaScript para sitio multipagina
// ==========================================

// 1. CONFIGURACION GENERAL

const API_URL = "https://dummyjson.com/products?limit=30";
const CLAVE_CARRITO = "tergovinamarket-carrito";
const CLAVE_ANTERIOR = "novashop-carrito";

// Elementos del DOM (pueden no existir en todas las paginas)
const contenedorProductos = document.getElementById("contenedor-productos");
const listaCarrito = document.getElementById("lista-carrito");
const contadorCarrito = document.getElementById("contador-carrito");
const totalCarrito = document.getElementById("total-carrito");
const formularioContacto = document.getElementById("formulario-contacto");
const mensajeFormulario = document.getElementById("mensaje-formulario");

// Productos obtenidos de la API
let productos = [];

// Carrito compartido entre las paginas
let carrito = cargarCarrito();


// ==========================================
// 2. RECUPERAR CARRITO DE LOCALSTORAGE
// ==========================================

function cargarCarrito() {
    try {
        // Recuperar la clave actual o la utilizada por NovaShop
        const datos = localStorage.getItem(CLAVE_CARRITO)
            ?? localStorage.getItem(CLAVE_ANTERIOR);

        if (!datos) {
            return [];
        }

        const carritoGuardado = JSON.parse(datos);

        if (!Array.isArray(carritoGuardado)) {
            return [];
        }

        return carritoGuardado.filter(item =>
            Number.isInteger(item.id) &&
            typeof item.title === "string" &&
            Number.isFinite(item.price) &&
            item.price >= 0 &&
            Number.isInteger(item.cantidad) &&
            item.cantidad > 0
        );

    } catch (error) {
        console.error("Error al recuperar el carrito:", error);
        return [];
    }
}


// ==========================================
// 3. GUARDAR CARRITO
// ==========================================

function guardarCarrito() {
    try {
        localStorage.setItem(
            CLAVE_CARRITO,
            JSON.stringify(carrito)
        );
    } catch (error) {
        console.error("Error al guardar el carrito:", error);
    }
}


// ==========================================
// 4. OBTENER PRODUCTOS DE LA API REST
// ==========================================

async function obtenerProductos() {

    // Solo ejecutar si existe la seccion de productos
    if (!contenedorProductos) {
        return;
    }

    contenedorProductos.textContent = "Cargando productos...";

    try {
        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
            throw new Error("No se pudieron obtener los productos");
        }

        const datos = await respuesta.json();

        if (!Array.isArray(datos.products)) {
            throw new Error("Formato de productos incorrecto");
        }

        productos = datos.products;

        mostrarProductos(productos);

    } catch (error) {
        console.error("Error de API:", error);

        contenedorProductos.textContent =
            "No se pudieron cargar los productos. Intentá nuevamente.";
    }
}


// ==========================================
// 5. MOSTRAR PRODUCTOS EN EL DOM
// ==========================================

function mostrarProductos(listaProductos) {

    if (!contenedorProductos) {
        return;
    }

    contenedorProductos.innerHTML = "";

    listaProductos.forEach(producto => {

        const tarjeta = document.createElement("article");
        tarjeta.classList.add("producto-card");

        // Imagen
        const imagen = document.createElement("img");
        imagen.src = producto.thumbnail;
        imagen.alt = producto.title;
        imagen.loading = "lazy";

        // Informacion
        const informacion = document.createElement("div");
        informacion.classList.add("producto-info");

        // Titulo
        const titulo = document.createElement("h3");
        titulo.textContent = producto.title;

        // Precio
        const precio = document.createElement("p");
        precio.classList.add("producto-precio");
        precio.textContent = "$" + producto.price.toFixed(2);

        // Boton agregar
        const boton = document.createElement("button");
        boton.type = "button";
        boton.textContent = "Agregar al carrito";

        boton.addEventListener("click", () => {
            agregarAlCarrito(producto.id);

            boton.textContent = "¡Agregado!";

            setTimeout(() => {
                boton.textContent = "Agregar al carrito";
            }, 1200);
        });

        informacion.appendChild(titulo);
        informacion.appendChild(precio);
        informacion.appendChild(boton);

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(informacion);

        contenedorProductos.appendChild(tarjeta);
    });
}


// ==========================================
// 6. AGREGAR PRODUCTOS AL CARRITO
// ==========================================

function agregarAlCarrito(idProducto) {

    const producto = productos.find(
        item => item.id === idProducto
    );

    if (!producto) {
        return;
    }

    const existente = carrito.find(
        item => item.id === idProducto
    );

    if (existente) {
        existente.cantidad++;
    } else {
        carrito.push({
            id: producto.id,
            title: producto.title,
            price: producto.price,
            cantidad: 1
        });
    }

    guardarCarrito();
    actualizarCarrito();
}


// ==========================================
// 7. MOSTRAR Y ACTUALIZAR CARRITO
// ==========================================

function actualizarCarrito() {

    // Si estamos en otra pagina, no dibujar el carrito
    if (!listaCarrito) {
        return;
    }

    listaCarrito.innerHTML = "";

    let cantidadTotal = 0;
    let precioTotal = 0;

    if (carrito.length === 0) {
        const mensaje = document.createElement("p");
        mensaje.textContent = "Tu carrito está vacío.";
        listaCarrito.appendChild(mensaje);
    }

    carrito.forEach(producto => {

        cantidadTotal += producto.cantidad;
        precioTotal += producto.price * producto.cantidad;

        const item = document.createElement("article");
        item.classList.add("carrito-item");

        const informacion = document.createElement("div");

        const titulo = document.createElement("h3");
        titulo.textContent = producto.title;

        const precio = document.createElement("p");
        precio.textContent =
            "Precio: $" + producto.price.toFixed(2);

        const subtotal = document.createElement("p");
        subtotal.textContent =
            "Subtotal: $" +
            (producto.price * producto.cantidad).toFixed(2);

        informacion.appendChild(titulo);
        informacion.appendChild(precio);
        informacion.appendChild(subtotal);

        // Controles de cantidad
        const controles = document.createElement("div");
        controles.classList.add("carrito-controles");

        const botonMenos = document.createElement("button");
        botonMenos.type = "button";
        botonMenos.textContent = "-";
        botonMenos.setAttribute(
            "aria-label",
            "Disminuir cantidad de " + producto.title
        );

        botonMenos.addEventListener("click", () => {
            modificarCantidad(producto.id, -1);
        });

        const cantidad = document.createElement("span");
        cantidad.textContent = producto.cantidad;

        const botonMas = document.createElement("button");
        botonMas.type = "button";
        botonMas.textContent = "+";
        botonMas.setAttribute(
            "aria-label",
            "Aumentar cantidad de " + producto.title
        );

        botonMas.addEventListener("click", () => {
            modificarCantidad(producto.id, 1);
        });

        const botonEliminar = document.createElement("button");
        botonEliminar.type = "button";
        botonEliminar.textContent = "Eliminar";
        botonEliminar.classList.add("eliminar");
        botonEliminar.setAttribute(
            "aria-label",
            "Eliminar " + producto.title + " del carrito"
        );

        botonEliminar.addEventListener("click", () => {
            eliminarProducto(producto.id);
        });

        controles.appendChild(botonMenos);
        controles.appendChild(cantidad);
        controles.appendChild(botonMas);
        controles.appendChild(botonEliminar);

        item.appendChild(informacion);
        item.appendChild(controles);

        listaCarrito.appendChild(item);
    });

    if (contadorCarrito) {
        contadorCarrito.textContent = cantidadTotal;
    }

    if (totalCarrito) {
        totalCarrito.textContent = precioTotal.toFixed(2);
    }
}


// ==========================================
// 8. MODIFICAR CANTIDADES
// ==========================================

function modificarCantidad(idProducto, cambio) {

    const producto = carrito.find(
        item => item.id === idProducto
    );

    if (!producto) {
        return;
    }

    producto.cantidad += cambio;

    if (producto.cantidad <= 0) {
        carrito = carrito.filter(
            item => item.id !== idProducto
        );
    }

    guardarCarrito();
    actualizarCarrito();
}


// ==========================================
// 9. ELIMINAR PRODUCTOS
// ==========================================

function eliminarProducto(idProducto) {

    carrito = carrito.filter(
        item => item.id !== idProducto
    );

    guardarCarrito();
    actualizarCarrito();
}


// ==========================================
// 10. FORMULARIO DE CONTACTO - FORMSPREE
// ==========================================

function configurarFormulario() {

    // Solo configurar en la pagina que tenga el formulario
    if (!formularioContacto || !mensajeFormulario) {
        return;
    }

    formularioContacto.addEventListener(
        "submit",
        async function(evento) {

            evento.preventDefault();

            const nombre = document.getElementById("nombre").value.trim();
            const email = document.getElementById("email").value.trim();
            const mensaje = document.getElementById("mensaje").value.trim();
     
            const expresionEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (nombre === "" || email === "" || mensaje === "") {
                mensajeFormulario.textContent =
                    "Por favor, completá todos los campos.";
                mensajeFormulario.style.color = "red";
                return;
            }

            if (!expresionEmail.test(email)) {
                mensajeFormulario.textContent =
                    "Ingresá un correo electrónico válido.";
                mensajeFormulario.style.color = "red";
                return;
            }

            const botonEnviar = formularioContacto.querySelector(
                'button[type="submit"]'
            );

            botonEnviar.disabled = true;
            botonEnviar.textContent = "Enviando...";

            mensajeFormulario.textContent = "Enviando mensaje...";
            mensajeFormulario.style.color = "#2563eb";

            try {
                const datosFormulario = new FormData(formularioContacto);

                const respuesta = await fetch(formularioContacto.action, {
                    method: "POST",
                    body: datosFormulario,
                    headers: {
                        "Accept": "application/json"
                    }
                });

                if (!respuesta.ok) {
                    throw new Error("Error al enviar el mensaje");
                }

                mensajeFormulario.textContent =
                    "¡Tu mensaje fue enviado correctamente!";

                mensajeFormulario.style.color = "green";
                formularioContacto.reset();

            } catch (error) {
                console.error("Error de Formspree:", error);

                mensajeFormulario.textContent =
                    "No se pudo enviar el mensaje. Intentá nuevamente.";

                mensajeFormulario.style.color = "red";

            } finally {
                botonEnviar.disabled = false;
                botonEnviar.textContent = "Enviar mensaje";
            }
        }
    );
}


// ==========================================
// 11. INICIALIZACION DE LA APLICACION
// ==========================================

// Conservar el carrito con el nombre actual
if (localStorage.getItem(CLAVE_CARRITO) === null && carrito.length > 0) {
    guardarCarrito();
}

// Cargar productos solamente donde exista su contenedor
if (contenedorProductos) {
    obtenerProductos();
}

// Mostrar carrito solamente donde exista su lista
if (listaCarrito) {
    actualizarCarrito();
}

// Configurar formulario solamente donde exista
if (formularioContacto) {
    configurarFormulario();
}
