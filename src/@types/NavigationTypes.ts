import {NativeStackScreenProps} from '@react-navigation/native-stack';

export type RootStackParamList = {
  Authentication: undefined;
};

export type MainStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;
