import { Link, useLocation } from 'react-router-dom';
import { Briefcase, PlusCircle, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav style={{ backgroundColor: 'var(--card)', borderBottom: '1px solid var(--border)' }}>
      <div className="container flex items-center justify-between" style={{ height: '70px' }}>
        <Link to="/" className="flex items-center gap-sm" style={{ color: 'var(--text-main)' }}>
          <Briefcase size={28} color="var(--primary)" />
          <span className="text-xl font-semibold">Job Tracker</span>
        </Link>
        <div className="flex gap-md">
          <Link
            to="/"
            className="flex items-center gap-sm font-medium"
            style={{ 
              color: location.pathname === '/' ? 'var(--primary)' : 'var(--text-muted)'
            }}
          >
            <LayoutDashboard size={20} />
            <span className="hidden md:block">Tableau de Bord</span>
          </Link>
          <Link
            to="/add"
            className="flex items-center gap-sm font-medium"
            style={{ 
              color: location.pathname === '/add' ? 'var(--primary)' : 'var(--text-muted)'
            }}
          >
            <PlusCircle size={20} />
            <span className="hidden md:block">Ajouter</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
