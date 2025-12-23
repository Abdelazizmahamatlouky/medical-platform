import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Avatar,
  IconButton,
  Chip,
  LinearProgress,
  alpha,
  useTheme,
} from '@mui/material';
import {
  MoreVert as MoreVertIcon,
  Favorite as HeartIcon,
  Thermostat as TempIcon,
  Speed as SpeedIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { LineChart, Line, AreaChart, Area, ResponsiveContainer } from 'recharts';

const PatientOverview: React.FC = () => {
  const theme = useTheme();
  const [selectedPatient, setSelectedPatient] = useState<string>('1');

  const patients = [
    {
      id: '1',
      name: 'Jean Dupont',
      age: 65,
      condition: 'Hypertension',
      status: 'stable',
      avatar: '/patients/1.jpg',
      heartRate: 72,
      temperature: 36.8,
      oxygen: 98,
      lastUpdate: 'Il y a 5 min',
      trend: [65, 68, 72, 70, 75, 72, 74],
    },
    {
      id: '2',
      name: 'Marie Curie',
      age: 58,
      condition: 'Diabète Type 2',
      status: 'attention',
      avatar: '/patients/2.jpg',
      heartRate: 85,
      temperature: 37.2,
      oxygen: 96,
      lastUpdate: 'Il y a 10 min',
      trend: [80, 82, 85, 83, 87, 85, 86],
    },
    {
      id: '3',
      name: 'Pierre Martin',
      age: 72,
      condition: 'Cardiopathie',
      status: 'critical',
      avatar: '/patients/3.jpg',
      heartRate: 110,
      temperature: 38.1,
      oxygen: 92,
      lastUpdate: 'Il y a 2 min',
      trend: [95, 100, 105, 108, 110, 109, 110],
    },
    {
      id: '4',
      name: 'Sophie Bernard',
      age: 45,
      condition: 'Asthme',
      status: 'stable',
      avatar: '/patients/4.jpg',
      heartRate: 68,
      temperature: 36.5,
      oxygen: 97,
      lastUpdate: 'Il y a 15 min',
      trend: [70, 68, 65, 68, 67, 68, 68],
    },
  ];

  const vitalStats = [
    {
      label: 'Fréquence Cardiaque',
      value: '72',
      unit: 'BPM',
      icon: <HeartIcon />,
      color: theme.palette.error.main,
      normalRange: '60-100',
      current: 72,
      data: [65, 68, 72, 70, 75, 72, 74],
    },
    {
      label: 'Température',
      value: '36.8',
      unit: '°C',
      icon: <TempIcon />,
      color: theme.palette.warning.main,
      normalRange: '36.1-37.2',
      current: 36.8,
      data: [36.5, 36.7, 36.8, 36.9, 36.8, 36.7, 36.8],
    },
    {
      label: 'Saturation O₂',
      value: '98',
      unit: '%',
      icon: '💨',
      color: theme.palette.success.main,
      normalRange: '95-100',
      current: 98,
      data: [97, 98, 99, 98, 97, 98, 98],
    },
    {
      label: 'Pression Artérielle',
      value: '120/80',
      unit: 'mmHg',
      icon: <SpeedIcon />,
      color: theme.palette.info.main,
      normalRange: '<120/80',
      current: 120,
      data: [115, 118, 120, 122, 119, 120, 120],
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'stable': return theme.palette.success.main;
      case 'attention': return theme.palette.warning.main;
      case 'critical': return theme.palette.error.main;
      default: return theme.palette.grey[500];
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'stable': return 'Stable';
      case 'attention': return 'Surveillance';
      case 'critical': return 'Critique';
      default: return 'Inconnu';
    }
  };

  return (
    <Card
      sx={{
        borderRadius: 4,
        background: 'white',
        overflow: 'visible',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '6px',
          background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
          borderTopLeftRadius: '16px',
          borderTopRightRadius: '16px',
        },
      }}
    >
      <CardContent sx={{ p: 4 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
              Vue d'ensemble des Patients
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Surveillance temps réel des signes vitaux
            </Typography>
          </Box>
          <IconButton>
            <MoreVertIcon />
          </IconButton>
        </Box>

        {/* Patients List */}
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {patients.map((patient, index) => (
            <Grid item xs={12} sm={6} md={3} key={patient.id}>
              <motion.div
                whileHover={{ y: -4 }}
                onClick={() => setSelectedPatient(patient.id)}
              >
                <Card
                  sx={{
                    borderRadius: 3,
                    cursor: 'pointer',
                    border: selectedPatient === patient.id 
                      ? `2px solid ${theme.palette.primary.main}`
                      : '2px solid transparent',
                    transition: 'all 0.3s ease',
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '4px',
                      background: getStatusColor(patient.status),
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Avatar
                        src={patient.avatar}
                        sx={{
                          width: 56,
                          height: 56,
                          mr: 2,
                          border: `2px solid ${alpha(getStatusColor(patient.status), 0.2)}`,
                        }}
                      />
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          {patient.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {patient.age} ans • {patient.condition}
                        </Typography>
                      </Box>
                    </Box>
                    
                    <Chip
                      label={getStatusLabel(patient.status)}
                      size="small"
                      sx={{
                        background: alpha(getStatusColor(patient.status), 0.1),
                        color: getStatusColor(patient.status),
                        fontWeight: 600,
                        mb: 2,
                      }}
                    />
                    
                    <Box sx={{ height: 60, mt: 2 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={patient.trend.map((value) => ({ value }))}>
                          <defs>
                            <linearGradient id={`color${index}`} x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor={getStatusColor(patient.status)} stopOpacity={0.8}/>
                              <stop offset="95%" stopColor={getStatusColor(patient.status)} stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <Area
                            type="monotone"
                            dataKey="value"
                            stroke={getStatusColor(patient.status)}
                            fillOpacity={1}
                            fill={`url(#color${index})`}
                            strokeWidth={2}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </Box>
                    
                    <Grid container spacing={1} sx={{ mt: 1 }}>
                      <Grid item xs={4}>
                        <Typography variant="caption" color="text.secondary">
                          ❤️ {patient.heartRate}
                        </Typography>
                      </Grid>
                      <Grid item xs={4}>
                        <Typography variant="caption" color="text.secondary">
                          🌡️ {patient.temperature}
                        </Typography>
                      </Grid>
                      <Grid item xs={4}>
                        <Typography variant="caption" color="text.secondary">
                          💨 {patient.oxygen}%
                        </Typography>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Vital Signs Dashboard */}
        <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
          Signes Vitaux en Temps Réel
        </Typography>
        <Grid container spacing={3}>
          {vitalStats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card
                  sx={{
                    borderRadius: 3,
                    height: '100%',
                    background: `linear-gradient(135deg, ${alpha(stat.color, 0.05)} 0%, ${alpha(stat.color, 0.02)} 100%)`,
                    border: `1px solid ${alpha(stat.color, 0.1)}`,
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: '12px',
                          background: alpha(stat.color, 0.1),
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mr: 2,
                          color: stat.color,
                          fontSize: stat.icon === '💨' ? '24px' : 'inherit',
                        }}
                      >
                        {stat.icon}
                      </Box>
                      <Box>
                        <Typography variant="h4" sx={{ fontWeight: 700 }}>
                          {stat.value}
                          <Typography component="span" variant="body2" color="text.secondary" sx={{ ml: 0.5 }}>
                            {stat.unit}
                          </Typography>
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {stat.label}
                        </Typography>
                      </Box>
                    </Box>
                    
                    {/* Mini Chart */}
                    <Box sx={{ height: 40, mb: 1 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={stat.data.map((value) => ({ value }))}>
                          <Line
                            type="monotone"
                            dataKey="value"
                            stroke={stat.color}
                            strokeWidth={2}
                            dot={false}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </Box>
                    
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="caption" color="text.secondary">
                        Normal: {stat.normalRange}
                      </Typography>
                      <Box sx={{ width: '60%' }}>
                        <LinearProgress
                          variant="determinate"
                          value={(stat.current / 150) * 100} // Simplified calculation
                          sx={{
                            height: 6,
                            borderRadius: 3,
                            background: alpha(stat.color, 0.1),
                            '& .MuiLinearProgress-bar': {
                              background: `linear-gradient(90deg, ${stat.color} 0%, ${alpha(stat.color, 0.7)} 100%)`,
                              borderRadius: 3,
                            },
                          }}
                        />
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );
};

export default PatientOverview;