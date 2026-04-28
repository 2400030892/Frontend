import { Container, Typography, Paper, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const AcademicRecords = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
        <Typography variant="h4" color="primary" gutterBottom>Academic Records</Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          This is where we will eventually fetch and display the student's grades from the MySQL database.
        </Typography>
        
        {/* A back button to return to the dashboard */}
        <Button variant="outlined" onClick={() => navigate('/student')}>
          Back to Dashboard
        </Button>
      </Paper>
    </Container>
  );
};

export default AcademicRecords;