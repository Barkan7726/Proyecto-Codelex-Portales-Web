(function () {
  "use strict";

  const CORREO_DESTINO = "hola@codelex.com";

  const MENSAJES = {
    nombre: {
      valueMissing: "Escribe tu nombre.",
      tooShort: "El nombre debe tener al menos 3 caracteres.",
      patternMismatch: "El nombre solo puede contener letras."
    },
    email: {
      valueMissing: "Escribe tu correo electrónico.",
      typeMismatch: "Ingresa un correo válido (ej. nombre@correo.com).",
      patternMismatch: "Ingresa un correo válido (ej. nombre@correo.com)."
    },
    telefono: {
      valueMissing: "Escribe tu número de teléfono.",
      patternMismatch: "Usa de 8 a 15 dígitos; puedes incluir + , espacios o guiones."
    },
    espacio: {
      valueMissing: "Elige si es para tu hogar o tu empresa."
    },
    servicio: {
      valueMissing: "Selecciona un servicio."
    },
    mensaje: {
      valueMissing: "Cuéntanos qué necesitas.",
      tooShort: "El mensaje debe tener al menos 10 caracteres."
    }
  };

  function obtenerMensaje(campo) {
    const reglas = MENSAJES[campo.name] || {};
    for (const tipo in reglas) {
      if (campo.validity[tipo]) return reglas[tipo];
    }
    return campo.validationMessage;
  }

  function armarCorreo(form) {
    const valor = (nombre) => form.elements[nombre].value.trim();
    const espacio = form.querySelector('[name="espacio"]:checked');
    const asunto = `Solicitud de cotización: ${valor("servicio")}`;
    const cuerpo = [
      "Hola, me gustaría solicitar una cotización.",
      "",
      `Nombre: ${valor("nombre")}`,
      `Correo: ${valor("email")}`,
      `Teléfono: ${valor("telefono")}`,
      `Tipo de espacio: ${espacio ? espacio.value : ""}`,
      `Servicio de interés: ${valor("servicio")}`,
      "",
      "Mensaje:",
      valor("mensaje")
    ].join("\n");
    const params = `subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
    return {
      gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CORREO_DESTINO)}&su=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`,
      mailto: `mailto:${CORREO_DESTINO}?${params}`
    };
  }

  function initForm(form) {
    const status = form.querySelector("#form-status");
    const nombres = Object.keys(MENSAJES);

    const campos = nombres
      .map((n) => form.querySelector(`[name="${n}"]`))
      .filter(Boolean);

    if (campos.length !== nombres.length || !status) {
      console.warn("Formulario: estructura HTML incompleta.");
      return;
    }

    function mostrarError(campo, mensaje) {
      const caja = form.querySelector(`#error-${campo.name}`);
      if (caja) caja.textContent = mensaje;
      const controles = form.querySelectorAll(`[name="${campo.name}"]`);
      controles.forEach((c) => c.setAttribute("aria-invalid", String(mensaje !== "")));
    }

    function validar(campo) {
      const valido = campo.checkValidity();
      mostrarError(campo, valido ? "" : obtenerMensaje(campo));
      return valido;
    }

    function setStatus(texto, tipo) {
      status.textContent = texto;
      status.className = "form__status" + (tipo ? ` form__status--${tipo}` : "");
    }

    campos.forEach((campo) => {
      form.querySelectorAll(`[name="${campo.name}"]`).forEach((control) => {
        control.addEventListener("blur", () => validar(campo));
        const evento = control.type === "radio" || control.tagName === "SELECT" ? "change" : "input";
        control.addEventListener(evento, () => {
          if (control.getAttribute("aria-invalid") === "true" || evento === "change") validar(campo);
        });
      });
    });

    form.addEventListener("submit", (e) => {
      setStatus("", "");

      if (form.elements.sitio && form.elements.sitio.value) {
        e.preventDefault();
        return;
      }

      const resultados = campos.map(validar);
      const primerInvalido = campos.find((_, i) => !resultados[i]);

      if (primerInvalido) {
        e.preventDefault();
        primerInvalido.focus();
        setStatus("Revisa los campos marcados en rojo.", "error");
        return;
      }

      e.preventDefault();
      const enlaces = armarCorreo(form);
      const ventana = window.open(enlaces.gmail, "_blank", "noopener");
      if (!ventana) window.location.href = enlaces.mailto;
      setStatus(`Abrimos Gmail con el mensaje listo: solo presiona "Enviar" allí. Si no se abrió, escríbenos a ${CORREO_DESTINO}.`, "ok");
    });

    form.addEventListener("reset", () => {
      campos.forEach((campo) => mostrarError(campo, ""));
      setStatus("", "");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("frmContacto");
    if (form) initForm(form);
  });
})();
