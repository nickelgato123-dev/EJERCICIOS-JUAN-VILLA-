const contraseñaCorrecta = "1234";
let intentos = 0;

while (intentos < 3) {
    let contraseña = prompt("Introduce la contraseña:");

    if (contraseña === contraseñaCorrecta) {
        alert("Acceso concedido");
        break;
    } else {
        intentos++;
        if (intentos === 3) {
            alert("Alerta, intruso");
        } else {
            alert("Acceso denegado. Intentos restantes: " + (3 - intentos));
        }
    }
}