import { useState } from 'react';
import api from '../api/axios';
import './auth.css';

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    if (!email || !password) {
      alert('All fields required');
      return;
    }

    try {
      await api.post('/auth/register', {
        email,
        password
      });

      alert('Registered successfully');
      window.location.href = '/';
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

 return (
  <div className="auth-wrapper">
    <div className="auth-container">
      <h2>Register</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button onClick={handleRegister}>Register</button>
    </div>
  </div>
);

}

export default Register;
