import os
from datetime import timedelta

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'dev-secret-key-change-in-production'
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL') or 'sqlite:///printers.db'
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    
    # Configurações CUPS
    CUPS_HOST = 'localhost'
    CUPS_PORT = 631
    CUPS_USER = 'root'
    
    # Timeout para conexões
    REQUEST_TIMEOUT = 30
    
    # Suporte a diferentes sistemas
    SUPPORTED_OS = ['linux', 'windows', 'macos']
    
    # Drivers padrão
    DEFAULT_DRIVERS = {
        'linux': 'Generic PostScript Printer',
        'windows': 'Microsoft Print to PDF',
        'macos': 'Generic PostScript Printer'
    }
