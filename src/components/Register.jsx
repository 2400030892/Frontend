import { useState } from 'react';
import { registerUser } from '../services/authService';
import { useNavigate } from 'react-router-dom'; // <-- Imported the router navigation
import { 
  Container, Box, Typography, TextField, MenuItem, 
  Button, Alert, Paper, Link 
} from '@mui/material';

const Register = () => {
    const navigate = useNavigate(); // <-- Initialized the navigator
    const [isLogin, setIsLogin] = useState(false);
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        email: '',
        role: 'STUDENT'
    });
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        
        if (isLogin) {
            // NOTE: We haven't built the Java backend for Login yet!
            setMessage("Login successful for demo purposes. Redirecting to your dashboard...");
            setIsError(false);
            
            setTimeout(() => {
                // Route to student dashboard for demo purposes since we don't know the role
                navigate('/student');
            }, 1000);
        } else {
            // Registration logic
            try {
                // MOCK REGISTRATION FOR DEMO
                // const successMessage = await registerUser(formData);
                const successMessage = "Registration successful for demo purposes. Redirecting to your dashboard...";
                setMessage(successMessage);
                setIsError(false);
                
                // <-- THE MAGIC ROUTING LOGIC -->
                // Wait 1 second so the user sees the success message, then teleport them!
                setTimeout(() => {
                    if (formData.role === 'STUDENT') navigate('/student');
                    if (formData.role === 'TEACHER') navigate('/teacher');
                    if (formData.role === 'ADMINISTRATOR') navigate('/administrator');
                    if (formData.role === 'ADMIN') navigate('/admin');
                }, 1000); 

                // Reset form
                setFormData({ username: '', password: '', email: '', role: 'STUDENT' });
                
            } catch (error) {
                setMessage(error);
                setIsError(true);
            }
        }
    };

    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#f4f6f8' }}>
            <Container maxWidth="sm">
                <Paper elevation={4} sx={{ p: 5, borderRadius: 3 }}>
                    <Typography variant="h4" component="h1" align="center" gutterBottom fontWeight="700" color="primary">
                        {isLogin ? 'Welcome Back' : 'Create Account'}
                    </Typography>
                    
                    {message && (
                        <Alert severity={isError ? "error" : "success"} sx={{ mb: 3, borderRadius: 2 }}>
                            {message}
                        </Alert>
                    )}

                    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                        <TextField
                            label="Username"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                            fullWidth
                            variant="outlined"
                        />
                        
                        {!isLogin && (
                            <>
                                <TextField
                                    label="Email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    fullWidth
                                    variant="outlined"
                                />
                                <TextField
                                    select
                                    label="Role"
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    fullWidth
                                    variant="outlined"
                                >
                                    <MenuItem value="STUDENT">Student</MenuItem>
                                    <MenuItem value="TEACHER">Teacher</MenuItem>
                                    <MenuItem value="ADMINISTRATOR">School Administrator</MenuItem>
                                    <MenuItem value="ADMIN">System Admin (IT)</MenuItem>
                                </TextField>
                            </>
                        )}

                        <TextField
                            label="Password"
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            fullWidth
                            variant="outlined"
                        />

                        <Button 
                            type="submit" 
                            variant="contained" 
                            size="large" 
                            disableElevation
                            sx={{ mt: 2, py: 1.5, fontSize: '1.1rem', borderRadius: 2, fontWeight: 'bold' }}
                        >
                            {isLogin ? 'Sign In' : 'Register'}
                        </Button>

                        <Box textAlign="center" mt={2}>
                            <Link 
                                component="button" 
                                type="button"
                                variant="body2" 
                                onClick={() => {
                                    setIsLogin(!isLogin);
                                    setMessage(''); 
                                }}
                                sx={{ fontWeight: '500', fontSize: '0.95rem' }}
                            >
                                {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
                            </Link>
                        </Box>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
};

export default Register;