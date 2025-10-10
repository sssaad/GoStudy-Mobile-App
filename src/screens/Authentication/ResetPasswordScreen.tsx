import ResetPassword from '../../components/authentication/ResetPassword';
import {useEffect, useState} from 'react';
import {useUserContext} from '../../context/Context';
import {IRole} from '../../@types/ApiInterfaces/IAuthentication';
import {AppMessages} from '../../constants/AppMessages';
import {handleGoogleLogin, showToast} from '../../utils/CommonFunctions';
import {
  SignInResponse,
  isErrorWithCode,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import {simplePasswordRegex} from '../../constants/Regex';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import {resetPasswordService} from '../../services/AuthenticatonServices';
import React from 'react';
import {timeoutDelay} from '../../constants/Config';

const ResetPasswordScreen = ({
  navigation,
  route,
}: MainStackScreenProps<'ResetPassword'>) => {
  const {isInternetConnected, roles} = useUserContext();
  const {email} = route.params;
  const [loading, setLoading] = useState<boolean>(false);
  const [userInfo, setUserInfo] = useState({
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({
    password: '',
    confirmPassword: '',
  });
  const [isResetSuccess, setIsresetSuccess] = useState(false);

  const onChange = (key: string, value: string) => {
    setUserInfo(prev => ({...prev, [key]: value}));
    setErrors(prev => ({...prev, [key]: ''}));
  };

  const handleValidateFields = () => {
    const newErrors: any = {};
    if (!userInfo.password.trim()) {
      newErrors.password = AppMessages.passwordRequired;
    } else if (!simplePasswordRegex.test(userInfo.password.trim())) {
      newErrors.password = AppMessages.weakPassword;
    }
    if (!userInfo.confirmPassword.trim())
      newErrors.confirmPassword = AppMessages.confirmPassRequired;
    if (userInfo.password !== userInfo.confirmPassword) {
      newErrors.confirmPassword = AppMessages.passwordNotMatch;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const onPressReset = () => {
    try {
      if (!isInternetConnected) {
        showToast(AppMessages.internet);
        return;
      }

      if (handleValidateFields()) {
        setLoading(true);
        handleChangePasswords();
      }
    } catch (error) {}
  };
  const handleChangePasswords = async () => {
    try {
      let data = {
        email: email,
        newpassword: userInfo.password,
      };
      const response = await resetPasswordService(data);
      console.log('Rep of reset password ::', response);
      if (response.statusCode === 200) {
        setIsresetSuccess(true);
      } else {
        showToast(AppMessages.failedReset);
      }
    } catch (error) {
      showToast(AppMessages.failedReset);
      console.log('Error arises on login ', error);
    } finally {
      setLoading(false);
    }
  };

  const onPressLogin = () => {
    navigation.pop();
    navigation.pop();
    setTimeout(() => {
      navigation.navigate('Login', {});
    }, timeoutDelay);
  };

  return (
    <ResetPassword
      loading={loading}
      roles={roles}
      userInfo={userInfo}
      errors={errors}
      isResetSuccess={isResetSuccess}
      onChange={onChange}
      onPressReset={onPressReset}
      onPressLogin={onPressLogin}
    />
  );
};
export default ResetPasswordScreen;
