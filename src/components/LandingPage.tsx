import React, { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/auth';
import { storage } from '@/storage/mmkv';
import { hasOnboardedKey } from '@/constants';
import OnBoardingStack from '@/navigation/OnBoardingStack';
import AuthStack from '@/navigation/AuthStack';
import AppStack from '@/navigation/AppStack';



export type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  Dashboard: undefined;
};



export default function LandingPage() {
  const token = useAuthStore(s => s.token);
  const [initialRoute, setInitialRoute] = useState<keyof RootStackParamList>('Onboarding');


  useEffect(() => {
    const hasOnboarded = storage.getBoolean(hasOnboardedKey) || false;
    setInitialRoute(hasOnboarded ? (token ? 'Dashboard' : 'Login') : 'Onboarding');
  }, [token]);


    if(initialRoute === 'Onboarding') {
      return <OnBoardingStack />
    } else if (initialRoute === 'Login') {
      return <AuthStack />
    } else {
      return <AppStack />
    }
}