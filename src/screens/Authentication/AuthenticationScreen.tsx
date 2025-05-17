import {useState} from 'react';
import {useUserContext} from '../../context/Context';
import {
  GoogleSignin,
  SignInResponse,
  isErrorWithCode,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import {
  GoogleAuthProvider,
  getAuth,
  signInWithCredential,
} from '@react-native-firebase/auth';
import {AppMessages} from '../../constants/AppMessages';
import {showToast} from '../../utils/CommonFunctions';

const AuthenticationScreen = () => {
  const {isInternetConnected} = useUserContext();
  const [loading, setIsLoading] = useState<boolean>(false);

  //state to show the error message in inputs field i.e if email entered is wrong
  const [showMessage, setShowMessage] = useState<boolean>(false);

  //state that have error message text
  const [errorMessage, setErrorMessage] = useState<string>('');

  const onGoogleButtonPress = async () => {
    try {
      if (!isInternetConnected) {
        showToast(AppMessages.internet);
        setIsLoading(false);
        return;
      }

      setErrorMessage('');
      setIsLoading(true);

      // Check for Google Play Services
      await GoogleSignin.hasPlayServices({showPlayServicesUpdateDialog: true});

      // Sign in and get user info (not the token)
      await GoogleSignin.signIn();

      // Get the ID token separately
      const userInfo = await GoogleSignin.signIn();
      //   const { idToken } = await GoogleSignin.getTokens();
      const idToken = userInfo.data?.idToken;

      if (!idToken) {
        throw new Error('No ID token found');
      }

      // Create credential and sign in to Firebase
      const googleCredential = GoogleAuthProvider.credential(idToken);
      await signInWithCredential(getAuth(), googleCredential);
    } catch (error: any) {
      if (
        !(
          isErrorWithCode(error) && error.code === statusCodes.SIGN_IN_CANCELLED
        )
      ) {
        showErrorMessage(AppMessages.loginWentWrong);
      }

      console.warn('Google sign-in error', error);
    } finally {
      setIsLoading(false);
    }
  };

  const showErrorMessage = (message: string) => {
    setErrorMessage(message);
  };

  return <></>;
};
export default AuthenticationScreen;
