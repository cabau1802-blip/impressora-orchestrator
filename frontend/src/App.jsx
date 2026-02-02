import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { QueryProvider } from './context/QueryProvider';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardPage from './pages/DashboardPage';
import theme from './assets/styles/theme';
import './assets/styles/global.css';

// Componente para páginas temporárias
const TempPage = ({ title }) => (
  <Box sx={{ p: 3, textAlign: 'center' }}>
    <Typography variant="h4" gutterBottom>
      {title}
    </Typography>
    <Typography color="text.secondary">
      Página em desenvolvimento
    </Typography>
  </Box>
);

// Páginas temporárias
const PrintersPage = () => <TempPage title="Gerenciamento de Impressoras" />;
const SettingsPage = () => <TempPage title="Configurações" />;
const AnalyticsPage = () => <TempPage title="Analytics" />;
const ServersPage = () => <TempPage title="Servidores" />;
const HelpPage = () => <TempPage title="Ajuda" />;

function App() {
  return (
    <QueryProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <Routes>
            <Route path="/" element={<DashboardLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="printers" element={<PrintersPage />} />
              <Route path="analytics" element={<AnalyticsPage />} />
              <Route path="servers" element={<ServersPage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="help" element={<HelpPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </ThemeProvider>
    </QueryProvider>
  );
}

export default App;
