import React, { useState, useEffect } from 'react'
import { X } from 'react-icons/fi'
import api from '../services/api'

const AddPrinter = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    server_ip: '',
    server_port: 631,
    server_os: 'linux',
    printer_type: 'network',
    driver: 'Generic PostScript Printer',
    queue_name: '',
    location: '',
    description: ''
  })

  const [drivers, setDrivers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchDrivers(formData.server_os)
  }, [formData.server_os])

  const fetchDrivers = async (osType) => {
    try {
      const response = await api.get(`/drivers/${osType}`)
      setDrivers(response.data)
      if (response.data.length > 0 && !drivers.includes(formData.driver)) {
        setFormData(prev => ({ ...prev, driver: response.data[0] }))
      }
    } catch (error) {
      console.error('Erro ao buscar drivers:', error)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      await api.post('/printers', formData)
      onSuccess()
    } catch (error) {
      setError(error.response?.data?.error || 'Erro ao adicionar impressora')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-semibold">Adicionar Nova Impressora</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Nome da Impressora */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome da Impressora *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Ex: Impressora Sala 1"
              />
            </div>

            {/* IP do Servidor */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                IP do Servidor *
              </label>
              <input
                type="text"
                name="server_ip"
                value={formData.server_ip}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Ex: 192.168.1.100"
              />
            </div>

            {/* Porta */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Porta
              </label>
              <input
                type="number"
                name="server_port"
                value={formData.server_port}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Sistema Operacional */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sistema Operacional *
              </label>
              <select
                name="server_os"
                value={formData.server_os}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="linux">Linux</option>
                <option value="windows">Windows</option>
                <option value="macos">macOS</option>
              </select>
            </div>

            {/* Driver */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Driver
              </label>
              <select
                name="driver"
                value={formData.driver}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {drivers.map((driver) => (
                  <option key={driver} value={driver}>
                    {driver}
                  </option>
                ))}
              </select>
            </div>

            {/* Tipo de Impressora */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo
              </label>
              <select
                name="printer_type"
                value={formData.printer_type}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="network">Rede</option>
                <option value="local">Local</option>
                <option value="shared">Compartilhada</option>
              </select>
            </div>
          </div>

          {/* Localização */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Localização
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Ex: Sala 1, Andar 2"
            />
          </div>

          {/* Descrição */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descrição
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Informações adicionais sobre a impressora..."
            />
          </div>

          {/* Botões */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Adicionando...' : 'Adicionar Impressora'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddPrinter
