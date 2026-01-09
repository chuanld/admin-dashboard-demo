import { useSnapshot } from 'valtio';
import { authStore } from './auth.store';
import { useEffect } from 'react';
import { loginApi } from './auth.service';

export function useAuth() {
  const auth = useSnapshot(authStore);

  const isAuthenticated =
    !!auth.token && !!auth.expiresAt && Date.now() < auth.expiresAt;

  useEffect(() => {
    if (auth.expiresAt && Date.now() >= auth.expiresAt) {
      authStore.logout();
    }
  }, [auth.expiresAt]);

  const login = async (credentials:any) => {
    const res = await loginApi(credentials);
    authStore.setAuth(
      res.data.token,
      res.data.user,
      Date.now() + 60 * 60 * 100000  
    );
  };

  return {
    ...auth,
    isAuthenticated,
    login,
    logout: authStore.logout,
  };
}
