from datetime import datetime
from src.app import db

class Printer(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    server_ip = db.Column(db.String(45), nullable=False)
    server_port = db.Column(db.Integer, default=631)
    server_os = db.Column(db.String(20), nullable=False)  # linux, windows
    printer_type = db.Column(db.String(50))  # network, local, shared
    driver = db.Column(db.String(200))
    status = db.Column(db.String(20), default='offline')  # online, offline, error
    last_seen = db.Column(db.DateTime)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Configurações específicas
    queue_name = db.Column(db.String(100))
    location = db.Column(db.String(200))
    description = db.Column(db.Text)
    is_default = db.Column(db.Boolean, default=False)
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'server_ip': self.server_ip,
            'server_port': self.server_port,
            'server_os': self.server_os,
            'printer_type': self.printer_type,
            'driver': self.driver,
            'status': self.status,
            'last_seen': self.last_seen.isoformat() if self.last_seen else None,
            'created_at': self.created_at.isoformat(),
            'queue_name': self.queue_name,
            'location': self.location,
            'description': self.description,
            'is_default': self.is_default
        }

class PrintJob(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    printer_id = db.Column(db.Integer, db.ForeignKey('printer.id'), nullable=False)
    job_id = db.Column(db.String(100))
    document_name = db.Column(db.String(200))
    status = db.Column(db.String(50))  # pending, processing, completed, error
    pages = db.Column(db.Integer)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    completed_at = db.Column(db.DateTime)
    
    printer = db.relationship('Printer', backref=db.backref('jobs', lazy=True))
