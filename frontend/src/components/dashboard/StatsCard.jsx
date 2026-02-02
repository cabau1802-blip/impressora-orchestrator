import React from 'react';
import { Card, CardContent, Box, Typography, LinearProgress } from '@mui/material';
import { motion } from 'framer-motion';

const StatsCard = ({ title, value, icon, color, progress, subtitle }) => {
  const colorMap = {
    primary: '#3b82f6',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#0ea5e9',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card
        sx={{
          height: '100%',
          borderRadius: 3,
          bgcolor: 'background.paper',
          position: 'relative',
          overflow: 'hidden',
          '&:hover': {
            boxShadow: '0px 8px 32px rgba(0, 0, 0, 0.1)',
            transform: 'translateY(-2px)',
            transition: 'all 0.3s ease',
          },
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 0.5, fontWeight: 500, textTransform: 'uppercase', letterSpacing: 0.5 }}
              >
                {title}
              </Typography>
              <Typography variant="h4" fontWeight={700}>
                {value}
              </Typography>
            </Box>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                bgcolor: `${colorMap[color]}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: colorMap[color],
              }}
            >
              {React.cloneElement(icon, { size: 24 })}
            </Box>
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {subtitle}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{
                flex: 1,
                height: 6,
                borderRadius: 3,
                bgcolor: `${colorMap[color]}20`,
                '& .MuiLinearProgress-bar': {
                  bgcolor: colorMap[color],
                  borderRadius: 3,
                },
              }}
            />
            <Typography variant="body2" fontWeight={600} color={colorMap[color]}>
              {Math.round(progress)}%
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default StatsCard;
