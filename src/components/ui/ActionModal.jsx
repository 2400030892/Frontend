import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Box, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const ActionModal = ({ open, onClose, title, children, onSubmit, submitText = "Save Changes" }) => {
  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth
      PaperProps={{
        sx: { borderRadius: "16px", boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }
      }}
    >
      <DialogTitle sx={{ m: 0, p: 3, pb: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827' }}>
          {title}
        </Typography>
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            color: '#9CA3AF',
            '&:hover': { color: '#111827', backgroundColor: '#F3F4F6' }
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      
      <DialogContent sx={{ px: 3, py: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
          {children}
        </Box>
      </DialogContent>
      
      <DialogActions sx={{ p: 3, pt: 2, borderTop: "1px solid #F3F4F6", backgroundColor: '#F9FAFB' }}>
        <Button onClick={onClose} sx={{ color: '#4B5563', fontWeight: 600 }}>
          Cancel
        </Button>
        <Button onClick={onSubmit} variant="contained" disableElevation sx={{ borderRadius: "8px", fontWeight: 600 }}>
          {submitText}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ActionModal;
