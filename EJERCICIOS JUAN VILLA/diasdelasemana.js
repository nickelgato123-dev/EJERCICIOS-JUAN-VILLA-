let dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
let numero = parseInt(prompt("Digite un número del 1 al 7:"));

if (numero >= 1 && numero <= 7) {
    alert("El día correspondiente es: " + dias[numero - 1]);
} else {
    alert("Número no válido. Debe ser entre 1 y 7.");
}