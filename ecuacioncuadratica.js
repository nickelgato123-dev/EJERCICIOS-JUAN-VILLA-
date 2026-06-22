let a = parseInt(prompt('Ingrese el valor de a: '));
let b = parseInt(prompt('Ingrese el valor de b: '));
let c = parseInt(prompt('Ingrese el valor de c: '));

let discriminant = (b * b) - (4 * a * c);

if (discriminant > 0) {
    let x1 = (-b + discriminant ** (1/2)) / (2 * a);
    let x2 = (-b - discriminant ** (1/2)) / (2 * a);
    document.write('Hay dos soluciones reales:<br>');
    document.write('x1 = ' + x1 + '<br>');
    document.write('x2 = ' + x2);
} else if (discriminant === 0) {
    let x = (-b) / (2 * a);
    document.write('Hay únicamente una solución:<br>');
    document.write('x = ' + x);
} else {
    document.write('Hay dos soluciones no reales (complejas).');
}