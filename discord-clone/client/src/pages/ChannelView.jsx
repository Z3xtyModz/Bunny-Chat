import React, { useEffect, useState } from 'react';
import API from '../api';
import { socket } from '../socket';

export default function ChannelView({ channel, user }){
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');

  useEffect(()=> {
    if (!channel) return;
    API.get(`/channels/${channel._id}/messages`).then(r=> setMessages(r.data)).catch(console.error);

    socket.connect();
    socket.emit('join_channel', channel._id);
    socket.on('new_message', (m) => {
      if (m.channel === channel._id) setMessages(prev=> [...prev, m]);
    });

    return ()=> {
      socket.emit('leave_channel', channel._id);
      socket.off('new_message');
      socket.disconnect();
    };
  }, [channel]);

  async function send(){
    if (!text.trim()) return;
    socket.emit('send_message', {
      channelId: channel._id,
      authorId: user.id || user._id || user.id,
      authorName: user.username,
      text
    });
    setText('');
  }

  return (
    <div className="channel-view">
      <h3># {channel.name}</h3>
      <div className="messages">
        {messages.map(m=> (
          <div className="msg" key={m._id || Math.random()}>
            <strong>{m.authorName}</strong>: {m.content}
          </div>
        ))}
      </div>
      <div className="composer">
        <input value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=> e.key === 'Enter' && send()} placeholder="Message..." />
        <button onClick={send}>Send</button>
      </div>
    </div>
  );
}
