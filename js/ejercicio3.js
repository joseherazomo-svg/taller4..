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
    var estudiantes = [];

    var titulo = crearTagConTexto("h1", "Registro de Estudiantes");
    adicionarTagABody(titulo);

    var nombre = crearElemento("input");
    nombre.placeholder = "Nombre";
    var edad = crearElemento("input");
    edad.placeholder = "Edad";
    edad.type = "number";
    var id = crearElemento("input");
    id.placeholder = "Identificación";

    [nombre, edad, id].forEach(input => adicionarTagABody(input));

    var btnAgregar = crearElemento("button");
    adicionarTextoAtag("Agregar Estudiante", btnAgregar);
    adicionarTagABody(btnAgregar);

    var btnBuscar = crearElemento("button");
    adicionarTextoAtag("Buscar Estudiante", btnBuscar);
    adicionarTagABody(btnBuscar);

    var resultado = crearElemento("p");
    adicionarTagABody(resultado);

    btnAgregar.onclick = function() {
        if (!nombre.value || !edad.value || !id.value) {
            resultado.innerText = "Completa todos los campos.";
            return;
        }
        estudiantes.push({
            nombre: nombre.value,
            edad: parseInt(edad.value),
            id: id.value
        });
        resultado.innerText = "Estudiante agregado correctamente.";
        nombre.value = edad.value = id.value = "";
    };

    btnBuscar.onclick = function() {
        var encontrado = estudiantes.find(e => e.id === id.value);
        if (encontrado) {
            resultado.innerText = `Nombre: ${encontrado.nombre}, Edad: ${encontrado.edad}, ID: ${encontrado.id}`;
        } else {
            resultado.innerText = "Estudiante no encontrado.";
        }
    };

   var enlace = crearElemento("a");
    enlace.href = "../index.html";
    adicionarTextoAtag("Volver a la página principal", enlace);
    adicionarTagABody(enlace);
});

