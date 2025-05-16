import React from 'react';
import {UserProvider} from './src/context/Context';
import Routes from './src/navigations/Routes';

export default function App() {
  return (
    <UserProvider>
      <Routes />
    </UserProvider>
  );
}
