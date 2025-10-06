import {MMKV} from 'react-native-mmkv';
import Toast from 'react-native-simple-toast';
import {Dimensions, PixelRatio, Platform} from 'react-native';
import {initialWindowMetrics} from 'react-native-safe-area-context';
import moment from 'moment';
import {AppColors} from '../constants/AppColors';
import {AxiosError} from 'axios';
import {
  GoogleSignin,
  SignInResponse,
} from '@react-native-google-signin/google-signin';
import {
  GoogleAuthProvider,
  getAuth,
  signInWithCredential,
} from '@react-native-firebase/auth';

const figmaScreenWidth = 440;
const figmaScreenHeight = 932;

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');
const bottomInset = initialWindowMetrics?.insets?.bottom ?? 0;
const scale = SCREEN_WIDTH / figmaScreenWidth;
const scaleVertical = (SCREEN_HEIGHT - bottomInset) / figmaScreenHeight;

export const mmkv = new MMKV();

export const showToast = (message: string) => {
  Toast.show(message, Toast.LONG);
};

export const normalizeWidth = (size: number) => {
  const newSize = size * scale;
  if (Platform.OS === 'ios') {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  } else {
    return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 1;
  }
};

export const normalizeFont = (size: number, factor = 0.5) => {
  return size + (normalizeWidth(size) - size) * factor;
};

export const normalizeHeight = (size: number) => {
  const newSize = size * scaleVertical;
  if (Platform.OS === 'ios') {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  } else {
    return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 1;
  }
};

export const imageAspectHeight = (width: number, height: number) => {
  const ratio = width / height;
  return normalizeWidth(width) / ratio;
};

export const shadowProperties = (
  elevation?: number,
  shadowColor?: string,
  shadowOpacity?: number,
  shadowRadius?: number,
  shadowOffsetHeight?: number,
  shadowOffsetWidth?: number,
) => {
  const shadowProperties = {
    elevation: elevation ? elevation : 3,
    // shadowRadius: shadowRadius ? shadowRadius : 10,
    // shadowOpacity: shadowOpacity ? shadowOpacity : 0.5,
    shadowColor: shadowColor ? shadowColor : AppColors.shadowColor,
    // shadowOffset: {
    //   width: shadowOffsetWidth ? shadowOffsetWidth :0,
    //   height: shadowOffsetHeight ? shadowOffsetHeight : 5
    // },
  };
  return shadowProperties;
};
export const getErrorData = (e: unknown) => {
  try {
    if (e instanceof AxiosError && e?.response?.data?.result) {
      console.log(e?.response?.data?.result?.toLowerCase());
      return e?.response?.data?.result?.toLowerCase();
    }
  } catch (e) {}
};

export const compareValues = (obj1: any, obj2: any) => {
  return Object.keys(obj1).some(key => obj1[key] !== obj2[key]);
};

export const getRelativeDate = (timestamp: string, title: string): string => {
  const daysDifference = moment(timestamp).diff(moment(title), 'days');
  if (daysDifference === 0) return 'Today';
  if (daysDifference === 1) return 'Yesterday';
  return `${daysDifference} days ago`;
};

export const handleGoogleLogin = async () => {
  try {
    await GoogleSignin.hasPlayServices({showPlayServicesUpdateDialog: true});

    const userInfo: SignInResponse = await GoogleSignin.signIn();
    // console.log('User signed in', userInfo);
    const idToken = userInfo.data?.idToken;
    if (!idToken) {
      throw new Error('No ID token found');
    }

    const googleCredential = GoogleAuthProvider.credential(idToken);
    await signInWithCredential(getAuth(), googleCredential);
    return userInfo;
  } catch (error: any) {
    console.log('error :::', error);
    throw error;
  }
};

export const extractYouTubeId = (url: string): string | null => {
  const match = url.match(/(?:youtube\.com\/.*[?&]v=|youtu\.be\/)([^&\n?#]+)/);
  return match ? match[1] : null;
};

export const capitalizeWords = (str: string) => {
  return str.replace(/\b\w/g, char => char.toUpperCase());
};
