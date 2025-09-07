import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppStackParamList } from '@/types/Navigation';
import { LoginForm } from '@/screens/LoginForm';
import SignupScreen from '@/screens/SignupScreen';
import { dashboard, login, profile, signup } from '@/constants';


const Stack = createNativeStackNavigator<AppStackParamList>();
const AppStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={dashboard}>
    <Stack.Screen name={dashboard} component={LoginForm} />
    <Stack.Screen name={profile} component={SignupScreen} />
  </Stack.Navigator>
);

export default AppStack;