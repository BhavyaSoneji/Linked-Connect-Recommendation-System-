import { useState, useEffect } from 'react';
// import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { api } from '../utils/api';

function Connections() {
  const [connections, setConnections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
//   const { user } = useAuth();
  const toast = useToast();

  const fetchConnections = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Get current user's profile with populated connections
      const profile = await api.get('/api/users/profile');
      
      // Get all users to get full details of connections
      const allUsers = await api.get('/api/users/all');
      
      // Filter to get only connected users with full details
      const connectionIds = (profile.connections || []).map(id => id.toString());
      const connectedUsers = allUsers.filter(u => connectionIds.includes(u._id.toString()));
      
      console.log('Connected users:', connectedUsers);
      setConnections(connectedUsers);
    } catch (e) {
      console.error('Error fetching connections:', e);
      setError(e.message);
      toast.error('Failed to load connections: ' + e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConnections();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDisconnect = async (connectionId, connectionName) => {
    if (!window.confirm(`Are you sure you want to disconnect from ${connectionName}?`)) {
      return;
    }

    try {
      console.log('Attempting to disconnect from user ID:', connectionId);
      setBusy(connectionId);
      
      const result = await api.delete(`/api/users/disconnect/${connectionId}`);
      console.log('Disconnect result:', result);
      
      toast.success(`Disconnected from ${connectionName}`);
      
      // Refresh the list
      console.log('Refreshing connections list...');
      await fetchConnections();
    } catch (e) {
      console.error('Error disconnecting:', e);
      toast.error('Failed to disconnect: ' + e.message);
    } finally {
      setBusy('');
    }
  };

  if (loading) {
    return (
      <div style={{textAlign:'center', padding:'2rem', color:'var(--text-secondary)'}}>
        Loading your connections...
      </div>
    );
  }

  if (error) {
    return <div style={{color:'var(--danger)'}}>{error}</div>;
  }

  return (
    <div style={{textAlign:'left'}}>
      <h2>My Connections</h2>
      <p style={{color:'var(--text-secondary)', marginBottom:20}}>
        {connections.length} connection{connections.length !== 1 ? 's' : ''}
      </p>
      
      {connections.length === 0 ? (
        <div className="card" style={{textAlign:'center', color:'var(--text-secondary)'}}>
          No connections yet. Start connecting with other users to build your network!
        </div>
      ) : (
        <div style={{display:'grid', gap:12}}>
          {connections.map(u => (
            <div key={u._id} className="card" style={{display:'flex', gap:12, alignItems:'center', justifyContent:'space-between'}}>
              <div>
                <div><b>{u.name}</b> <span style={{color:'var(--text-secondary)', fontSize:14}}>&lt;{u.email}&gt;</span></div>
                <div style={{color:'var(--text-secondary)', fontSize:14}}>{u.field}</div>
                {u.skills?.length ? (
                  <div style={{fontSize:12, color:'var(--text-secondary)', marginTop:4}}>
                    Skills: {u.skills.join(', ')}
                  </div>
                ) : null}
              </div>
              <div style={{display:'flex', gap:8}}>
                <button 
                  disabled={busy===u._id} 
                  onClick={()=>handleDisconnect(u._id, u.name)}
                  style={{background:'var(--danger)'}}
                >
                  {busy === u._id ? 'Disconnecting...' : 'Disconnect'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Connections;
