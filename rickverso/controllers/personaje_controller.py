"""Capa Controller (MVC): recibe las peticiones HTTP, llama a la capa de
servicio y decide que vista renderizar. No contiene logica de negocio ni SQL."""

from flask import Blueprint, render_template, redirect, url_for

from services.personaje_service import PersonajeService
from services.ajuste_service import AjusteService
from services.foto_service import FotoService

personaje_bp = Blueprint("personaje", __name__)


@personaje_bp.route("/")
def inicio():
    """Pantalla principal: lista de personajes traidos en vivo desde
    la API publica de Rick and Morty (se carga del lado del navegador),
    respetando los ajustes guardados (cantidad a mostrar y filtro de estado)."""
    ajuste = AjusteService.obtener_ajustes()
    return render_template("inicio.html", ajuste=ajuste)


@personaje_bp.route("/favoritos")
def favoritos():
    favoritos = PersonajeService.obtener_favoritos()
    return render_template("favoritos.html", favoritos=favoritos)


@personaje_bp.route("/favorito/<int:favorito_id>")
def favorito_detalle(favorito_id):
    favorito = PersonajeService.obtener_por_id(favorito_id)
    if favorito is None:
        return redirect(url_for("personaje.favoritos"))
    return render_template("favorito_detalle.html", p=favorito)


@personaje_bp.route("/favorito/<int:favorito_id>/quitar", methods=["POST"])
def quitar_favorito(favorito_id):
    PersonajeService.quitar_favorito(favorito_id)
    return redirect(url_for("personaje.favoritos"))


@personaje_bp.route("/camara")
def camara():
    """Pantalla del sensor/permiso: usa la camara (foto o galeria).
    Muestra la foto guardada previamente (si existe), para que siga ahi
    aunque se cierre y se vuelva a abrir la app."""
    foto = FotoService.obtener_foto()
    return render_template("camara.html", foto=foto)