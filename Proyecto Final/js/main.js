// Selección de elementos del DOM

const contenedorProductos = document.querySelector("#contenedor-productos");
const botonesCategoria = document.querySelectorAll(".boton-categoria");
const tituloPrincipal = document.querySelector("#titulo-principal");
let botonesAgregar = document.querySelectorAll(".producto-agregar");

// Función para cargar productos en el contenedor

function cargarProductos(productosElegidos) {

    contenedorProductos.innerHTML = "";

    productosElegidos.forEach(producto => {
        const div = document.createElement("div");
        div.classList.add("producto");
        div.innerHTML = `
            <img class="producto-imagen" src="${producto.imagen}" alt="${producto.nombre}">
            <div class="producto-detalles">
            <h3 class="producto-titulo">${producto.nombre}</h3>
            <p class="producto-precio">Precio: $${producto.precio}</p>
            <button class="producto-agregar" id="${producto.id}">Agregar al carrito</button>
            </div>
        `;

        contenedorProductos.appendChild(div);
    });
    actualizarBotonesAgregar();

};

// Cargar todos los productos al inicio

cargarProductos(productos);;

// Event listeners para los botones de categoría

botonesCategoria.forEach(boton => {
    boton.addEventListener("click", (e) => {

        botonesCategoria.forEach(boton => boton.classList.remove("active"));
        e.currentTarget.classList.add("active");

        if (e.currentTarget.id != "todos") {

            const productosCategoria = productos.find(
                producto => producto.categoria.id === e.currentTarget.id
            );
            tituloPrincipal.innerText = productosCategoria.categoria.nombre;

            const productosBoton = productos.filter(
                producto => producto.categoria.id === e.currentTarget.id
            );
            cargarProductos(productosBoton);
        } else {
            tituloPrincipal.innerText = "Todos los productos";
            cargarProductos(productos);
        }            
    })
});

// Función para actualizar los event listeners de los botones "Agregar al carrito"

function actualizarBotonesAgregar() {
    botonesAgregar = document.querySelectorAll(".producto-agregar");
    
    botonesAgregar.forEach(boton => {
        boton.addEventListener("click", agregarAlCarrito);
    });
};

// Carrito de compras

const carrito = [];

function agregarAlCarrito(e) {

    const idBoton = e.currentTarget.id;
    const productoEncontrado = productos.find(producto => producto.id === idBoton);

    if (!productoEncontrado) return;

    const productoAgregado = { ...productoEncontrado};

    if (carrito.some(producto => producto.id === idBoton)) {
        const index = carrito.findIndex(producto => producto.id === idBoton);
        carrito[index].cantidad++;
    } else {
        productoAgregado.cantidad = 1;
        carrito.push(productoAgregado);
    }

    const numeroCarrito = document.querySelector(".numero");

    function actualizarNumeroCarrito() {
        numeroCarrito.innerText = carrito.reduce((acc, prod) => acc + prod.cantidad, 0);
    }
    
    actualizarNumeroCarrito();

    localStorage.setItem("carrito", JSON.stringify(carrito));
}
