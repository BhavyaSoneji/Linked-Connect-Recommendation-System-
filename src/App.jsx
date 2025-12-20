import { BrowserRouter, Routes, Route, Navigate, Outlet, Link } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Profile from './pages/Profile.jsx';
import Users from './pages/Users.jsx';
import Recommend from './pages/Recommend.jsx';
import Connections from './pages/Connections.jsx';

function ProtectedRoute() {
  const { token } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  return <Outlet />;
}

function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav style={{
      display:'flex',
      gap:20,
      alignItems:'center',
      justifyContent:'space-between',
      padding:'16px 0',
      marginBottom:24,
      borderBottom:'2px solid var(--border)'
    }}>
      <div style={{display:'flex',gap:20,alignItems:'center'}}>
        <b style={{fontSize:20,color:'var(--primary)'}}>LinkedConnect</b>
        <Link to="/app/profile" style={{fontWeight:500}}>Profile</Link>
        <Link to="/app/connections" style={{fontWeight:500}}>Connections</Link>
        <Link to="/app/users" style={{fontWeight:500}}>Users</Link>
        <Link to="/app/recommend" style={{fontWeight:500}}>Recommend</Link>
      </div>
      <div style={{display:'flex',gap:12,alignItems:'center'}}>
        {user?.name && <span style={{color:'var(--text-secondary)'}}>Hi, <b>{user.name}</b></span>}
        <button onClick={logout} style={{background:'var(--text-secondary)'}}>Logout</button>
      </div>
    </nav>
  );
}

function AppLayout() {
  return (
    <div>
      <Navbar />
      <Outlet />
    </div>
  );
}

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}> 
          <Route path="/app" element={<AppLayout />}> 
            <Route index element={<Navigate to="profile" replace />} />
            <Route path="profile" element={<Profile />} />
            <Route path="connections" element={<Connections />} />
            <Route path="users" element={<Users />} />
            <Route path="recommend" element={<Recommend />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};