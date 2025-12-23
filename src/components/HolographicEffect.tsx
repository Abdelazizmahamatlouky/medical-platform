import React, { ReactNode } from 'react';
import { Box, alpha, useTheme } from '@mui/material';
import { motion } from 'framer-motion';

interface HolographicEffectProps {
  children: ReactNode;
  intensity?: number;
}

const HolographicEffect: React.FC<HolographicEffectProps> = ({ 
  children, 
  intensity = 1 
}) => {
  const theme = useTheme();

  return (
    <Box sx={{ position: 'relative', overflow: 'hidden' }}>
      {/* Base Content */}
      {children}

      {/* Holographic Scan Lines */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(180deg, 
            transparent 0%,
            ${alpha(theme.palette.info.main, 0.05)} 10%,
            transparent 20%,
            ${alpha(theme.palette.info.main, 0.05)} 30%,
            transparent 40%,
            ${alpha(theme.palette.info.main, 0.05)} 50%,
            transparent 60%,
            ${alpha(theme.palette.info.main, 0.05)} 70%,
            transparent 80%,
            ${alpha(theme.palette.info.main, 0.05)} 90%,
            transparent 100%
          )`,
          pointerEvents: 'none',
          opacity: 0.3,
          zIndex: 1,
        }}
      />

      {/* Moving Scan Line */}
      <motion.div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: `linear-gradient(90deg, 
            transparent 0%,
            ${alpha(theme.palette.info.main, 0.8)} 50%,
            transparent 100%
          )`,
          pointerEvents: 'none',
          zIndex: 2,
        }}
        animate={{
          y: ['0%', '100%', '0%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Holographic Glow */}
      <Box
        sx={{
          position: 'absolute',
          inset: -10,
          background: `radial-gradient(circle at 50% 0%, 
            ${alpha(theme.palette.info.main, 0.1 * intensity)} 0%,
            transparent 70%
          )`,
          pointerEvents: 'none',
          filter: 'blur(20px)',
          zIndex: 0,
        }}
      />

      {/* Pixel Grid Overlay */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(${alpha('#fff', 0.05)} 1px, transparent 1px),
            linear-gradient(90deg, ${alpha('#fff', 0.05)} 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
          pointerEvents: 'none',
          opacity: 0.1,
          zIndex: 1,
        }}
      />

      {/* Data Stream Effect */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            top: 0,
            left: `${(i / 20) * 100}%`,
            width: '2px',
            height: '100%',
            background: `linear-gradient(180deg, 
              transparent 0%,
              ${alpha(theme.palette.info.main, 0.3)} 10%,
              ${alpha(theme.palette.info.main, 0.6)} 50%,
              ${alpha(theme.palette.info.main, 0.3)} 90%,
              transparent 100%
            )`,
            pointerEvents: 'none',
            opacity: 0,
          }}
          animate={{
            opacity: [0, 0.5, 0],
            x: [0, Math.sin(i) * 10, 0],
          }}
          transition={{
            duration: 2,
            delay: i * 0.1,
            repeat: Infinity,
            repeatDelay: 10,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Glitch Effect */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'transparent',
          pointerEvents: 'none',
          zIndex: 3,
          mixBlendMode: 'screen',
        }}
        animate={{
          x: [0, 2, -2, 1, -1, 0],
          y: [0, -1, 1, -2, 2, 0],
        }}
        transition={{
          duration: 0.2,
          repeat: Infinity,
          repeatDelay: 10,
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `linear-gradient(45deg, 
              ${alpha(theme.palette.error.main, 0.1)} 0%,
              transparent 20%,
              ${alpha(theme.palette.info.main, 0.1)} 40%,
              transparent 60%,
              ${alpha(theme.palette.success.main, 0.1)} 80%,
              transparent 100%
            )`,
            opacity: 0.1,
          }}
        />
      </motion.div>
    </Box>
  );
};

export default HolographicEffect;