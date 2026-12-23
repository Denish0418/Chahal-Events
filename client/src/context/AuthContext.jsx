import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api, {
  TOKEN_STORAGE_KEY,
  USER_STORAGE_KEY,
  registerUnauthorizedHandler,
} from '../api/axios';

const AuthContext = createContext(null);

function readStoredUser() {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY));
  const [user, setUser] = useState(() => readStoredUser());
  // Stay true until any persisted token is genuinely verified against MongoDB
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(TOKEN_STORAGE_KEY)));

  const clearAuth = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const persistAuth = useCallback((nextToken, nextUser) => {
    if (nextToken) {
      localStorage.setItem(TOKEN_STORAGE_KEY, nextToken);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
    if (nextUser) {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
    } else {
      localStorage.removeItem(USER_STORAGE_KEY);
    }
    setToken(nextToken || null);
    setUser(nextUser || null);
  }, []);

  // Register global 401 handler so Axios interceptor syncs React state
  useEffect(() => {
    registerUnauthorizedHandler(clearAuth);
    return () => registerUnauthorizedHandler(null);
  }, [clearAuth]);

  // Verify token against backend MongoDB record
  const verifySession = useCallback(async () => {
    const storedToken = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!storedToken) {
      clearAuth();
      setLoading(false);
      return null;
    }

    try {
      const res = await api.get('/auth/verify');
      const verifiedUser = res.data?.user;
      if (verifiedUser) {
        persistAuth(storedToken, verifiedUser);
        return verifiedUser;
      }
      clearAuth();
      return null;
    } catch {
      // Any invalid, expired, or tampered token MUST be cleared immediately
      clearAuth();
      return null;
    } finally {
      setLoading(false);
    }
  }, [clearAuth, persistAuth]);

  // Run verification on initial app mount
  useEffect(() => {
    if (localStorage.getItem(TOKEN_STORAGE_KEY)) {
      verifySession();
    } else {
      setLoading(false);
    }
  }, [verifySession]);

  // Keep multiple browser tabs synchronized (e.g., token tampered/removed in another tab)
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === TOKEN_STORAGE_KEY) {
        if (!e.newValue) {
          clearAuth();
        } else {
          verifySession();
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [clearAuth, verifySession]);

  const loginUser = useCallback(
    async ({ email, password }) => {
      const res = await api.post('/auth/login', { email, password });
      const { token: nextToken, user: nextUser } = res.data;
      persistAuth(nextToken, nextUser);
      return nextUser;
    },
    [persistAuth]
  );

  const loginAdmin = useCallback(
    async ({ email, password }) => {
      const res = await api.post('/auth/admin/login', { email, password });
      const { token: nextToken, user: nextUser } = res.data;
      persistAuth(nextToken, nextUser);
      return nextUser;
    },
    [persistAuth]
  );

  const register = useCallback(
    async ({ name, email, password, phone = '' }) => {
      const res = await api.post('/auth/register', { name, email, password, phone });
      const { token: nextToken, user: nextUser } = res.data;
      persistAuth(nextToken, nextUser);
      return nextUser;
    },
    [persistAuth]
  );

  const updateProfile = useCallback(
    async ({ name, phone }) => {
      const res = await api.put('/auth/profile', { name, phone });
      const updatedUser = res.data?.user;
      if (updatedUser) {
        persistAuth(token || localStorage.getItem(TOKEN_STORAGE_KEY), updatedUser);
      }
      return updatedUser;
    },
    [persistAuth, token]
  );

  const logout = useCallback(
    (redirectTo) => {
      clearAuth();
      if (redirectTo) {
        window.location.assign(redirectTo);
      }
    },
    [clearAuth]
  );

  const isAuthenticated = Boolean(token && user);
  const isAdmin = Boolean(isAuthenticated && user?.role === 'admin');

  const value = {
    user,
    token,
    loading,
    isAuthenticated,
    isAdmin,
    login: loginUser,
    loginUser,
    loginAdmin,
    register,
    logout,
    updateProfile,
    verifySession,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
