import React from 'react';
import {ReactNode, createContext, useState, useContext} from 'react';
import {IRole} from '../@types/ApiInterfaces/IAuthentication';

export interface ContextType {
  isInternetConnected: boolean;
  roles: IRole[];
  updateIsInternetConnected: (
    value: ContextType['isInternetConnected'],
  ) => void;
  updateRoles: (value: ContextType['roles']) => void;
}

const initialContextValue: ContextType = {
  isInternetConnected: false,
  roles: [],
  updateIsInternetConnected: () => {},
  updateRoles: () => {},
};

const userContext = createContext<ContextType>(initialContextValue);
export const UserProvider: React.FC<{children: ReactNode}> = ({children}) => {
  const [isInternetConnected, setIsInternetConnected] = useState<
    ContextType['isInternetConnected']
  >(initialContextValue.isInternetConnected);
  const [roles, setRoles] = useState<ContextType['roles']>(
    initialContextValue.roles,
  );

  const updateIsInternetConnected = (
    state: ContextType['isInternetConnected'],
  ) => {
    setIsInternetConnected(state);
  };
  const updateRoles = (state: ContextType['roles']) => {
    setRoles(state);
  };

  return (
    <userContext.Provider
      value={{
        isInternetConnected,
        roles,
        updateIsInternetConnected,
        updateRoles,
      }}>
      {children}
    </userContext.Provider>
  );
};
export const useUserContext = () => {
  const context = useContext(userContext);
  return context;
};
