import React, { useState } from 'react';

export default function TaskList({ tasks, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [editingData, setEditingData] = useState({});

  const startEdit = (task) => {
    setEditingId(task._id);
    setEditingData({
      title: task.title,
      description: task.description,
      progress: task.progress,
      dueDate: task.dueDate ? task.dueDate.split('T')[0] : ''
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingData({});
  };

  const saveEdit = async (id) => {
    await onUpdate(id, editingData);
    setEditingId(null);
    setEditingData({});
  };

  return (
    <div>
      <h3>My Tasks ({tasks.length})</h3>
      {tasks.length === 0 && <div style={{ padding: '20px', textAlign: 'center', color: '#999' }}>No tasks found</div>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.map(t => (
          <li key={t._id} style={{ border: '1px solid #ddd', margin: '15px 0', padding: '15px', borderRadius: '8px', backgroundColor: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            {editingId === t._id ? (
              <div>
                <input
                  type="text"
                  value={editingData.title}
                  onChange={e => setEditingData({ ...editingData, title: e.target.value })}
                  style={{ width: '100%', marginBottom: '10px' }}
                />
                <textarea
                  value={editingData.description}
                  onChange={e => setEditingData({ ...editingData, description: e.target.value })}
                  style={{ width: '100%', marginBottom: '10px', minHeight: '60px', fontFamily: 'inherit' }}
                />
                <input
                  type="date"
                  value={editingData.dueDate}
                  onChange={e => setEditingData({ ...editingData, dueDate: e.target.value })}
                  style={{ width: '100%', marginBottom: '10px' }}
                />
                <select
                  value={editingData.progress}
                  onChange={e => setEditingData({ ...editingData, progress: e.target.value })}
                  style={{ width: '100%', marginBottom: '10px' }}
                >
                  <option value="not-started">Not Started</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
                <div>
                  <button onClick={() => saveEdit(t._id)} style={{ backgroundColor: '#28a745' }}>Save</button>
                  <button onClick={cancelEdit} style={{ backgroundColor: '#6c757d' }}>Cancel</button>
                </div>
              </div>
            ) : (
              <div>
                <div style={{ marginBottom: '10px' }}>
                  <strong style={{ fontSize: '18px' }}>{t.title}</strong>
                  <span style={{ marginLeft: '10px', padding: '2px 8px', backgroundColor: t.progress === 'completed' ? '#d4edda' : t.progress === 'in-progress' ? '#fff3cd' : '#e2e3e5', borderRadius: '4px', fontSize: '12px' }}>
                    {t.progress}
                  </span>
                </div>
                <div style={{ color: '#666', marginBottom: '10px' }}>{t.description || 'No description'}</div>
                <div style={{ color: '#999', fontSize: '12px', marginBottom: '10px' }}>
                  Due: {t.dueDate ? new Date(t.dueDate).toLocaleDateString() : 'N/A'} | Created: {new Date(t.createdAt).toLocaleString()}
                </div>
                <div>
                  <button onClick={() => startEdit(t)} style={{ backgroundColor: '#17a2b8' }}>Edit</button>
                  <button onClick={() => onDelete(t._id)} style={{ backgroundColor: '#dc3545' }}>Delete</button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
