let continuar = true;

while (continuar) {
    let cantidad = parseInt(prompt("Ingrese la cantidad de huevos:"));
    let tipo = prompt("Ingrese el tipo de huevo (A, AA o AAA)").toUpperCase();
    let dia = prompt("Ingrese el día de la compra").toLowerCase();
    let frecuente = prompt("¿El cliente es frecuente? (si/no)").toLowerCase();

    let precio = 0;

    if (tipo === "A") {
        precio = 600;
    } else if (tipo === "AA") {
        precio = 700;
    } else if (tipo === "AAA") {
        precio = 750;
    } else {
        alert("Tipo de huevo incorrecto");
        continue;
    }

    let subtotal = cantidad * precio;
    let descuento = 0;

    if (cantidad >= 30 && cantidad <= 45) {
        descuento = 0.10;
    } else if (cantidad >= 46 && cantidad <= 70) {
        descuento = 0.15;
    } else if (cantidad >= 71 && cantidad <= 100) {
        descuento = 0.20;
    } else if (cantidad > 100) {
        descuento = 0.25;
    }

    if (frecuente === "si") {
        descuento += 0.025;
    }

    let total = subtotal - (subtotal * descuento);

    if (["lunes", "martes", "miercoles", "miércoles", "jueves", "viernes"].includes(dia)) {
        total *= 1.05; // Recargo del 5%
    } else if (dia === "sabado" || dia === "sábado") {
        total *= 0.95; // Descuento del 5%
    } else if (dia !== "domingo") {
        alert("Día inválido");
        continue;
    }

    alert(
        "Subtotal: $" + subtotal +
        "\nDescuento aplicado: " + (descuento * 100) + "%" +
        "\nTotal a pagar: $" + total.toFixed(2)
    );

    let respuesta = prompt("¿Desea realizar otra compra? (si/no)").toLowerCase();
    if (respuesta === "no") {
        continuar = false;
        alert("Gracias por su compra, ¡que tenga un buen día!");
    }
}