"""Capa de servicio (POO): encapsula la logica de negocio sobre personajes
favoritos, separada de los controladores (rutas) y de los modelos (ORM puro)."""

from extensions import db
from models import PersonajeFavorito


class PersonajeService:

    @staticmethod
    def obtener_favoritos():
        return PersonajeFavorito.query.order_by(PersonajeFavorito.guardado_el.desc()).all()

    @staticmethod
    def obtener_por_id(favorito_id):
        return PersonajeFavorito.query.get(favorito_id)

    @staticmethod
    def ya_es_favorito(api_id):
        return PersonajeFavorito.query.filter_by(api_id=api_id).first() is not None

    @staticmethod
    def guardar_favorito(api_id, nombre, especie, estado, genero, ubicacion, imagen_url):
        existente = PersonajeFavorito.query.filter_by(api_id=api_id).first()
        if existente:
            return existente

        nuevo = PersonajeFavorito(
            api_id=api_id,
            nombre=nombre,
            especie=especie,
            estado=estado,
            genero=genero,
            ubicacion=ubicacion,
            imagen_url=imagen_url,
        )
        db.session.add(nuevo)
        db.session.commit()
        return nuevo

    @staticmethod
    def quitar_favorito(favorito_id):
        favorito = PersonajeFavorito.query.get(favorito_id)
        if favorito is None:
            return False
        db.session.delete(favorito)
        db.session.commit()
        return True
