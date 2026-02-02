import React from 'react';
import { Box, Typography } from '@mui/material';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const StatusChart = ({ printers }) => {
  const data = [
    { name: 'Online', value: printers.filter(p => p.status === 'online').length, color: '#10b981' },
    { name: 'Offline', value: printers.filter(p => p.status === 'offline').length, color: '#ef4444' },
    { name: 'Pendente', value: printers.filter(p => !p.status || p.status === 'pending').length, color: '#f59e0b' },
  ];

  const osData = [
    { name: 'Linux', value: printers.filter(p => p.server_os === 'linux').length, color: '#3b82f6' },
    { name: 'Windows', value: printers.filter(p => p.server_os === 'windows').length, color: '#8b5cf6' },
    { name: 'macOS', value: printers.filter(p => p.server_os === 'macos').length, color: '#f59e0b' },
  ];

  return (
    <Box sx={{ height: 300 }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default StatusChart;
