// Obtener los productos almacenados en el carrito desde localStorage

const productosEnCarrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Selección de elementos del DOM para el carrito

const contenedorCarritoVacio = document.querySelector("#carrito-vacio");
const contenedorCarritoProductos = document.querySelector("#carrito-productos");
const contenedorCarritoAcciones = document.querySelector("#carrito-acciones");
const contenedorCarritoComprado = document.querySelector("#carrito-comprado");
let botonesEliminar = document.querySelectorAll(".carrito-producto-eliminar");
const botonVaciar = document.querySelector("#carrito-acciones-vaciar");
const totalElemento = document.querySelector("#total")
const botonComprar = document.querySelector("#carrito-acciones-comprar")

// Función para cargar los productos en el carrito

function cargarProductosCarrito() {

    if (productosEnCarrito.length === 0) {

        contenedorCarritoVacio.classList.remove("disabled");
        contenedorCarritoProductos.classList.add("disabled");
        contenedorCarritoAcciones.classList.add("disabled");
        contenedorCarritoComprado.classList.add("disabled");
        return;
    }

    contenedorCarritoVacio.classList.add("disabled");
    contenedorCarritoProductos.classList.remove("disabled");
    contenedorCarritoAcciones.classList.remove("disabled");
    contenedorCarritoComprado.classList.add("disabled");

    // LIMPIA EL CONTENEDOR ANTES DE CARGAR
    contenedorCarritoProductos.innerHTML = "";

    productosEnCarrito.forEach(producto => {
        const div = document.createElement("div");
        div.classList.add("carrito-producto");

        div.innerHTML = `
            <img class="carrito-producto-imagen" src="${producto.imagen}" alt="${producto.nombre}">
            
            <div class="carrito-producto-titulo">
                <small>Título</small>
                <h3>${producto.nombre}</h3>
            </div>

            <div class="carrito-producto-cantidad">
                <small>Cantidad</small>
                <p>${producto.cantidad}</p>
            </div>

            <div class="carrito-producto-precio">
                <small>Precio</small>
                <p>$${producto.precio}</p>
            </div>

            <div class="carrito-producto-subtotal">
                <small>Subtotal</small>
                <p>$${producto.precio * producto.cantidad}</p>
            </div>

            <button class="carrito-producto-eliminar" data-id="${producto.id}">
                <i class="bi bi-trash"></i>
            </button>
        `;

        contenedorCarritoProductos.appendChild(div);
    });

    actualizarBotonesEliminar ();
    actualizarTotal();
    
}

cargarProductosCarrito();

// Eliminar del carito

function actualizarBotonesEliminar () {
    botonesEliminar = document.querySelectorAll(".carrito-producto-eliminar")

    botonesEliminar.forEach(boton => {
        boton.addEventListener("click", eliminarDelCarrito)
    });
};

function eliminarDelCarrito(e) {
    let idBoton = e.currentTarget.dataset.id;

    const index = productosEnCarrito.findIndex(producto => producto.id === idBoton);

    productosEnCarrito.splice(index, 1);
    
    cargarProductosCarrito();

    localStorage.setItem("carrito", JSON.stringify(productosEnCarrito));
};

// Vaciar carrito

botonVaciar.addEventListener("click", vaciarCarrito)

function vaciarCarrito() {

    productosEnCarrito.length = 0;
    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito))
    cargarProductosCarrito();
};

// Total

function actualizarTotal() {
    const total = productosEnCarrito.reduce((acc, producto) => {
        return acc + (Number(producto.precio) * Number(producto.cantidad));
    }, 0);

    totalElemento.textContent = `$${total}`;
}

cargarProductosCarrito();

botonComprar.addEventListener("click", comprarCarrito)

function comprarCarrito() {

    Swal.fire({
        title: "¡Compra realizada!",
        text: "Gracias por tu compra",
        icon: "success",
        draggable: true
    });

    productosEnCarrito.length = 0;
    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
    
    contenedorCarritoVacio.classList.add("disabled");
    contenedorCarritoProductos.classList.add("disabled");
    contenedorCarritoAcciones.classList.add("disabled");
    contenedorCarritoComprado.classList.remove("disabled");
}
