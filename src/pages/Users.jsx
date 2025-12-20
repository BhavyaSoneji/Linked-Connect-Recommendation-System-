import { useEffect, useState } from 'react';
import { api } from '../utils/api';
import { useToast } from '../context/ToastContext.jsx';

export default function Users() {
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState('');
  const toast = useToast();

  const fetchUsers = async () => {
    try {
      // Get all users
      const allUsers = await api.get('/api/users/all');
      
      // Get current user's full profile to get connections list
      const profile = await api.get('/api/users/profile');
      
      // Filter out: current user, already connected users, and ignored users
      const connectionIds = (profile.connections || []).map(id => id.toString());
      const ignoredIds = (profile.ignored || []).map(id => id.toString());
      
      const available = allUsers.filter(u => {
        const userId = u._id.toString();
        return userId !== profile._id.toString() && 
               !connectionIds.includes(userId) && 
               !ignoredIds.includes(userId);
      });
      
      setFilteredUsers(available);
    } catch (e) {
      setError(e.message);
      toast.error(e.message);
    }
  };

  useEffect(() => { fetchUsers(); });

  const connect = async (id, name) => {
    try {
      setBusy(id);
      await api.post(`/api/users/connect/${id}`);
      toast.success(`Connected with ${name}!`);
      await fetchUsers();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setBusy('');
    }
  };

  const ignore = async (id, name) => {
    try {
      setBusy(id);
      await api.post(`/api/users/ignore/${id}`);
      toast.info(`Ignored ${name}`);
      await fetchUsers();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setBusy('');
    }
  };

  if (error) return <div style={{color:'var(--danger)'}}>{error}</div>;

  return (
    <div style={{textAlign:'left'}}>
      <h2>Discover Users</h2>
      <p style={{color:'var(--text-secondary)', marginBottom:20}}>
        {filteredUsers.length} available user{filteredUsers.length !== 1 ? 's' : ''} to connect with
      </p>
      {filteredUsers.length === 0 ? (
        <div className="card" style={{textAlign:'center', color:'var(--text-secondary)'}}>
          No new users to connect with. You've already connected with everyone!
        </div>
      ) : (
        <div style={{display:'grid', gap:12}}>
          {filteredUsers.map(u => (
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
                <button disabled={busy===u._id} onClick={()=>connect(u._id, u.name)}>
                  Connect
                </button>
                <button 
                  disabled={busy===u._id} 
                  onClick={()=>ignore(u._id, u.name)}
                  style={{background:'var(--text-secondary)'}}
                >
                  Ignore
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
