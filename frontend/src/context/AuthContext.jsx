import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { clearAuth, getMe, getStoredUser, getToken, setAuth as persistAuth } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => getStoredUser());
  const [token, setToken] = useState(() => getToken());
  // Render immediately for guests and for returning users we already know about;
  // the session is re-validated in the background so a sleeping backend never blocks the page.
  const [ready, setReady] = useState(() => !getToken() || Boolean(getStoredUser()));

  useEffect(() => {
    function handleSessionExpired() {
      setToken(null);
      setUser(null);
      navigate('/login', {
        replace: true,
        state: { expired: true },
      });
    }

    window.addEventListener('auth:expired', handleSessionExpired);
    return () => window.removeEventListener('auth:expired', handleSessionExpired);
  }, [navigate]);

  useEffect(() => {
    async function validateSession() {
      const storedToken = getToken();

      if (!storedToken) {
        setReady(true);
        return;
      }

      try {
        const { user: currentUser } = await getMe();
        setUser(currentUser);
        setToken(storedToken);
        persistAuth(storedToken, currentUser);
      } catch {
        clearAuth();
        setToken(null);
        setUser(null);
      } finally {
        setReady(true);
      }
    }

    validateSession();
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      ready,
      isAuthenticated: Boolean(token && user),
      loginSuccess(nextToken, nextUser) {
        persistAuth(nextToken, nextUser);
        setToken(nextToken);
        setUser(nextUser);
      },
      logout() {
        clearAuth();
        setToken(null);
        setUser(null);
      },
    }),
    [token, user, ready]
  );

  if (!ready) {
    return <div className="loading-card app-loading">Loading...</div>;
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
