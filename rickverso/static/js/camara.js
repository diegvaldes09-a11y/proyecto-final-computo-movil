// Dos formas de agregar una foto:
// 1) Tomar foto con la camara: pide permiso explicito con getUserMedia,
//    explicando antes para que se usa (texto de ayuda en la pantalla), y
//    sin romper la app si el usuario lo niega (solo se muestra un aviso
//    y queda disponible la opcion de galeria).
// 2) Subir una foto existente desde la galeria: usa el selector de
//    archivos normal, que NO pide permiso de camara.
// En ambos casos la foto se guarda en el servidor (SQLite) para que siga
// ahi aunque se cierre y se vuelva a abrir la app.

const videoCamara = document.getElementById("video-camara");
const lienzoCaptura = document.getElementById("lienzo-captura");
const previewFoto = document.getElementById("preview-foto");
const textoSinFoto = document.getElementById("texto-sin-foto");
const mensajeCamara = document.getElementById("mensaje-camara");

const btnTomarFoto = document.getElementById("btn-tomar-foto");
const btnCapturar = document.getElementById("btn-capturar");
const btnCancelarCamara = document.getElementById("btn-cancelar-camara");
const btnElegirGaleria = document.getElementById("btn-elegir-galeria");
const inputGaleria = document.getElementById("input-galeria");
const btnQuitarFoto = document.getElementById("btn-quitar-foto");

let streamActivo = null;

function mostrarBotonesNormales() {
    btnTomarFoto.classList.remove("oculto");
    btnElegirGaleria.classList.remove("oculto");
    btnCapturar.classList.add("oculto");
    btnCancelarCamara.classList.add("oculto");
    videoCamara.classList.add("oculto");
}

function detenerCamara() {
    if (streamActivo) {
        streamActivo.getTracks().forEach((pista) => pista.stop());
        streamActivo = null;
    }
    videoCamara.srcObject = null;
}

// --- Opcion 1: tomar foto con la camara (pide permiso) ---

btnTomarFoto.addEventListener("click", async () => {
    // Explicamos para que se usa el permiso ANTES de pedirlo.
    mensajeCamara.textContent = "RickVerso va a pedirte permiso de cámara solo para tomar esta foto...";

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        mensajeCamara.textContent = "Tu navegador no soporta cámara desde la web. Usa 'Subir desde la galería'.";
        return;
    }

    try {
        streamActivo = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: "environment" },
            audio: false,
        });

        videoCamara.srcObject = streamActivo;
        videoCamara.classList.remove("oculto");
        previewFoto.classList.add("oculto");
        textoSinFoto.classList.add("oculto");
        btnTomarFoto.classList.add("oculto");
        btnElegirGaleria.classList.add("oculto");
        btnCapturar.classList.remove("oculto");
        btnCancelarCamara.classList.remove("oculto");
        mensajeCamara.textContent = "Apunta la cámara y presiona Capturar.";
    } catch (error) {
        // El usuario nego el permiso, no hay camara disponible, o ya lo
        // habia bloqueado antes. La app sigue funcionando normal: solo
        // avisamos y dejamos lista la opcion de galeria.
        detenerCamara();
        mostrarBotonesNormales();

        if (error && error.name === "NotAllowedError") {
            mensajeCamara.textContent = "No diste permiso de cámara. Puedes subir una foto desde la galería, o activar el permiso de cámara en los ajustes de tu navegador si cambias de opinión.";
        } else if (error && error.name === "NotFoundError") {
            mensajeCamara.textContent = "No se encontró una cámara en este dispositivo. Usa 'Subir desde la galería'.";
        } else {
            mensajeCamara.textContent = "No se pudo abrir la cámara. Usa 'Subir desde la galería'.";
        }
    }
});

btnCapturar.addEventListener("click", () => {
    if (!streamActivo) return;

    const ancho = videoCamara.videoWidth || 480;
    const alto = videoCamara.videoHeight || 480;
    lienzoCaptura.width = ancho;
    lienzoCaptura.height = alto;

    const contexto = lienzoCaptura.getContext("2d");
    contexto.drawImage(videoCamara, 0, 0, ancho, alto);
    const imagenData = lienzoCaptura.toDataURL("image/jpeg", 0.85);

    detenerCamara();
    mostrarBotonesNormales();
    mostrarFotoYGuardarla(imagenData);
});

btnCancelarCamara.addEventListener("click", () => {
    detenerCamara();
    mostrarBotonesNormales();
    mensajeCamara.textContent = "";
});

// --- Opcion 2: subir foto existente de la galeria (no pide camara) ---

btnElegirGaleria.addEventListener("click", () => {
    inputGaleria.click();
});

inputGaleria.addEventListener("change", (evento) => {
    const archivo = evento.target.files && evento.target.files[0];

    // El usuario cerro el selector sin elegir nada: no pasa nada malo.
    if (!archivo) {
        return;
    }

    if (!archivo.type.startsWith("image/")) {
        mensajeCamara.textContent = "Eso no parece una imagen. Intenta de nuevo.";
        return;
    }

    try {
        const lector = new FileReader();

        lector.onload = () => {
            mostrarFotoYGuardarla(lector.result);
        };

        lector.onerror = () => {
            mensajeCamara.textContent = "No se pudo leer la foto. Intenta de nuevo.";
        };

        lector.readAsDataURL(archivo);
    } catch (error) {
        mensajeCamara.textContent = "Ocurrió un problema al cargar la foto, pero la app sigue funcionando.";
    }
});

// --- Comun: mostrar la foto en pantalla y guardarla en el servidor ---

function mostrarFotoYGuardarla(imagenData) {
    previewFoto.src = imagenData;
    previewFoto.classList.remove("oculto");
    textoSinFoto.classList.add("oculto");
    btnQuitarFoto.classList.remove("oculto");
    mensajeCamara.textContent = "Guardando foto...";

    fetch("/api/foto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imagen_data: imagenData }),
    })
        .then((respuesta) => respuesta.json())
        .then(() => {
            mensajeCamara.textContent = "✅ Foto guardada. Seguirá aquí aunque cierres la app.";
        })
        .catch(() => {
            mensajeCamara.textContent = "La foto se ve en pantalla, pero no se pudo guardar (revisa tu conexión).";
        });
}

btnQuitarFoto.addEventListener("click", () => {
    previewFoto.src = "";
    previewFoto.classList.add("oculto");
    textoSinFoto.classList.remove("oculto");
    btnQuitarFoto.classList.add("oculto");
    mensajeCamara.textContent = "";
    inputGaleria.value = "";

    fetch("/api/foto", { method: "DELETE" }).catch(() => {});
});