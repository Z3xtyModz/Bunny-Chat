import React, { useState, useEffect } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import ServerList from './pages/ServerList';
import ChannelView from './pages/ChannelView';
import { setAuthToken } from './api';

export default function App(){
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('dc_user');
    return raw ? JSON.parse(raw) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('dc_token'));
  const [activeChannel, setActiveChannel] = useState(null);

  useEffect(()=> {
    setAuthToken(token);
    if (user) {
      localStorage.setItem('dc_user', JSON.stringify(user));
      localStorage.setItem('dc_token', token || '');
    }
  }, [user, token]);

  if (!user) return <AuthWrap setUser={setUser} setToken={setToken} />;

  return (
    <div className="app">
      <div className="sidebar">
        <ServerList setActiveChannel={setActiveChannel} />
      </div>
      <div className="content">
        {activeChannel ? <ChannelView channel={activeChannel} user={user} /> : <div className="placeholder">Select a channel</div>}
      </div>
    </div>
  );
}

function AuthWrap({ setUser, setToken }){
  const [showRegister, setShowRegister] = useState(false);
  return showRegister ? <Register onDone={(u, t)=>{ setUser(u); setToken(t); }} switchToLogin={()=>setShowRegister(false)} /> : <Login onDone={(u, t)=>{ setUser(u); setToken(t); }} switchToRegister={()=>setShowRegister(true)} />;
}
