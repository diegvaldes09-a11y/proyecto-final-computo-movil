# RickVerso

Aplicación web móvil (PWA) para explorar personajes del universo de Rick and
Morty en tiempo real, guardarlos como favoritos sin depender de internet, y
personalizar tu experiencia con ajustes y una foto de perfil.

## Descripción

RickVerso trae personajes desde una API pública en el momento en que abres
la pantalla principal, muestra un indicador de carga mientras llegan los
datos y un mensaje con botón "Reintentar" si no hay conexión. Al tocar un
personaje se abre su pantalla de detalle (especie, estado, género y última
ubicación), desde donde se puede guardar como favorito en una base de datos
local (SQLite), disponible después aunque no haya internet. También permite
tomar o subir una foto de perfil (mostrada como avatar en toda la app) y
ajustar cuántos personajes mostrar y con qué filtro de estado.

## Capturas de pantalla

| Personajes | Detalle | Favoritos |
|---|---|---|
| ![Lista de personajes](docs/capturas/inicio.png) | ![Detalle de personaje](docs/capturas/detalle.png) | ![Favoritos](docs/capturas/favoritos.png) |

| Cámara / Avatar | Ajustes |
|---|---|
| ![Cámara](docs/capturas/camara.png) | ![Ajustes](docs/capturas/ajustes.png) |

> Las imágenes se cargan desde la carpeta `docs/capturas/` del repo (ver
> instrucciones abajo para agregarlas).

## Tecnologías usadas

- **Backend:** Python, Flask, Flask-SQLAlchemy (patrón MVC: controllers,
  services, models)
- **Base de datos:** SQLite (favoritos, ajustes y foto de perfil)
- **Frontend:** Jinja2 (plantillas), JavaScript (vanilla), Bootstrap 5
- **API pública:** [Rick and Morty API](https://rickandmortyapi.com/api/character)
- **Cámara del dispositivo:** API `getUserMedia` del navegador (permiso
  explícito, con alternativa de subir desde galería)
- **PWA:** `manifest.json` con nombre e íconos propios

## Cómo ejecutarlo

1. Clona el repositorio:
   ```bash
   git clone https://github.com/diegvaldes09-a11y/proyecto-final-computo-movil.git
   cd proyecto-final-computo-movil/rickverso
   ```
2. Crea y activa un entorno virtual:
   ```bash
   python -m venv venv
   # Windows:
   venv\Scripts\activate
   # Linux/Mac:
   source venv/bin/activate
   ```
3. Instala las dependencias:
   ```bash
   pip install -r requirements.txt
   ```
4. Ejecuta la app:
   ```bash
   python app.py
   ```
5. Abre tu navegador en `http://localhost:5000` (necesitas internet para
   traer los personajes; las pantallas de Favoritos y Ajustes funcionan
   también sin conexión).

> **Nota sobre la cámara:** por seguridad, los navegadores solo permiten
> acceso a la cámara en `http://localhost`, `http://127.0.0.1` o HTTPS. Si
> abres la app desde la IP de tu red (por ejemplo `http://192.168.x.x:5000`)
> para probarla en otro dispositivo, el navegador puede bloquear el acceso a
> la cámara; usa `localhost` en la misma máquina, o habilita
> `chrome://flags/#unsafely-treat-insecure-origin-as-secure` en el dispositivo
> de prueba.