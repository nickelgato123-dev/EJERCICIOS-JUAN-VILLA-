let n = parseInt(prompt("Ingrese el valor de N"));
let x = parseInt(prompt("Ingrese el valor de X"));

let suma = 0;
let exponente = 2;

while (exponente <= n) {
    suma = suma + (x ** exponente) / exponente;
    exponente = exponente + 2;
}

alert("El resultado de la suma de la serie es: " + suma);