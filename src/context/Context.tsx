import React from 'react';
import {ReactNode, createContext, useState, useContext} from 'react';
import {IRole, IUser} from '../@types/ApiInterfaces/IAuthentication';
import {ITeacher} from '../@types/ApiInterfaces/IDashBoard';

export interface ContextType {
  isInternetConnected: boolean;
  roles: IRole[];
  userInfo: null | IUser;
  teachersList: ITeacher[];
  updateIsInternetConnected: (
    value: ContextType['isInternetConnected'],
  ) => void;
  updateRoles: (value: ContextType['roles']) => void;
  updateUserInfo: (value: ContextType['userInfo']) => void;
  updateTeachersList: (value: ContextType['teachersList']) => void;
}

const initialContextValue: ContextType = {
  isInternetConnected: false,
  roles: [],
  userInfo: null,
  teachersList: [],
  updateIsInternetConnected: () => {},
  updateRoles: () => {},
  updateUserInfo: () => {},
  updateTeachersList: () => {},
};

const userContext = createContext<ContextType>(initialContextValue);
export const UserProvider: React.FC<{children: ReactNode}> = ({children}) => {
  const [isInternetConnected, setIsInternetConnected] = useState<
    ContextType['isInternetConnected']
  >(initialContextValue.isInternetConnected);
  const [roles, setRoles] = useState<ContextType['roles']>(
    initialContextValue.roles,
  );
  const [userInfo, setUserInfo] = useState<ContextType['userInfo']>(
    initialContextValue.userInfo,
  );
  const [teachersList, setTeachersList] = useState<ContextType['teachersList']>(
    initialContextValue.teachersList,
  );

  const updateIsInternetConnected = (
    state: ContextType['isInternetConnected'],
  ) => {
    setIsInternetConnected(state);
  };
  const updateRoles = (state: ContextType['roles']) => {
    setRoles(state);
  };
  const updateUserInfo = (state: ContextType['userInfo']) => {
    setUserInfo(state);
  };
  const updateTeachersList = (state: ContextType['teachersList']) => {
    setTeachersList(state);
  };

  return (
    <userContext.Provider
      value={{
        isInternetConnected,
        roles,
        userInfo,
        teachersList,
        updateIsInternetConnected,
        updateRoles,
        updateUserInfo,
        updateTeachersList,
      }}>
      {children}
    </userContext.Provider>
  );
};
export const useUserContext = () => {
  const context = useContext(userContext);
  return context;
};
