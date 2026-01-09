import api from '../../api/axiosClient';
import type { User } from './auth.store';

export interface LoginCredentials {
  email: string;
  password: string;
}

export async function loginApi(credentials: LoginCredentials) {
  return api.post<{ token: string; user: User }>('/login', credentials);
}
