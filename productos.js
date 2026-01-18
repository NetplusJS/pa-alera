const productos = [
  { id: 1, marca: "Pampers", talle: "G", precio: 12500 },
  { id: 2, marca: "Pampers", talle: "M", precio: 11800 },
  { id: 3, marca: "Huggies", talle: "G", precio: 11900 },
  { id: 4, marca: "Babysec", talle: "XG", precio: 13200 }
];

const lista = document.getElementById("lista-productos");

productos.forEach(p => {
  const div = document.createElement("div");
  div.className = "producto";
  div.innerHTML = `
    <strong>${p.marca}</strong> - Talle ${p.talle}<br>
    $${p.precio}<br>
    <button onclick="agregarAlCarrito(${p.id})">Agregar</button>
  `;
  lista.appendChild(div);
});