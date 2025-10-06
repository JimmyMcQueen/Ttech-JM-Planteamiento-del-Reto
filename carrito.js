let carrito = JSON.parse(localStorage.getItem("upcus_carrito")) || [];

function guardarCarrito() {
  localStorage.setItem("upcus_carrito", JSON.stringify(carrito));
  actualizarContador();
}

function agregarAlCarrito(id) {
  const producto = productos.find((p) => p.id === id);
  const item = carrito.find((p) => p.id === id);

  if (item) item.cantidad++;
  else carrito.push({ ...producto, cantidad: 1 });

  guardarCarrito();
  alert(`${producto.nombre} agregado al carrito`);
}

function actualizarContador() {
  const contador = document.getElementById("cart-count");
  if (contador)
    contador.textContent = carrito.reduce((acc, item) => acc + item.cantidad, 0);
}

actualizarContador();
