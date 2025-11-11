// src/components/AdminDashboard.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

function AdminDashboard() {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    // Check if user is admin
    useEffect(() => {
        const role = sessionStorage.getItem('userRole');
        if (role !== 'admin') {
            navigate('/login'); // Redirect if not admin
        } else {
            fetchEmployees();
        }
    }, [navigate]);

    const fetchEmployees = async () => {
        setLoading(true);
        try {
            const response = await api.get('/employees');
            setEmployees(response.data);
        } catch (error) {
            console.error('Failed to fetch employees:', error);
        }
        setLoading(false);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this employee?')) {
            try {
                await api.delete(`/employees/${id}`);
                fetchEmployees(); // Refresh the list
            } catch (error) {
                console.error('Failed to delete employee:', error);
            }
        }
    };

    const handleLogout = () => {
        sessionStorage.clear();
        navigate('/login');
    };

    if (loading) return <p>Loading...</p>;

    return (
        <div style={{ padding: '20px' }}>
            <h2>Admin Dashboard</h2>
            <button onClick={handleLogout} style={{ float: 'right' }}>Logout</button>
            {/* TODO: Add a "Create Employee" form here.
                For simplicity, this example only shows the list.
            */}
            <h3>All Employees</h3>
            <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Salary</th>
                        <th>Date of Birth</th>
                        <th>Place</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map(emp => (
                        <tr key={emp.emp_id}>
                            <td>{emp.emp_id}</td>
                            <td>{emp.emp_name}</td>
                            <td>${emp.emp_salary}</td>
                            <td>{new Date(emp.emp_dob).toLocaleDateString()}</td>
                            <td>{emp.emp_place}</td>
                            <td>{emp.role}</td>
                            <td>
                                {/* TODO: Add an "Edit" button and modal */}
                                <button onClick={() => handleDelete(emp.emp_id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default AdminDashboard;