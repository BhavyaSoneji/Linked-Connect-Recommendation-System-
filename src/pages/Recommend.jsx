import { useEffect, useState, useCallback } from 'react';
import { api } from '../utils/api';
import { useToast } from '../context/ToastContext.jsx';

export default function Recommend() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState('');
  const toast = useToast();

  const fetchRecommendations = useCallback(async () => {
    try {
      // Fetch recommendations from backend
      const res = await api.get('/api/recommend');
      
      // Fetch my connections to filter them out
      const connectionsRes = await api.get('/api/users/connections');
      const connectionIds = connectionsRes.map(c => c._id);
      
      // Filter out any users that are already in my connections (double-check)
      const filtered = res.filter(item => {
        const userId = item._id || item.user?._id;
        return !connectionIds.includes(userId);
      });
      
      console.log('Backend returned:', res.length, 'recommendations');
      console.log('After filtering connections:', filtered.length, 'recommendations');
      
      setItems(filtered);
    } catch (e) {
      setError(e.message);
      toast.error(e.message);
    }
  }, [toast]);

  useEffect(() => {
    fetchRecommendations();
  }, [fetchRecommendations]);

  const connect = async (id, name) => {
    try {
      setBusy(id);
      await api.post(`/api/users/connect/${id}`);
      toast.success(`Connected with ${name}!`);
      await fetchRecommendations();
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
      await fetchRecommendations();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setBusy('');
    }
  };

  if (error) return <div style={{color:'var(--danger)'}}>{error}</div>;

  return (
    <div style={{textAlign:'left'}}>
      <h2>Recommendations For You</h2>
      <p style={{color:'var(--text-secondary)', marginBottom:20}}>
        Based on your connections and field
      </p>
      {!items.length && <div style={{color:'var(--text-secondary)'}}>No recommendations yet. Connect with more users!</div>}
      <div style={{display:'grid', gap:12}}>
        {items.map((r) => {
          const user = r.user || r;
          return (
            <div key={user._id} className="card" style={{display:'flex', gap:12, alignItems:'center', justifyContent:'space-between'}}>
              <div style={{flex:1}}>
                <div><b>{user.name}</b></div>
                <div style={{color:'var(--text-secondary)', fontSize:14}}>{user.field}</div>
                {user.skills?.length ? (
                  <div style={{fontSize:12, color:'var(--text-secondary)', marginTop:4}}>
                    Skills: {user.skills.join(', ')}
                  </div>
                ) : null}
                {typeof r.score === 'number' && (
                  <div style={{fontSize:12, marginTop:4, color:'var(--primary)', fontWeight:600}}>
                    Match Score: {r.score.toFixed(2)}
                  </div>
                )}
              </div>
              <div style={{display:'flex', gap:8}}>
                <button disabled={busy===user._id} onClick={()=>connect(user._id, user.name)}>
                  Connect
                </button>
                <button 
                  disabled={busy===user._id} 
                  onClick={()=>ignore(user._id, user.name)}
                  style={{background:'var(--text-secondary)'}}
                >
                  Ignore
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
