import {NativeStackScreenProps} from '@react-navigation/native-stack';

export type RootStackParamList = {
  Walkthrough: undefined;
  Register: undefined;
  Login: undefined;
  ForgetPassword: undefined;
  ResetPassword: {
    email: string;
  };
};

export type MainStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;
