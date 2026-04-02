// import {NavigatorScreenParams} from '@react-navigation/native';
// import {NativeStackScreenProps} from '@react-navigation/native-stack';
// import {IMessage, IUpcommingSession} from './ApiInterfaces/IDashBoard';
// import {ITeachersProfile} from './ApiInterfaces/IBookTeachers';
// import {IGrade} from './ApiInterfaces/IProfileInterfaces';

// export type RootStackParamList = {
//   Walkthrough: {
//     navigationstate: 'Login' | 'BookTeacher';
//     subjectname: string;
//   };
//   Notes: undefined;
//   Onboarding: undefined;
//   MeritHubVideo: {
//     item: IUpcommingSession;
//     // id: number;
//   };
//   Categories: undefined;
//   Register: undefined;
//   Login: {
//     teacherId?: number;
//     selectedTeacher?: ITeachersProfile;
//     isTickFlag?: number | null;
//   };
//   ForgetPassword: {
//     email?: string;
//     isFromRegister?: boolean;
//     password?: string;
//     Registerotp?: number;
//   };
//   ResetPassword: {
//     email: string;
//   };
//   bottomTabs: NavigatorScreenParams<BottomStackParamList>;
//   Video: {
//     information: IUpcommingSession;
//     // id: number;
//   };
//   BookTeacher: {
//     subjectname?: string;
//   };
//   PaymentRecords: undefined;
//   BookPayment: {
//     priceAccordingToGrade?: IGrade;
//     item: ITeachersProfile;
//     selectedSlotDate: string;
//   };
//   SideMenu: undefined;
//   CompleteProfile: {
//     isFromLogin: boolean;
//   };
//   Splash: undefined;
//   Payment: {
//     priceAccordingToGrade?: IGrade;
//     item?: ITeachersProfile;
//     selectedSlotDate?: string;

//     blockSidePayment?: null | {
//       productName: string;
//       productPrice: string;
//       successUrl: string;
//       cancelUrl: string;
//     };
//   };

//   WhiteBoard: undefined;
//   BookTeacherProfile: {
//     priceAccordingToGrade?: IGrade;
//     teacherId: number;
//     selectedTeacher: ITeachersProfile;
//     isTickFlag: number | null;
//     isFromLogin: boolean;
//   };
//   Notification: undefined;
//   Chat: {
//     user: IMessage;
//   };
//   BlockBooking: {
//     isFromHome?: boolean;
//   };
//   BlockBookingPayment: {
//     noofclasses: string;
//     price: string;
//   };

//   WebView: {uri: string};

//   BlockPayment: {
//     price: string;
//   };
// };

// export type BottomStackParamList = {
//   Dashboard: undefined;
//   Schedule: undefined;
//   MyProfile: undefined;
//   Assignments: undefined;
// };
// export type MainStackScreenProps<T extends keyof RootStackParamList> =
//   NativeStackScreenProps<RootStackParamList, T>;

// type AppStack = BottomStackParamList & RootStackParamList;
// export type AppScreenProps<T extends keyof AppStack> = Readonly<
//   NativeStackScreenProps<AppStack, T>
// >;
import {NavigatorScreenParams} from '@react-navigation/native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {IMessage, IUpcommingSession} from './ApiInterfaces/IDashBoard';
import {ITeachersProfile} from './ApiInterfaces/IBookTeachers';
import {IGrade} from './ApiInterfaces/IProfileInterfaces';

export type RootStackParamList = {
  Walkthrough: {
    navigationstate: 'Login' | 'BookTeacher';
    subjectname: string;
  };
  Notes: undefined;
  Onboarding: undefined;
  MeritHubVideo: {
    item: IUpcommingSession;
  };
  Categories: undefined;
  Register: undefined;
  Login: {
    teacherId?: number;
    selectedTeacher?: ITeachersProfile;
    isTickFlag?: number | null;
  };
  ForgetPassword: {
    email?: string;
    isFromRegister?: boolean;
    password?: string;
    Registerotp?: number;
  };
  ResetPassword: {
    email: string;
  };
  bottomTabs: NavigatorScreenParams<BottomStackParamList>;
  Video: {
    information: IUpcommingSession;
  };
  BookTeacher: {
    subjectname?: string;
  };
  PaymentRecords: undefined;
  BookPayment: {
    priceAccordingToGrade?: IGrade;
    item: ITeachersProfile;
    selectedSlotDate: string;
  };
  SideMenu: undefined;
  CompleteProfile: {
    isFromLogin: boolean;
  };
  Splash: undefined;
  Payment: {
    priceAccordingToGrade?: IGrade;
    item?: ITeachersProfile;
    selectedSlotDate?: string;
    blockSidePayment?: null | {
      productName: string;
      productPrice: string;
      successUrl: string;
      cancelUrl: string;
    };
  };
  WhiteBoard: undefined;
  BookTeacherProfile: {
    priceAccordingToGrade?: IGrade;
    teacherId: number;
    selectedTeacher: ITeachersProfile;
    isTickFlag: number | null;
    isFromLogin: boolean;
  };
  Notification: undefined;
  Chat: {
    user: IMessage;
  };
  BlockBooking: {
    isFromHome?: boolean;
  };
  BlockBookingPayment: {
    noofclasses: string;
    price: string;
  };
  WebView: {uri: string};
  BlockPayment: {
    price: string;
  };
  Recordings: undefined;
  Review: undefined;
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