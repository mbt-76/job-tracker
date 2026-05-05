import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import API, { setSessionExpiredHandler } from '../api/axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const logout = useCallback(async () => {
    try {
      await API.post('/auth/logout');
    } catch {
      // noop
    }
    setUser(null);
    navigate('/login');
  }, [navigate]);

  useEffect(() => {
    setSessionExpiredHandler(() => {
      setUser(null);
      toast.error('Session expired. Please log in again.');
      navigate('/login');
    });
  }, [navigate]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await API.get('/auth/me');
        if (!cancelled && data.user) setUser(data.user);
      } catch {
        if (!cancelled) setUser(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(async (email, password, rememberMe) => {
    const { data } = await API.post('/auth/login', {
      email,
      password,
      rememberMe,
    });
    setUser(data.user);
  }, []);

  const register = useCallback(async (name, email, password, confirmPassword) => {
    const { data } = await API.post('/auth/register', {
      name,
      email,
      password,
      confirmPassword,
    });
    setUser(data.user);
  }, []);

  const value = useMemo(
    () => ({ user, loading, login, register, logout, setUser }),
    [user, loading, login, register, logout]
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
