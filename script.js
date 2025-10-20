// Datos de los menús
const menus = {
  comidas: [
    { nombre: "Pique Macho", precio: 25, imagen: "pique.jpg" },
    { nombre: "Silpancho", precio: 22, imagen: "silpancho.jpg" },
    { nombre: "Mondongo", precio: 30, imagen: "mondongo.jpg" },
    { nombre: "Charque", precio: 28, imagen: "charque.jpg" },
  ],
  sopas: [
    { nombre: "Sopa de Maní", precio: 10, imagen: "mani.jpg" },
    { nombre: "Caldo de Pollo", precio: 12, imagen: "pollo.jpg" },
    { nombre: "Sopa de Quinua", precio: 11, imagen: "quinua.jpg" },
    { nombre: "Sopa de Verduras", precio: 9, imagen: "verduras.jpg" },
  ],
  postres: [
    { nombre: "Helado", precio: 8, imagen: "helado.jpg" },
    { nombre: "Gelatina", precio: 5, imagen: "gelatina.jpg" },
    { nombre: "Pastel de Queso", precio: 15, imagen: "queso.jpg" },
    { nombre: "Dulce de Leche", precio: 7, imagen: "leche.jpg" },
  ],
  jugos: [
    { nombre: "Jugo de Papaya", precio: 6, imagen: "papaya.jpg" },
    { nombre: "Jugo de Mocochinchi", precio: 7, imagen: "mocochinchi.jpg" },
    { nombre: "Jugo de Naranja", precio: 5, imagen: "naranja.jpg" },
    { nombre: "Jugo de Piña", precio: 6, imagen: "piña.jpg" },
  ],
};

// Carrito
let carrito = [];

// Elementos DOM
const pantallaPrincipal = document.getElementById("pantalla-principal");
const menuDetalle = document.getElementById("menu-detalle");
const listaProductos = document.getElementById("lista-productos");
const tituloMenu = document.getElementById("titulo-menu");
const itemsCarrito = document.getElementById("items-carrito");
const total = document.getElementById("total");
const carritoModal = document.getElementById("carrito");

// Mostrar menú según categoría
document.querySelectorAll(".opcion").forEach(opcion => {
  opcion.addEventListener("click", () => {
    mostrarMenu(opcion.dataset.tipo);
  });
});

function mostrarMenu(tipo) {
  pantallaPrincipal.classList.add("oculto");
  menuDetalle.classList.remove("oculto");
  tituloMenu.textContent = tipo.toUpperCase();
  listaProductos.innerHTML = "";

  menus[tipo].forEach(item => {
    const div = document.createElement("div");
    div.classList.add("producto");
    div.innerHTML = `
      <img src="${item.imagen}" alt="${item.nombre}">
      <h3>${item.nombre}</h3>
      <p>${item.precio} Bs</p>
      <button onclick="agregarCarrito('${item.nombre}', ${item.precio})">Agregar</button>
    `;
    listaProductos.appendChild(div);
  });
}

// Botón volver
document.getElementById("volver").addEventListener("click", () => {
  menuDetalle.classList.add("oculto");
  pantallaPrincipal.classList.remove("oculto");
});

// Agregar al carrito (sin abrirlo automáticamente)
function agregarCarrito(nombre, precio) {
  carrito.push({ nombre, precio });
  actualizarCarrito();
}

// Actualizar items y total del carrito
function actualizarCarrito() {
  itemsCarrito.innerHTML = carrito.map((item, index) => `
    <p>
      ${item.nombre} - ${item.precio} Bs
      <button onclick="quitarDelCarrito(${index})" class="btn-quitar">❌</button>
    </p>
  `).join("");

  const totalBs = carrito.reduce((sum, item) => sum + item.precio, 0);
  total.textContent = `Total: ${totalBs} Bs`;
}

// Quitar producto del carrito
function quitarDelCarrito(index) {
  carrito.splice(index, 1);
  actualizarCarrito();
}

// Abrir/cerrar carrito
document.getElementById("abrir-carrito").addEventListener("click", () => {
  carritoModal.classList.add("mostrar");
  actualizarCarrito();
});

document.getElementById("cerrar-carrito").addEventListener("click", () => {
  carritoModal.classList.remove("mostrar");
});

// Simulación de pagos
document.getElementById("pago-tarjeta").addEventListener("click", () => {
  document.getElementById("form-tarjeta").classList.remove("oculto");
  document.getElementById("imagen-qr").classList.add("oculto");
});

document.getElementById("pago-qr").addEventListener("click", () => {
  document.getElementById("imagen-qr").classList.remove("oculto");
  document.getElementById("form-tarjeta").classList.add("oculto");
});

document.getElementById("confirmar-tarjeta").addEventListener("click", () => {
  alert("Pago simulado exitosamente 💳");
});