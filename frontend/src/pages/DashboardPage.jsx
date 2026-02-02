import React from 'react';
import {
  Grid,
  Paper,
  Box,
  Typography,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Printer,
  Server,
  Activity,
  AlertTriangle,
  RefreshCw,
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { printerService, statsService } from '../services/api';
import PrintersTable from '../components/dashboard/PrintersTable';
import StatusChart from '../components/dashboard/StatusChart';
import ActivityTimeline from '../components/dashboard/ActivityTimeline';
import StatsCard from '../components/dashboard/StatsCard';

export default function DashboardPage() {
  const { data: printers, isLoading: printersLoading } = useQuery({
    queryKey: ['printers'],
    queryFn: () => printerService.getAll(),
  });

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['stats'],
    queryFn: () => statsService.getSystemStats(),
  });

  const printerCount = printers?.data?.length || 0;
  const onlinePrinters = printers?.data?.filter(p => p.status === 'online').length || 0;
  const offlinePrinters = printers?.data?.filter(p => p.status === 'offline').length || 0;

  if (printersLoading || statsLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <div className="loader"></div>
      </Box>
    );
  }

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Cabeçalho */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Dashboard de Impressoras
        </Typography>
        <Typography color="text.secondary">
          Monitoramento centralizado de todos os servidores de impressão
        </Typography>
      </Box>

      {/* Cards de Estatísticas */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Total de Impressoras"
            value={printerCount}
            icon={<Printer />}
            color="primary"
            progress={printerCount > 0 ? 100 : 0}
            subtitle={`${onlinePrinters} online`}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Taxa de Disponibilidade"
            value={`${printerCount > 0 ? Math.round((onlinePrinters / printerCount) * 100) : 0}%`}
            icon={<Activity />}
            color="success"
            progress={printerCount > 0 ? (onlinePrinters / printerCount) * 100 : 0}
            subtitle="Sistemas operacionais"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Servidores Ativos"
            value={stats?.data?.server_count || 2}
            icon={<Server />}
            color="info"
            progress={100}
            subtitle="Linux & Windows"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Alertas"
            value={offlinePrinters}
            icon={<AlertTriangle />}
            color="warning"
            progress={printerCount > 0 ? (offlinePrinters / printerCount) * 100 : 0}
            subtitle="Requer atenção"
          />
        </Grid>
      </Grid>

      {/* Gráfico e Tabela */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={8}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              height: '100%',
              bgcolor: 'background.paper',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Box>
                <Typography variant="h6" fontWeight={600}>
                  Status das Impressoras
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Distribuição por status e sistema operacional
                </Typography>
              </Box>
              <Tooltip title="Atualizar dados">
                <IconButton size="small">
                  <RefreshCw size={18} />
                </IconButton>
              </Tooltip>
            </Box>
            <StatusChart printers={printers?.data || []} />
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              height: '100%',
              bgcolor: 'background.paper',
            }}
          >
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Atividade Recente
            </Typography>
            <ActivityTimeline />
          </Paper>
        </Grid>
      </Grid>

      {/* Tabela de Impressoras */}
      <Paper
        sx={{
          p: 3,
          borderRadius: 3,
          bgcolor: 'background.paper',
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h6" fontWeight={600}>
              Todas as Impressoras
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Gerencie todas as impressoras cadastradas no sistema
            </Typography>
          </Box>
        </Box>
        <PrintersTable printers={printers?.data || []} />
      </Paper>
    </Box>
  );
}
