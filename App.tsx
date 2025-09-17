import React from 'react';
import {UserProvider} from './src/context/Context';
import {StackNavigation} from './src/navigations/Routes';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {KeyboardProvider} from 'react-native-keyboard-controller';

export default function App() {
  return (
    <NavigationContainer
    // ref={navigationRef}
    >
      <UserProvider>
        <KeyboardProvider>
          <SafeAreaProvider>
            <StackNavigation />
          </SafeAreaProvider>
        </KeyboardProvider>
      </UserProvider>
    </NavigationContainer>
  );
}
