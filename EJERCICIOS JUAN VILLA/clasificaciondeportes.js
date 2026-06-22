let ajedrez = parseInt(prompt("¿Cuántas personas practican Ajedrez?"));
let atletismo = parseInt(prompt("¿Cuántas personas practican Atletismo?"));
let futbol = parseInt(prompt("¿Cuántas personas practican Fútbol?"));
let gimnasia = parseInt(prompt("¿Cuántas personas practican Gimnasia?"));
let natacion = parseInt(prompt("¿Cuántas personas practican Natación?"));

let total = ajedrez + atletismo + futbol + gimnasia + natacion;

if (total === 400) {
    document.write(
        "<h3>Clasificación de deportes</h3>" +
        "Ajedrez: " + ajedrez + "<br>" +
        "Atletismo: " + atletismo + "<br>" +
        "Fútbol: " + futbol + "<br>" +
        "Gimnasia: " + gimnasia + "<br>" +
        "Natación: " + natacion
    );
} else {
    document.write("La cantidad total no es 400 personas. El total ingresado fue de: " + total);
}