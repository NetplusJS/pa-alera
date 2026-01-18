let carrito = [];

function agregarAlCarrito(id) {
  const prod = productos.find(p => p.id === id);
  carrito.push(prod);
  renderCarrito();
}

function totalCarrito() {
  return carrito.reduce((acc, p) => acc + p.precio, 0);
}

function renderCarrito() {
  const contenedor = document.getElementById("items-carrito");
  contenedor.innerHTML = "";

  carrito.forEach(p => {
    contenedor.innerHTML += `
      ${p.marca} Talle ${p.talle} - $${p.precio}<br>
    `;
  });

  document.getElementById("total").innerText =
    "Total: $" + totalCarrito();

  calcularPago();
}