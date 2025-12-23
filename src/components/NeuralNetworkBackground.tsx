import React, { useRef } from 'react';
import { Box, alpha, useTheme } from '@mui/material';
import { motion, useMotionValue } from 'framer-motion';

const NeuralNetworkBackground: React.FC = () => {
  const theme = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const nodes = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 8 + 4,
    color: i % 4 === 0 ? theme.palette.primary.main :
           i % 4 === 1 ? theme.palette.secondary.main :
           i % 4 === 2 ? theme.palette.info.main :
           theme.palette.success.main,
    connections: Array.from({ length: 3 }, () => 
      Math.floor(Math.random() * 50)
    ),
  }));

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        mouseX.set(x);
        mouseY.set(y);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <Box
      ref={containerRef}
      sx={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        opacity: 0.1,
        zIndex: 0,
      }}
    >
      {/* Neural Connections */}
      {nodes.map((node) =>
        node.connections.map((targetId, index) => {
          const target = nodes[targetId];
          if (!target) return null;

          return (
            <motion.svg
              key={`${node.id}-${target.id}-${index}`}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
              }}
            >
              <motion.line
                x1={`${node.x}%`}
                y1={`${node.y}%`}
                x2={`${target.x}%`}
                y2={`${target.y}%`}
                stroke={alpha(node.color, 0.1)}
                strokeWidth="1"
                strokeDasharray="5,5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ 
                  pathLength: 1, 
                  opacity: [0.1, 0.3, 0.1] 
                }}
                transition={{
                  duration: 3,
                  delay: index * 0.1,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
              />
            </motion.svg>
          );
        })
      )}

      {/* Neural Nodes */}
      {nodes.map((node) => (
        <motion.div
          key={node.id}
          style={{
            position: 'absolute',
            left: `${node.x}%`,
            top: `${node.y}%`,
            width: node.size,
            height: node.size,
            borderRadius: '50%',
            background: `radial-gradient(circle, 
              ${alpha(node.color, 0.8)} 0%,
              ${alpha(node.color, 0.4)} 70%,
              transparent 100%
            )`,
            filter: `blur(${node.size / 4}px)`,
            pointerEvents: 'none',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.7, 0.3],
            x: [0, Math.sin(node.id) * 5, 0],
            y: [0, Math.cos(node.id) * 5, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            delay: node.id * 0.1,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {/* Node Core */}
          <motion.div
            style={{
              position: 'absolute',
              inset: 2,
              borderRadius: '50%',
              background: `radial-gradient(circle, 
                white 0%,
                ${alpha(node.color, 0.9)} 70%,
                transparent 100%
              )`,
              boxShadow: `0 0 15px ${alpha(node.color, 0.8)}`,
            }}
            animate={{
              scale: [1, 1.1, 1],
              rotate: 360,
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </motion.div>
      ))}

      {/* Data Flow Particles */}
      {Array.from({ length: 100 }).map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: '2px',
            height: '2px',
            borderRadius: '50%',
            background: alpha(
              i % 3 === 0 ? theme.palette.primary.main :
              i % 3 === 1 ? theme.palette.info.main :
              theme.palette.success.main,
              0.6
            ),
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            filter: 'blur(1px)',
            pointerEvents: 'none',
          }}
          animate={{
            x: [0, Math.sin(i) * 50, 0],
            y: [0, Math.cos(i) * 50, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            delay: i * 0.05,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}

      {/* Pulsing Waves */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
          pointerEvents: 'none',
        }}
        animate={{
          scale: [1, 2, 1],
          opacity: [0, 0.3, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeOut',
        }}
      />
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          border: `1px solid ${alpha(theme.palette.info.main, 0.1)}`,
          pointerEvents: 'none',
        }}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0, 0.2, 0],
        }}
        transition={{
          duration: 3,
          delay: 1,
          repeat: Infinity,
          ease: 'easeOut',
        }}
      />
    </Box>
  );
};

export default NeuralNetworkBackground;