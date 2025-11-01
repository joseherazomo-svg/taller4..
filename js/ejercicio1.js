document.addEventListener("DOMContentLoaded", function() {
    
    var h1 = crearElemento("h1");
    var strong1 = crearElemento("strong");
    adicionarTextoAtag("HTML: Lenguaje de Contenido", strong1);
    adicionarTagAcontenedor(strong1, h1);
    adicionarTagABody(h1);

    
    var p1 = crearElemento("p");
    p1.innerHTML = 'El <strong>HTML</strong> (HyperText Markup Language) es el lenguaje estándar para la creación de páginas web. Su función principal es <em>estructurar y dar formato al contenido,</em> permitiendo que los navegadores lo interpreten correctamente.';
    adicionarTagABody(p1);

    var h2 = crearTagConTexto("h2", "No es un lenguaje de programación");
    adicionarTagABody(h2);

    
    var p2 = crearElemento("p");
    p2.innerHTML = 'A menudo, los estudiantes confunden HTML con un lenguaje de programación. Sin embargo, HTML <strong>no permite ejecutar lógica,</strong> ni crear algoritmos, ni hacer operaciones matemáticas. Su objetivo es <em>describir el contenido</em> y cómo este se organiza en una página web.';
    adicionarTagABody(p2);

    
    var h3 = crearTagConTexto("h3", "El concepto de marcado");
    adicionarTagABody(h3);

    
    var p3 = crearElemento("p");
    p3.innerHTML = 'HTML funciona mediante <strong>etiquetas</strong> o <em>tags</em> que rodean el contenido y le otorgan significado. Por ejemplo, la etiqueta &lt;p&gt; indica que el texto es un párrafo, mientras que &lt;h1&gt; indica un encabezado principal.';
    adicionarTagABody(p3);

   
    var h4 = crearTagConTexto("h4", "Estructura básica");
    adicionarTagABody(h4);

    var p4 = crearElemento("p");
    p4.innerHTML = 'Una página HTML comienza con la declaración &lt;!DOCTYPE html&gt;, seguida por las secciones <strong>&lt;head&gt;</strong> y <strong>&lt;body&gt;</strong>. En el <em>head</em> se definen los metadatos, mientras que en el <em>body</em> se coloca el contenido visible.';
    adicionarTagABody(p4);

    var h5 = crearTagConTexto("h5", "El rol de HTML en la web");
    adicionarTagABody(h5);

    var p5 = crearElemento("p");
    p5.innerHTML = 'En el ecosistema web, HTML es el esqueleto. Luego se complementa con <strong>CSS</strong> para estilos y <strong>JavaScript</strong> para la lógica y la interactividad.';
    adicionarTagABody(p5);

    var h6 = crearTagConTexto("h6", "Conclusión");
    adicionarTagABody(h6);

    var p6 = crearElemento("p");
    p6.innerHTML = 'Aprender HTML es fundamental para cualquier estudiante de desarrollo web. Recordemos: <strong>HTML no es programación,</strong> sino un <em>lenguaje de marcado</em> que define la estructura del contenido en la web.';
    adicionarTagABody(p6);

    var enlace = crearElemento("a");
    enlace.href = "../index.html";
    adicionarTextoAtag("Volver a la página principal", enlace);
    adicionarTagABody(enlace);
});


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
