"""Capa de servicio (POO): maneja los ajustes/preferencias del usuario,
guardados en una tabla de una sola fila."""

from extensions import db
from models import Ajuste


class AjusteService:

    @staticmethod
    def obtener_ajustes():
        ajuste = Ajuste.query.first()
        if ajuste is None:
            ajuste = Ajuste(cantidad_personajes=20, estado_preferido="todos")
            db.session.add(ajuste)
            db.session.commit()
        return ajuste

    @staticmethod
    def actualizar_ajustes(cantidad_personajes, estado_preferido):
        ajuste = AjusteService.obtener_ajustes()
        ajuste.cantidad_personajes = cantidad_personajes
        ajuste.estado_preferido = estado_preferido
        db.session.commit()
        return ajuste
