import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OnboardingScreen from '@/screens/Onboarding';
import SignupScreen from '@/screens/SignupScreen';
import DashboardScreen from '@/screens/Dashboard';
import { useAuthStore } from '@/store/auth';
import { storage } from '@/storage/mmkv';
import { LoginForm } from '@/screens/LoginForm';


export type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  Signup: undefined;
  Dashboard: undefined;
};


const Stack = createNativeStackNavigator<RootStackParamList>();


export default function RootNavigator() {
  const token = useAuthStore(s => s.token);
  const [initialRoute, setInitialRoute] = useState<keyof RootStackParamList>('Onboarding');


  useEffect(() => {
    const hasOnboarded = storage.getBoolean('hasOnboarded') || false;
    setInitialRoute(hasOnboarded ? (token ? 'Dashboard' : 'Login') : 'Onboarding');
  }, [token]);


  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={initialRoute}>
      {!storage.getBoolean('hasOnboarded') && (
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      )}
      {!token ? (
        <>
          <Stack.Screen name="Login" component={LoginForm} />
          <Stack.Screen name="Signup" component={SignupScreen} />
        </>
      ) : (
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
      )}
    </Stack.Navigator>
  );
}