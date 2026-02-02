import React, { useState, useEffect } from 'react'
import { 
  Printer, 
  Server, 
  Wifi, 
  WifiOff,
  Edit2,
  Trash2,
  Play,
  StopCircle
} from 'react-icons/fi'
import api from '../services/api'

const PrinterList = () => {
  const [printers, setPrinters] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchPrinters = async () => {
    try {
      const response = await api.get('/printers')
      setPrinters(response.data)
    } catch (error) {
      console.error('Erro ao buscar impressoras:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPrinters()
  }, [])

  const handleTestConnection = async (printerId) => {
    try {
      await api.post(`/printers/${printerId}/test`)
      fetchPrinters() // Atualizar lista
    } catch (error) {
      console.error('Erro ao testar conexão:', error)
    }
  }

  const handleDelete = async (printerId) => {
    if (window.confirm('Tem certeza que deseja remover esta impressora?')) {
      try {
        await api.delete(`/printers/${printerId}`)
        fetchPrinters() // Atualizar lista
      } catch (error) {
        console.error('Erro ao remover impressora:', error)
      }
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Nome
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Servidor
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Sistema
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Ações
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {printers.map((printer) => (
            <tr key={printer.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <Printer className="text-gray-400 mr-3" size={20} />
                  <div>
                    <div className="font-medium text-gray-900">{printer.name}</div>
                    <div className="text-sm text-gray-500">{printer.driver}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <Server className="text-gray-400 mr-2" size={16} />
                  <span>{printer.server_ip}:{printer.server_port}</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                  ${printer.server_os === 'linux' ? 'bg-green-100 text-green-800' : 
                    printer.server_os === 'windows' ? 'bg-blue-100 text-blue-800' : 
                    'bg-gray-100 text-gray-800'}`}>
                  {printer.server_os}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  {printer.status === 'online' ? (
                    <>
                      <Wifi className="text-green-500 mr-2" size={16} />
                      <span className="text-green-600 font-medium">Online</span>
                    </>
                  ) : (
                    <>
                      <WifiOff className="text-red-500 mr-2" size={16} />
                      <span className="text-red-600 font-medium">Offline</span>
                    </>
                  )}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleTestConnection(printer.id)}
                    className="text-blue-600 hover:text-blue-900"
                    title="Testar Conexão"
                  >
                    <Play size={18} />
                  </button>
                  <button
                    className="text-yellow-600 hover:text-yellow-900"
                    title="Editar"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(printer.id)}
                    className="text-red-600 hover:text-red-900"
                    title="Remover"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default PrinterList
