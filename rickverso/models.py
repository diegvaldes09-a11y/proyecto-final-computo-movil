from datetime import datetime

from extensions import db


class PersonajeFavorito(db.Model):
    """Modelo (Capa Model de MVC): un personaje de Rick and Morty guardado
    localmente en SQLite como favorito, para que sobreviva aunque no haya
    internet o se cierre la app."""

    __tablename__ = "personajes_favoritos"

    id = db.Column(db.Integer, primary_key=True)
    api_id = db.Column(db.Integer, unique=True, nullable=False)
    nombre = db.Column(db.String(150), nullable=False)
    especie = db.Column(db.String(100), default="Desconocida")
    estado = db.Column(db.String(50), default="Desconocido")
    genero = db.Column(db.String(50), default="Desconocido")
    ubicacion = db.Column(db.String(200), default="Desconocida")
    imagen_url = db.Column(db.String(300), nullable=False)
    guardado_el = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "api_id": self.api_id,
            "nombre": self.nombre,
            "especie": self.especie,
            "estado": self.estado,
            "genero": self.genero,
            "ubicacion": self.ubicacion,
            "imagen_url": self.imagen_url,
        }


class Ajuste(db.Model):
    """Modelo de ajustes/preferencias del usuario (tabla de una sola fila)."""

    __tablename__ = "ajustes"

    id = db.Column(db.Integer, primary_key=True)
    cantidad_personajes = db.Column(db.Integer, default=20)
    estado_preferido = db.Column(db.String(20), default="todos")


class FotoPerfil(db.Model):
    """Modelo: la foto que el usuario tomo o eligio en la pantalla de Camara,
    guardada en base64 (tabla de una sola fila, igual que Ajuste) para que
    siga ahi aunque se cierre y se vuelva a abrir la app."""

    __tablename__ = "foto_perfil"

    id = db.Column(db.Integer, primary_key=True)
    imagen_data = db.Column(db.Text, nullable=False)
    guardada_el = db.Column(db.DateTime, default=datetime.utcnow)