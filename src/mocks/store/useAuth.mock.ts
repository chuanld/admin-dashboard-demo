// src/hooks/useAuth.ts

import { useSnapshot } from 'valtio';
import { useEffect } from 'react';
import { authStore, mockLogin, type User } from './authStore.mock';

export interface LoginCredentials {
  email: string;
  password: string;
}

export function useAuth() {
  const snapshot = useSnapshot(authStore);

  const isAuthenticated = Boolean(
    snapshot.token &&
      snapshot.expiresAt &&
      Date.now() < snapshot.expiresAt
  );

  // Auto logout khi hết hạn (chạy khi expiresAt thay đổi)
  useEffect(() => {
    if (snapshot.expiresAt && Date.now() >= snapshot.expiresAt) {
      authStore.logout();
      return;
    }

    // Setup timer chính xác đến giây hết hạn
    if (snapshot.expiresAt) {
      const timeLeft = snapshot.expiresAt - Date.now();
      if (timeLeft > 0) {
        const timeoutId = setTimeout(() => {
          authStore.logout();
          // Có thể thêm toast/alert ở đây nếu muốn
        }, timeLeft);

        return () => clearTimeout(timeoutId);
      }
    }
  }, [snapshot.expiresAt]);

  const login = async (credentials: LoginCredentials) => {
    try {
      const { token, user } = await mockLogin(credentials.email, credentials.password);
      authStore.setAuth(token, user, 1); // hết hạn sau 1 giờ
    } catch (error: any) {
      throw new Error(error.message || 'Đăng nhập thất bại');
    }
  };

  return {
    // State
    token: snapshot.token,
    user: snapshot.user as User | null,
    expiresAt: snapshot.expiresAt,
    isAuthenticated,

    // Actions
    login,
    logout: authStore.logout,
  };
}