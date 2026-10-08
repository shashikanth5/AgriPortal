import { createContext, useContext, useEffect, useState } from 'react';
import { createId } from '../utils/formatters';

const USERS_KEY = 'agriportal_users';
const SESSION_KEY = 'agriportal_session';

const demoUser = {
  id: 'demo-user',
  firstName: 'Gandla',
  lastName: 'Prashanth',
  email: 'prashanth@example.com',
  mobile: '9876543210',
  password: 'demo123',
  location: {
    state: 'Telangana',
    district: 'Warangal',
    mandal: 'Geesukonda',
    village: 'Enumamula',
    pincode: '506006',
  },
  createdAt: '2024-01-15',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function publicUser(user) {
  if (!user) return null;
  const session = { ...user };
  delete session.password;
  return session;
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => readStorage(USERS_KEY, []));
  const [user, setUser] = useState(() => readStorage(SESSION_KEY, null));

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }, [user]);

  function register(payload) {
    const duplicate = users.some(
      (item) => item.mobile === payload.mobile || item.email.toLowerCase() === payload.email.toLowerCase(),
    );
    if (duplicate) {
      return { ok: false, message: 'An account with this mobile number or email already exists' };
    }
    const next = { id: createId('usr'), createdAt: new Date().toISOString(), ...payload };
    setUsers((current) => [...current, next]);
    const session = publicUser(next);
    setUser(session);
    return { ok: true, user: session };
  }

  function login({ mobile, password, role }) {
    const found = users.find((item) => item.mobile === mobile && item.password === password);
    if (found) {
      const session = publicUser({ ...found, role: role || found.role });
      setUser(session);
      return { ok: true, user: session };
    }
    if (mobile === demoUser.mobile && password === demoUser.password) {
      const session = publicUser({ ...demoUser, role });
      setUser(session);
      return { ok: true, user: session };
    }
    return { ok: false, message: 'Mobile number or password is incorrect' };
  }

  function logout() {
    setUser(null);
  }

  function updateProfile(partial) {
    setUser((current) => (current ? { ...current, ...partial } : current));
    setUsers((current) => current.map((item) => (item.id === user?.id ? { ...item, ...partial } : item)));
  }

  function resetPassword(mobile, password) {
    const exists = users.some((item) => item.mobile === mobile);
    if (!exists) return { ok: false, message: 'No account found for this mobile number' };
    setUsers((current) => current.map((item) => (item.mobile === mobile ? { ...item, password } : item)));
    return { ok: true };
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout, updateProfile, resetPassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
