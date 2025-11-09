import React, { useState } from 'react';
import API, { setAuthToken } from '../api';

export default function Login({ onDone, switchToRegister }){
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  async function submit(e){
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', { username, password });
      setAuthToken(res.data.token);
      onDone(res.data.user, res.data.token);
    } catch (e){
      setErr(e.response?.data?.error || 'Login failed');
    }
  }

  return (
    <div className="auth">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} />
        <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button type="submit">Login</button>
      </form>
      <div className="alt">Don't have an account? <button onClick={switchToRegister}>Register</button></div>
      {err && <div className="error">{err}</div>}
    </div>
  );
}
