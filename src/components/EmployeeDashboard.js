// src/components/EmployeeDashboard.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import EmployeeTaskList from './EmployeeTaskList';
import api from '../api';

function EmployeeDashboard() {
    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
    const { id } = useParams(); // Get employee ID from URL
    const navigate = useNavigate();

    useEffect(() => {
        const currentUserId = sessionStorage.getItem('userId');

        // Security check: Ensure the logged-in user matches the ID in the URL
        if (currentUserId !== id) {
            alert('Access denied.');
            navigate('/login');
            return;
        }

        const fetchEmployee = async () => {
            setLoading(true);
            try {
                const response = await api.get(`/employees/${id}`);
                setEmployee(response.data);
            } catch (error) {
                console.error('Failed to fetch employee data:', error);
            }
            setLoading(false);
        };

        fetchEmployee();
    }, [id, navigate]);

    const handleLogout = () => {
        sessionStorage.clear();
        navigate('/login');
    };

    if (loading) return <p>Loading your profile...</p>;
    if (!employee) return <p>Could not load profile.</p>;

    return (
        <div style={{ padding: '20px' }}>
            <h2>Employee Dashboard</h2>
            <button onClick={handleLogout} style={{ float: 'right' }}>Logout</button>
            <h3>Welcome, {employee.emp_name}!</h3>
            <p><strong>Employee ID:</strong> {employee.emp_id}</p>
            <p><strong>Username:</strong> {employee.username}</p>
            <p><strong>Salary:</strong> ${employee.emp_salary}</p>
            <p><strong>Date of Birth:</strong> {new Date(employee.emp_dob).toLocaleDateString()}</p>
            <p><strong>Place:</strong> {employee.emp_place}</p>
            <p><strong>Role:</strong> {employee.role}</p>
            <EmployeeTaskList userId={loggedInUserId} />
        </div>
    );
}

export default EmployeeDashboard;