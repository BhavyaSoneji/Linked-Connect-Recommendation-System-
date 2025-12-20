import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export default function Register() {
  const { register, loading } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    field: '',
    skills: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Validation
    if (form.name.length < 2) {
      setError('Name must be at least 2 characters');
      return;
    }
    if (!form.email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (!form.field.trim()) {
      setError('Field is required');
      return;
    }

    try {
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        field: form.field,
        skills: form.skills ? form.skills.split(',').map(s=>s.trim()).filter(Boolean) : [],
      };
      await register(payload);
      toast.success('Account created successfully!');
      navigate('/app');
    } catch (err) {
      const msg = err.message || 'Registration failed';
      setError(msg);
      toast.error(msg);
    }
  };

  return (
    <div style={{maxWidth:520, margin:'40px auto', textAlign:'left'}}>
      <h2>Create Account</h2>
      <form onSubmit={onSubmit} style={{display:'grid', gap:12}}>
        <label>
          Full Name
          <input 
            name="name" 
            value={form.name} 
            onChange={onChange} 
            placeholder="John Doe"
            required 
          />
        </label>
        <label>
          Email
          <input 
            name="email" 
            type="email" 
            value={form.email} 
            onChange={onChange} 
            placeholder="you@example.com"
            required 
          />
        </label>
        <label>
          Password
          <input 
            name="password" 
            type="password" 
            value={form.password} 
            onChange={onChange} 
            placeholder="At least 6 characters"
            required 
          />
        </label>
        <label>
          Field / Major
          <input 
            name="field" 
            value={form.field} 
            onChange={onChange} 
            placeholder="e.g., Data Science, Computer Science"
            required 
          />
        </label>
        <label>
          Skills (comma separated)
          <input 
            name="skills" 
            placeholder="Python, ML, React" 
            value={form.skills} 
            onChange={onChange} 
          />
        </label>
        {error && <div style={{color:'var(--danger)', fontSize:14}}>{error}</div>}
        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Account'}
        </button>
      </form>
      <p style={{marginTop:16, textAlign:'center'}}>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
