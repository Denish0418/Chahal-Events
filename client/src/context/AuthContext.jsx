import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api from '../api/axios';

const TOKEN_KEY = 'chahal_auth_token';
const USER_KEY = 'chahal_auth_user';

const AuthContext = createContext(null);

function readStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(() => readStoredUser());
  const [loading, setLoading] = useState(Boolean(localStorage.getItem(TOKEN_KEY)));

  const persistAuth = useCallback((nextToken, nextUser) => {
    if (nextToken) {
      localStorage.setItem(TOKEN_KEY, nextToken);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
    if (nextUser) {
      localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    } else {
      localStorage.removeItem(USER_KEY);
    }
    setToken(nextToken || null);
    setUser(nextUser || null);
  }, []);

  const logout = useCallback(() => {
    persistAuth(null, null);
  }, [persistAuth]);

  // Verify persisted token on initial app mount
  useEffect(() => {
    const storedToken = localStorage.getItem(TOKEN_KEY);
    if (!storedToken) {
      setLoading(false);
      return undefined;
    }

    let active = true;
    api
      .get('/auth/me')
      .then((res) => {
        if (!active) return;
        if (res.data?.user) {
          persistAuth(storedToken, res.data.user);
        }
      })
      .catch((err) => {
        if (!active) return;
        if (err?.response?.status === 401) {
          persistAuth(null, null);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [persistAuth]);

  const login = useCallback(
    async ({ email, password }) => {
      const res = await api.post('/auth/login', { email, password });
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
        persistAuth(token || localStorage.getItem(TOKEN_KEY), updatedUser);
      }
      return updatedUser;
    },
    [persistAuth, token]
  );

  const value = {
    user,
    token,
    loading,
    isAuthenticated: Boolean(token && user),
    login,
    register,
    logout,
    updateProfile,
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
