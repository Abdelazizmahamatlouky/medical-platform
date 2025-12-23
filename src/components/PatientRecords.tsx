import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  InputAdornment,
  IconButton,
  Chip,
  Menu,
  MenuItem,
  alpha,
  useTheme,
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Download as DownloadIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  MoreVert as MoreVertIcon,
  Visibility as ViewIcon,
  FileDownload as ExportIcon,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

const PatientRecords: React.FC = () => {
  const theme = useTheme();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [, setSelectedRow] = useState<number | null>(null);

  const patients = [
    {
      id: 'P001',
      name: 'Jean Dupont',
      age: 65,
      gender: 'M',
      bloodType: 'A+',
      condition: 'Hypertension',
      lastVisit: '2024-01-15',
      nextAppointment: '2024-02-01',
      status: 'active',
      priority: 'high',
    },
    {
      id: 'P002',
      name: 'Marie Curie',
      age: 58,
      gender: 'F',
      bloodType: 'O-',
      condition: 'Diabète Type 2',
      lastVisit: '2024-01-10',
      nextAppointment: '2024-01-25',
      status: 'active',
      priority: 'medium',
    },
    {
      id: 'P003',
      name: 'Pierre Martin',
      age: 72,
      gender: 'M',
      bloodType: 'B+',
      condition: 'Cardiopathie',
      lastVisit: '2024-01-05',
      nextAppointment: '2024-01-20',
      status: 'critical',
      priority: 'urgent',
    },
    {
      id: 'P004',
      name: 'Sophie Bernard',
      age: 45,
      gender: 'F',
      bloodType: 'AB+',
      condition: 'Asthme',
      lastVisit: '2024-01-12',
      nextAppointment: '2024-02-05',
      status: 'active',
      priority: 'low',
    },
    {
      id: 'P005',
      name: 'Luc Dubois',
      age: 38,
      gender: 'M',
      bloodType: 'A-',
      condition: 'Migraine Chronique',
      lastVisit: '2023-12-20',
      nextAppointment: '2024-02-10',
      status: 'inactive',
      priority: 'low',
    },
    {
      id: 'P006',
      name: 'Emma Laurent',
      age: 29,
      gender: 'F',
      bloodType: 'O+',
      condition: 'Grossesse',
      lastVisit: '2024-01-08',
      nextAppointment: '2024-01-22',
      status: 'active',
      priority: 'medium',
    },
    {
      id: 'P007',
      name: 'Robert Chen',
      age: 81,
      gender: 'M',
      bloodType: 'A+',
      condition: 'Arthrite',
      lastVisit: '2024-01-03',
      nextAppointment: '2024-01-18',
      status: 'active',
      priority: 'high',
    },
    {
      id: 'P008',
      name: 'Isabelle Moreau',
      age: 52,
      gender: 'F',
      bloodType: 'B-',
      condition: 'Cholestérol',
      lastVisit: '2023-12-15',
      nextAppointment: '2024-02-15',
      status: 'active',
      priority: 'medium',
    },
  ];

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, index: number) => {
    setAnchorEl(event.currentTarget);
    setSelectedRow(index);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedRow(null);
  };

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return theme.palette.success.main;
      case 'inactive': return theme.palette.grey[500];
      case 'critical': return theme.palette.error.main;
      default: return theme.palette.grey[500];
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return theme.palette.error.main;
      case 'high': return theme.palette.warning.main;
      case 'medium': return theme.palette.info.main;
      case 'low': return theme.palette.success.main;
      default: return theme.palette.grey[500];
    }
  };

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.condition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Card
      sx={{
        borderRadius: 4,
        background: 'white',
        overflow: 'hidden',
      }}
    >
      <CardContent sx={{ p: 0 }}>
        {/* Header */}
        <Box
          sx={{
            p: 4,
            pb: 3,
            borderBottom: `1px solid ${alpha(theme.palette.grey[500], 0.1)}`,
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                Dossiers Patients
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Recherche avancée et gestion des dossiers
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <IconButton
                  sx={{
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                    color: 'white',
                    '&:hover': {
                      background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.secondary.dark} 100%)`,
                    },
                  }}
                >
                  <ExportIcon />
                </IconButton>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <IconButton
                  sx={{
                    border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                  }}
                >
                  <FilterIcon />
                </IconButton>
              </motion.div>
            </Box>
          </Box>

          {/* Search Bar */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <TextField
              fullWidth
              placeholder="Rechercher par nom, ID, condition..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: alpha(theme.palette.grey[500], 0.7) }} />
                  </InputAdornment>
                ),
                sx: {
                  borderRadius: 3,
                  background: alpha(theme.palette.background.default, 0.8),
                  '& fieldset': {
                    borderColor: alpha(theme.palette.grey[500], 0.2),
                  },
                },
              }}
            />
          </motion.div>
        </Box>

        {/* Table */}
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ background: alpha(theme.palette.primary.main, 0.02) }}>
                <TableCell sx={{ fontWeight: 600, py: 3 }}>ID Patient</TableCell>
                <TableCell sx={{ fontWeight: 600, py: 3 }}>Nom</TableCell>
                <TableCell sx={{ fontWeight: 600, py: 3 }}>Âge / Sexe</TableCell>
                <TableCell sx={{ fontWeight: 600, py: 3 }}>Groupe Sanguin</TableCell>
                <TableCell sx={{ fontWeight: 600, py: 3 }}>Condition</TableCell>
                <TableCell sx={{ fontWeight: 600, py: 3 }}>Dernière Visite</TableCell>
                <TableCell sx={{ fontWeight: 600, py: 3 }}>Prochain RDV</TableCell>
                <TableCell sx={{ fontWeight: 600, py: 3 }}>Statut</TableCell>
                <TableCell sx={{ fontWeight: 600, py: 3 }}>Priorité</TableCell>
                <TableCell sx={{ fontWeight: 600, py: 3 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <AnimatePresence>
                {filteredPatients
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((patient, index) => (
                    <motion.tr
                      key={patient.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <TableCell sx={{ py: 2.5 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: theme.palette.primary.main }}>
                          {patient.id}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ py: 2.5 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Box
                            sx={{
                              width: 40,
                              height: 40,
                              borderRadius: '50%',
                              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: 'white',
                              fontWeight: 600,
                              fontSize: '1rem',
                            }}
                          >
                            {patient.name.charAt(0)}
                          </Box>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {patient.name}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell sx={{ py: 2.5 }}>
                        <Typography variant="body2">
                          {patient.age} ans / {patient.gender}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ py: 2.5 }}>
                        <Chip
                          label={patient.bloodType}
                          size="small"
                          sx={{
                            background: alpha(theme.palette.error.main, 0.1),
                            color: theme.palette.error.main,
                            fontWeight: 600,
                          }}
                        />
                      </TableCell>
                      <TableCell sx={{ py: 2.5 }}>
                        <Typography variant="body2">{patient.condition}</Typography>
                      </TableCell>
                      <TableCell sx={{ py: 2.5 }}>
                        <Typography variant="body2">{patient.lastVisit}</Typography>
                      </TableCell>
                      <TableCell sx={{ py: 2.5 }}>
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 600,
                            color: theme.palette.primary.main,
                          }}
                        >
                          {patient.nextAppointment}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ py: 2.5 }}>
                        <Chip
                          label={patient.status === 'active' ? 'Actif' : patient.status === 'critical' ? 'Critique' : 'Inactif'}
                          size="small"
                          sx={{
                            background: alpha(getStatusColor(patient.status), 0.1),
                            color: getStatusColor(patient.status),
                            fontWeight: 600,
                          }}
                        />
                      </TableCell>
                      <TableCell sx={{ py: 2.5 }}>
                        <Chip
                          label={
                            patient.priority === 'urgent' ? 'Urgent' :
                            patient.priority === 'high' ? 'Élevée' :
                            patient.priority === 'medium' ? 'Moyenne' : 'Basse'
                          }
                          size="small"
                          sx={{
                            background: alpha(getPriorityColor(patient.priority), 0.1),
                            color: getPriorityColor(patient.priority),
                            fontWeight: 600,
                          }}
                        />
                      </TableCell>
                      <TableCell sx={{ py: 2.5 }}>
                        <IconButton
                          size="small"
                          onClick={(e) => handleMenuOpen(e, index)}
                        >
                          <MoreVertIcon />
                        </IconButton>
                      </TableCell>
                    </motion.tr>
                  ))}
              </AnimatePresence>
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination */}
        <Box sx={{ px: 3, py: 2, borderTop: `1px solid ${alpha(theme.palette.grey[500], 0.1)}` }}>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredPatients.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            labelRowsPerPage="Lignes par page:"
          />
        </Box>
      </CardContent>

      {/* Action Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        elevation={3}
      >
        <MenuItem onClick={handleMenuClose}>
          <ViewIcon sx={{ mr: 2, fontSize: 20 }} />
          Voir Dossier
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <EditIcon sx={{ mr: 2, fontSize: 20 }} />
          Modifier
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <DownloadIcon sx={{ mr: 2, fontSize: 20 }} />
          Télécharger PDF
        </MenuItem>
        <MenuItem onClick={handleMenuClose} sx={{ color: theme.palette.error.main }}>
          <DeleteIcon sx={{ mr: 2, fontSize: 20 }} />
          Supprimer
        </MenuItem>
      </Menu>
    </Card>
  );
};

export default PatientRecords;