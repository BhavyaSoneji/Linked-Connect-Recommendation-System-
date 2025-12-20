import { useEffect, useState } from 'react';
import { api } from '../utils/api';

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/api/users/profile');
        setProfile(res);
      } catch (e) {
        setError(e.message);
      }
    })();
  }, []);

  if (error) return <div style={{color:'red'}}>{error}</div>;
  if (!profile) return <div>Loading...</div>;

  return (
    <div style={{textAlign:'left'}}>
      <h2>My Profile</h2>
      <div className="card" style={{maxWidth:700}}>
        <p><b>Name:</b> {profile.name}</p>
        <p><b>Email:</b> {profile.email}</p>
        <p><b>Field:</b> {profile.field}</p>
        {profile.skills?.length ? (
          <p><b>Skills:</b> {profile.skills.join(', ')}</p>
        ) : null}
        <p><b>Connections:</b> {profile.connections?.length || 0}</p>
      </div>
    </div>
  );
}
