import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  IconButton,
  Chip,
  alpha,
  useTheme,
} from '@mui/material';
import {
  Refresh as RefreshIcon,
  Pause as PauseIcon,
  PlayArrow as PlayIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  CheckCircle as CheckIcon,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

const RealTimeMonitor: React.FC = () => {
  const theme = useTheme();
  const [isPlaying, setIsPlaying] = useState(true);
  const [vitalData, setVitalData] = useState<any[]>([
    { id: 1, type: 'Heart Rate', value: 72, unit: 'BPM', status: 'normal', trend: 'stable' },
    { id: 2, type: 'Blood Pressure', value: '120/80', unit: 'mmHg', status: 'normal', trend: 'stable' },
    { id: 3, type: 'Oxygen', value: 98, unit: '%', status: 'normal', trend: 'up' },
    { id: 4, type: 'Temperature', value: 36.8, unit: '°C', status: 'normal', trend: 'stable' },
    { id: 5, type: 'Glucose', value: 95, unit: 'mg/dL', status: 'normal', trend: 'down' },
    { id: 6, type: 'Respiration', value: 16, unit: 'bpm', status: 'normal', trend: 'stable' },
  ]);

  const [alerts, setAlerts] = useState([
    { id: 1, patient: 'Pierre Martin', type: 'High Heart Rate', value: '110 BPM', time: '2 min ago', severity: 'high' },
    { id: 2, patient: 'Marie Curie', type: 'Low Oxygen', value: '92%', time: '5 min ago', severity: 'medium' },
    { id: 3, patient: 'Jean Dupont', type: 'Missed Medication', value: 'Metformin', time: '10 min ago', severity: 'low' },
  ]);

  const simulateRealTimeData = () => {
    if (!isPlaying) return;

    const newData = vitalData.map(item => {
      let newValue: string | number;
      if (typeof item.value === 'string') {
        // For blood pressure
        const [systolic, diastolic] = item.value.split('/').map(Number);
        const newSystolic = Math.max(90, Math.min(180, systolic + (Math.random() * 4 - 2)));
        const newDiastolic = Math.max(60, Math.min(120, diastolic + (Math.random() * 4 - 2)));
        newValue = `${Math.round(newSystolic)}/${Math.round(newDiastolic)}`;
      } else {
        // For numeric values
        const change = (Math.random() * 2 - 1);
        newValue = Number(item.value) + change;
        
        // Keep values in realistic ranges
        if (item.type === 'Heart Rate') newValue = Math.max(50, Math.min(150, newValue));
        if (item.type === 'Oxygen') newValue = Math.max(85, Math.min(100, newValue));
        if (item.type === 'Temperature') newValue = Math.max(35, Math.min(40, newValue));
        if (item.type === 'Glucose') newValue = Math.max(70, Math.min(200, newValue));
        if (item.type === 'Respiration') newValue = Math.max(12, Math.min(30, newValue));
        
        newValue = Math.round(newValue * 10) / 10;
      }

      // Determine status based on value
      let status = 'normal';
      if (item.type === 'Heart Rate' && typeof newValue === 'number' && newValue > 100) status = 'warning';
      if (item.type === 'Oxygen' && typeof newValue === 'number' && newValue < 95) status = 'warning';
      if (item.type === 'Temperature' && typeof newValue === 'number' && newValue > 37.5) status = 'warning';

      return {
        ...item,
        value: newValue,
        status,
        trend: Math.random() > 0.5 ? 'up' : Math.random() > 0.5 ? 'down' : 'stable'
      };
    });

    setVitalData(newData);

    // Simulate occasional alerts
    if (Math.random() > 0.8) {
      const patients = ['Pierre Martin', 'Marie Curie', 'Jean Dupont', 'Sophie Bernard'];
      const types = ['High Heart Rate', 'Low Oxygen', 'High BP', 'Fever', 'Missed Medication'];
      const newAlert = {
        id: alerts.length + 1,
        patient: patients[Math.floor(Math.random() * patients.length)],
        type: types[Math.floor(Math.random() * types.length)],
        value: Math.random() > 0.5 ? `${Math.floor(Math.random() * 50) + 100} BPM` : `${Math.floor(Math.random() * 10) + 85}%`,
        time: 'Just now',
        severity: Math.random() > 0.7 ? 'high' : Math.random() > 0.5 ? 'medium' : 'low'
      };
      setAlerts(prev => [newAlert, ...prev.slice(0, 4)]);
    }
  };

  useEffect(() => {
    const interval = setInterval(simulateRealTimeData, 3000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'warning': return <WarningIcon sx={{ color: theme.palette.warning.main }} />;
      case 'error': return <ErrorIcon sx={{ color: theme.palette.error.main }} />;
      default: return <CheckIcon sx={{ color: theme.palette.success.main }} />;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return '↗️';
      case 'down': return '↘️';
      default: return '➡️';
    }
  };

  return (
    <Card
      sx={{
        borderRadius: 4,
        background: 'white',
        overflow: 'hidden',
        border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
              📊 Monitoring Temps Réel
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Données mises à jour en direct
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <IconButton
                size="small"
                onClick={() => setIsPlaying(!isPlaying)}
                sx={{
                  background: alpha(theme.palette.primary.main, 0.1),
                  '&:hover': {
                    background: alpha(theme.palette.primary.main, 0.2),
                  },
                }}
              >
                {isPlaying ? <PauseIcon /> : <PlayIcon />}
              </IconButton>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <IconButton
                size="small"
                onClick={simulateRealTimeData}
                sx={{
                  background: alpha(theme.palette.info.main, 0.1),
                  '&:hover': {
                    background: alpha(theme.palette.info.main, 0.2),
                  },
                }}
              >
                <RefreshIcon />
              </IconButton>
            </motion.div>
          </Box>
        </Box>

        {/* Connection Status */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring' }}
        >
          <Box
            sx={{
              background: `linear-gradient(135deg, ${alpha(theme.palette.success.main, 0.1)} 0%, ${alpha(theme.palette.success.main, 0.05)} 100%)`,
              borderRadius: 3,
              p: 2,
              mb: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    background: theme.palette.success.main,
                  }}
                />
              </motion.div>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  Connecté • 5 patients actifs
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Dernière mise à jour: Il y a quelques secondes
                </Typography>
              </Box>
            </Box>
            <Chip
              label="LIVE"
              size="small"
              sx={{
                background: theme.palette.error.main,
                color: 'white',
                fontWeight: 700,
                animation: 'pulse 2s infinite',
              }}
            />
          </Box>
        </motion.div>

        {/* Vital Signs Grid */}
        <Box sx={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 2,
          mb: 3 
        }}>
          {vitalData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -2 }}
            >
              <Card
                sx={{
                  borderRadius: 2,
                  background: alpha(
                    item.status === 'normal'
                      ? theme.palette.success.main
                      : item.status === 'warning'
                      ? theme.palette.warning.main
                      : theme.palette.error.main,
                    0.05
                  ),
                  border: `1px solid ${alpha(
                    item.status === 'normal'
                      ? theme.palette.success.main
                      : item.status === 'warning'
                      ? theme.palette.warning.main
                      : theme.palette.error.main,
                    0.2
                  )}`,
                }}
              >
                <CardContent sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        {item.type}
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700, mt: 0.5 }}>
                        {item.value}
                        <Typography component="span" variant="caption" color="text.secondary" sx={{ ml: 0.5 }}>
                          {item.unit}
                        </Typography>
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 0.5 }}>
                      {getStatusIcon(item.status)}
                      <Typography variant="caption" sx={{ opacity: 0.7 }}>
                        {getTrendIcon(item.trend)}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Box>

        {/* Alerts Section */}
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <WarningIcon sx={{ color: theme.palette.warning.main }} />
            Alertes Récentes
          </Typography>
          
          <Box sx={{ maxHeight: 200, overflowY: 'auto', pr: 1 }}>
            <AnimatePresence>
              {alerts.map((alert, index) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.1 }}
                  layout
                >
                  <Card
                    sx={{
                      borderRadius: 2,
                      mb: 1,
                      background: alpha(
                        alert.severity === 'high'
                          ? theme.palette.error.main
                          : alert.severity === 'medium'
                          ? theme.palette.warning.main
                          : theme.palette.info.main,
                        0.05
                      ),
                      borderLeft: `4px solid ${
                        alert.severity === 'high'
                          ? theme.palette.error.main
                          : alert.severity === 'medium'
                          ? theme.palette.warning.main
                          : theme.palette.info.main
                      }`,
                    }}
                  >
                    <CardContent sx={{ p: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {alert.patient}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {alert.type}: {alert.value}
                          </Typography>
                        </Box>
                        <Typography variant="caption" color="text.secondary">
                          {alert.time}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default RealTimeMonitor;