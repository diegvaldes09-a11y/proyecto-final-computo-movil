// Pantalla principal: lista de personajes traidos en vivo desde la API
// publica de Rick and Morty, respetando los ajustes guardados por el
// usuario (cantidad a mostrar y filtro por estado). Muestra un indicador
// de carga mientras llegan los datos, un mensaje de error con boton
// "Reintentar" si falla (por ejemplo sin internet), y una pantalla de
// detalle con 4+ datos al tocar un elemento, con boton para guardarlo
// como favorito en la base de datos local (SQLite).

const cargando = document.getElementById("cargando-api");
const errorApi = document.getElementById("error-api");
const textoErrorApi = document.getElementById("texto-error-api");
const btnReintentar = document.getElementById("btn-reintentar");
const vistaLista = document.getElementById("vista-lista-api");
const vistaDetalle = document.getElementById("vista-detalle-api");
const listaContenedor = document.getElementById("lista-personajes");
const btnVolver = document.getElementById("btn-volver-lista");
const btnGuardarFavorito = document.getElementById("btn-guardar-favorito");
const mensajeFavorito = document.getElementById("mensaje-favorito");

// Ajustes guardados por el usuario, inyectados por Flask en data-* attributes.
const cantidadPersonajes = parseInt(vistaLista.dataset.cantidad, 10) || 20;
const estadoPreferido = vistaLista.dataset.estado || "todos";

let personajesApi = [];
let indiceActual = null;

function mostrarCargando() {
    errorApi.classList.add("oculto");
    vistaLista.classList.remove("oculto");
    listaContenedor.innerHTML = "";
    cargando.classList.remove("oculto");
}

function mostrarError(mensaje) {
    cargando.classList.add("oculto");
    textoErrorApi.textContent = mensaje;
    errorApi.classList.remove("oculto");
}

function renderizarLista(datos) {
    listaContenedor.innerHTML = "";

    datos.forEach((p, indice) => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta-gasolinera";
        tarjeta.innerHTML = `
            <img src="${p.image}" alt="${p.name}" class="imagen-personaje">
            <div class="info-gasolinera">
                <strong>${p.name}</strong>
                <div class="texto-secundario">${p.species} · ${p.status}</div>
            </div>
        `;
        tarjeta.addEventListener("click", () => mostrarDetalle(indice));
        listaContenedor.appendChild(tarjeta);
    });
}

function mostrarDetalle(indice) {
    indiceActual = indice;
    const p = personajesApi[indice];

    document.getElementById("detalle-nombre").textContent = p.name;
    document.getElementById("detalle-especie").textContent = p.species;
    document.getElementById("detalle-estado").textContent = p.status;
    document.getElementById("detalle-genero").textContent = p.gender;
    document.getElementById("detalle-ubicacion").textContent = p.location ? p.location.name : "Desconocida";
    document.getElementById("detalle-imagen").src = p.image;
    mensajeFavorito.textContent = "";

    vistaLista.classList.add("oculto");
    vistaDetalle.classList.remove("oculto");
    window.scrollTo(0, 0);
}

btnVolver.addEventListener("click", () => {
    vistaDetalle.classList.add("oculto");
    vistaLista.classList.remove("oculto");
});

btnGuardarFavorito.addEventListener("click", () => {
    if (indiceActual === null) return;
    const p = personajesApi[indiceActual];

    fetch("/api/favoritos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            api_id: p.id,
            nombre: p.name,
            especie: p.species,
            estado: p.status,
            genero: p.gender,
            ubicacion: p.location ? p.location.name : "Desconocida",
            imagen_url: p.image,
        }),
    })
        .then((respuesta) => respuesta.json())
        .then(() => {
            mensajeFavorito.textContent = "✅ Guardado en tus favoritos (disponible sin internet).";
        })
        .catch(() => {
            mensajeFavorito.textContent = "No se pudo guardar. Revisa tu conexión.";
        });
});

btnReintentar.addEventListener("click", () => {
    cargarPersonajes();
});

function cargarPersonajes() {
    mostrarCargando();

    // Arma la URL de la API publica aplicando el filtro de estado guardado
    // en Ajustes (valores: "alive", "dead", "unknown"; "todos" = sin filtro).
    let urlApi = "https://rickandmortyapi.com/api/character";
    if (estadoPreferido && estadoPreferido !== "todos") {
        urlApi += `?status=${encodeURIComponent(estadoPreferido)}`;
    }

    fetch(urlApi)
        .then((respuesta) => {
            if (respuesta.status === 404) {
                // La API responde 404 cuando el filtro no encuentra resultados.
                return { results: [] };
            }
            if (!respuesta.ok) throw new Error("La API respondió con un error.");
            return respuesta.json();
        })
        .then((datos) => {
            cargando.classList.add("oculto");

            const personajes = datos.results || [];
            if (personajes.length === 0) {
                mostrarError("No hay personajes con ese filtro de estado. Cambia el filtro en Ajustes o reintenta.");
                return;
            }

            personajesApi = personajes.slice(0, cantidadPersonajes);
            renderizarLista(personajesApi);
        })
        .catch(() => {
            mostrarError("No se pudo conectar con la API. Revisa tu conexión a internet y presiona Reintentar.");
        });
}

cargarPersonajes();