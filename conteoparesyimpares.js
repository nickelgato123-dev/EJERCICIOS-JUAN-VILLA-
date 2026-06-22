let numeros = [];
let pares = 0;
let impares = 0;
let posicion = 0;

while (true) {
    let numero = prompt("Digite un número (deje vacío o ponga 0 para terminar):");

    if (numero == 0 || numero === "" || numero === null) {
        break;
    }

    let numEntero = parseInt(numero);
    numeros[posicion] = numEntero;
    posicion++;

    if (numEntero % 2 === 0) {
        pares++;
    } else {
        impares++;
    }
}

alert("Array completo: [" + numeros + "]");
alert("Cantidad de números pares: " + pares);
alert("Cantidad de números impares: " + impares);