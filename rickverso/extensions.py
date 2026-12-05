from flask_sqlalchemy import SQLAlchemy

# Instancia unica de SQLAlchemy, para evitar imports circulares entre
# app.py, models.py y los controladores.
db = SQLAlchemy()
