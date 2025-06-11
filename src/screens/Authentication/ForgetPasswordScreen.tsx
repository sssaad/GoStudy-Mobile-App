import {useCallback, useEffect, useRef, useState} from 'react';
import ForgetPassword from '../../components/authentication/ForgetPassword';
import {useUserContext} from '../../context/Context';
import {showToast} from '../../utils/CommonFunctions';
import {AppMessages} from '../../constants/AppMessages';
import {emailRegex} from '../../constants/Regex';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import {checkEmailService} from '../../services/AuthenticatonServices';
import {otpTimer} from '../../constants/AppConstants';
import {TextInput} from 'react-native';

const ForgetPasswordScreen = ({
  navigation,
}: MainStackScreenProps<'ForgetPassword'>) => {
  const {isInternetConnected} = useUserContext();
  let otp1 = useRef<TextInput>(null);
  const otp2 = useRef<TextInput>(null);
  const otp3 = useRef<TextInput>(null);
  const otp4 = useRef<TextInput>(null);
  const otp5 = useRef<TextInput>(null);
  const otp6 = useRef<TextInput>(null);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState<boolean>(false);
  const [timer, setTimer] = useState(otpTimer);
  const [isotpScreen, setIsOtpScreen] = useState(false);
  const [userInfo, setUserInfo] = useState({
    email: '',
  });
  const [errors, setErrors] = useState({
    email: '',
  });

  const otpRefs: React.RefObject<TextInput | null>[] = [
    otp1,
    otp2,
    otp3,
    otp4,
    otp5,
    otp6,
  ];
  const [otpFromResp, setOtpFromResp] = useState('');
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (timer > 0 && isotpScreen) {
      interval = setInterval(() => {
        setTimer(prevCountdown => prevCountdown - 1);
      }, 1000);
    } else if (timer === 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timer, isotpScreen]);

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
        handleCheckEmail();
      }
    } catch (error) {}
  };

  const handleCheckEmail = async () => {
    try {
      setLoading(true);
      const response = await checkEmailService(userInfo);
      console.log('Resp of verifying email :::', response);
      if (response.statusCode === 200) {
        setOtpFromResp(response.data?.otp as string);
        setIsOtpScreen(true);
      } else if (response.statusCode === 404) {
        console.log('invalid email ');
        showToast(AppMessages.invalidEmail);
      } else {
        showToast(AppMessages.wentWrong);
      }
    } catch (error) {
      console.log('Erorr arises on confirming email ');
      showToast(AppMessages.wentWrong);
    } finally {
      setLoading(false);
    }
  };

  const onChangeOtp = useCallback(
    (value: string, index: number) => {
      const cleanValue = value.replace(/[^0-9]/g, '');
      const updatedOtp = [...otp];

      if (cleanValue.length === 6 && index === 0) {
        const digits = cleanValue.split('').slice(0, 6);
        setOtp(digits);
        otp6.current?.focus();
        return;
      }

      updatedOtp[index] = cleanValue.charAt(0) || '';
      setOtp(updatedOtp);

      if (cleanValue && index < 5) {
        otpRefs[index + 1].current?.focus();
      }
    },
    [otp],
  );
  const handleBackspace = (index: number) => {
    if (index > 0 && otp[index] === '') {
      const updatedOtp = [...otp];
      updatedOtp[index - 1] = '';
      setOtp(updatedOtp);
      otpRefs[index - 1].current?.focus();
    }
  };
  const onPressVerify = () => {
    try {
      if (otp.join('') === otpFromResp) {
        navigation.replace('ResetPassword', {
          email: userInfo.email,
        });
      } else {
        showToast(AppMessages.invalidOtp);
      }
    } catch (error) {}
  };

  return (
    <ForgetPassword
      loading={loading}
      timer={timer}
      onChangeOtp={onChangeOtp}
      otp={otp}
      otpRefs={otpRefs}
      isotpScreen={isotpScreen}
      handleBackspace={handleBackspace}
      userInfo={userInfo}
      errors={errors}
      onChange={onChange}
      onPressRecovery={onPressRecovery}
      onPressVerify={onPressVerify}
    />
  );
};
export default ForgetPasswordScreen;
