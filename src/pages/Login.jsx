import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export default function Login() {
  const { login, loading } = useAuth();
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Validation
    if (!email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    try {
      await login(email, password);
      toast.success('Welcome back!');
      navigate('/app');
    } catch (err) {
      const msg = err.message || 'Login failed';
      setError(msg);
      toast.error(msg);
    }
  };

  return (
    <div style={{maxWidth:480, margin:'40px auto', textAlign:'left'}}>
      <h2>Login to LinkedConnect</h2>
      <form onSubmit={onSubmit} style={{display:'grid', gap:12}}>
        <label>
          Email
          <input 
            type="email" 
            value={email} 
            onChange={e=>setEmail(e.target.value)} 
            placeholder="you@example.com"
            required 
          />
        </label>
        <label>
          Password
          <input 
            type="password" 
            value={password} 
            onChange={e=>setPassword(e.target.value)} 
            placeholder="At least 6 characters"
            required 
          />
        </label>
        {error && <div style={{color:'var(--danger)', fontSize:14}}>{error}</div>}
        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      <p style={{marginTop:16, textAlign:'center'}}>
        Don't have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}
