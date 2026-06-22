let menores = 0;
let iguales = 0;
let mayores = 0;

for (let i = 1; i <= 10; i++) {
    let temp = parseInt(prompt("Ingrese la temperatura #" + i + ":"));

    if (temp < 0) {
        menores++;
    } else if (temp === 0) {
        iguales++;
    } else {
        mayores++;
    }
}

document.write("<h3>Reporte de temperaturas:</h3>");
document.write("Temperaturas menores que 0°C: " + menores + "<br>");
document.write("Temperaturas iguales a 0°C: " + iguales + "<br>");
document.write("Temperaturas mayores que 0°C: " + mayores);