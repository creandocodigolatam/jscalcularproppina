function formatearMonedaInput(valor) {
  // Elimina todo excepto números
  const limpio = valor.replace(/\D/g, "");
  // Formatea con puntos de miles
  return new Intl.NumberFormat("es-CO").format(limpio);
}

function obtenerValorNumerico(input) {
  // Elimina puntos y convierte a número
  return parseFloat(input.replace(/\./g, ""));
}

function actualizarInputFormateado(e) {
  const input = e.target;

  // Guarda el valor sin formato
  const valorLimpio = input.value.replace(/\D/g, "");

  if (valorLimpio === "") {
    input.value = "";
    mostrarBotonSiListo();
    return;
  }

  const valorFormateado = new Intl.NumberFormat("es-CO").format(valorLimpio);

  // Solo actualiza si cambia para evitar parpadeos
  if (input.value !== valorFormateado) {
    const longitudAntes = input.value.length;
    const posicionCursor = input.selectionStart;

    input.value = valorFormateado;

    const longitudDespues = valorFormateado.length;
    const nuevaPosicion = posicionCursor + (longitudDespues - longitudAntes);
    input.setSelectionRange(nuevaPosicion, nuevaPosicion);
  }

  mostrarBotonSiListo();
}

function mostrarBotonSiListo() {
  const bill = obtenerValorNumerico(document.getElementById("bill").value);
  const tip = obtenerValorNumerico(document.getElementById("tip").value);
  const boton = document.querySelector("button");

  if (!isNaN(bill) && !isNaN(tip) && bill > 0 && tip >= 0) {
    boton.style.display = "block";
  } else {
    boton.style.display = "none";
  }
}

function calcularPropina() {
  const bill = obtenerValorNumerico(document.getElementById("bill").value);
  const tipPercent = obtenerValorNumerico(document.getElementById("tip").value);

  if (isNaN(bill) || isNaN(tipPercent) || bill <= 0 || tipPercent < 0) {
    alert("Por favor, introduce valores válidos.");
    return;
  }

  const propina = (bill * tipPercent) / 100;
  const total = bill + propina;

  document.getElementById("propina").textContent = `Propina: $${new Intl.NumberFormat("es-CO").format(propina)}`;
  document.getElementById("total").textContent = `Total a pagar: $${new Intl.NumberFormat("es-CO").format(total)}`;
}

// Aplicar formateo en tiempo real
document.getElementById("bill").addEventListener("input", actualizarInputFormateado);
document.getElementById("tip").addEventListener("input", actualizarInputFormateado);

// Ocultar botón al cargar
document.addEventListener("DOMContentLoaded", () => {
  document.querySelector("button").style.display = "none";
});
