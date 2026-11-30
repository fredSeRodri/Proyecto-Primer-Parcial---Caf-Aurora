console.log("Café Aurora - Scripts cargados correctamente...");


// 1. MENÚ HAMBURGUESA (Móvil)

const menuToggle = document.getElementById("menuToggle");
const navPrincipal = document.getElementById("navPrincipal");

if (menuToggle) {
  menuToggle.addEventListener("click", function () {
    navPrincipal.classList.toggle("activo");
  });
}

// ==========================================
// 2. CAMBIO DE TEMA (Claro/Oscuro)
// ==========================================
const btnTema = document.getElementById("btnTema");

if (btnTema) {
  btnTema.addEventListener("click", function () {
    document.body.classList.toggle("tema-oscuro");

    // Cambiar el texto del botón
    if (document.body.classList.contains("tema-oscuro")) {
      btnTema.textContent = "☀️ Tema";
    } else {
      btnTema.textContent = "🌙 Tema";
    }
  });
}

// ==========================================
// 3. ACORDEÓN INTERACTIVO (Página Menú)
// ==========================================
const acordeonItems = document.querySelectorAll(".acordeon-item");

acordeonItems.forEach(function (item) {
  const header = item.querySelector(".acordeon-header");

  header.addEventListener("click", function () {
    // Cerrar otros acordeones
    acordeonItems.forEach(function (otherItem) {
      if (otherItem !== item) {
        otherItem.classList.remove("activo");
      }
    });

    // Alternar el actual
    item.classList.toggle("activo");
  });
});

// ==========================================
// 4. VALIDACIÓN DE FORMULARIO (Página Contacto)
// ==========================================
const formulario = document.getElementById("formularioContacto");
const mensajeDiv = document.getElementById("mensajeFormulario");

// Objeto para almacenar los datos
const datos = {
  nombre: "",
  email: "",
  telefono: "",
  mensaje: "",
};

// Capturar inputs en tiempo real
const nombreInput = document.getElementById("nombre");
const emailInput = document.getElementById("email");
const telefonoInput = document.getElementById("telefono");
const mensajeInput = document.getElementById("mensaje");

if (nombreInput)
  nombreInput.addEventListener("input", function (e) {
    datos.nombre = e.target.value;
  });
if (emailInput)
  emailInput.addEventListener("input", function (e) {
    datos.email = e.target.value;
  });
if (telefonoInput)
  telefonoInput.addEventListener("input", function (e) {
    datos.telefono = e.target.value;
  });
if (mensajeInput)
  mensajeInput.addEventListener("input", function (e) {
    datos.mensaje = e.target.value;
  });

// Evento submit del formulario
if (formulario) {
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault(); // Evitar recarga de página

    // Destructuring
    const { nombre, email, telefono, mensaje } = datos;

    // Validaciones
    if (nombre === "" || email === "" || telefono === "" || mensaje === "") {
      mostrarError("Todos los campos son obligatorios.");
      return;
    }

    if (!validarEmail(email)) {
      mostrarError("Por favor, ingrese un correo electrónico válido.");
      return;
    }

    if (telefono.length < 10) {
      mostrarError("El teléfono debe tener al menos 10 dígitos.");
      return;
    }

    if (mensaje.length < 10) {
      mostrarError("El mensaje debe tener al menos 10 caracteres.");
      return;
    }

    // Si todo está correcto
    mostrarExito(
      "¡Mensaje enviado correctamente! Nos pondremos en contacto contigo pronto.",
    );
    formulario.reset();

    // Limpiar objeto datos
    datos.nombre = "";
    datos.email = "";
    datos.telefono = "";
    datos.mensaje = "";
  });
}

// Función para mostrar error
function mostrarError(mensaje) {
  if (mensajeDiv) {
    mensajeDiv.innerHTML = `<div class="error">${mensaje}</div>`;

    setTimeout(function () {
      mensajeDiv.innerHTML = "";
    }, 5000);
  }
}

// Función para mostrar éxito
function mostrarExito(mensaje) {
  if (mensajeDiv) {
    mensajeDiv.innerHTML = `<div class="correcto">${mensaje}</div>`;

    setTimeout(function () {
      mensajeDiv.innerHTML = "";
    }, 5000);
  }
}

// Función para validar email
function validarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// ==========================================
// 5. ANIMACIÓN AL HACER SCROLL
// ==========================================
window.addEventListener("scroll", function () {
  const header = document.querySelector(".header-principal");

  if (window.scrollY > 100) {
    header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.4)";
  } else {
    header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.3)";
  }
});

console.log("Todas las funcionalidades JavaScript están activas.");
