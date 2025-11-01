function crearElemento(tag) {
    return document.createElement(tag);
}

function adicionarTextoAtag(texto, tag) {
    tag.innerText = texto;
}

function adicionarTagAcontenedor(tag, contenedor) {
    contenedor.appendChild(tag);
}

function adicionarTagABody(tag) {
    document.body.appendChild(tag);
}

function crearTagConTexto(tag, texto) {
    var t = crearElemento(tag);
    adicionarTextoAtag(texto, t);
    return t;
}

function crearTagConTextoAdicionarBody(tag, texto) {
    var t = crearTagConTexto(tag, texto);
    adicionarTagABody(t);
}

document.addEventListener("DOMContentLoaded", function() {
    var numeroSecreto = Math.floor(Math.random() * 100) + 1;

    var titulo = crearTagConTexto("h1", "Adivina el número (1-100)");
    adicionarTagABody(titulo);

    var input = crearElemento("input");
    input.type = "number";
    input.placeholder = "Escribe un número";
    adicionarTagABody(input);

    var boton = crearElemento("button");
    adicionarTextoAtag("Comprobar", boton);
    adicionarTagABody(boton);

    var resultado = crearElemento("p");
    adicionarTagABody(resultado);

    boton.onclick = function() {
        var valor = parseInt(input.value);
        if (isNaN(valor)) {
            resultado.innerText = "Por favor, ingresa un número válido.";
        } else if (valor > numeroSecreto) {
            resultado.innerText = "Más bajo ⬇️";
        } else if (valor < numeroSecreto) {
            resultado.innerText = "Más alto ⬆️";
        } else {
            resultado.innerText = "¡Correcto! 🎉 El número era " + numeroSecreto;
        }
    };

    var enlace = crearElemento("a");
    enlace.href = "../index.html";
    adicionarTextoAtag("Volver a la página principal", enlace);
    adicionarTagABody(enlace);
});

