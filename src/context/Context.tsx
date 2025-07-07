import React from 'react';
import {ReactNode, createContext, useState, useContext} from 'react';
import {IRole, IUser} from '../@types/ApiInterfaces/IAuthentication';
import {
  IAllAssignment,
  IBookingTeacher,
  IMessage,
  IUserProfileData,
} from '../@types/ApiInterfaces/IDashBoard';

export interface ContextType {
  isInternetConnected: boolean;
  roles: IRole[];
  refresh: boolean;
  userInfo: null | IUser;
  userProfile: null | IUserProfileData;
  bookedteachersList: IBookingTeacher[];
  messages: IMessage[];
  allAssignments: IAllAssignment[];
  updateIsInternetConnected: (
    value: ContextType['isInternetConnected'],
  ) => void;
  updateRoles: (value: ContextType['roles']) => void;
  updateUserInfo: (value: ContextType['userInfo']) => void;
  updateBookedTeachersList: (value: ContextType['bookedteachersList']) => void;
  updateUserProfile: (value: ContextType['userProfile']) => void;
  updateMessages: (state: ContextType['messages']) => void;
  updateAllAssignments: (state: ContextType['allAssignments']) => void;
  updateRefresh: (state: boolean) => void;
}

const initialContextValue: ContextType = {
  isInternetConnected: false,
  roles: [],
  refresh: false,
  userInfo: null,
  userProfile: null,
  bookedteachersList: [],
  allAssignments: [],
  messages: [],
  updateIsInternetConnected: () => {},
  updateRoles: () => {},
  updateUserInfo: () => {},
  updateBookedTeachersList: () => {},
  updateUserProfile: () => {},
  updateMessages: () => {},
  updateAllAssignments: () => {},
  updateRefresh: () => {},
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
  const [bookedteachersList, setBookedteachersList] = useState<
    ContextType['bookedteachersList']
  >(initialContextValue.bookedteachersList);
  const [userProfile, setUserProfile] = useState<ContextType['userProfile']>(
    initialContextValue.userProfile,
  );
  const [messages, setMessages] = useState<ContextType['messages']>(
    initialContextValue.messages,
  );

  const [allAssignments, setAllAssignments] = useState<
    ContextType['allAssignments']
  >(initialContextValue.allAssignments);
  const [refresh, setRefresh] = useState<ContextType['refresh']>(
    initialContextValue.refresh,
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
  const updateBookedTeachersList = (
    state: ContextType['bookedteachersList'],
  ) => {
    setBookedteachersList(state);
  };
  const updateUserProfile = (state: ContextType['userProfile']) => {
    setUserProfile(state);
  };

  const updateMessages = (state: ContextType['messages']) => {
    setMessages(state);
  };
  const updateAllAssignments = (state: ContextType['allAssignments']) => {
    setAllAssignments(state);
  };
  const updateRefresh = (state: ContextType['refresh']) => {
    setRefresh(state);
  };

  return (
    <userContext.Provider
      value={{
        isInternetConnected,
        roles,
        userInfo,
        userProfile,
        bookedteachersList,
        messages,
        allAssignments,
        refresh,
        updateIsInternetConnected,
        updateRoles,
        updateUserInfo,
        updateBookedTeachersList,
        updateUserProfile,
        updateMessages,
        updateAllAssignments,
        updateRefresh,
      }}>
      {children}
    </userContext.Provider>
  );
};
export const useUserContext = () => {
  const context = useContext(userContext);
  return context;
};
