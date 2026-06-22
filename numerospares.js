let cantidadPares = 0;

while (true) {
    let numero = parseInt(prompt("Introduce un número par (o un impar para terminar):"));

    if (numero % 2 === 0) {
        cantidadPares++;
    } else {
        break;
    }
}

alert("Cantidad de números pares consecutivos ingresados: " + cantidadPares);