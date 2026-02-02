from flask import Blueprint, request, jsonify
from src.models import Printer, PrintJob, db
from src.printer_management import PrinterManager
from datetime import datetime

api_bp = Blueprint('api', __name__)
printer_manager = PrinterManager()

@api_bp.route('/printers', methods=['GET'])
def get_printers():
    """Obter todas as impressoras cadastradas"""
    printers = Printer.query.all()
    return jsonify([printer.to_dict() for printer in printers])

@api_bp.route('/printers/<int:printer_id>', methods=['GET'])
def get_printer(printer_id):
    """Obter detalhes de uma impressora específica"""
    printer = Printer.query.get_or_404(printer_id)
    return jsonify(printer.to_dict())

@api_bp.route('/printers', methods=['POST'])
def add_printer():
    """Adicionar nova impressora"""
    data = request.json
    
    # Validar dados obrigatórios
    required_fields = ['name', 'server_ip', 'server_os']
    for field in required_fields:
        if field not in data:
            return jsonify({'error': f'Campo obrigatório faltando: {field}'}), 400
    
    # Criar nova impressora
    printer = Printer(
        name=data['name'],
        server_ip=data['server_ip'],
        server_port=data.get('server_port', 631),
        server_os=data['server_os'],
        printer_type=data.get('printer_type', 'network'),
        driver=data.get('driver', 'Generic PostScript Printer'),
        queue_name=data.get('queue_name', data['name']),
        location=data.get('location', ''),
        description=data.get('description', ''),
        is_default=data.get('is_default', False)
    )
    
    # Testar conexão
    if printer_manager.test_connection(printer.server_ip, printer.server_port):
        printer.status = 'online'
    else:
        printer.status = 'offline'
    
    printer.last_seen = datetime.utcnow()
    
    db.session.add(printer)
    db.session.commit()
    
    return jsonify(printer.to_dict()), 201

@api_bp.route('/printers/<int:printer_id>', methods=['PUT'])
def update_printer(printer_id):
    """Atualizar impressora existente"""
    printer = Printer.query.get_or_404(printer_id)
    data = request.json
    
    # Atualizar campos permitidos
    updatable_fields = ['name', 'server_ip', 'server_port', 'server_os', 
                       'printer_type', 'driver', 'queue_name', 'location', 
                       'description', 'is_default']
    
    for field in updatable_fields:
        if field in data:
            setattr(printer, field, data[field])
    
    # Testar conexão após atualização
    if printer_manager.test_connection(printer.server_ip, printer.server_port):
        printer.status = 'online'
    else:
        printer.status = 'offline'
    
    printer.last_seen = datetime.utcnow()
    
    db.session.commit()
    
    return jsonify(printer.to_dict())

@api_bp.route('/printers/<int:printer_id>', methods=['DELETE'])
def delete_printer(printer_id):
    """Remover impressora"""
    printer = Printer.query.get_or_404(printer_id)
    
    db.session.delete(printer)
    db.session.commit()
    
    return jsonify({'message': 'Impressora removida com sucesso'})

@api_bp.route('/printers/<int:printer_id>/test', methods=['POST'])
def test_printer_connection(printer_id):
    """Testar conexão com a impressora"""
    printer = Printer.query.get_or_404(printer_id)
    
    is_online = printer_manager.test_connection(printer.server_ip, printer.server_port)
    
    printer.status = 'online' if is_online else 'offline'
    printer.last_seen = datetime.utcnow() if is_online else printer.last_seen
    
    db.session.commit()
    
    return jsonify({
        'status': printer.status,
        'message': 'Conexão bem-sucedida' if is_online else 'Falha na conexão'
    })

@api_bp.route('/printers/<int:printer_id>/jobs', methods=['GET'])
def get_printer_jobs(printer_id):
    """Obter jobs de impressão"""
    jobs = PrintJob.query.filter_by(printer_id=printer_id).order_by(PrintJob.created_at.desc()).limit(50).all()
    
    result = []
    for job in jobs:
        result.append({
            'id': job.id,
            'job_id': job.job_id,
            'document_name': job.document_name,
            'status': job.status,
            'pages': job.pages,
            'created_at': job.created_at.isoformat(),
            'completed_at': job.completed_at.isoformat() if job.completed_at else None
        })
    
    return jsonify(result)

@api_bp.route('/drivers/<os_type>', methods=['GET'])
def get_drivers(os_type):
    """Obter drivers disponíveis para um sistema operacional"""
    drivers = printer_manager.get_available_drivers(os_type)
    return jsonify(drivers)

@api_bp.route('/system/stats', methods=['GET'])
def get_system_stats():
    """Obter estatísticas do sistema"""
    total_printers = Printer.query.count()
    online_printers = Printer.query.filter_by(status='online').count()
    offline_printers = Printer.query.filter_by(status='offline').count()
    
    return jsonify({
        'total_printers': total_printers,
        'online_printers': online_printers,
        'offline_printers': offline_printers,
        'print_jobs_today': PrintJob.query.filter(
            PrintJob.created_at >= datetime.utcnow().date()
        ).count()
    })
