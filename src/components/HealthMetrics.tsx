import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  ToggleButton,
  ToggleButtonGroup,
  IconButton,
  alpha,
  useTheme,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Download,
  MoreVert,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const HealthMetrics: React.FC = () => {
  const theme = useTheme();
  const [timeRange, setTimeRange] = useState('week');
  // const [chartType, setChartType] = useState('line'); // Décommenter si utilisé plus tard

  // Heart Rate Data
  const heartRateData = [
    { time: 'Lun', value: 72, min: 68, max: 76 },
    { time: 'Mar', value: 75, min: 70, max: 78 },
    { time: 'Mer', value: 70, min: 66, max: 74 },
    { time: 'Jeu', value: 68, min: 64, max: 72 },
    { time: 'Ven', value: 74, min: 70, max: 78 },
    { time: 'Sam', value: 76, min: 72, max: 80 },
    { time: 'Dim', value: 72, min: 68, max: 76 },
  ];

  // Blood Pressure Data
  const bloodPressureData = [
    { time: '08:00', systolic: 120, diastolic: 80 },
    { time: '12:00', systolic: 118, diastolic: 78 },
    { time: '16:00', systolic: 122, diastolic: 82 },
    { time: '20:00', systolic: 125, diastolic: 84 },
    { time: '00:00', systolic: 115, diastolic: 75 },
  ];

  // Medication Adherence Data
  const medicationData = [
    { name: 'Prise à l\'heure', value: 85, color: theme.palette.success.main },
    { name: 'Retard < 1h', value: 10, color: theme.palette.warning.main },
    { name: 'Oublié', value: 5, color: theme.palette.error.main },
  ];

  // Glucose Levels
  const glucoseData = [
    { time: 'J-7', value: 95 },
    { time: 'J-6', value: 102 },
    { time: 'J-5', value: 98 },
    { time: 'J-4', value: 110 },
    { time: 'J-3', value: 105 },
    { time: 'J-2', value: 92 },
    { time: 'J-1', value: 98 },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <Box
          sx={{
            background: 'white',
            padding: 2,
            borderRadius: 2,
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
            {label}
          </Typography>
          {payload.map((entry: any, index: number) => (
            <Typography
              key={index}
              variant="body2"
              sx={{ color: entry.color, display: 'flex', alignItems: 'center', gap: 1 }}
            >
              ● {entry.name}: {entry.value}
              {entry.dataKey === 'heartRate' && ' BPM'}
              {entry.dataKey === 'glucose' && ' mg/dL'}
            </Typography>
          ))}
        </Box>
      );
    }
    return null;
  };

  return (
    <Card
      sx={{
        borderRadius: 4,
        background: 'white',
        overflow: 'hidden',
      }}
    >
      <CardContent sx={{ p: 4 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
              Métriques de Santé
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Analyse approfondie des données médicales
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <ToggleButtonGroup
              value={timeRange}
              exclusive
              onChange={(_event, value) => value && setTimeRange(value)}
              size="small"
            >
              <ToggleButton value="day">Jour</ToggleButton>
              <ToggleButton value="week">Semaine</ToggleButton>
              <ToggleButton value="month">Mois</ToggleButton>
            </ToggleButtonGroup>
            
            <IconButton>
              <Download />
            </IconButton>
            <IconButton>
              <MoreVert />
            </IconButton>
          </Box>
        </Box>

        <Grid container spacing={4}>
          {/* Heart Rate Chart */}
          <Grid item xs={12} md={8}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card
                sx={{
                  borderRadius: 3,
                  height: '100%',
                  background: `linear-gradient(135deg, ${alpha(theme.palette.error.main, 0.02)} 0%, ${alpha(theme.palette.error.main, 0.01)} 100%)`,
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box
                          sx={{
                            width: 12,
                            height: 12,
                            borderRadius: '50%',
                            background: theme.palette.error.main,
                          }}
                        />
                        Fréquence Cardiaque
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Surveillance continue sur 7 jours
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <TrendingUp sx={{ color: theme.palette.success.main }} />
                      <Typography variant="h6" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>
                        +2.4%
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Box sx={{ height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={heartRateData}>
                        <defs>
                          <linearGradient id="colorHeart" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={theme.palette.error.main} stopOpacity={0.8}/>
                            <stop offset="95%" stopColor={theme.palette.error.main} stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.grey[500], 0.1)} />
                        <XAxis dataKey="time" />
                        <YAxis label={{ value: 'BPM', angle: -90, position: 'insideLeft' }} />
                        <Tooltip content={<CustomTooltip />} />
                        <Area
                          type="monotone"
                          dataKey="value"
                          stroke={theme.palette.error.main}
                          fillOpacity={1}
                          fill="url(#colorHeart)"
                          strokeWidth={3}
                        />
                        <Line
                          type="monotone"
                          dataKey="min"
                          stroke={alpha(theme.palette.error.main, 0.3)}
                          strokeWidth={1}
                          strokeDasharray="3 3"
                          dot={false}
                        />
                        <Line
                          type="monotone"
                          dataKey="max"
                          stroke={alpha(theme.palette.error.main, 0.3)}
                          strokeWidth={1}
                          strokeDasharray="3 3"
                          dot={false}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>

          {/* Medication Adherence */}
          <Grid item xs={12} md={4}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card
                sx={{
                  borderRadius: 3,
                  height: '100%',
                  background: `linear-gradient(135deg, ${alpha(theme.palette.success.main, 0.02)} 0%, ${alpha(theme.palette.success.main, 0.01)} 100%)`,
                }}
              >
                <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box
                      sx={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        background: theme.palette.success.main,
                      }}
                    />
                    Adhérence aux Médicaments
                  </Typography>
                  
                  <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <Box sx={{ height: 200, mb: 3 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={medicationData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {medicationData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </Box>
                    
                    <Box sx={{ display: 'flex', justifyContent: 'space-around' }}>
                      {medicationData.map((item, index) => (
                        <Box key={index} sx={{ textAlign: 'center' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
                            <Box
                              sx={{
                                width: 10,
                                height: 10,
                                borderRadius: '50%',
                                background: item.color,
                                mr: 1,
                              }}
                            />
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                              {item.value}%
                            </Typography>
                          </Box>
                          <Typography variant="caption" color="text.secondary">
                            {item.name}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>

          {/* Blood Pressure Chart */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card
                sx={{
                  borderRadius: 3,
                  background: `linear-gradient(135deg, ${alpha(theme.palette.info.main, 0.02)} 0%, ${alpha(theme.palette.info.main, 0.01)} 100%)`,
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box
                      sx={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        background: theme.palette.info.main,
                      }}
                    />
                    Pression Artérielle - 24h
                  </Typography>
                  
                  <Box sx={{ height: 250 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={bloodPressureData}>
                        <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.grey[500], 0.1)} />
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="systolic"
                          stroke={theme.palette.error.main}
                          strokeWidth={3}
                          dot={{ r: 4 }}
                          activeDot={{ r: 6 }}
                          name="Systolique"
                        />
                        <Line
                          type="monotone"
                          dataKey="diastolic"
                          stroke={theme.palette.info.main}
                          strokeWidth={3}
                          dot={{ r: 4 }}
                          activeDot={{ r: 6 }}
                          name="Diastolique"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>

          {/* Glucose Levels */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card
                sx={{
                  borderRadius: 3,
                  background: `linear-gradient(135deg, ${alpha(theme.palette.warning.main, 0.02)} 0%, ${alpha(theme.palette.warning.main, 0.01)} 100%)`,
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box
                        sx={{
                          width: 12,
                          height: 12,
                          borderRadius: '50%',
                          background: theme.palette.warning.main,
                        }}
                      />
                      Niveau de Glucose
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <TrendingDown sx={{ color: theme.palette.success.main }} />
                      <Typography variant="body2" sx={{ color: theme.palette.success.main, fontWeight: 600 }}>
                        -3.2%
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Box sx={{ height: 250 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={glucoseData}>
                        <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.grey[500], 0.1)} />
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar
                          dataKey="value"
                          fill={theme.palette.warning.main}
                          radius={[4, 4, 0, 0]}
                        >
                          {glucoseData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={
                                entry.value > 100
                                  ? theme.palette.error.main
                                  : entry.value < 70
                                  ? theme.palette.warning.main
                                  : theme.palette.success.main
                              }
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default HealthMetrics;