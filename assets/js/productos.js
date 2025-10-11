const productos = [
  { id: 1, nombre: "Sombrero Vueltiao", precio: 85000, img: "img/sombrero.jpg" },
  { id: 2, nombre: "Mochila Wayuu", precio: 120000, img: "img/mochila.jpg" },
  { id: 3, nombre: "Pulsera Artesanal", precio: 20000, img: "img/pulsera.jpg" },
  { id: 4, nombre: "Cestería Zenú", precio: 90000, img: "img/cesteria.jpg" },
];

const contenedor = document.getElementById("productos");

productos.forEach((p) => {
  const div = document.createElement("div");
  div.classList.add("col-md-3");
  div.innerHTML = `
    <div class="card h-100 text-center">
      <img src="${p.img}" class="card-img-top" alt="${p.nombre}">
      <div class="card-body">
        <h5>${p.nombre}</h5>
        <p class="fw-bold">$${p.precio.toLocaleString()}</p>
        <button class="btn btn-primary" onclick="agregarAlCarrito(${p.id})">Agregar</button>
      </div>
    </div>
  `;
  contenedor.appendChild(div);
});
