"""Capa Controller (MVC): maneja la pantalla de ajustes/preferencias."""

from flask import Blueprint, render_template, request, redirect, url_for

from services.ajuste_service import AjusteService

ajuste_bp = Blueprint("ajuste", __name__)


@ajuste_bp.route("/ajustes")
def ver_ajustes():
    ajuste = AjusteService.obtener_ajustes()
    return render_template("ajustes.html", ajuste=ajuste)


@ajuste_bp.route("/ajustes", methods=["POST"])
def guardar_ajustes():
    cantidad_personajes = request.form.get("cantidad_personajes", type=int, default=20)
    estado_preferido = request.form.get("estado_preferido", default="todos")
    AjusteService.actualizar_ajustes(cantidad_personajes, estado_preferido)
    return redirect(url_for("ajuste.ver_ajustes"))
