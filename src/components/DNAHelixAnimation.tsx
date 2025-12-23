import React, { useRef } from 'react';
import { Box, alpha, useTheme } from '@mui/material';
import { motion, useAnimationFrame } from 'framer-motion';

const DNAHelixAnimation: React.FC = () => {
  const theme = useTheme();
  const helixRef = useRef<HTMLDivElement>(null);

  const basePairs = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    rotation: (i * 180) / 20,
    height: 30 + Math.sin(i) * 10,
    delay: i * 0.1,
  }));

  useAnimationFrame((time) => {
    if (helixRef.current) {
      const baseElements = helixRef.current.querySelectorAll('.base-pair');
      baseElements.forEach((el, i) => {
        const element = el as HTMLElement;
        const y = Math.sin(time / 1000 + i * 0.5) * 10;
        element.style.transform = `translateY(${y}px) rotate(${i * 18}deg)`;
      });
    }
  });

  return (
    <Box
      ref={helixRef}
      sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '300px',
        height: '400px',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    >
      {/* DNA Backbone - Left Strand */}
      <motion.div
        style={{
          position: 'absolute',
          left: '40%',
          top: 0,
          bottom: 0,
          width: '3px',
          background: `linear-gradient(180deg, 
            ${alpha(theme.palette.primary.main, 0.8)} 0%,
            ${alpha(theme.palette.secondary.main, 0.6)} 50%,
            ${alpha(theme.palette.primary.main, 0.8)} 100%
          )`,
          transformOrigin: 'center',
        }}
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* DNA Backbone - Right Strand */}
      <motion.div
        style={{
          position: 'absolute',
          right: '40%',
          top: 0,
          bottom: 0,
          width: '3px',
          background: `linear-gradient(180deg, 
            ${alpha(theme.palette.info.main, 0.8)} 0%,
            ${alpha(theme.palette.success.main, 0.6)} 50%,
            ${alpha(theme.palette.info.main, 0.8)} 100%
          )`,
          transformOrigin: 'center',
        }}
        animate={{
          rotate: -360,
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Base Pairs */}
      {basePairs.map((pair) => (
        <motion.div
          key={pair.id}
          className="base-pair"
          style={{
            position: 'absolute',
            left: '40%',
            right: '40%',
            top: `${pair.id * 5}%`,
            height: `${pair.height}px`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {/* Left Nucleotide */}
          <motion.div
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: `radial-gradient(circle, 
                ${alpha(theme.palette.primary.main, 0.9)} 0%,
                ${alpha(theme.palette.primary.main, 0.6)} 70%,
                transparent 100%
              )`,
              boxShadow: `0 0 15px ${alpha(theme.palette.primary.main, 0.8)}`,
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 2,
              delay: pair.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Connection Line */}
          <motion.div
            style={{
              flex: 1,
              height: '2px',
              background: `linear-gradient(90deg, 
                ${alpha(theme.palette.primary.main, 0.6)} 0%,
                ${alpha(theme.palette.info.main, 0.8)} 50%,
                ${alpha(theme.palette.secondary.main, 0.6)} 100%
              )`,
              margin: '0 10px',
              boxShadow: `0 0 10px ${alpha(theme.palette.info.main, 0.5)}`,
            }}
            animate={{
              scaleX: [1, 1.2, 1],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 1.5,
              delay: pair.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Right Nucleotide */}
          <motion.div
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: `radial-gradient(circle, 
                ${alpha(theme.palette.info.main, 0.9)} 0%,
                ${alpha(theme.palette.info.main, 0.6)} 70%,
                transparent 100%
              )`,
              boxShadow: `0 0 15px ${alpha(theme.palette.info.main, 0.8)}`,
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 2,
              delay: pair.delay + 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      ))}

      {/* Floating Particles around DNA */}
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: `radial-gradient(circle, 
              ${alpha(theme.palette.primary.main, 0.8)} 0%,
              ${alpha(theme.palette.secondary.main, 0.6)} 70%,
              transparent 100%
            )`,
            left: `${50 + Math.sin(i) * 30}%`,
            top: `${(i / 30) * 100}%`,
            filter: 'blur(1px)',
          }}
          animate={{
            x: [0, Math.cos(i) * 20, 0],
            y: [0, Math.sin(i) * 20, 0],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3,
            delay: i * 0.1,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Energy Orbs */}
      <motion.div
        style={{
          position: 'absolute',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: `radial-gradient(circle, 
            ${alpha(theme.palette.primary.main, 0.4)} 0%,
            ${alpha(theme.palette.secondary.main, 0.3)} 30%,
            transparent 70%
          )`,
          left: '50%',
          top: '20%',
          transform: 'translate(-50%, -50%)',
          filter: 'blur(15px)',
        }}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        style={{
          position: 'absolute',
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: `radial-gradient(circle, 
            ${alpha(theme.palette.info.main, 0.4)} 0%,
            ${alpha(theme.palette.success.main, 0.3)} 30%,
            transparent 70%
          )`,
          left: '50%',
          top: '80%',
          transform: 'translate(-50%, -50%)',
          filter: 'blur(10px)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />
    </Box>
  );
};

export default DNAHelixAnimation;