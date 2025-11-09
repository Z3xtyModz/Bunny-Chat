import React, { useEffect, useState } from 'react';
import API from '../api';

export default function ServerList({ setActiveChannel }){
  const [servers, setServers] = useState([]);
  const [channels, setChannels] = useState({}); // serverId -> channels

  useEffect(()=> {
    API.get('/servers').then(r=> setServers(r.data)).catch(console.error);
  }, []);

  async function openServer(s){
    const res = await API.get(`/servers/${s._id}/channels`);
    setChannels(prev=> ({ ...prev, [s._id]: res.data }));
    if (res.data[0]) setActiveChannel(res.data[0]);
  }

  return (
    <div>
      <h3>Servers</h3>
      <div className="servers">
        {servers.map(s=> (
          <div key={s._id} className="server-card" onClick={()=>openServer(s)}>
            {s.name}
          </div>
        ))}
      </div>
    </div>
  );
}
