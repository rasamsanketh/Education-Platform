import React, { useState, useContext } from 'react';
import { createTask } from '../api/api';
import { AuthContext } from '../contexts/AuthContext';

export default function TaskForm({ onCreated }) {
  const { user } = useContext(AuthContext);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    if (!title.trim()) {
      setError('Title is required');
      setLoading(false);
      return;
    }

    const payload = {
      userId: user.id,
      title,
      description,
      dueDate: dueDate || undefined
    };

    try {
      // Debug: log token and api base
      try { console.log('Creating task - payload:', payload); } catch(e) {}
      const token = localStorage.getItem('token');
      try { console.log('Current token:', token); } catch(e) {}

      const res = await createTask(payload);
      setLoading(false);
      
      if (!res.success) {
        setError(res.message || 'Failed to create task');
        return;
      }

      setSuccess('✅ Task created successfully!');
      setTitle('');
      setDescription('');
      setDueDate('');
      
      if (onCreated) onCreated(res.data);
      
      // Keep success message visible for 4 seconds
      setTimeout(() => setSuccess(null), 4000);
    } catch (err) {
      setLoading(false);
      setError('Error creating task: ' + err.message);
    }
  };

  return (
    <form onSubmit={submit} className="task-form">
      <h3>Create New Task</h3>
      <div className="form-group">
        <label>Task Title *</label>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Enter task title"
          required
        />
      </div>
      <div className="form-group">
        <label>Description</label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Enter task description (optional)"
        />
      </div>
      <div className="form-group">
        <label>Due Date</label>
        <input
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
        />
      </div>
      <button type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Create Task'}
      </button>
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}
    </form>
  );
}
