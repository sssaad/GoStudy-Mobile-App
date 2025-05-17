import React from 'react';
import {UserProvider} from './src/context/Context';
import {StackNavigation} from './src/navigations/Routes';
import {NavigationContainer} from '@react-navigation/native';

export default function App() {
  return (
    <NavigationContainer
    // ref={navigationRef}
    >
      <UserProvider>
        <StackNavigation />
      </UserProvider>
    </NavigationContainer>
  );
}
