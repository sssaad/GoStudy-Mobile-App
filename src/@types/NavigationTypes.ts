import {NavigatorScreenParams} from '@react-navigation/native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {IMessage, IUpcommingSession} from './ApiInterfaces/IDashBoard';
import {ITeachersProfile} from './ApiInterfaces/IBookTeachers';

export type RootStackParamList = {
  Walkthrough: {
    navigationstate: 'Login' | 'Register';
  };
  Notes: undefined;
  Onboarding: undefined;
  MeritHubVideo: {
    item: IUpcommingSession;
    // id: number;
  };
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
  BookPayment: {
    item: ITeachersProfile;
    selectedSlotDate: string;
  };
  SideMenu: undefined;
  CompleteProfile: {
    isFromLogin: boolean;
  };
  Splash: undefined;
  Payment: {
    item: ITeachersProfile;
  };
  BookTeacherProfile: {
    teacherId: number;
    selectedTeacher: ITeachersProfile;
    isTickFlag: number | null;
  };
  Notification: undefined;
  Chat: {
    user: IMessage;
  };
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
