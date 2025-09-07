import { MMKV } from 'react-native-mmkv';

export const storage = new MMKV();

export const StorageKeys = {
  Token: 'auth_token',
  HasOnboarded: 'hasOnboarded',
} as const;
