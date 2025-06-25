import {NavigatorScreenParams} from '@react-navigation/native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {IUpcommingSession} from './ApiInterfaces/IDashBoard';

export type RootStackParamList = {
  Walkthrough: undefined;
  Register: undefined;
  Login: undefined;
  ForgetPassword: undefined;
  ResetPassword: {
    email: string;
  };
  bottomTabs: NavigatorScreenParams<BottomStackParamList>;
  Video: {
    information: IUpcommingSession;
    // id: number;
  };
  BookTeacher: undefined;
  PaymentRecords: undefined;
  SideMenu: undefined;
  CompleteProfile: undefined;
  Splash: undefined;
};

export type BottomStackParamList = {
  Dashboard: undefined;
  Schedule: undefined;
  MyProfile: undefined;
  Assignments: undefined;
};
export type MainStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

type AppStack = BottomStackParamList & RootStackParamList;
export type AppScreenProps<T extends keyof AppStack> = Readonly<
  NativeStackScreenProps<AppStack, T>
>;
