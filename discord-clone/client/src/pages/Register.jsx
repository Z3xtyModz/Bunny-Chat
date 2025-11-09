import React, { useState } from 'react';
import API, { setAuthToken } from '../api';

export default function Register({ onDone, switchToLogin }){
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  async function submit(e){
    e.preventDefault();
    try {
      const res = await API.post('/auth/register', { username, password });
      setAuthToken(res.data.token);
      onDone(res.data.user, res.data.token);
    } catch (e){
      setErr(e.response?.data?.error || 'Register failed');
    }
  }

  return (
    <div className="auth">
      <h2>Register</h2>
      <form onSubmit={submit}>
        <input placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} />
        <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button type="submit">Create account</button>
      </form>
      <div className="alt">Already have an account? <button onClick={switchToLogin}>Login</button></div>
      {err && <div className="error">{err}</div>}
    </div>
  );
}
