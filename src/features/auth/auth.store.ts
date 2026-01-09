import { proxy } from 'valtio';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthStore {
  token: string | null;
  user: User | null;
  expiresAt: number | null;

  setAuth: (token: string, user: User, expiresAt: number) => void;
  logout: () => void;
}

export const authStore = proxy<AuthStore>({
  token: localStorage.getItem('token'),
  user: null,
  expiresAt: null,

  setAuth(token, user, expiresAt) {
    authStore.token = token;
    authStore.user = user;
    authStore.expiresAt = expiresAt;

    localStorage.setItem('token', token);
    localStorage.setItem('expiresAt', String(expiresAt));
  },

  logout() {
    authStore.token = null;
    authStore.user = null;
    authStore.expiresAt = null;

    localStorage.clear();
  },
});
