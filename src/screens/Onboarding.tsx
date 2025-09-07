import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { storage, StorageKeys } from '@/storage/mmkv';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation';
import '../../global.css'


export default function OnboardingScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const finish = () => { storage.set(StorageKeys.HasOnboarded, true); navigation.replace('Login'); };
  return (
    <View className="flex-1 items-center justify-center bg-white px-6">
      <Text className="text-3xl font-bold mb-4">Welcome to scrapy_mob</Text>
      <Text className="text-base text-gray-600 mb-8 text-center">A quick one-time onboarding.</Text>
      <TouchableOpacity className="bg-black rounded-2xl px-6 py-4" onPress={finish}>
        <Text className="text-white font-semibold">Continue</Text>
      </TouchableOpacity>
    </View>
  );
}