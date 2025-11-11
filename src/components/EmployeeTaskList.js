import React, { useState, useEffect } from 'react';
import axios from 'axios';
// import './style.css'; // Make sure your CSS is imported

/**
 * Fetches and displays the task list for a single employee.
 * @param {object} props
 * @param {number} props.userId The ID of the currently logged-in employee
 */
function EmployeeTaskList({ userId }) {
    const [tasks, setTasks] = useState([]);
    const [message, setMessage] = useState('');

    // Fetch all tasks for this user when the component loads
    useEffect(() => {
        if (!userId) return; // Don't fetch if userId isn't available yet

        axios.get(`http://localhost:3001/api/employees/${userId}/alltasks`)
            .then(response => {
                // Sort tasks: pending first, then by date
                const sortedTasks = response.data.sort((a, b) => {
                    if (a.status === 'Pending' && b.status === 'Completed') return -1;
                    if (a.status === 'Completed' && b.status === 'Pending') return 1;
                    return new Date(a.task_date) - new Date(b.task_date);
                });
                setTasks(sortedTasks);
            })
            .catch(error => {
                console.error('Error fetching tasks:', error);
                setMessage('Error: Could not load tasks.');
            });
    }, [userId]); // Re-run this effect if the userId prop changes

    // Handle clicking the checkbox
    const handleTaskComplete = (taskId) => {
        // Send request to the backend to mark as complete
        axios.patch(`http://localhost:3001/api/tasks/${taskId}/complete`)
            .then(response => {
                // Update the task in our local state to 'Completed'
                // This makes the UI update instantly without a new fetch
                setTasks(prevTasks =>
                    prevTasks.map(task =>
                        task.task_id === taskId
                            ? { ...task, status: 'Completed' }
                            : task
                    )
                );
            })
            .catch(error => {
                console.error('Error completing task:', error);
                setMessage('Error: Could not update task. Please refresh.');
            });
    };

    // Helper to format the date
    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    return (
        <div className="task-list-container">
            <h2>My Tasks</h2>
            {message && <p>{message}</p>}

            {tasks.length === 0 && !message && (
                <p>You have no tasks assigned.</p>
            )}

            <div className="task-list">
                {tasks.map(task => (
                    // Add the 'completed' class if task is completed
                    <div
                        key={task.task_id}
                        className={`task-card ${task.status === 'Completed' ? 'completed' : ''}`}
                    >
                        <div className="task-card-header">
                            <span className="task-card-date">{formatDate(task.task_date)}</span>
                            {/* Use the status to generate the class name */}
                            <span className={`task-card-status status-${task.status.toLowerCase()}`}>
                                {task.status}
                            </span>
                        </div>
                        <div className="task-card-body">
                            <p>{task.task_description}</p>
                        </div>

                        {/* Checkbox for completing the task */}
                        <div className="task-card-footer">
                            <label className="task-checkbox-wrapper">
                                <input
                                    type="checkbox"
                                    checked={task.status === 'Completed'}
                                    disabled={task.status === 'Completed'}
                                    onChange={() => handleTaskComplete(task.task_id)}
                                />
                                Mark as Complete
                            </label>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default EmployeeTaskList;