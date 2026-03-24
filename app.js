let contador = 0;

// Obtener elementos
const contadorHTML = document.getElementById("contador");
const btnSumar = document.getElementById("btnSumar");
const btnRestar = document.getElementById("btnRestar");

// Función para actualizar pantalla
function actualizarContador() {
    contadorHTML.textContent = contador;

    // Cambiar color cuando llegue a 10
    if (contador >= 10) {
        contadorHTML.style.color = "red";
    } else {
        contadorHTML.style.color = "black";
    }
}

// Evento sumar
btnSumar.addEventListener("click", function () {
    contador++;
    actualizarContador();
});

// Evento restar
btnRestar.addEventListener("click", function () {
    contador--;
    actualizarContador();
});