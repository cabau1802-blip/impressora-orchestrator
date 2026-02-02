import React, { useState, useEffect } from 'react'
import { 
  Printer, 
  Server, 
  CheckCircle, 
  XCircle,
  RefreshCw,
  Plus
} from 'react-icons/fi'
import PrinterList from './PrinterList'
import AddPrinter from './AddPrinter'
import ServerStatus from './ServerStatus'
import api from '../services/api'

const Dashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    online: 0,
    offline: 0
  })
  const [showAddPrinter, setShowAddPrinter] = useState(false)
  const [loading, setLoading] = useState(true)

  const fetchStats = async () => {
    try {
      const response = await api.get('/system/stats')
      setStats({
        total: response.data.total_printers,
        online: response.data.online_printers,
        offline: response.data.offline_printers
      })
    } catch (error) {
      console.error('Erro ao buscar estatísticas:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStats()
  }, [])

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Orquestrador de Impressoras</h1>
          <p className="text-gray-600 mt-2">Gerencie suas impressoras em múltiplos servidores</p>
        </div>
        <button
          onClick={() => setShowAddPrinter(true)}
          className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Adicionar Impressora</span>
        </button>
      </div>

      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total de Impressoras</p>
              <p className="text-3xl font-bold mt-2">{stats.total}</p>
            </div>
            <Printer className="text-primary-500" size={32} />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Online</p>
              <p className="text-3xl font-bold mt-2 text-green-600">{stats.online}</p>
            </div>
            <CheckCircle className="text-green-500" size={32} />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Offline</p>
              <p className="text-3xl font-bold mt-2 text-red-600">{stats.offline}</p>
            </div>
            <XCircle className="text-red-500" size={32} />
          </div>
        </div>
      </div>

      {/* Status dos Servidores */}
      <ServerStatus />

      {/* Lista de Impressoras */}
      <div className="bg-white rounded-xl shadow">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-semibold">Impressoras Gerenciadas</h2>
          <button
            onClick={fetchStats}
            disabled={loading}
            className="text-primary-600 hover:text-primary-700 flex items-center space-x-2"
          >
            <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
            <span>Atualizar</span>
          </button>
        </div>
        <PrinterList />
      </div>

      {/* Modal Adicionar Impressora */}
      {showAddPrinter && (
        <AddPrinter 
          onClose={() => setShowAddPrinter(false)} 
          onSuccess={() => {
            setShowAddPrinter(false)
            fetchStats()
          }}
        />
      )}
    </div>
  )
}

export default Dashboard
