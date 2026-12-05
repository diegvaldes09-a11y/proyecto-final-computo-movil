from flask import Flask

from config import Config
from extensions import db
from controllers.personaje_controller import personaje_bp
from controllers.ajuste_controller import ajuste_bp
from controllers.api_controller import api_bp
from services.foto_service import FotoService


def crear_app():
    """Application factory: arma la app, conecta la base de datos SQLite
    y registra los controladores (Blueprints)."""
    app = Flask(__name__)
    app.config.from_object(Config)

    db.init_app(app)

    app.register_blueprint(personaje_bp)
    app.register_blueprint(ajuste_bp)
    app.register_blueprint(api_bp)

    with app.app_context():
        db.create_all()

    @app.context_processor
    def inyectar_avatar():
        """Pone la foto guardada (si existe) a disposicion de TODAS las
        plantillas, para poder mostrarla como avatar en la barra superior
        sin tener que pasarla manualmente en cada ruta."""
        return {"foto_avatar": FotoService.obtener_foto()}

    return app


app = crear_app()

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)