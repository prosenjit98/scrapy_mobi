import { create } from 'zustand';
import { storage, StorageKeys } from '@/storage/mmkv';

type User = { id: string; email: string; name?: string };

type AuthState = {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  hydrate: () => void;
  setToken: (token: string | null) => void;
  setUser: (user: User | null) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  isAuthenticated: false,
  hydrate: () => {
    const token = storage.getString(StorageKeys.Token) || null;
    set({ token, isAuthenticated: !!token });
  },
  setToken: token => {
    if (token) storage.set(StorageKeys.Token, token);
    else storage.delete(StorageKeys.Token);
    set({ token, isAuthenticated: !!token });
  },
  setUser: user => set({ user }),
  logout: () => {
    storage.delete(StorageKeys.Token);
    set({ token: null, isAuthenticated: false, user: null });
  },
}));
