document.getElementById("btnEntrar").onclick = function() {
    const adminUser = "estudiante";
    const adminPass = "1234";

    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;
    let mensaje = document.getElementById("mensaje");

    if (user === adminUser && pass === adminPass) {
        mensaje.innerHTML = "Acceso Concedido ";
        mensaje.style.color = "green";
    } else {
        mensaje.innerHTML = "Datos incorrectos ";
        mensaje.style.color = "red";
    }
};