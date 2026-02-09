import { api } from './api';

const TOKEN_KEY = 'auth_tokens';

interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

interface User {
  id: string;
  email: string;
  name?: string;
}

export const auth = {
  getTokens(): AuthTokens | null {
    if (typeof window === 'undefined') return null;
    const tokens = localStorage.getItem(TOKEN_KEY);
    return tokens ? JSON.parse(tokens) : null;
  },

  setTokens(tokens: AuthTokens) {
    localStorage.setItem(TOKEN_KEY, JSON.stringify(tokens));
    api.setAccessToken(tokens.accessToken);
  },

  clearTokens() {
    localStorage.removeItem(TOKEN_KEY);
    api.setAccessToken(null);
  },

  async login(email: string, password: string) {
    const tokens = await api.post<AuthTokens>('/auth/login', { email, password });
    this.setTokens(tokens);
    return tokens;
  },

  async register(email: string, password: string, name?: string) {
    const tokens = await api.post<AuthTokens>('/auth/register', { email, password, name });
    this.setTokens(tokens);
    return tokens;
  },

  async logout() {
    const tokens = this.getTokens();
    if (tokens?.refreshToken) {
      await api.post('/auth/logout', { refreshToken: tokens.refreshToken }).catch(() => {});
    }
    this.clearTokens();
  },

  async getProfile() {
    return api.get<User>('/auth/profile');
  },

  async refreshToken() {
    const tokens = this.getTokens();
    if (!tokens?.refreshToken) throw new Error('No refresh token');

    const newTokens = await api.post<AuthTokens>('/auth/refresh', {
      refreshToken: tokens.refreshToken,
    });
    this.setTokens(newTokens);
    return newTokens;
  },
};
