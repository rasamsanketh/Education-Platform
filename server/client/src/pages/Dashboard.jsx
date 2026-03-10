import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { fetchTasks, updateTask, deleteTask } from '../api/api';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate('/login');
    else load();
  }, [user, navigate]);

  async function load() {
    setLoading(true);
    setError(null);
    const qp = filter ? `?progress=${filter}` : '';
    const res = await fetchTasks(qp);
    setLoading(false);
    if (!res.success) {
      setError(res.message || 'Failed to load tasks');
      if (res.message && res.message.toLowerCase().includes('token')) {
        logout();
        navigate('/login');
      }
      return;
    }
    setTasks(res.data);
  }

  async function handleCreated(newTask) {
    await load();
  }

  async function handleUpdate(id, payload) {
    const res = await updateTask(id, payload);
    if (!res.success) {
      alert(res.message || 'Could not update');
      return;
    }
    await load();
  }

  async function handleDelete(id) {
    if (!confirm('Delete task?')) return;
    const res = await deleteTask(id);
    if (!res.success) {
      alert(res.message || 'Could not delete');
      return;
    }
    await load();
  }

  if (!user) return null;

  return (
    <div>
      <Navbar />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        <div style={{ marginBottom: '20px', padding: '20px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <label style={{ marginRight: '10px', fontWeight: 'bold' }}>Filter by progress: </label>
          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option value=''>All</option>
            <option value='not-started'>Not started</option>
            <option value='in-progress'>In progress</option>
            <option value='completed'>Completed</option>
          </select>
          <button onClick={load}>Apply</button>
          {loading && <span style={{ marginLeft: '10px', color: '#666' }}>Loading...</span>}
          {error && <div style={{ color: 'red', marginTop: '10px' }}>{error}</div>}
        </div>

        <TaskForm onCreated={handleCreated} />
        <TaskList tasks={tasks} onUpdate={handleUpdate} onDelete={handleDelete} />
      </div>
    </div>
  );
}
