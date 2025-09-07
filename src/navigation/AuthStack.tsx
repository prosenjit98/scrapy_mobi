import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@/types/Navigation';
import { LoginForm } from '@/screens/LoginForm';
import SignupScreen from '@/screens/SignupScreen';
import { login, signup } from '@/constants';


const Stack = createNativeStackNavigator<AuthStackParamList>();
const AuthStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={login}>
    <Stack.Screen name={login} component={LoginForm} />
    <Stack.Screen name={signup} component={SignupScreen} />
  </Stack.Navigator>
);

export default AuthStack;