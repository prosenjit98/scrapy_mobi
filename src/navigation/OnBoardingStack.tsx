import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onboarding_first, onboarding_second } from '../constants';
import OnboardingScreen from '@/screens/Onboarding';
import { OnboardingStackParamList } from '@/types/Navigation';

const Stack = createNativeStackNavigator<OnboardingStackParamList>();
const OnBoardingStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={onboarding_first}>
    <Stack.Screen name={onboarding_first} component={OnboardingScreen} />
    <Stack.Screen name={onboarding_second} component={OnboardingScreen} />
  </Stack.Navigator>
);

export default OnBoardingStack;