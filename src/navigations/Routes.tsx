import {RootStackParamList} from '../@types/NavigationTypes';
import AuthenticationScreen from '../screens/Authentication/AuthenticationScreen';

import {createNativeStackNavigator} from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator<RootStackParamList>();
export const StackNavigation = () => {
  return (
    <Stack.Navigator
      initialRouteName="Authentication"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}>
      <Stack.Screen name="Authentication" component={AuthenticationScreen} />
    </Stack.Navigator>
  );
};

export default StackNavigation;
