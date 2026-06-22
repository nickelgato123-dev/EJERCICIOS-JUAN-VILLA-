let num = parseInt(prompt('Digite un número de 6 cifras'));

let d6 = num % 10;
let coc = Math.trunc(num / 10);
let d5 = coc % 10;
coc = Math.trunc(coc / 10);
let d4 = coc % 10;
coc = Math.trunc(coc / 10);
let d3 = coc % 10;
coc = Math.trunc(coc / 10);
let d2 = coc % 10;
coc = Math.trunc(coc / 10);
let d1 = coc % 10;

document.write('La suma de las cifras centrales (d3+d4) es: ' + (d3 + d4) + '<br>');
document.write('La multiplicación del primero y el último (d1*d6) es: ' + (d1 * d6) + '<br>');
document.write('La resta (d2-d5) es: ' + (d2 - d5));