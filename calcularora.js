var pantalla = document.getElementById("pantalla");

window.onload = function () {
    mostrarHistorial();
};

function agregar(valor) {
    pantalla.value += valor;
}

function limpiar() {
    pantalla.value = "";
}

function calcular() {

    if (pantalla.value === "") {
        alert("Ingrese una operación.");
        return;
    }

    try {

        var expresion = pantalla.value;
        var resultado = eval(expresion);

        pantalla.value = resultado;

        guardarHistorial(
            expresion + " = " + resultado
        );

    } catch (error) {

        alert("Operación inválida");
    }
}

function guardarHistorial(operacion) {

    var historial =
        JSON.parse(
            localStorage.getItem("historial")
        ) || [];

    historial.push(operacion);

    localStorage.setItem(
        "historial",
        JSON.stringify(historial)
    );

    mostrarHistorial();
}

function mostrarHistorial() {

    var historial =
        JSON.parse(
            localStorage.getItem("historial")
        ) || [];

    var lista =
        document.getElementById("listaHistorial");

    lista.innerHTML = "";

    for (var i = 0; i < historial.length; i++) {

        var li = document.createElement("li");

        li.textContent = historial[i];

        lista.appendChild(li);
    }
}

function eliminarHistorial() {

    if (confirm("¿Desea eliminar todo el historial?")) {

        localStorage.removeItem("historial");

        mostrarHistorial();
    }
}