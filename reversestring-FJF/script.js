function invertirTexto(texto) {
    return Array.from(texto).reverse().join('');
}

const input = document.getElementById("inputText");
const output = document.getElementById("outputText");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");
const message = document.getElementById("message");

// Tiempo real
input.addEventListener("input", () => {
    output.textContent = invertirTexto(input.value);
});

// Copiar con mensaje interno
copyBtn.addEventListener("click", () => {
    const texto = output.textContent;
    if (!texto) return;

    navigator.clipboard.writeText(texto).then(() => {
        mostrarMensaje("Texto invertido copiado");
    });
});

// Limpiar
clearBtn.addEventListener("click", () => {
    input.value = "";
    output.textContent = "";
});

// Mostrar mensaje
function mostrarMensaje(texto) {
    message.textContent = texto;
    message.classList.add("show");

    setTimeout(() => {
        message.classList.remove("show");
    }, 2000);
}