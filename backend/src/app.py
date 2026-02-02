from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
import sys
from src.config import Config

db = SQLAlchemy()

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    
    CORS(app)
    db.init_app(app)
    
    from src.routes import api_bp
    app.register_blueprint(api_bp, url_prefix='/api')
    
    @app.route('/health')
    def health():
        return jsonify({'status': 'healthy'})
    
    return app

if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == '--init':
        app = create_app()
        with app.app_context():
            db.create_all()
            print("Database initialized!")
    else:
        app = create_app()
        app.run(host='0.0.0.0', port=5000, debug=True)
