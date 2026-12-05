"""Capa de servicio (POO): maneja la foto de perfil guardada en base64,
en una tabla de una sola fila (igual que los ajustes)."""

from datetime import datetime

from extensions import db
from models import FotoPerfil


class FotoService:

    @staticmethod
    def obtener_foto():
        return FotoPerfil.query.first()

    @staticmethod
    def guardar_foto(imagen_data):
        foto = FotoPerfil.query.first()
        if foto is None:
            foto = FotoPerfil(imagen_data=imagen_data)
            db.session.add(foto)
        else:
            foto.imagen_data = imagen_data
            foto.guardada_el = datetime.utcnow()
        db.session.commit()
        return foto

    @staticmethod
    def quitar_foto():
        foto = FotoPerfil.query.first()
        if foto is None:
            return False
        db.session.delete(foto)
        db.session.commit()
        return True