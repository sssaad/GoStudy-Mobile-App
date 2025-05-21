import {useState} from 'react';
import ForgetPassword from '../../components/authentication/ForgetPassword';
import {useUserContext} from '../../context/Context';
import {showToast} from '../../utils/CommonFunctions';
import {AppMessages} from '../../constants/AppMessages';
import {emailRegex} from '../../constants/Regex';
import {MainStackScreenProps} from '../../@types/NavigationTypes';

const ForgetPasswordScreen = ({
  navigation,
}: MainStackScreenProps<'ForgetPassword'>) => {
  const {isInternetConnected} = useUserContext();
  const [loading, setLoading] = useState<boolean>(false);
  const [userInfo, setUserInfo] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({
    email: '',
    password: '',
  });
  const onChange = (key: string, value: string) => {
    setUserInfo(prev => ({...prev, [key]: value}));
    setErrors(prev => ({...prev, [key]: ''}));
  };
  const onPressRecovery = () => {
    try {
      if (!isInternetConnected) {
        showToast(AppMessages.internet);
        return;
      }
      const newErrors: any = {};
      if (!userInfo.email.trim()) {
        newErrors.email = AppMessages.emailRequired;
      } else if (!emailRegex.test(userInfo.email.trim())) {
        newErrors.email = AppMessages.invalidEmail;
      }
      setErrors(newErrors);
      if (Object.keys(newErrors).length === 0) {
        handleRecovery();
      }
    } catch (error) {}
  };
  const handleRecovery = () => {
    try {
      setLoading(true);
      navigation.navigate('ResetPassword', {
        email: userInfo.email,
      });
    } catch (error) {
      console.log('Error arises on recovery pass ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ForgetPassword
      loading={loading}
      userInfo={userInfo}
      errors={errors}
      onChange={onChange}
      onPressRecovery={onPressRecovery}
    />
  );
};
export default ForgetPasswordScreen;
