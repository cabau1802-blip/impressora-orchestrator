import React from 'react';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Typography,
} from '@mui/material';
import { Printer, Server, Wifi, WifiOff } from 'lucide-react';

const PrintersTable = ({ printers }) => {
  if (!printers || printers.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography color="text.secondary">
          Nenhuma impressora cadastrada
        </Typography>
      </Box>
    );
  }

  return (
    <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: 'grey.50' }}>
            <TableCell>Nome</TableCell>
            <TableCell>Servidor</TableCell>
            <TableCell>Sistema</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Última Verificação</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {printers.map((printer) => (
            <TableRow key={printer.id} hover>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      bgcolor: printer.status === 'online' ? '#d1fae5' : '#fee2e2',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: printer.status === 'online' ? '#065f46' : '#991b1b',
                    }}
                  >
                    <Printer size={20} />
                  </Box>
                  <Box>
                    <Typography fontWeight={600}>{printer.name}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {printer.driver}
                    </Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Server size={16} />
                  <Typography>
                    {printer.server_ip}:{printer.server_port}
                  </Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Chip
                  label={printer.server_os}
                  size="small"
                  color={
                    printer.server_os === 'linux' ? 'success' :
                    printer.server_os === 'windows' ? 'info' : 'default'
                  }
                  variant="outlined"
                />
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {printer.status === 'online' ? (
                    <>
                      <Wifi size={16} color="#10b981" />
                      <Typography color="success.main" fontWeight={500}>
                        Online
                      </Typography>
                    </>
                  ) : (
                    <>
                      <WifiOff size={16} color="#ef4444" />
                      <Typography color="error.main" fontWeight={500}>
                        Offline
                      </Typography>
                    </>
                  )}
                </Box>
              </TableCell>
              <TableCell>
                <Typography color="text.secondary">
                  {printer.last_seen ? new Date(printer.last_seen).toLocaleString('pt-BR') : 'Nunca'}
                </Typography>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default PrintersTable;
