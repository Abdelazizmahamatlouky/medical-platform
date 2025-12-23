import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  IconButton,
  Chip,
  Avatar,
  alpha,
  useTheme,
} from '@mui/material';
import {
  ChevronLeft,
  ChevronRight,
  Today,
  VideoCall,
  Person,
  AccessTime,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { format, addDays, subDays, isToday } from 'date-fns';
import { fr } from 'date-fns/locale';

const MedicalCalendar: React.FC = () => {
  const theme = useTheme();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const appointments = [
    {
      id: 1,
      patient: 'Jean Dupont',
      time: '09:00',
      duration: 30,
      type: 'consultation',
      doctor: 'Dr. Martin',
      video: true,
      status: 'upcoming',
    },
    {
      id: 2,
      patient: 'Marie Curie',
      time: '10:30',
      duration: 45,
      type: 'follow-up',
      doctor: 'Dr. Laurent',
      video: false,
      status: 'upcoming',
    },
    {
      id: 3,
      patient: 'Pierre Martin',
      time: '11:30',
      duration: 60,
      type: 'emergency',
      doctor: 'Dr. Bernard',
      video: true,
      status: 'urgent',
    },
    {
      id: 4,
      patient: 'Sophie Bernard',
      time: '14:00',
      duration: 30,
      type: 'routine',
      doctor: 'Dr. Dubois',
      video: false,
      status: 'upcoming',
    },
    {
      id: 5,
      patient: 'Luc Dubois',
      time: '15:30',
      duration: 45,
      type: 'consultation',
      doctor: 'Dr. Martin',
      video: true,
      status: 'upcoming',
    },
  ];

  const generateWeekDays = () => {
    const startOfWeek = subDays(currentDate, currentDate.getDay());
    return Array.from({ length: 7 }, (_, i) => addDays(startOfWeek, i));
  };

  const weekDays = generateWeekDays();

  const handlePreviousWeek = () => {
    setCurrentDate(subDays(currentDate, 7));
  };

  const handleNextWeek = () => {
    setCurrentDate(addDays(currentDate, 7));
  };

  const handleToday = () => {
    setCurrentDate(new Date());
    setSelectedDate(new Date());
  };

  const getAppointmentsForDay = (date: Date) => {
    return appointments.filter((_, index) => index === date.getDay() % 3);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'consultation': return theme.palette.primary.main;
      case 'follow-up': return theme.palette.success.main;
      case 'emergency': return theme.palette.error.main;
      case 'routine': return theme.palette.info.main;
      default: return theme.palette.grey[500];
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'urgent': return theme.palette.error.main;
      case 'upcoming': return theme.palette.success.main;
      default: return theme.palette.grey[500];
    }
  };

  return (
    <Card
      sx={{
        borderRadius: 4,
        background: 'white',
        overflow: 'hidden',
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            📅 Calendrier Médical
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <IconButton
                size="small"
                onClick={handlePreviousWeek}
                sx={{
                  border: `1px solid ${alpha(theme.palette.grey[500], 0.2)}`,
                }}
              >
                <ChevronLeft />
              </IconButton>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <IconButton
                size="small"
                onClick={handleToday}
                sx={{
                  background: alpha(theme.palette.primary.main, 0.1),
                  color: theme.palette.primary.main,
                  '&:hover': {
                    background: alpha(theme.palette.primary.main, 0.2),
                  },
                }}
              >
                <Today />
              </IconButton>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <IconButton
                size="small"
                onClick={handleNextWeek}
                sx={{
                  border: `1px solid ${alpha(theme.palette.grey[500], 0.2)}`,
                }}
              >
                <ChevronRight />
              </IconButton>
            </motion.div>
          </Box>
        </Box>

        {/* Week Navigation */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, textAlign: 'center' }}>
            {format(currentDate, 'MMMM yyyy', { locale: fr })}
          </Typography>
          
          <Grid container spacing={1} sx={{ mb: 2 }}>
            {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((day, index) => (
              <Grid item xs key={index}>
                <Typography
                  variant="caption"
                  sx={{
                    display: 'block',
                    textAlign: 'center',
                    fontWeight: 600,
                    color: 'text.secondary',
                  }}
                >
                  {day}
                </Typography>
              </Grid>
            ))}
          </Grid>

          <Grid container spacing={1}>
            {weekDays.map((date, index) => {
              const isSelected = format(date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');
              const isCurrentDay = isToday(date);
              const dayAppointments = getAppointmentsForDay(date);

              return (
                <Grid item xs key={index}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Box
                      onClick={() => setSelectedDate(date)}
                      sx={{
                        cursor: 'pointer',
                        p: 1,
                        borderRadius: 2,
                        background: isSelected
                          ? `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`
                          : isCurrentDay
                          ? alpha(theme.palette.primary.main, 0.1)
                          : 'transparent',
                        border: isCurrentDay && !isSelected
                          ? `2px solid ${theme.palette.primary.main}`
                          : 'none',
                        textAlign: 'center',
                        position: 'relative',
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 600,
                          color: isSelected ? 'white' : isCurrentDay ? theme.palette.primary.main : 'text.primary',
                        }}
                      >
                        {format(date, 'd')}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: isSelected ? 'white' : 'text.secondary',
                          display: 'block',
                        }}
                      >
                        {format(date, 'EEE', { locale: fr })}
                      </Typography>
                      
                      {dayAppointments.length > 0 && (
                        <Box
                          sx={{
                            position: 'absolute',
                            bottom: 2,
                            left: '50%',
                            transform: 'translateX(-50%)',
                            display: 'flex',
                            gap: 0.5,
                          }}
                        >
                          {dayAppointments.map((_, i) => (
                            <Box
                              key={i}
                              sx={{
                                width: 4,
                                height: 4,
                                borderRadius: '50%',
                                background: isSelected ? 'white' : theme.palette.primary.main,
                              }}
                            />
                          ))}
                        </Box>
                      )}
                    </Box>
                  </motion.div>
                </Grid>
              );
            })}
          </Grid>
        </Box>

        {/* Selected Day Appointments */}
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Rendez-vous du {format(selectedDate, 'dd MMMM yyyy', { locale: fr })}
        </Typography>

        <Box sx={{ maxHeight: 300, overflowY: 'auto', pr: 1 }}>
          {appointments.map((appointment, index) => (
            <motion.div
              key={appointment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                sx={{
                  borderRadius: 3,
                  mb: 2,
                  background: alpha(
                    appointment.status === 'urgent'
                      ? theme.palette.error.main
                      : theme.palette.background.paper,
                    appointment.status === 'urgent' ? 0.05 : 1
                  ),
                  borderLeft: `4px solid ${getTypeColor(appointment.type)}`,
                }}
              >
                <CardContent sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar
                        sx={{
                          width: 40,
                          height: 40,
                          background: `linear-gradient(135deg, ${getTypeColor(appointment.type)} 0%, ${alpha(getTypeColor(appointment.type), 0.5)} 100%)`,
                        }}
                      >
                        <Person />
                      </Avatar>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {appointment.patient}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <AccessTime sx={{ fontSize: 12 }} />
                          {appointment.time} • {appointment.duration} min
                        </Typography>
                      </Box>
                    </Box>
                    
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
                      <Chip
                        label={appointment.type === 'consultation' ? 'Consultation' : 
                               appointment.type === 'follow-up' ? 'Suivi' :
                               appointment.type === 'emergency' ? 'Urgence' : 'Routine'}
                        size="small"
                        sx={{
                          background: alpha(getTypeColor(appointment.type), 0.1),
                          color: getTypeColor(appointment.type),
                          fontWeight: 600,
                          fontSize: '0.7rem',
                        }}
                      />
                      {appointment.video && (
                        <Chip
                          icon={<VideoCall sx={{ fontSize: 14 }} />}
                          label="Vidéo"
                          size="small"
                          sx={{
                            background: alpha(theme.palette.primary.main, 0.1),
                            color: theme.palette.primary.main,
                          }}
                        />
                      )}
                    </Box>
                  </Box>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                    <Typography variant="caption" color="text.secondary">
                      👨‍⚕️ {appointment.doctor}
                    </Typography>
                    <Chip
                      label={appointment.status === 'urgent' ? 'Urgent' : 'À venir'}
                      size="small"
                      sx={{
                        background: alpha(getStatusColor(appointment.status), 0.1),
                        color: getStatusColor(appointment.status),
                        fontWeight: 600,
                      }}
                    />
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Box>

        {/* Quick Stats */}
        <Box
          sx={{
            mt: 3,
            p: 2,
            borderRadius: 3,
            background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
            border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
          }}
        >
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: theme.palette.primary.main }}>
                  5
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  RDV aujourd'hui
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: theme.palette.secondary.main }}>
                  3
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Téléconsultations
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </CardContent>
    </Card>
  );
};

// Add this import at the top
import { Grid } from '@mui/material';

export default MedicalCalendar;