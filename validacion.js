// =============================================
// FUNCIÓN: Muestra alerta personalizada (tu diseño original)
// =============================================
function mostrarAlerta(mensaje, redireccion = null) {
    const fondo = document.createElement("div");
    fondo.style.position = "fixed";
    fondo.style.top = "0";
    fondo.style.left = "0";
    fondo.style.width = "100%";
    fondo.style.height = "100%";
    fondo.style.backgroundColor = "rgba(0,0,0,0.5)";
    fondo.style.zIndex = "9999";

    const caja = document.createElement("div");
    caja.style.position = "absolute";
    caja.style.top = "50%";
    caja.style.left = "50%";
    caja.style.transform = "translate(-50%, -50%)";
    caja.style.backgroundColor = "white";
    caja.style.padding = "20px";
    caja.style.borderRadius = "8px";
    caja.style.fontFamily = "sans-serif";
    caja.style.textAlign = "center";
    caja.style.boxShadow = "0px 4px 10px rgba(0,0,0,0.3)";
    caja.style.minWidth = "300px";

    const titulo = document.createElement("h3");
    titulo.innerText = "Rocktar Posting";
    titulo.style.marginTop = "0";
    titulo.style.fontSize = "19px";
    titulo.style.color = "#e92525";

    const texto = document.createElement("p");
    texto.innerText = mensaje;
    texto.style.color = "#666";
    texto.style.fontSize = "16px";

    const boton = document.createElement("button");
    boton.innerText = "Aceptar";
    boton.style.marginTop = "15px";
    boton.style.padding = "8px 20px";
    boton.style.cursor = "pointer";
    boton.style.border = "none";
    boton.style.backgroundColor = "#2b2626";
    boton.style.color = "white";
    boton.style.borderRadius = "4px";

    boton.onclick = function () {
        document.body.removeChild(fondo);
        if (redireccion) {
            window.location.href = redireccion;
        }
    };

    caja.appendChild(titulo);
    caja.appendChild(texto);
    caja.appendChild(boton);
    fondo.appendChild(caja);
    document.body.appendChild(fondo);
}


// =============================================
// URL de tu servidor Node.js
// =============================================
const SERVIDOR = 'http://localhost:3000';


document.addEventListener("DOMContentLoaded", function () {

    // =============================================
    // 🔐 LOGIN — formulario.htm
    // =============================================
    const btnLogin = document.getElementById("btn-login-test");

    if (btnLogin) {
        btnLogin.addEventListener("click", async function (e) {
            e.preventDefault();

            const username = document.getElementById("user-field").value.trim();
            const password = document.getElementById("pass-field").value.trim();

            // Validación en el frontend
            if (username === "" || password === "") {
                mostrarAlerta("Por favor, ingresa tu usuario y contraseña.");
                return;
            }

            try {
                // Enviar al servidor para verificar en la base de datos
                const res = await fetch(`${SERVIDOR}/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });

                const data = await res.json();

                if (data.ok) {
                    // Login correcto → redirigir a la página principal
                    mostrarAlerta(data.mensaje, "proyecto.htm");
                } else {
                    // Error de credenciales
                    mostrarAlerta(data.mensaje);
                }

            } catch (error) {
                mostrarAlerta("No se pudo conectar con el servidor. ¿Está corriendo Node.js?");
            }
        });
    }


    // =============================================
    // 📥 REGISTRO — formulariosec.htm
    // =============================================
    const emailField = document.getElementById("email");

    if (emailField) {
        const formRegistro = emailField.closest("form");

        formRegistro.addEventListener("submit", async function (e) {
            e.preventDefault();

            const username  = document.getElementById("username").value.trim();
            const email     = emailField.value.trim();
            const password  = document.getElementById("password").value.trim();
            const terminos  = formRegistro.querySelector("input[type='checkbox'][required]").checked;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            // Validaciones en el frontend (igual que antes)
            if (username.length < 3) {
                mostrarAlerta("El nombre de usuario debe tener al menos 3 caracteres.");
                return;
            }
            if (!emailRegex.test(email)) {
                mostrarAlerta("Por favor, ingresa un correo electrónico válido.");
                return;
            }
            if (password.length < 6) {
                mostrarAlerta("La contraseña debe tener al menos 6 caracteres.");
                return;
            }
            if (!terminos) {
                mostrarAlerta("Debes aceptar los términos y condiciones.");
                return;
            }

            try {
                // Enviar datos al servidor para guardar en MySQL
                const res = await fetch(`${SERVIDOR}/registro`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, email, password })
                });

                const data = await res.json();

                if (data.ok) {
                    // Registro exitoso → redirigir a la página principal
                    mostrarAlerta(data.mensaje, "proyecto.htm");
                } else {
                    mostrarAlerta(data.mensaje);
                }

            } catch (error) {
                mostrarAlerta("No se pudo conectar con el servidor. ¿Está corriendo Node.js?");
            }
        });
    }
});
