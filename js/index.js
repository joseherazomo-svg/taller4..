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
    var titulo = crearTagConTexto("h1", "Menú Principal - Taller 4");
    adicionarTagABody(titulo);

    var contenedor = crearElemento("div");
    contenedor.style.textAlign = "center";

    var ejercicios = [
        { nombre: "Ejercicio 1", archivo: "html/ejercicio1.html" },
        { nombre: "Ejercicio 2", archivo: "html/ejercicio2.html" },
        { nombre: "Ejercicio 3", archivo: "html/ejercicio3.html" }
    ];

    ejercicios.forEach(e => {
        var btn = crearElemento("button");
        adicionarTextoAtag(e.nombre, btn);
        btn.onclick = function() {
            window.location.href = e.archivo;
        };
        adicionarTagAcontenedor(btn, contenedor);
    });

    adicionarTagABody(contenedor);
});

