import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useAuthStore } from '@/store/auth';

export default function DashboardScreen() {
  const { logout } = useAuthStore();

  return (
    <View className="flex-1 justify-center items-center bg-white">
      <Text className="text-2xl font-bold mb-6">Welcome to Dashboard 🎉</Text>

      <Pressable
        onPress={() => logout()}
        className="bg-red-500 rounded p-3"
      >
        <Text className="text-white">Logout</Text>
      </Pressable>
    </View>
  );
}