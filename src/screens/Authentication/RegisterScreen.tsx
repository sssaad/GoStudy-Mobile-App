import {useEffect, useState} from 'react';
import {useUserContext} from '../../context/Context';
import {
  GoogleSignin,
  SignInResponse,
  isErrorWithCode,
  statusCodes,
} from '@react-native-google-signin/google-signin';

import {webClientId} from '../../constants/Config';
import {addUserService} from '../../services/AuthenticatonServices';
import Register from '../../components/authentication/Register';
import {handleGoogleLogin, showToast} from '../../utils/CommonFunctions';
import {AppMessages} from '../../constants/AppMessages';
import {IRole} from '../../@types/ApiInterfaces/IAuthentication';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import {
  alphabetsOnlyRegex,
  emailRegexSecond,
  phoneNumberRegex,
  simplePasswordRegex,
} from '../../constants/Regex';
import {CommonActions} from '@react-navigation/native';

GoogleSignin.configure({
  webClientId: webClientId,
  offlineAccess: true,
  // forceCodeForRefreshToken: true,
});

const RegisterScreen = ({navigation}: MainStackScreenProps<'Register'>) => {
  const {isInternetConnected, roles} = useUserContext();
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedRole, setSelectedrole] = useState<null | IRole>(null);
  const [isSHow, setIsShow] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
  });
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
  });

  useEffect(() => {
    const filterResult = roles.find(item => item.rolename.includes('teacher'));
    setSelectedrole(filterResult ?? null);
  }, []);

  const onChange = (key: string, value: string) => {
    setUserInfo(prev => ({...prev, [key]: value}));
    setErrors(prev => ({...prev, [key]: ''}));
  };
  const handleValidateFields = () => {
    const newErrors: any = {};
    const {name, email, password, confirmPassword, phoneNumber} = userInfo;

    if (!name.trim()) {
      newErrors.name = AppMessages.nameRequired;
    } else if (!alphabetsOnlyRegex.test(name)) {
      newErrors.name = AppMessages.invalidName;
    }

    if (!email.trim()) {
      newErrors.email = AppMessages.emailRequired;
    } else if (!emailRegexSecond.test(email)) {
      newErrors.email = AppMessages.invalidEmail;
    }

    if (!password.trim()) {
      newErrors.password = AppMessages.passwordRequired;
    } else if (!simplePasswordRegex.test(password)) {
      newErrors.password = AppMessages.weakPassword;
    }

    if (!confirmPassword.trim()) {
      newErrors.confirmPassword = AppMessages.confirmPassRequired;
    } else if (!simplePasswordRegex.test(confirmPassword)) {
      newErrors.confirmPassword = AppMessages.weakPassword;
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = AppMessages.passwordNotMatch;
    }
    if (!phoneNumber.trim()) {
      newErrors.phoneNumber = AppMessages.phoneNumRequired;
    } else if (!phoneNumberRegex.test(phoneNumber)) {
      newErrors.phoneNumber = AppMessages.invalidNumber;
    } else if (phoneNumber.length !== 11) {
      newErrors.phoneNumber = AppMessages.numberLength;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onPressRegister = () => {
    if (!isInternetConnected) {
      showToast(AppMessages.internet);
      return;
    }
    if (!selectedRole) {
      showToast(AppMessages.selectRole);
      return;
    }
    if (handleValidateFields()) {
      setLoading(true);
      handleAddUser();
    }
  };
  const handleAddUser = async () => {
    try {
      const data = {
        fullname: userInfo.name,
        // userid: 'test',
        email: userInfo.email,
        password: userInfo.password,
        firstname: userInfo.name,
        lastname: userInfo.name,
        // country: 'pak',
        roleid: selectedRole?.roleid!,
        // city: 'rwp',
      };
      const response = await addUserService(data);
      if (response.statusCode === 200) {
        // navigation to dashboard
        // navigation.navigate('bottomTabs', {screen: 'Dashboard'});
        // navigation.replace('Login');
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [{name: 'Login'}],
          }),
        );
      } else {
        if (response.message.includes('Duplicate entry')) {
          showToast(AppMessages.emailExist);
        } else {
          showToast(AppMessages.unableRegister);
        }
      }
    } catch (error) {
      showToast(AppMessages.unableRegister);
      console.log('Erorr arises on adding user');
    } finally {
      setLoading(false);
    }
  };
  const onSelectRole = (role: IRole) => {
    setSelectedrole(role);
    setIsShow(false);
  };

  const onpressGoogle = async () => {
    try {
      const result: SignInResponse = await handleGoogleLogin();
      console.log('reult', result);
      navigation.navigate('bottomTabs', {screen: 'Dashboard'});
    } catch (error: any) {
      if (
        !(
          isErrorWithCode(error) && error.code === statusCodes.SIGN_IN_CANCELLED
        )
      ) {
        showToast(AppMessages.loginWentWrong);
      } else {
        // something went wrong
        showToast(AppMessages.wentWrong);
      }
      console.warn('Google sign-in error', error);
    }
  };
  const onPressLogin = () => {
    navigation.replace('Login');
  };

  const onPressSelectRole = () => {
    setIsShow(true);
  };
  return (
    <Register
      loading={loading}
      roles={roles}
      isSHow={isSHow}
      selectedRole={selectedRole}
      userInfo={userInfo}
      errors={errors}
      onChange={onChange}
      onSelectRole={onSelectRole}
      onPressRegister={onPressRegister}
      onpressGoogle={onpressGoogle}
      onPressLogin={onPressLogin}
      onPressSelectRole={onPressSelectRole}
    />
  );
};
export default RegisterScreen;
