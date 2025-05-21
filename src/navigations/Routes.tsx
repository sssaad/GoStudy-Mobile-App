import {RootStackParamList} from '../@types/NavigationTypes';

import {createNativeStackNavigator} from '@react-navigation/native-stack';
import RegisterScreen from '../screens/Authentication/RegisterScreen';
import WalkThroughScreen from '../screens/Authentication/WalkThroughScreen';
import LoginScreen from '../screens/Authentication/LoginScreen';
import ForgetPasswordScreen from '../screens/Authentication/ForgetPasswordScreen';
import ResetPasswordScreen from '../screens/Authentication/ResetPasswordScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
export const StackNavigation = () => {
  return (
    <Stack.Navigator
      initialRouteName="Walkthrough"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}>
      <Stack.Screen name="Walkthrough" component={WalkThroughScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="ForgetPassword" component={ForgetPasswordScreen} />
      <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
    </Stack.Navigator>
  );
};

export default StackNavigation;
