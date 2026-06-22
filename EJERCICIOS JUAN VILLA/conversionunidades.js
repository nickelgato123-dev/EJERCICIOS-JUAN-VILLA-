let unidad = parseInt(prompt('Digite 1 para Millas - 2 para Kilometros - 3 para Metros'));
let cantidad = parseFloat(prompt('Digite el valor a convertir'));
let m, km, mt;

switch (unidad) {
    case 1:
        km = cantidad * 1.6093;
        mt = cantidad * 1609.34;
        document.write(cantidad + ' Millas, equivalen a ' + km + ' Kilometros, y a ' + mt + ' Metros');
        break;
    case 2:
        m = cantidad * 0.621371;
        mt = cantidad * 1000;
        document.write(cantidad + ' Kilometros, equivalen a ' + m + ' Millas, y a ' + mt + ' Metros');
        break;
    case 3:
        m = cantidad * 0.000621371;
        km = cantidad / 1000;
        document.write(cantidad + ' Metros equivalen a ' + m + ' Millas, y a ' + km + ' Kilometros');
        break;
    default:
        document.write('Valor Incorrecto');
        break;  
}