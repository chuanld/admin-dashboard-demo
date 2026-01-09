import { authStore } from "../../mocks/store/authStore.mock";

export function initAuth() {
  const token = localStorage.getItem('mock_token');
  const user = localStorage.getItem('mock_user');
  const expiresAt = Number(localStorage.getItem('mock_expiresAt'));

  if (!token || !expiresAt) return;

  if (Date.now() >= expiresAt) {
    authStore.logout();
    return;
  }

  authStore.token = token;
    authStore.user = user ? JSON.parse(user) : null;
    // authStore.admin = admin ? JSON.parse(admin) : null;
  authStore.expiresAt = expiresAt;
}
