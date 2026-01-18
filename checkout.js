function calcularPago() {
  const total = totalCarrito();
  const tipoPago = document.querySelector('input[name="pago"]:checked').value;

  let senia = 0;
  let saldo = total;

  if (tipoPago === "parcial") {
    senia = Math.round(total * 0.3);
    saldo = total - senia;
  }

  document.getElementById("resumen").innerHTML = `
    <p>Total: $${total}</p>
    <p>Seña: $${senia}</p>
    <p>Saldo al recibir: $${saldo}</p>
  `;
}

function enviarWhatsApp() {
  const entrega = document.querySelector('input[name="entrega"]:checked').value;
  const pago = document.querySelector('input[name="pago"]:checked').value;

  let mensaje = "Pedido de pañales:%0A";

  carrito.forEach(p => {
    mensaje += `- ${p.marca} Talle ${p.talle} $${p.precio}%0A`;
  });

  mensaje += `%0ATotal: $${totalCarrito()}`;
  mensaje += `%0AEntrega: ${entrega}`;
  mensaje += `%0APago: ${pago}`;

  window.open(
    `https://wa.me/5493855705043?text=${mensaje}`,
    "_blank"
  );
}