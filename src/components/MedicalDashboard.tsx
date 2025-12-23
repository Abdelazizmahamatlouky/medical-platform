import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Grid,
  Container,
  Typography,
  IconButton,
  Avatar,
  alpha,
  useTheme,
  Paper,
  Fab,
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  Search as SearchIcon,
  Add as AddIcon,
  TrendingUp,
  TrendingDown,
  Remove,
  Science,
  Favorite,
  Psychology,
  Biotech,
} from '@mui/icons-material';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import PatientOverview from './PatientOverview';
import HealthMetrics from './HealthMetrics';
import PatientRecords from './PatientRecords';
import MedicalCalendar from './MedicalCalendar';
import QuickActions from './QuickActions';
import RealTimeMonitor from './RealTimeMonitor';
import HolographicEffect from './HolographicEffect';
import NeuralNetworkBackground from './NeuralNetworkBackground';
import DNAHelixAnimation from './DNAHelixAnimation';

const MedicalDashboard: React.FC = () => {
  const theme = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 20, stiffness: 150 });
  const smoothY = useSpring(mouseY, { damping: 20, stiffness: 150 });

  const rotateX = useTransform(smoothY, [0, window.innerHeight], [5, -5]);
  const rotateY = useTransform(smoothX, [0, window.innerWidth], [-5, 5]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        mouseX.set(x);
        mouseY.set(y);
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        setParallaxOffset({
          x: (x - centerX) * 0.01,
          y: (y - centerY) * 0.01,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      y: 30, 
      opacity: 0,
      scale: 0.9 
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 120,
        damping: 15,
        mass: 0.8,
      },
    },
  };

  const floatingParticles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    speed: Math.random() * 0.5 + 0.2,
    delay: Math.random() * 5,
  }));

  if (isLoading) {
    return (
      <Box
        sx={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: `linear-gradient(135deg, 
            ${alpha(theme.palette.primary.main, 0.1)} 0%,
            ${alpha(theme.palette.secondary.main, 0.1)} 50%,
            ${alpha(theme.palette.info.main, 0.1)} 100%
          )`,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Animated Background Particles */}
        {floatingParticles.map((particle) => (
          <motion.div
            key={particle.id}
            style={{
              position: 'absolute',
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: particle.size,
              height: particle.size,
              borderRadius: '50%',
              background: `radial-gradient(circle, 
                ${alpha(theme.palette.primary.main, 0.6)} 0%,
                ${alpha(theme.palette.secondary.main, 0.3)} 70%,
                transparent 100%
              )`,
              filter: 'blur(1px)',
            }}
            animate={{
              y: [0, -20, 0],
              x: [0, Math.sin(particle.id) * 10, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + particle.speed,
              repeat: Infinity,
              delay: particle.delay,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* DNA Helix Loading Animation */}
        <DNAHelixAnimation />

        {/* Main Loading Animation */}
        <Box sx={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Box
              sx={{
                width: 180,
                height: 180,
                borderRadius: '50%',
                background: `linear-gradient(135deg, 
                  ${theme.palette.primary.main} 0%,
                  ${theme.palette.secondary.main} 50%,
                  ${theme.palette.info.main} 100%
                )`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                boxShadow: `0 0 60px ${alpha(theme.palette.primary.main, 0.5)}`,
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  inset: -4,
                  background: `linear-gradient(135deg, 
                    ${theme.palette.primary.main} 0%,
                    ${theme.palette.secondary.main} 50%,
                    ${theme.palette.info.main} 100%
                  )`,
                  borderRadius: '50%',
                  filter: 'blur(20px)',
                  opacity: 0.6,
                  zIndex: -1,
                },
              }}
            >
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                style={{
                  width: '80%',
                  height: '80%',
                  borderRadius: '50%',
                  border: `2px dashed ${alpha('#fff', 0.3)}`,
                  position: 'absolute',
                }}
              />
              
              <Box sx={{ textAlign: 'center' }}>
                <Typography
                  variant="h2"
                  sx={{
                    color: 'white',
                    fontWeight: 800,
                    fontSize: '3.5rem',
                    textShadow: '0 2px 30px rgba(0,0,0,0.3)',
                    mb: 1,
                  }}
                >
                  🏥
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    color: 'white',
                    fontWeight: 600,
                    letterSpacing: '2px',
                  }}
                >
                  MEDICAL AI
                </Typography>
              </Box>
            </Box>
          </motion.div>

          {/* Orbiting Icons */}
          {[
            { icon: <Science sx={{ fontSize: 24 }} />, color: theme.palette.primary.main },
            { icon: <Favorite sx={{ fontSize: 24 }} />, color: theme.palette.error.main },
            { icon: '🌿', color: theme.palette.success.main },
            { icon: <Psychology sx={{ fontSize: 24 }} />, color: theme.palette.warning.main },
            { icon: <Biotech sx={{ fontSize: 24 }} />, color: theme.palette.info.main },
          ].map((item, index) => (
            <motion.div
              key={index}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
              }}
              animate={{
                rotate: 360,
                x: [0, 120 * Math.cos((index * 2 * Math.PI) / 5), 0],
                y: [0, 120 * Math.sin((index * 2 * Math.PI) / 5), 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                delay: index * 0.2,
                ease: 'linear',
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '12px',
                  background: alpha(item.color, 0.15),
                  backdropFilter: 'blur(10px)',
                  border: `1px solid ${alpha(item.color, 0.3)}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: item.color,
                  transform: 'translate(-50%, -50%)',
                  boxShadow: `0 8px 32px ${alpha(item.color, 0.3)}`,
                  fontSize: typeof item.icon === 'string' ? '24px' : undefined,
                }}
              >
                {item.icon}
              </Box>
            </motion.div>
          ))}
        </Box>

        {/* Loading Progress */}
        <Box sx={{ position: 'absolute', bottom: 100, width: '300px' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 2, ease: 'easeInOut' }}
            style={{
              height: 4,
              background: `linear-gradient(90deg, 
                ${theme.palette.primary.main} 0%,
                ${theme.palette.secondary.main} 100%
              )`,
              borderRadius: 2,
              boxShadow: `0 0 20px ${alpha(theme.palette.primary.main, 0.5)}`,
            }}
          />
          <Typography
            variant="caption"
            sx={{
              color: 'white',
              textAlign: 'center',
              display: 'block',
              mt: 2,
              fontWeight: 600,
              letterSpacing: '2px',
            }}
          >
            INITIALISATION DE L'IA MÉDICALE
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box
      ref={containerRef}
      sx={{
        minHeight: '100vh',
        background: `linear-gradient(135deg, 
          ${alpha(theme.palette.background.default, 0.95)} 0%,
          ${alpha(theme.palette.primary.light, 0.05)} 50%,
          ${alpha(theme.palette.secondary.light, 0.05)} 100%
        )`,
        position: 'relative',
        overflow: 'hidden',
        cursor: 'none',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '400px',
          background: `linear-gradient(135deg, 
            ${alpha(theme.palette.primary.main, 0.8)} 0%,
            ${alpha(theme.palette.secondary.main, 0.6)} 50%,
            ${alpha(theme.palette.info.main, 0.4)} 100%
          )`,
          clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 100%)',
          zIndex: 0,
          filter: 'blur(1px)',
        },
      }}
    >
      {/* Neural Network Background */}
      <NeuralNetworkBackground />

      {/* Animated Floating Particles */}
      {floatingParticles.map((particle) => (
        <motion.div
          key={particle.id}
          style={{
            position: 'absolute',
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            borderRadius: '50%',
            background: `radial-gradient(circle, 
              ${alpha(theme.palette.primary.main, 0.3)} 0%,
              ${alpha(theme.palette.secondary.main, 0.2)} 70%,
              transparent 100%
            )`,
            filter: 'blur(1px)',
            pointerEvents: 'none',
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.sin(particle.id) * 20, 0],
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 4 + particle.speed,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Header with Parallax Effect */}
      <motion.div
        style={{
          x: parallaxOffset.x * 0.5,
          y: parallaxOffset.y * 0.5,
          rotateX,
          rotateY,
          perspective: 1000,
        }}
      >
        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            py: { xs: 3, md: 6 },
            px: { xs: 2, md: 6 },
            background: 'transparent',
          }}
        >
          {/* Holographic Header Effect */}
          <HolographicEffect>
            <Grid container alignItems="center" spacing={3}>
              <Grid item xs={12} md={6}>
                <motion.div
                  initial={{ x: -100, opacity: 0, scale: 0.8 }}
                  animate={{ x: 0, opacity: 1, scale: 1 }}
                  transition={{ 
                    type: 'spring',
                    stiffness: 100,
                    damping: 20,
                    delay: 0.2 
                  }}
                >
                  <Typography
                    variant="h1"
                    sx={{
                      color: 'white',
                      fontWeight: 900,
                      fontSize: { xs: '2.5rem', md: '4rem' },
                      textShadow: `
                        0 2px 10px rgba(0,0,0,0.3),
                        0 0 30px ${alpha(theme.palette.primary.main, 0.5)}
                      `,
                      mb: 1,
                      lineHeight: 1.1,
                      background: `linear-gradient(135deg, 
                        #ffffff 0%,
                        ${alpha('#ffffff', 0.9)} 50%,
                        ${alpha(theme.palette.secondary.light, 0.8)} 100%
                      )`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    Medical Intelligence
                  </Typography>
                  <Typography
                    variant="h3"
                    sx={{
                      color: 'white',
                      fontWeight: 700,
                      fontSize: { xs: '1.5rem', md: '2.5rem' },
                      textShadow: '0 2px 20px rgba(0,0,0,0.2)',
                      mb: 2,
                      opacity: 0.9,
                    }}
                  >
                    Platform v3.0
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{
                      color: alpha('#fff', 0.85),
                      fontWeight: 400,
                      maxWidth: '600px',
                      textShadow: '0 1px 10px rgba(0,0,0,0.2)',
                    }}
                  >
                    Intelligence Artificielle Médicale • Surveillance Temps Réel • Analytics Avancés
                  </Typography>
                </motion.div>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    gap: 2,
                  }}
                >
                  {/* Animated Search Bar */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Box
                      sx={{
                        position: 'relative',
                        display: 'inline-flex',
                        alignItems: 'center',
                        background: 'rgba(255,255,255,0.12)',
                        backdropFilter: 'blur(15px)',
                        borderRadius: 50,
                        px: 3,
                        py: 1.5,
                        border: `1px solid ${alpha('#fff', 0.2)}`,
                        boxShadow: `0 8px 32px ${alpha('#000', 0.2)}`,
                      }}
                    >
                      <SearchIcon sx={{ color: alpha('#fff', 0.8), mr: 1.5 }} />
                      <input
                        type="text"
                        placeholder="Rechercher patients, médicaments, diagnostics..."
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: 'white',
                          fontSize: '1rem',
                          outline: 'none',
                          width: '300px',
                        }}
                      />
                      <motion.div
                        animate={{
                          x: [0, 5, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        style={{
                          position: 'absolute',
                          right: 12,
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background: alpha(theme.palette.primary.main, 0.8),
                          filter: 'blur(1px)',
                        }}
                      />
                    </Box>
                  </motion.div>

                  {/* Notification Bell with Animation */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
                    whileTap={{ scale: 0.9 }}
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      repeatDelay: 5,
                    }}
                  >
                    <IconButton
                      sx={{
                        background: 'rgba(255,255,255,0.15)',
                        backdropFilter: 'blur(10px)',
                        color: 'white',
                        border: `1px solid ${alpha('#fff', 0.2)}`,
                        boxShadow: `0 4px 20px ${alpha('#000', 0.1)}`,
                        '&:hover': {
                          background: 'rgba(255,255,255,0.25)',
                          boxShadow: `0 8px 32px ${alpha('#000', 0.2)}`,
                        },
                        position: 'relative',
                      }}
                    >
                      <NotificationsIcon />
                      {/* Notification Indicator */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: [0, 1, 1, 0] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          repeatDelay: 3,
                        }}
                        style={{
                          position: 'absolute',
                          top: 8,
                          right: 8,
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background: theme.palette.error.main,
                          border: `2px solid white`,
                          boxShadow: `0 0 10px ${theme.palette.error.main}`,
                        }}
                      />
                    </IconButton>
                  </motion.div>

                  {/* 3D Avatar with Holographic Effect */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotateY: 180 }}
                    transition={{ duration: 0.6 }}
                    style={{ perspective: 1000 }}
                  >
                    <Avatar
                      sx={{
                        width: 64,
                        height: 64,
                        border: `3px solid ${alpha('#fff', 0.3)}`,
                        boxShadow: `
                          0 8px 32px rgba(0,0,0,0.3),
                          inset 0 0 20px ${alpha(theme.palette.primary.main, 0.3)}
                        `,
                        position: 'relative',
                        overflow: 'hidden',
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          inset: 0,
                          background: `linear-gradient(45deg, 
                            transparent 30%,
                            ${alpha('#fff', 0.1)} 50%,
                            transparent 70%
                          )`,
                          animation: 'shimmer 3s infinite linear',
                        },
                      }}
                      src="/doctor-avatar.jpg"
                    />
                  </motion.div>
                </Box>
              </Grid>
            </Grid>
          </HolographicEffect>
        </Box>
      </motion.div>

      {/* Main Content with 3D Perspective */}
      <Container 
        maxWidth="xl" 
        sx={{ 
          position: 'relative', 
          zIndex: 1, 
          mt: { xs: -4, md: -8 },
          pb: 8,
          perspective: 1000,
        }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{
            transformStyle: 'preserve-3d',
            transform: `translateX(${parallaxOffset.x}px) translateY(${parallaxOffset.y}px)`,
          }}
        >
          {/* Quick Stats with Glass Morphism */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {[
              { 
                label: 'Patients Actifs', 
                value: '1,248', 
                change: '+12%', 
                icon: '👥', 
                color: theme.palette.primary.main,
                subLabel: 'Dont 42 critiques',
                trend: [65, 70, 68, 72, 75, 78, 74],
              },
              { 
                label: 'Consultations Aujourd\'hui', 
                value: '42', 
                change: '+5%', 
                icon: '📅', 
                color: theme.palette.secondary.main,
                subLabel: '8 téléconsultations',
                trend: [30, 35, 38, 40, 42, 39, 42],
              },
              { 
                label: 'Médicaments Prescrits', 
                value: '1,847', 
                change: '-3%', 
                icon: '💊', 
                color: theme.palette.warning.main,
                subLabel: '98% adhérence',
                trend: [1800, 1820, 1840, 1850, 1847, 1830, 1840],
              },
              { 
                label: 'Alertes IA', 
                value: '8', 
                change: '-2', 
                icon: '⚠️', 
                color: theme.palette.error.main,
                subLabel: '3 nécessitent action',
                trend: [12, 10, 9, 8, 7, 8, 6],
              },
            ].map((stat, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <motion.div
                  variants={itemVariants}
                  whileHover={{ 
                    y: -10,
                    scale: 1.03,
                    rotateX: 5,
                    rotateY: -5,
                  }}
                  transition={{ 
                    type: 'spring',
                    stiffness: 300,
                    damping: 20 
                  }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      background: `linear-gradient(135deg, 
                        ${alpha(stat.color, 0.1)} 0%,
                        ${alpha(stat.color, 0.05)} 100%
                      )`,
                      backdropFilter: 'blur(20px)',
                      borderRadius: 4,
                      p: 3,
                      height: '100%',
                      position: 'relative',
                      overflow: 'hidden',
                      border: `1px solid ${alpha(stat.color, 0.2)}`,
                      boxShadow: `
                        0 8px 32px ${alpha(stat.color, 0.1)},
                        inset 0 1px 0 ${alpha('#fff', 0.1)}
                      `,
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '4px',
                        background: `linear-gradient(90deg, 
                          ${stat.color} 0%,
                          ${alpha(stat.color, 0.5)} 100%
                        )`,
                        borderRadius: '4px 4px 0 0',
                      },
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        inset: 0,
                        background: `radial-gradient(circle at 30% 20%, 
                          ${alpha(stat.color, 0.1)} 0%,
                          transparent 50%
                        )`,
                        opacity: 0.5,
                        zIndex: -1,
                      },
                    }}
                  >
                    {/* Animated Background Chart */}
                    <Box sx={{ 
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: '60%',
                      opacity: 0.1,
                      overflow: 'hidden',
                    }}>
                      {stat.trend.map((value, i) => (
                        <motion.div
                          key={i}
                          style={{
                            position: 'absolute',
                            bottom: 0,
                            left: `${(i / (stat.trend.length - 1)) * 100}%`,
                            width: '10%',
                            height: `${(value / 100) * 100}%`,
                            background: stat.color,
                            borderRadius: '2px 2px 0 0',
                            transformOrigin: 'bottom',
                          }}
                          animate={{
                            height: [`${(value / 100) * 100}%`, `${((value + 5) / 100) * 100}%`, `${(value / 100) * 100}%`],
                          }}
                          transition={{
                            duration: 2,
                            delay: i * 0.1,
                            repeat: Infinity,
                            repeatDelay: 2,
                          }}
                        />
                      ))}
                    </Box>

                    <Box sx={{ position: 'relative', zIndex: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          <Box
                            sx={{
                              width: 56,
                              height: 56,
                              borderRadius: '16px',
                              background: `linear-gradient(135deg, 
                                ${alpha(stat.color, 0.2)} 0%,
                                ${alpha(stat.color, 0.1)} 100%
                              )`,
                              backdropFilter: 'blur(5px)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              mr: 2,
                              fontSize: '24px',
                              border: `1px solid ${alpha(stat.color, 0.3)}`,
                              boxShadow: `0 4px 20px ${alpha(stat.color, 0.2)}`,
                            }}
                          >
                            {stat.icon}
                          </Box>
                        </motion.div>
                        <Box>
                          <Typography variant="h3" sx={{ fontWeight: 800, mb: 0.5 }}>
                            {stat.value}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ opacity: 0.9 }}>
                            {stat.label}
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: stat.color,
                            fontWeight: 600,
                            opacity: 0.8,
                            display: 'block',
                            mt: 0.5,
                          }}>
                            {stat.subLabel}
                          </Typography>
                        </Box>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
                        <motion.div
                          animate={{
                            x: [0, 5, 0],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            repeatDelay: 1,
                          }}
                        >
                          {stat.change.startsWith('+') ? (
                            <TrendingUp sx={{ color: theme.palette.success.main, fontSize: 20, mr: 1 }} />
                          ) : stat.change.startsWith('-') ? (
                            <TrendingDown sx={{ color: theme.palette.error.main, fontSize: 20, mr: 1 }} />
                          ) : (
                            <Remove sx={{ color: theme.palette.warning.main, fontSize: 20, mr: 1 }} />
                          )}
                        </motion.div>
                        <Typography
                          variant="body2"
                          sx={{
                            color: stat.change.startsWith('+')
                              ? theme.palette.success.main
                              : stat.change.startsWith('-')
                              ? theme.palette.error.main
                              : theme.palette.warning.main,
                            fontWeight: 700,
                            fontSize: '1rem',
                          }}
                        >
                          {stat.change}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ ml: 1, opacity: 0.7 }}>
                          vs hier
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>

          {/* Main Dashboard Content */}
          <Grid container spacing={4}>
            <Grid item xs={12} lg={8}>
              <motion.div variants={itemVariants}>
                <PatientOverview />
              </motion.div>
              
              <motion.div variants={itemVariants} style={{ marginTop: '32px' }}>
                <HealthMetrics />
              </motion.div>
              
              <motion.div variants={itemVariants} style={{ marginTop: '32px' }}>
                <PatientRecords />
              </motion.div>
            </Grid>

            {/* Sidebar */}
            <Grid item xs={12} lg={4}>
              <motion.div variants={itemVariants}>
                <RealTimeMonitor />
              </motion.div>
              
              <motion.div variants={itemVariants} style={{ marginTop: '32px' }}>
                <MedicalCalendar />
              </motion.div>
              
              <motion.div variants={itemVariants} style={{ marginTop: '32px' }}>
                <QuickActions />
              </motion.div>
            </Grid>
          </Grid>
        </motion.div>
      </Container>

      {/* Advanced Floating Action Button */}
      <AnimatePresence>
        <motion.div
          initial={{ scale: 0, rotate: 180, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          exit={{ scale: 0, rotate: 180, opacity: 0 }}
          transition={{ 
            delay: 1,
            type: 'spring',
            stiffness: 200,
            damping: 20 
          }}
          whileHover={{ 
            scale: 1.2,
            rotate: 90,
            boxShadow: `0 0 50px ${alpha(theme.palette.primary.main, 0.8)}`,
          }}
          style={{
            position: 'fixed',
            bottom: 40,
            right: 40,
            zIndex: 1000,
          }}
        >
          <Fab
            sx={{
              width: 72,
              height: 72,
              background: `linear-gradient(135deg, 
                ${theme.palette.primary.main} 0%,
                ${theme.palette.secondary.main} 50%,
                ${theme.palette.info.main} 100%
              )`,
              color: 'white',
              boxShadow: `
                0 8px 32px rgba(0, 102, 204, 0.4),
                inset 0 1px 0 ${alpha('#fff', 0.2)},
                inset 0 -1px 0 ${alpha('#000', 0.1)}
              `,
              '&:hover': {
                background: `linear-gradient(135deg, 
                  ${theme.palette.primary.dark} 0%,
                  ${theme.palette.secondary.dark} 50%,
                  ${theme.palette.info.dark} 100%
                )`,
                boxShadow: `
                  0 16px 48px rgba(0, 102, 204, 0.6),
                  inset 0 1px 0 ${alpha('#fff', 0.3)},
                  inset 0 -1px 0 ${alpha('#000', 0.2)}
                `,
              },
              position: 'relative',
              overflow: 'visible',
              '&::before': {
                content: '""',
                position: 'absolute',
                inset: -4,
                background: `linear-gradient(135deg, 
                  ${theme.palette.primary.main} 0%,
                  ${theme.palette.secondary.main} 50%,
                  ${theme.palette.info.main} 100%
                )`,
                borderRadius: '50%',
                filter: 'blur(12px)',
                opacity: 0.4,
                zIndex: -1,
              },
            }}
          >
            <AddIcon sx={{ fontSize: 36 }} />
            
            {/* Pulsing Effect */}
            <motion.div
              style={{
                position: 'absolute',
                inset: -10,
                borderRadius: '50%',
                border: `2px solid ${theme.palette.primary.main}`,
                opacity: 0,
              }}
              animate={{
                scale: [1, 1.5, 2],
                opacity: [0.5, 0.3, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
          </Fab>
        </motion.div>
      </AnimatePresence>

      {/* Animated Cursor */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 20,
          height: 20,
          borderRadius: '50%',
          background: `radial-gradient(circle, 
            ${alpha(theme.palette.primary.main, 0.8)} 0%,
            ${alpha(theme.palette.secondary.main, 0.6)} 70%,
            transparent 100%
          )`,
          pointerEvents: 'none',
          zIndex: 9999,
          x: mouseX,
          y: mouseY,
          mixBlendMode: 'screen',
          filter: 'blur(1px)',
        }}
      />
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: 'white',
          pointerEvents: 'none',
          zIndex: 9999,
          x: mouseX,
          y: mouseY,
          mixBlendMode: 'difference',
        }}
      />
    </Box>
  );
};

export default MedicalDashboard;