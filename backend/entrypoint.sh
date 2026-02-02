#!/bin/bash

# Esperar o banco de dados estar pronto (se usar um banco externo)
# sleep 5

# Inicializar banco de dados
python src/app.py --init

# Iniciar servidor
exec gunicorn --bind 0.0.0.0:5000 "src.app:create_app()"
