import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  alpha,
  useTheme,
} from '@mui/material';
import {
  FileUpload as UploadIcon,
  VideoCall as VideoIcon,
  Medication as MedicationIcon,
  Report as ReportIcon,
  Schedule as ScheduleIcon,
  PersonAdd as PersonAddIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const QuickActions: React.FC = () => {
  const theme = useTheme();

  const actions = [
    {
      icon: <PersonAddIcon />,
      label: 'Nouveau Patient',
      color: theme.palette.primary.main,
      description: 'Ajouter un nouveau dossier patient',
    },
    {
      icon: <ScheduleIcon />,
      label: 'Prendre RDV',
      color: theme.palette.success.main,
      description: 'Planifier une consultation',
    },
    {
      icon: <MedicationIcon />,
      label: 'Prescrire',
      color: theme.palette.warning.main,
      description: 'Créer une ordonnance',
    },
    {
      icon: <VideoIcon />,
      label: 'Téléconsultation',
      color: theme.palette.info.main,
      description: 'Démarrer une vidéoconsultation',
    },
    {
      icon: <ReportIcon />,
      label: 'Rapport',
      color: theme.palette.error.main,
      description: 'Générer un rapport médical',
    },
    {
      icon: <UploadIcon />,
      label: 'Importer',
      color: theme.palette.secondary.main,
      description: 'Importer des données',
    },
  ];

  return (
    <Card
      sx={{
        borderRadius: 4,
        background: 'white',
        overflow: 'hidden',
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
          ⚡ Actions Rapides
        </Typography>

        <Box sx={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 2
        }}>
          {actions.map((action, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Button
                fullWidth
                startIcon={action.icon}
                sx={{
                  p: 2,
                  height: '100%',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  justifyContent: 'flex-start',
                  textAlign: 'left',
                  background: alpha(action.color, 0.05),
                  border: `1px solid ${alpha(action.color, 0.1)}`,
                  borderRadius: 3,
                  '&:hover': {
                    background: alpha(action.color, 0.1),
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: '12px',
                    background: alpha(action.color, 0.1),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 1.5,
                    color: action.color,
                  }}
                >
                  {action.icon}
                </Box>
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                  {action.label}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {action.description}
                </Typography>
              </Button>
            </motion.div>
          ))}
        </Box>

        {/* Emergency Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.02 }}
        >
          <Button
            fullWidth
            sx={{
              mt: 3,
              py: 2,
              background: `linear-gradient(135deg, ${theme.palette.error.main} 0%, ${theme.palette.warning.main} 100%)`,
              color: 'white',
              fontWeight: 700,
              borderRadius: 3,
              '&:hover': {
                background: `linear-gradient(135deg, ${theme.palette.error.dark} 0%, ${theme.palette.warning.dark} 100%)`,
                boxShadow: `0 8px 32px ${alpha(theme.palette.error.main, 0.4)}`,
              },
            }}
          >
            🚨 Urgence Médicale
          </Button>
        </motion.div>
      </CardContent>
    </Card>
  );
};

export default QuickActions;