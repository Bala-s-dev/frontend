// src/components/Login.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await api.post('/login', { username, password });
            const { userId, role } = response.data;

            // Store user info (in a real app, use Context or Redux)
            sessionStorage.setItem('userId', userId);
            sessionStorage.setItem('userRole', role);

            // Redirect based on role
            if (role === 'admin') {
                navigate('/admin');
            } else {
                navigate(`/employee/${userId}`);
            }
        } catch (err) {
            setError('Invalid username or password.');
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Employee Login</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Username: </label>
                    <input type="text" value={username} onChange={e => setUsername(e.target.value)} required />
                </div>
                <div>
                    <label>Password: </label>
                    <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                </div>
                <button type="submit">Login</button>
                {error && <p style={{ color: 'red' }}>{error}</p>}
            </form>
        </div>
    );
}

export default Login;