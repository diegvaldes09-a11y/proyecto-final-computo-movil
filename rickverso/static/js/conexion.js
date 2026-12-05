// Detecta si el dispositivo pierde o recupera la conexion a internet
// y muestra un aviso, sin que la app se cierre ni deje de funcionar.

const banner = document.getElementById("banner-conexion");
const textoBanner = document.getElementById("texto-banner-conexion");

function mostrarSinInternet() {
    textoBanner.textContent = "⚠️ Sin conexión a internet. Puedes seguir viendo tus favoritos guardados y usar la cámara, pero la lista en vivo no estará disponible.";
    banner.classList.remove("oculto");
    banner.classList.remove("banner-ok");
    banner.classList.add("banner-alerta");
}

function mostrarConInternet() {
    textoBanner.textContent = "✅ Conexión a internet restaurada.";
    banner.classList.remove("banner-alerta");
    banner.classList.add("banner-ok");
    setTimeout(() => banner.classList.add("oculto"), 2500);
}

window.addEventListener("offline", mostrarSinInternet);
window.addEventListener("online", mostrarConInternet);

if (!navigator.onLine) {
    mostrarSinInternet();
}
