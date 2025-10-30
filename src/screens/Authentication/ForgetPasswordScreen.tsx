import {useCallback, useEffect, useRef, useState} from 'react';
import ForgetPassword from '../../components/authentication/ForgetPassword';
import {useUserContext} from '../../context/Context';
import {mmkv, showToast} from '../../utils/CommonFunctions';
import {AppMessages} from '../../constants/AppMessages';
import {emailRegex} from '../../constants/Regex';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import {
  checkEmailService,
  userLoginService,
} from '../../services/AuthenticatonServices';
import {otpTimer} from '../../constants/AppConstants';
import {TextInput} from 'react-native';
import React from 'react';
import {userProfileService} from '../../services/DashBoardServices';
import {timeoutDelay} from '../../constants/Config';
import {BackHandler} from 'react-native';

const ForgetPasswordScreen = ({
  navigation,
  route,
}: MainStackScreenProps<'ForgetPassword'>) => {
  const {isInternetConnected, roles, updateUserInfo, updateUserProfile} =
    useUserContext();

  const {isFromRegister, password, Registerotp, email} = route.params || {};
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
  const [isShowPopUp, setIsShowPopUp] = useState(false);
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
    if (isFromRegister) {
      setIsOtpScreen(true);
    }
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
      if (isFromRegister) {
        if (otp.join('') === String(Registerotp)) {
          setLoading(true);
          handleLogin();
        } else {
          showToast(AppMessages.invalidOtp);
        }
      } else {
        if (otp.join('') === otpFromResp) {
          navigation.replace('ResetPassword', {
            email: userInfo.email,
          });
        } else {
          showToast(AppMessages.invalidOtp);
        }
      }
    } catch (error) {}
  };

  const handleLogin = async () => {
    try {
      let data = {
        userid: email!,
        password: password!,
      };
      const response = await userLoginService(data);
      // console.log('Rep of login ::', response);
      if (response.statusCode === 200) {
        mmkv.set('creds', JSON.stringify(data));
        updateUserInfo(response.data.userdata[0]);
        getUserProfile(Number(response.data.userdata[0].id));
      } else {
        if (response.message.includes('Invalid Login')) {
          showToast(AppMessages.wentWrong);
        } else {
          showToast(AppMessages.wentWrong);
        }
        setLoading(false);
      }
    } catch (error) {
      showToast(AppMessages.wentWrong);
      setLoading(false);
      console.log('Error arises on login ', error);
    }
  };

  const getUserProfile = async (id: number) => {
    try {
      let data = {
        teacherid: id,
      };
      const response = await userProfileService(data);
      // console.log('Response of user  profile ', response);
      if (response.statusCode == 200) {
        if (response.data.profile.length > 0) {
          updateUserProfile(response.data);
          navigation.pop();
          setTimeout(() => {
            navigation.replace('bottomTabs', {screen: 'Dashboard'});
          }, timeoutDelay);
        } else {
          setTimeout(() => {
            setIsShowPopUp(true);
          }, timeoutDelay);
        }
      } else {
        showToast(AppMessages.wentWrong);
      }
    } catch (error) {
      showToast(AppMessages.wentWrong);
      console.log('Erorr arises on getting teacher profile');
    } finally {
      setLoading(false);
    }
  };

  const onHidePopUp = () => {
    setIsShowPopUp(false);
    BackHandler.exitApp();
    // navigation.replace('Login');
  };
  const onPressGotoProfile = () => {
    navigation.replace('CompleteProfile', {
      isFromLogin: true,
    });
  };

  return (
    <ForgetPassword
      loading={loading}
      timer={timer}
      onChangeOtp={onChangeOtp}
      otp={otp}
      otpRefs={otpRefs}
      isFromRegister={isFromRegister}
      isotpScreen={isotpScreen}
      isShowPopUp={isShowPopUp}
      handleBackspace={handleBackspace}
      userInfo={userInfo}
      errors={errors}
      onChange={onChange}
      onPressRecovery={onPressRecovery}
      onPressVerify={onPressVerify}
      onHidePopUp={onHidePopUp}
      onPressGotoProfile={onPressGotoProfile}
    />
  );
};
export default ForgetPasswordScreen;
