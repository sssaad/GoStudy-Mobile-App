import {useEffect, useState} from 'react';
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
import Authentication from '../../components/authentication/Authentication';
import {webClientId} from '../../constants/Config';
import {
  addUserService,
  getRoleService,
  getTokenService,
  userLoginService,
} from '../../services/LoginServices';
GoogleSignin.configure({
  webClientId: webClientId,
  // offlineAccess: true,
  // forceCodeForRefreshToken: true,
});

const AuthenticationScreen = () => {
  const {isInternetConnected} = useUserContext();
  const [loading, setIsLoading] = useState<boolean>(false);

  //state to show the error message in inputs field i.e if email entered is wrong
  const [showMessage, setShowMessage] = useState<boolean>(false);

  //state that have error message text
  const [errorMessage, setErrorMessage] = useState<string>('');
  useEffect(() => {
    console.log('I am called');
    login();
  }, []);

  const onGoogleButtonPress = async () => {
    try {
      setErrorMessage('');
      setIsLoading(true);

      // Ensure play services are available
      await GoogleSignin.hasPlayServices({showPlayServicesUpdateDialog: true});

      // Sign in and get user info
      const userInfo = await GoogleSignin.signIn();
      console.log('User signed in', userInfo);
      const idToken = userInfo.data?.idToken;
      if (!idToken) {
        throw new Error('No ID token found');
      }

      const googleCredential = GoogleAuthProvider.credential(idToken);
      await signInWithCredential(getAuth(), googleCredential);
      console.log('Firebase sign-in successful');
      //      user
      // :
      // email
      // :
      // "kamran11106@gmail.com"
      // familyName
      // :
      // "Qamar"
      // givenName
      // :
      // "Kamran"
      // id
      // :
      // "116856596738742651968"
      // name
      // :
      // "Kamran Qamar"
      // photo
      // :
      // "https://lh3.googleusercontent.com/a/ACg8ocLDtfGefwSaVpptc1fO8W8Lj0r2tur-mM9amSRnab-bykPjoA=s96-c"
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

  const login = async () => {
    try {
      console.log('i am called');
      let data = {
        token:
          '879d4450e46582c78696404466948f3df1388242c7ff2e8992bbf85e432cc290',
      };

      let response = await getRoleService(data.token);
      console.log('response------>', response);
    } catch (error) {
      console.log('error');
    }
  };
  const showErrorMessage = (message: string) => {
    setErrorMessage(message);
  };

  return <Authentication />;
};
export default AuthenticationScreen;
