
let contador = Number(localStorage.getItem("crochetCounter")) || 0;

const pantalla = document.getElementById("contador");

function actualizar() {
    pantalla.textContent = contador;

    // Guardar automáticamente
    localStorage.setItem("crochetCounter", contador);
}

function aumentar() {
    contador++;
    actualizar();
}

function disminuir() {
    contador--;
    actualizar();
}

function reiniciar() {
    contador = 0;
    actualizar();
}

// Botones
document.getElementById("aumentar")
    .addEventListener("click", aumentar);

document.getElementById("disminuir")
    .addEventListener("click", disminuir);

document.getElementById("reiniciar")
    .addEventListener("click", reiniciar);

// Teclado
document.addEventListener("keydown", function(event) {
    if (event.code === "Space") {
        event.preventDefault();
        aumentar();
    }

    if (event.key.toLowerCase() === "m") {
        disminuir();
    }

    if (event.key.toLowerCase() === "r") {
        reiniciar();
    }
});

// Mostrar el contador guardado al abrir
actualizar();
