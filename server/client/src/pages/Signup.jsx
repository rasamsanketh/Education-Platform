import React, { useState, useContext } from 'react';
import { signup, login } from '../api/api';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [teacherId, setTeacherId] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setTokenAndUser } = useContext(AuthContext);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!email || !password) {
      setError('Email and password are required');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    const payload = { email, password, role };
    if (role === 'student' && teacherId) {
      payload.teacherId = teacherId;
    }

    const res = await signup(payload);
    if (!res.success) {
      setError(res.message || 'Signup failed');
      setLoading(false);
      return;
    }

    // Do an immediate login for convenience
    const loginRes = await login({ email, password });
    setLoading(false);

    if (loginRes.success && loginRes.token) {
      setTokenAndUser(loginRes.token, loginRes.user);
      navigate('/dashboard');
    } else {
      setError(loginRes.message || 'Login failed after signup');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <form onSubmit={submit} style={{ width: '100%', maxWidth: '400px', padding: '40px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Sign Up</h2>
        <div>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Email"
            style={{ width: '100%' }}
          />
        </div>
        <div>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Password (min 6 chars)"
            style={{ width: '100%' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Role:</label>
          <select value={role} onChange={e => setRole(e.target.value)} style={{ width: '100%' }}>
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
          </select>
        </div>
        {role === 'student' && (
          <div>
            <input
              value={teacherId}
              onChange={e => setTeacherId(e.target.value)}
              placeholder="Teacher ID (optional)"
              style={{ width: '100%' }}
            />
          </div>
        )}
        <button type="submit" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Signing up...' : 'Sign Up'}
        </button>
        {error && <div style={{ color: 'red', marginTop: '15px', padding: '10px', backgroundColor: '#ffebee', borderRadius: '4px' }}>{error}</div>}
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          Already have an account? <Link to="/login" style={{ color: '#007bff', textDecoration: 'none' }}>Login</Link>
        </div>
      </form>
    </div>
  );
}
