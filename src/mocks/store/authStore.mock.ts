// src/store/auth.store.ts

import { proxy } from 'valtio';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
}

interface AuthStore {
  token: string | null;
  user: User | null;
  expiresAt: number | null; // timestamp in ms

  setAuth: (token: string, user: User, expiresInHours?: number) => void;
  logout: () => void;
}

// Mock database users
const MOCK_USERS: Record<string, { password: string; user: User }> = {
  'admin@example.com': {
    password: '123456',
    user: { id: '1', email: 'admin@example.com', name: 'Admin User', role: 'admin' },
  },
  'user@example.com': {
    password: '123456',
    user: { id: '2', email: 'user@example.com', name: 'Regular User', role: 'user' },
  },
};

export const authStore = proxy<AuthStore>({
  // Load from localStorage khi app khởi động (persist sau refresh)
  token: localStorage.getItem('mock_token') || null,
  user: JSON.parse(localStorage.getItem('mock_user') || 'null'),
  expiresAt: Number(localStorage.getItem('mock_expiresAt')) || null,

  setAuth(token, user, expiresInHours = 1) {
    const expiresAt = Date.now() + expiresInHours * 60 *  5 * 1000; // giờ → ms

    authStore.token = token;
    authStore.user = user;
    authStore.expiresAt = expiresAt;

    // Persist
    localStorage.setItem('mock_token', token);
    localStorage.setItem('mock_user', JSON.stringify(user));
    localStorage.setItem('mock_expiresAt', expiresAt.toString());
  },

  logout() {
    authStore.token = null;
    authStore.user = null;
    authStore.expiresAt = null;

    localStorage.removeItem('mock_token');
    localStorage.removeItem('mock_user');
    localStorage.removeItem('mock_expiresAt');
  },
});

// Hàm mock login để dùng trong hook (không cần service/api)
export const mockLogin = (email: string, password: string): Promise<{ token: string; user: User }> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const mockUserEntry = MOCK_USERS[email];

      if (mockUserEntry && mockUserEntry.password === password) {
        const fakeToken = btoa(`${email}:${Date.now()}:${Math.random()}`); // token giả
        resolve({ token: fakeToken, user: mockUserEntry.user });
      } else {
        reject(new Error('Email hoặc mật khẩu không đúng'));
      }
    }, 600); 
  });
};