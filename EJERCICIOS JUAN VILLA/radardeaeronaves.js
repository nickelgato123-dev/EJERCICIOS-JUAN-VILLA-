let numero, d1, d2, d3, d4;

do {
    numero = Number(prompt("Ingrese un número de radar de 4 dígitos:"));
    if (numero < 1000 || numero > 9999) {
        alert("Error: el número debe tener exactamente 4 dígitos.");
    }
} while (numero < 1000 || numero > 9999);

d1 = Math.floor(numero / 1000);
d2 = Math.floor(numero / 100) % 10;
d3 = Math.floor(numero / 10) % 10;
d4 = numero % 10;

// Validación de aeronave en el aire
if (d1 % 2 === 0) {
    document.write("<strong>Estado:</strong> Hay aeronave en el aire <br>");
} else {
    document.write("<strong>Estado:</strong> No hay aeronave en el aire <br>");
}

// Tipo de aeronave
let tipoAvion = "";
switch(d2) {
    case 1: tipoAvion = "Avión militar"; break;
    case 2: tipoAvion = "Avión civil de carga"; break;
    case 3: tipoAvion = "Avión civil de pasajeros"; break;
    case 4: tipoAvion = "Aeronave sin permiso"; break;
    case 5: tipoAvion = "Aeronave de supertransporte"; break;
    case 6: tipoAvion = "Aeronave enemiga"; break;
    case 7: tipoAvion = "Avión mixto"; break;
    case 8: tipoAvion = "Helicóptero"; break;
    case 9: tipoAvion = "Globo aerostático"; break;
    default: tipoAvion = "Dirigible"; break;
}
document.write("<strong>Tipo:</strong> " + tipoAvion + "<br>");

// Distancia
document.write("<strong>Distancia:</strong> " + d3 + " km <br>");

// Dirección
let direccion = "";
if (d4 === 0 || d4 === 1) direccion = "Norte";
else if (d4 === 2 || d4 === 3) direccion = "Sur";
else if (d4 === 4 || d4 === 5) direccion = "Oriente";
else if (d4 === 6 || d4 === 7) direccion = "Occidente";
else direccion = "Desconocida";

document.write("<strong>Dirección:</strong> " + direccion + "<br>");