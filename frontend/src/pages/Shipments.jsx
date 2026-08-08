import { useState, useEffect } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  MenuItem,
  Chip,
  IconButton,
  Tooltip,
  TablePagination,
  TableSortLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  Grid,
  useTheme,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import {
  MdSearch,
  MdRemoveRedEye,
  MdEdit,
  MdDelete,
  MdFilterList,
  MdClear,
} from 'react-icons/md';
import { shipmentService } from '../services/api';
import { TableSkeleton } from '../components/SkeletonLoader';

const Shipments = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { requestAuth } = useOutletContext();

  // State Management
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('DESC');

  // Modal Dialog states
  const [statusDialog, setStatusDialog] = useState({ open: false, shipment: null, newStatus: '' });
  const [deleteDialog, setDeleteDialog] = useState({ open: false, shipment: null });

  useEffect(() => {
    fetchShipments();
  }, [page, rowsPerPage, statusFilter, sortBy, sortOrder]);

  // Fetch from service
  const fetchShipments = async () => {
    try {
      setLoading(true);
      const params = {
        page: page + 1, // API is 1-indexed, MUI Table is 0-indexed
        limit: rowsPerPage,
        search,
        status: statusFilter,
        sort: sortBy,
        order: sortOrder,
      };
      const res = await shipmentService.getShipments(params);
      if (res.success) {
        setShipments(res.data);
        setTotalItems(res.pagination.totalItems);
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to load shipments records.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const handleSearchKeyPress = (e) => {
    if (e.key === 'Enter') {
      setPage(0);
      fetchShipments();
    }
  };

  const handleClearFilters = () => {
    setSearch('');
    setStatusFilter('');
    setPage(0);
    // Explicit trigger since useEffect won't run if page was already 0 and filter values were already empty
    setTimeout(() => fetchShipments(), 50);
  };

  const handleRequestSort = (property) => {
    const isAsc = sortBy === property && sortOrder === 'ASC';
    setSortOrder(isAsc ? 'DESC' : 'ASC');
    setSortBy(property);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'warning';
      case 'Picked Up': return 'info';
      case 'In Transit': return 'primary';
      case 'Out For Delivery': return 'secondary';
      case 'Delivered': return 'success';
      default: return 'default';
    }
  };

  // Status edit handlers
  const handleOpenStatusEdit = (shipment) => {
    setStatusDialog({ open: true, shipment, newStatus: shipment.delivery_status });
  };

  const handleSaveStatus = async () => {
    const { shipment, newStatus } = statusDialog;
    if (!shipment) return;

    try {
      const res = await shipmentService.updateShipmentStatus(shipment.id, newStatus);
      if (res.success) {
        toast.success(`Shipment status updated to ${newStatus}`);
        setStatusDialog({ open: false, shipment: null, newStatus: '' });
        fetchShipments();
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Failed to update status.');
    }
  };

  // Delete handlers
  const handleOpenDeleteConfirm = (shipment) => {
    setDeleteDialog({ open: true, shipment });
  };

  const handleDeleteConfirm = async () => {
    const { shipment } = deleteDialog;
    if (!shipment) return;

    try {
      const res = await shipmentService.deleteShipment(shipment.id);
      if (res.success) {
        toast.success('Shipment record deleted successfully.');
        setDeleteDialog({ open: false, shipment: null });
        fetchShipments();
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to delete shipment.');
    }
  };

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
    >
      {/* Title & Page Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, fontFamily: 'Outfit' }}>
            Shipment Records
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage packages, search tracking IDs, update delivery logs, or review statuses.
          </Typography>
        </Box>
        <Button
          variant="contained"
          onClick={() => {
            requestAuth(() => {
              navigate('/add-shipment');
            });
          }}
          sx={{
            bgcolor: '#2563EB',
            '&:hover': { bgcolor: '#1D4ED8' },
            boxShadow: '0 4px 10px rgba(37, 99, 235, 0.3)',
          }}
        >
          Add Shipment
        </Button>
      </Box>

      {/* Query Filters Panel */}
      <Card sx={{ mb: 4, p: 2 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            {/* Search Input */}
            <Grid item xs={12} sm={5} md={6}>
              <TextField
                fullWidth
                size="small"
                label="Search Tracking ID, Sender, Receiver..."
                value={search}
                onChange={handleSearchChange}
                onKeyPress={handleSearchKeyPress}
                InputProps={{
                  startAdornment: <MdSearch size={20} style={{ marginRight: '8px', opacity: 0.5 }} />,
                  endAdornment: search && (
                    <IconButton size="small" onClick={() => setSearch('')}>
                      <MdClear size={16} />
                    </IconButton>
                  ),
                }}
              />
            </Grid>

            {/* Status Filter */}
            <Grid item xs={12} sm={3} md={3}>
              <TextField
                select
                fullWidth
                size="small"
                label="Status Filter"
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(0);
                }}
              >
                <MenuItem value="">All Statuses</MenuItem>
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Picked Up">Picked Up</MenuItem>
                <MenuItem value="In Transit">In Transit</MenuItem>
                <MenuItem value="Out For Delivery">Out For Delivery</MenuItem>
                <MenuItem value="Delivered">Delivered</MenuItem>
              </TextField>
            </Grid>

            {/* Buttons */}
            <Grid item xs={12} sm={4} md={3} sx={{ display: 'flex', gap: 1 }}>
              <Button
                fullWidth
                variant="contained"
                onClick={() => {
                  setPage(0);
                  fetchShipments();
                }}
                startIcon={<MdFilterList />}
                sx={{ bgcolor: '#0F172A', '&:hover': { bgcolor: '#1E293B' } }}
              >
                Filter
              </Button>
              <Button
                variant="outlined"
                color="inherit"
                onClick={handleClearFilters}
              >
                Clear
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Table Section */}
      <Card>
        {loading ? (
          <TableSkeleton rows={rowsPerPage} />
        ) : (
          <TableContainer component={Paper} elevation={0}>
            <Table sx={{ minWidth: 650 }} aria-label="shipment records table">
              <TableHead sx={{ bgcolor: theme.palette.mode === 'light' ? '#F8FAFC' : '#1F2937' }}>
                <TableRow>
                  <TableCell>
                    <TableSortLabel
                      active={sortBy === 'tracking_id'}
                      direction={sortBy === 'tracking_id' ? sortOrder : 'ASC'}
                      onClick={() => handleRequestSort('tracking_id')}
                      sx={{ fontWeight: 650, fontSize: '0.75rem', textTransform: 'uppercase' }}
                    >
                      Tracking ID
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    <TableSortLabel
                      active={sortBy === 'sender_name'}
                      direction={sortBy === 'sender_name' ? sortOrder : 'ASC'}
                      onClick={() => handleRequestSort('sender_name')}
                      sx={{ fontWeight: 650, fontSize: '0.75rem', textTransform: 'uppercase' }}
                    >
                      Sender
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    <TableSortLabel
                      active={sortBy === 'receiver_name'}
                      direction={sortBy === 'receiver_name' ? sortOrder : 'ASC'}
                      onClick={() => handleRequestSort('receiver_name')}
                      sx={{ fontWeight: 650, fontSize: '0.75rem', textTransform: 'uppercase' }}
                    >
                      Receiver
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    <TableSortLabel
                      active={sortBy === 'shipment_date'}
                      direction={sortBy === 'shipment_date' ? sortOrder : 'ASC'}
                      onClick={() => handleRequestSort('shipment_date')}
                      sx={{ fontWeight: 650, fontSize: '0.75rem', textTransform: 'uppercase' }}
                    >
                      Date
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    <TableSortLabel
                      active={sortBy === 'delivery_status'}
                      direction={sortBy === 'delivery_status' ? sortOrder : 'ASC'}
                      onClick={() => handleRequestSort('delivery_status')}
                      sx={{ fontWeight: 650, fontSize: '0.75rem', textTransform: 'uppercase' }}
                    >
                      Status
                    </TableSortLabel>
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: 650, fontSize: '0.75rem', textTransform: 'uppercase' }}>
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {shipments.length > 0 ? (
                  shipments.map((row) => (
                    <TableRow key={row.id} hover>
                      {/* Tracking ID */}
                      <TableCell sx={{ fontWeight: 600, color: '#2563EB', fontSize: '0.85rem' }}>
                        {row.tracking_id}
                      </TableCell>

                      {/* Sender */}
                      <TableCell sx={{ fontSize: '0.85rem' }}>
                        <Box sx={{ fontWeight: 650 }}>{row.sender_name}</Box>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontSize: '0.7rem' }}>
                          {row.sender_address.length > 30 ? `${row.sender_address.slice(0, 30)}...` : row.sender_address}
                        </Typography>
                      </TableCell>

                      {/* Receiver */}
                      <TableCell sx={{ fontSize: '0.85rem' }}>
                        <Box sx={{ fontWeight: 650 }}>{row.receiver_name}</Box>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontSize: '0.7rem' }}>
                          {row.receiver_address.length > 30 ? `${row.receiver_address.slice(0, 30)}...` : row.receiver_address}
                        </Typography>
                      </TableCell>

                      {/* Shipment Date */}
                      <TableCell sx={{ fontSize: '0.85rem', color: 'text.secondary' }}>
                        {new Date(row.shipment_date).toLocaleDateString('en-US', { dateStyle: 'medium' })}
                      </TableCell>

                      {/* Status */}
                      <TableCell>
                        <Chip
                          label={row.delivery_status}
                          color={getStatusColor(row.delivery_status)}
                          size="small"
                          sx={{ fontWeight: 600, fontSize: '0.725rem', height: 22 }}
                        />
                      </TableCell>

                      {/* Actions */}
                      <TableCell align="center">
                        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
                          <Tooltip title="View Visual Tracking">
                            <IconButton
                              size="small"
                              onClick={() => navigate(`/track?id=${row.tracking_id}`)}
                              sx={{ color: 'primary.main' }}
                            >
                              <MdRemoveRedEye size={18} />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Edit Delivery Status">
                            <IconButton
                              size="small"
                              onClick={() => {
                                requestAuth(() => {
                                  handleOpenStatusEdit(row);
                                });
                              }}
                              sx={{ color: 'warning.main' }}
                            >
                              <MdEdit size={18} />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete Shipment">
                            <IconButton
                              size="small"
                              onClick={() => {
                                requestAuth(() => {
                                  handleOpenDeleteConfirm(row);
                                });
                              }}
                              sx={{ color: 'error.main' }}
                            >
                              <MdDelete size={18} />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ py: 8 }}>
                      <Typography color="text.secondary" variant="body1" sx={{ mb: 1, fontWeight: 550 }}>
                        No Shipments Found
                      </Typography>
                      <Typography color="text.secondary" variant="body2">
                        Try modifying search keyword or filtering status.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {/* Paging controls */}
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={totalItems}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          sx={{ borderTop: `1px solid ${theme.palette.divider}` }}
        />
      </Card>

      {/* EDIT STATUS MODAL */}
      <Dialog open={statusDialog.open} onClose={() => setStatusDialog({ open: false, shipment: null, newStatus: '' })} fullWidth maxWidth="xs">
        <DialogTitle sx={{ fontWeight: 700, fontFamily: 'Outfit' }}>Update Delivery Status</DialogTitle>
        <DialogContent sx={{ pt: 1 }}>
          {statusDialog.shipment && (
            <Box>
              <Typography variant="body2" sx={{ mb: 2 }}>
                Modify status for tracking ID: <strong>{statusDialog.shipment.tracking_id}</strong>
              </Typography>
              <FormControl fullWidth size="small" sx={{ mt: 1 }}>
                <InputLabel>Status</InputLabel>
                <Select
                  value={statusDialog.newStatus}
                  label="Status"
                  onChange={(e) => setStatusDialog(prev => ({ ...prev, newStatus: e.target.value }))}
                >
                  <MenuItem value="Pending">Pending / Created</MenuItem>
                  <MenuItem value="Picked Up">Picked Up</MenuItem>
                  <MenuItem value="In Transit">In Transit</MenuItem>
                  <MenuItem value="Out For Delivery">Out For Delivery</MenuItem>
                  <MenuItem value="Delivered">Delivered</MenuItem>
                </Select>
              </FormControl>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button variant="outlined" color="inherit" size="small" onClick={() => setStatusDialog({ open: false, shipment: null, newStatus: '' })}>
            Cancel
          </Button>
          <Button variant="contained" color="primary" size="small" onClick={handleSaveStatus} sx={{ bgcolor: '#2563EB' }}>
            Update
          </Button>
        </DialogActions>
      </Dialog>

      {/* DELETE CONFIRMATION DIALOG */}
      <Dialog open={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, shipment: null })}>
        <DialogTitle sx={{ fontWeight: 700, fontFamily: 'Outfit' }}>Delete Shipment Record?</DialogTitle>
        <DialogContent>
          <Typography variant="body2">
            Are you sure you want to delete shipment <strong>{deleteDialog.shipment?.tracking_id}</strong>?
            This action is permanent and cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button variant="outlined" color="inherit" size="small" onClick={() => setDeleteDialog({ open: false, shipment: null })}>
            Cancel
          </Button>
          <Button variant="contained" color="error" size="small" onClick={handleDeleteConfirm}>
            Delete Permanent
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Shipments;
