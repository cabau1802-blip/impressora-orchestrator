import React from 'react';
import { Box, Typography, Avatar } from '@mui/material';
import { CheckCircle, XCircle, RefreshCw, Plus } from 'lucide-react';

const ActivityTimeline = () => {
  const activities = [
    { 
      id: 1, 
      action: 'Impressora adicionada', 
      description: 'HP LaserJet Pro MFP', 
      time: '2 minutos atrás',
      icon: <Plus size={16} />,
      color: '#10b981'
    },
    { 
      id: 2, 
      action: 'Conexão testada', 
      description: 'Servidor Windows 01', 
      time: '5 minutos atrás',
      icon: <RefreshCw size={16} />,
      color: '#3b82f6'
    },
    { 
      id: 3, 
      action: 'Status alterado', 
      description: 'Epson EcoTank offline', 
      time: '10 minutos atrás',
      icon: <XCircle size={16} />,
      color: '#ef4444'
    },
    { 
      id: 4, 
      action: 'Sistema atualizado', 
      description: 'Versão 1.0.1 instalada', 
      time: '1 hora atrás',
      icon: <CheckCircle size={16} />,
      color: '#8b5cf6'
    },
  ];

  return (
    <Box sx={{ mt: 2 }}>
      {activities.map((activity, index) => (
        <Box
          key={activity.id}
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 2,
            pb: 2,
            mb: 2,
            borderBottom: index < activities.length - 1 ? '1px solid' : 'none',
            borderColor: 'grey.200',
          }}
        >
          <Avatar
            sx={{
              width: 32,
              height: 32,
              bgcolor: `${activity.color}15`,
              color: activity.color,
            }}
          >
            {activity.icon}
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" fontWeight={600}>
              {activity.action}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {activity.description}
            </Typography>
            <Typography variant="caption" display="block" color="text.secondary">
              {activity.time}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default ActivityTimeline;
