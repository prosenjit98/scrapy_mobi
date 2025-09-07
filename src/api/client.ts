import axios from 'axios';
import { storage, StorageKeys } from '@/storage/mmkv';
import { useAuthStore } from '@/store/auth';
import * as RootNavigation from '@/navigation/RootNavigation';

export const api = axios.create({
  baseURL: 'https://api.example.com', // change to your API
  timeout: 15000,
});

api.interceptors.request.use(config => {
  const token = storage.getString(StorageKeys.Token);
  if (token) {
    if (config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // clear auth store
      useAuthStore.getState().logout();

      // navigate to login screen
      RootNavigation.navigate('Login');
    }
    return Promise.reject(error);
  }
);