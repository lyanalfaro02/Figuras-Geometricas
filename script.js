function ocultarTodo() {
    document.querySelectorAll(".figura").forEach(figura => {
        figura.style.display = "none";
    });
}

function mostrarFigura(nombre) {

    ocultarTodo();

    document.getElementById(nombre).style.display = "block";

    document.getElementById("dibujo").innerHTML =
    {
        cuadrado: "🟦",
        rectangulo: "🟩",
        circulo: "🔵",
        triangulo: "🔺"
    }[nombre];
}

function mostrarResultado(area, perimetro) {

    document.getElementById("area").innerHTML =
        "Área: " + area.toFixed(2);

    document.getElementById("perimetro").innerHTML =
        "Perímetro: " + perimetro.toFixed(2);

    const mensajes = [
        "🎉 ¡Excelente trabajo!",
        "⭐ ¡Muy bien!",
        "🥳 ¡Lo lograste!",
        "🚀 ¡Sigue aprendiendo!"
    ];

    document.getElementById("mensaje").innerHTML =
        mensajes[Math.floor(Math.random() * mensajes.length)];
}

function calcularCuadrado() {

    let lado = Number(document.getElementById("lado").value);

    if (lado <= 0) {
        alert("Ingresa un valor válido.");
        return;
    }

    let area = lado * lado;
    let perimetro = 4 * lado;

    document.getElementById("procedimiento").innerHTML =
    `
    🟦 <b>Cuadrado</b><br><br>

    Área = lado × lado<br>
    Área = ${lado} × ${lado}<br>
    Área = ${area}<br><br>

    Perímetro = 4 × lado<br>
    Perímetro = 4 × ${lado}<br>
    Perímetro = ${perimetro}
    `;

    mostrarResultado(area, perimetro);
}

function calcularRectangulo() {

    let base = Number(document.getElementById("baseR").value);
    let altura = Number(document.getElementById("alturaR").value);

    if (base <= 0 || altura <= 0) {
        alert("Ingresa valores válidos.");
        return;
    }

    let area = base * altura;
    let perimetro = 2 * (base + altura);

    document.getElementById("procedimiento").innerHTML =
    `
    🟩 <b>Rectángulo</b><br><br>

    Área = base × altura<br>
    Área = ${base} × ${altura}<br>
    Área = ${area}<br><br>

    Perímetro = 2 × (base + altura)<br>
    Perímetro = 2 × (${base} + ${altura})<br>
    Perímetro = ${perimetro}
    `;

    mostrarResultado(area, perimetro);
}

function calcularCirculo() {

    let radio = Number(document.getElementById("radio").value);

    if (radio <= 0) {
        alert("Ingresa un valor válido.");
        return;
    }

    let area = Math.PI * radio * radio;
    let perimetro = 2 * Math.PI * radio;

    document.getElementById("procedimiento").innerHTML =
    `
    🔵 <b>Círculo</b><br><br>

    Área = π × radio²<br>
    Área = 3.1416 × ${radio}²<br>
    Área = ${area.toFixed(2)}<br><br>

    Perímetro = 2 × π × radio<br>
    Perímetro = 2 × 3.1416 × ${radio}<br>
    Perímetro = ${perimetro.toFixed(2)}
    `;

    mostrarResultado(area, perimetro);
}

function calcularTriangulo() {

    let base = Number(document.getElementById("baseT").value);
    let altura = Number(document.getElementById("alturaT").value);

    let lado1 = Number(document.getElementById("lado1").value);
    let lado2 = Number(document.getElementById("lado2").value);
    let lado3 = Number(document.getElementById("lado3").value);

    if (
        base <= 0 ||
        altura <= 0 ||
        lado1 <= 0 ||
        lado2 <= 0 ||
        lado3 <= 0
    ) {
        alert("Ingresa valores válidos.");
        return;
    }

    let area = (base * altura) / 2;
    let perimetro = lado1 + lado2 + lado3;

    document.getElementById("procedimiento").innerHTML =
    `
    🔺 <b>Triángulo</b><br><br>

    Área = (base × altura) ÷ 2<br>
    Área = (${base} × ${altura}) ÷ 2<br>
    Área = ${area}<br><br>

    Perímetro = lado1 + lado2 + lado3<br>
    Perímetro = ${lado1} + ${lado2} + ${lado3}<br>
    Perímetro = ${perimetro}
    `;

    mostrarResultado(area, perimetro);
}

function limpiarTodo() {

    document.querySelectorAll("input").forEach(input => {
        input.value = "";
    });

    document.getElementById("area").innerHTML = "Área:";
    document.getElementById("perimetro").innerHTML = "Perímetro:";

    document.getElementById("procedimiento").innerHTML =
        "Aquí aparecerán los pasos.";

    document.getElementById("mensaje").innerHTML = "";

    document.getElementById("dibujo").innerHTML = "";

    ocultarTodo();
}