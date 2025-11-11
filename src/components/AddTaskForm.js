import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Assumes you have a CSS file (like the one I provided) imported
// import './style.css'; 

/**
 * A form component for Admins to create new tasks for employees.
 */
function AddTaskForm() {
    // 1. State for the list of employees
    const [employees, setEmployees] = useState([]);

    // 2. State for the form data
    const [taskData, setTaskData] = useState({
        emp_id: '',
        task_date: '',
        task_description: ''
    });

    // 3. State for success or error messages
    const [message, setMessage] = useState('');

    // --- On Component Load: Fetch all employees ---
    useEffect(() => {
        // Fetch employees from your backend API
        axios.get('http://localhost:3001/api/employees')
            .then(response => {
                setEmployees(response.data);
            })
            .catch(error => {
                console.error('Error fetching employees:', error);
                setMessage('Error: Could not load employees.');
            });
    }, []); // The empty array [] means this runs only once when the component mounts

    // --- Handle Form Input Changes ---
    const handleChange = (e) => {
        const { name, value } = e.target;
        setTaskData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    // --- Handle Form Submission ---
    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent default browser refresh
        setMessage(''); // Clear any old messages

        // Validate that an employee is selected
        if (!taskData.emp_id) {
            setMessage('Error: Please select an employee.');
            return;
        }

        // Send the new task data to your backend
        axios.post('http://localhost:3001/api/tasks', taskData)
            .then(response => {
                setMessage('Task added successfully!');
                // Clear the form for the next entry
                setTaskData({
                    emp_id: '',
                    task_date: '',
                    task_description: ''
                });
            })
            .catch(error => {
                console.error('Error adding task:', error);
                setMessage('Error: Could not add task. Please try again.');
            });
    };

    // --- Render the Form ---
    return (
        <div className="form-card">
            <h2>Assign New Task</h2>

            <form onSubmit={handleSubmit}>
                {/* 1. Employee Dropdown */}
                <div className="form-group">
                    <label htmlFor="emp_id">Assign To Employee:</label>
                    <select
                        id="emp_id"
                        name="emp_id"
                        value={taskData.emp_id}
                        onChange={handleChange}
                        required
                    >
                        <option value="">-- Select an Employee --</option>
                        {employees.map(emp => (
                            <option key={emp.emp_id} value={emp.emp_id}>
                                {emp.emp_name} (ID: {emp.emp_id})
                            </option>
                        ))}
                    </select>
                </div>

                {/* 2. Task Date */}
                <div className="form-group">
                    <label htmlFor="task_date">Task Date:</label>
                    <input
                        type="date"
                        id="task_date"
                        name="task_date"
                        value={taskData.task_date}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* 3. Task Description */}
                <div className="form-group">
                    <label htmlFor="task_description">Task Description:</label>
                    <textarea
                        id="task_description"
                        name="task_description"
                        value={taskData.task_description}
                        onChange={handleChange}
                        placeholder="Enter task details..."
                        required
                    />
                </div>

                {/* Submit Button */}
                <button type="submit" className="btn btn-primary">Add Task</button>
            </form>

            {/* Display success or error message */}
            {message && (
                <p className={message.startsWith('Error:') ? 'form-message-error' : 'form-message-success'}>
                    {message}
                </p>
            )}
        </div>
    );
}

export default AddTaskForm;