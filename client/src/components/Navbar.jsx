import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const linkBase =
  'rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200';
const inactive = 'text-slate-600 hover:bg-slate-100 hover:text-slate-900';
const active =
  'bg-indigo-100 text-indigo-800';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const navClass = ({ isActive }) =>
    `${linkBase} ${isActive ? active : inactive}`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="text-lg font-semibold text-indigo-700 transition hover:text-indigo-600"
        >
          Job Tracker
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navClass}>
            Contact
          </NavLink>
          {user && (
            <>
              <NavLink to="/dashboard" className={navClass}>
                Dashboard
              </NavLink>
              <NavLink to="/applications" className={navClass}>
                My Applications
              </NavLink>
              {user.role === 'admin' && (
                <NavLink to="/admin" className={navClass}>
                  Admin Panel
                </NavLink>
              )}
              <button
                type="button"
                onClick={() => logout()}
                className={`${linkBase} ${inactive}`}
              >
                Logout
              </button>
            </>
          )}
          {!user && (
            <>
              <NavLink to="/login" className={navClass}>
                Login
              </NavLink>
              <NavLink to="/register" className={navClass}>
                Register
              </NavLink>
            </>
          )}
        </nav>

        <button
          type="button"
          className="inline-flex rounded-md p-2 text-slate-700 hover:bg-slate-100 md:hidden"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            <NavLink to="/" end className={navClass} onClick={() => setOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/about" className={navClass} onClick={() => setOpen(false)}>
              About
            </NavLink>
            <NavLink to="/contact" className={navClass} onClick={() => setOpen(false)}>
              Contact
            </NavLink>
            {user && (
              <>
                <NavLink to="/dashboard" className={navClass} onClick={() => setOpen(false)}>
                  Dashboard
                </NavLink>
                <NavLink to="/applications" className={navClass} onClick={() => setOpen(false)}>
                  My Applications
                </NavLink>
                {user.role === 'admin' && (
                  <NavLink to="/admin" className={navClass} onClick={() => setOpen(false)}>
                    Admin Panel
                  </NavLink>
                )}
                <button
                  type="button"
                  className={`text-left ${linkBase} ${inactive}`}
                  onClick={() => {
                    setOpen(false);
                    logout();
                  }}
                >
                  Logout
                </button>
              </>
            )}
            {!user && (
              <>
                <NavLink to="/login" className={navClass} onClick={() => setOpen(false)}>
                  Login
                </NavLink>
                <NavLink to="/register" className={navClass} onClick={() => setOpen(false)}>
                  Register
                </NavLink>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
