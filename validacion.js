document.querySelector("#contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();

  let errores = [];

  if (nombre.length < 3) {
    errores.push("El nombre debe tener al menos 3 caracteres.");
  }

  const telefonoRegex = /^[0-9]{9}$/;
  if (!telefonoRegex.test(telefono)) {
    errores.push("El teléfono debe tener 9 dígitos.");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    errores.push("Introduce un email válido.");
  }

  if (mensaje.length < 10) {
    errores.push("El mensaje debe tener al menos 10 caracteres.");
  }

  if (errores.length > 0) {
    alert(errores.join("\n"));
  } else {
    alert("Formulario enviado correctamente 🎉");
    this.reset();
  }
});

