(function () {
  "use strict";

  const SERVICIOS = {
    residencial: {
      icono: "🏠",
      titulo: "Limpieza residencial",
      descripcion: "Dejamos tu casa o departamento limpio, fresco y listo para disfrutar, con un equipo de confianza que respeta tus espacios.",
      incluye: [
        "Limpieza de cocina, baños y habitaciones",
        "Barrido, trapeado y aspirado de pisos",
        "Desempolvado de muebles y superficies",
        "Limpieza de espejos y vidrios interiores"
      ],
      ideal: "casas, apartamentos y limpiezas semanales o quincenales."
    },
    comercial: {
      icono: "🏢",
      titulo: "Limpieza comercial",
      descripcion: "Mantenemos oficinas y locales con una imagen impecable para tus clientes y un ambiente agradable para tu equipo.",
      incluye: [
        "Limpieza de áreas de trabajo y recepción",
        "Mantenimiento de baños y áreas comunes",
        "Recolección y manejo de basura",
        "Horarios fuera de tu jornada laboral"
      ],
      ideal: "oficinas, clínicas, tiendas y restaurantes."
    },
    profunda: {
      icono: "🧽",
      titulo: "Limpieza profunda",
      descripcion: "Desinfección completa de cada rincón, incluso los que casi nunca se limpian, para empezar de cero.",
      incluye: [
        "Limpieza de zócalos, esquinas y rincones",
        "Interior de electrodomésticos y gabinetes",
        "Eliminación de sarro y grasa acumulada",
        "Desinfección de superficies de alto contacto"
      ],
      ideal: "mudanzas, remodelaciones o espacios que llevan tiempo sin limpiarse a fondo."
    },
    vidrios: {
      icono: "🪟",
      titulo: "Vidrios y fachadas",
      descripcion: "Cristales transparentes y superficies exteriores sin una sola mancha, para que tu espacio luzca siempre cuidado.",
      incluye: [
        "Limpieza de ventanas y marcos",
        "Lavado de fachadas y superficies exteriores",
        "Eliminación de polvo, manchas y residuos",
        "Acabado sin marcas ni rayones"
      ],
      ideal: "casas, edificios y locales con ventanales o fachadas de vidrio."
    },
    tapiceria: {
      icono: "🛋️",
      titulo: "Tapicería y alfombras",
      descripcion: "Un lavado que devuelve la vida y el color a tus muebles y alfombras, y elimina olores y manchas.",
      incluye: [
        "Lavado de sofás, sillas y colchones",
        "Limpieza profunda de alfombras",
        "Tratamiento de manchas difíciles",
        "Eliminación de ácaros y malos olores"
      ],
      ideal: "hogares con mascotas o niños, y muebles de uso diario."
    },
    desinfeccion: {
      icono: "🧴",
      titulo: "Desinfección",
      descripcion: "Usamos productos seguros que eliminan gérmenes y malos olores sin dañar a tu familia, tus mascotas ni tus superficies.",
      incluye: [
        "Desinfección de superficies y objetos",
        "Productos seguros para personas y mascotas",
        "Control de malos olores",
        "Atención especial a baños y cocinas"
      ],
      ideal: "hogares, oficinas y negocios que quieren un ambiente más saludable."
    }
  };

  function initServicios() {
    const modal = document.getElementById("modalServicio");
    const tarjetas = document.querySelectorAll(".card[data-servicio]");
    const refs = {
      icono: document.getElementById("modalIcono"),
      titulo: document.getElementById("modalTitulo"),
      descripcion: document.getElementById("modalDescripcion"),
      lista: document.getElementById("modalLista"),
      ideal: document.getElementById("modalIdeal"),
      cerrar: document.getElementById("modalCerrar"),
      cotizar: document.getElementById("modalCotizar")
    };

    const incompleto = !modal || typeof modal.showModal !== "function" ||
      Object.values(refs).some((el) => !el) || tarjetas.length === 0;
    if (incompleto) {
      console.warn("Servicios: estructura HTML incompleta o navegador sin soporte para <dialog>.");
      return;
    }

    let servicioActual = null;

    function abrir(clave) {
      const servicio = SERVICIOS[clave];
      if (!servicio) {
        console.error("Servicios: no existe información para", clave);
        return;
      }
      servicioActual = servicio;
      refs.icono.textContent = servicio.icono;
      refs.titulo.textContent = servicio.titulo;
      refs.descripcion.textContent = servicio.descripcion;
      refs.ideal.textContent = servicio.ideal;
      refs.lista.replaceChildren(
        ...servicio.incluye.map((texto) => {
          const li = document.createElement("li");
          li.textContent = texto;
          return li;
        })
      );
      modal.showModal();
      document.body.classList.add("modal-open");
    }

    function cerrar() {
      if (modal.open) modal.close();
    }

    tarjetas.forEach((tarjeta) => {
      tarjeta.addEventListener("click", () => abrir(tarjeta.dataset.servicio));
    });

    refs.cerrar.addEventListener("click", cerrar);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) cerrar();
    });

    modal.addEventListener("close", () => {
      document.body.classList.remove("modal-open");
    });

    refs.cotizar.addEventListener("click", () => {
      const select = document.getElementById("cmbServicio");
      if (select && servicioActual) {
        const existe = Array.from(select.options).some((o) => o.value === servicioActual.titulo);
        if (existe) {
          select.value = servicioActual.titulo;
          select.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }
      cerrar();
    });
  }

  document.addEventListener("DOMContentLoaded", initServicios);
})();
