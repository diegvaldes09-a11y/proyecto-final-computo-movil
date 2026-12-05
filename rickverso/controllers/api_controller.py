"""Capa Controller (MVC): expone endpoints JSON para que el navegador
guarde un personaje como favorito o guarde/quite la foto de perfil (los
datos ya vienen procesados del lado del navegador)."""

from flask import Blueprint, jsonify, request

from services.personaje_service import PersonajeService
from services.foto_service import FotoService

api_bp = Blueprint("api", __name__, url_prefix="/api")


@api_bp.route("/favoritos", methods=["POST"])
def guardar_favorito():
    datos = request.get_json()

    if not datos or "api_id" not in datos:
        return jsonify({"error": "Faltan datos del personaje"}), 400

    PersonajeService.guardar_favorito(
        api_id=datos.get("api_id"),
        nombre=datos.get("nombre", "Sin nombre"),
        especie=datos.get("especie", "Desconocida"),
        estado=datos.get("estado", "Desconocido"),
        genero=datos.get("genero", "Desconocido"),
        ubicacion=datos.get("ubicacion", "Desconocida"),
        imagen_url=datos.get("imagen_url", ""),
    )
    return jsonify({"ok": True})


@api_bp.route("/foto", methods=["POST"])
def guardar_foto():
    datos = request.get_json()

    if not datos or "imagen_data" not in datos:
        return jsonify({"error": "Falta la imagen"}), 400

    FotoService.guardar_foto(datos.get("imagen_data"))
    return jsonify({"ok": True})


@api_bp.route("/foto", methods=["DELETE"])
def quitar_foto():
    FotoService.quitar_foto()
    return jsonify({"ok": True})