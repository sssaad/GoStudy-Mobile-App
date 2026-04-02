import {useEffect, useState} from 'react';
import {useUserContext} from '../../context/Context';
import {
  GoogleSignin,
  SignInResponse,
  isErrorWithCode,
  statusCodes,
} from '@react-native-google-signin/google-signin';

import {timeoutDelay, webClientId} from '../../constants/Config';
import {
  addUserService,
  registerOtpService,
  userLoginService,
} from '../../services/AuthenticatonServices';
import Register from '../../components/authentication/Register';
import {handleGoogleLogin, mmkv, showToast} from '../../utils/CommonFunctions';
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
import {userProfileService} from '../../services/DashBoardServices';
import React from 'react';

GoogleSignin.configure({
  webClientId: webClientId,
  offlineAccess: true,
  // forceCodeForRefreshToken: true,
});
let otp = -1;

const RegisterScreen = ({navigation}: MainStackScreenProps<'Register'>) => {
  const {isInternetConnected, roles, updateUserInfo, updateUserProfile} =
    useUserContext();

  const [loading, setLoading] = useState<boolean>(false);
  const [selectedRole, setSelectedrole] = useState<null | IRole>(null);
  const [isSHow, setIsShow] = useState(false);
  const [isShowPopUp, setIsShowPopUp] = useState(false);
  const [isShowEmailSendPopup, setIsShowEmailSendPopup] = useState(false);
  const [isShowPassword, setIsShowPassword] = useState(true);
  const [isShowConfrimPassword, setIsShowConfirmPassword] = useState(true);
  const [hasNoEmail, setHasNoEmail] = useState(false);

  const [userInfo, setUserInfo] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
    parentemail: '',
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
    parentemail: '',
  });

  const isStudent =
    selectedRole?.rolename?.toLowerCase().includes('student') || false;

  useEffect(() => {
    const filterResult = roles.find(item => item.rolename.includes('teacher'));
    setSelectedrole(filterResult ?? null);
  }, []);

  const onChange = (key: string, value: string) => {
    setUserInfo(prev => ({...prev, [key]: value}));
    setErrors(prev => ({...prev, [key]: ''}));
  };

  const onToggleHasNoEmail = () => {
    if (!isStudent) {
      return;
    }
    setHasNoEmail(prev => !prev);
    setErrors(prev => ({...prev, email: ''}));
  };

  const handleValidateFields = () => {
    const newErrors: any = {};
    const {
      name,
      email,
      password,
      confirmPassword,
      phoneNumber,
      parentemail,
    } = userInfo;

    if (!name.trim()) {
      newErrors.name = AppMessages.nameRequired;
    } else if (!alphabetsOnlyRegex.test(name)) {
      newErrors.name = AppMessages.invalidName;
    }

    if (!email.trim()) {
      newErrors.email = isStudent && hasNoEmail
        ? 'Username is required'
        : AppMessages.emailRequired;
    } else if (!(isStudent && hasNoEmail) && !emailRegexSecond.test(email)) {
      newErrors.email = AppMessages.invalidEmail;
    }

    if (isStudent) {
      if (!parentemail.trim()) {
        newErrors.parentemail = 'Parent email is required';
      } else if (!emailRegexSecond.test(parentemail)) {
        newErrors.parentemail = AppMessages.invalidEmail;
      }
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

    console.log('phonr nuu ', phoneNumber.length);

    if (!phoneNumber.trim()) {
      newErrors.phoneNumber = AppMessages.phoneNumRequired;
    }
    // else if (!phoneNumberRegex.test(phoneNumber)) {
    //   newErrors.phoneNumber = AppMessages.invalidNumber;
    // }
    else if (phoneNumber.length < 9) {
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
        parentemail: userInfo.parentemail,
        // city: 'rwp',
      };

      const response = await addUserService(data);

      if (response.statusCode === 200) {
        getOtp(response.data.id);
      } else {
        if (response.message.includes('Duplicate entry')) {
          setLoading(false);
          showToast(AppMessages.emailExist);
        } else {
          setLoading(false);
          showToast(AppMessages.unableRegister);
        }
      }
    } catch (error) {
      setLoading(false);
      showToast(AppMessages.unableRegister);
      console.log('Erorr arises on adding user');
    }
  };

  const getOtp = async (userId: number) => {
    try {
      const response = await registerOtpService({userId: userId});
      console.log('otp resposn e:::::::', response);

      if (response.statusCode === 200) {
        otp = response.data.otp;
        setIsShowEmailSendPopup(true);
      } else {
        showToast(AppMessages.wentWrong);
      }
    } catch (error) {
      showToast(AppMessages.wentWrong);
      console.log('Erorr arises on getting otp ::::::', error);
    } finally {
      setLoading(false);
    }
  };

  // const handleLogin = async () => {
  //   try {
  //     let data = {
  //       userid: userInfo.email,
  //       password: userInfo.password,
  //     };
  //     const response = await userLoginService(data);
  //     // console.log('Rep of login ::', response);
  //     if (response.statusCode === 200) {
  //       mmkv.set('creds', JSON.stringify(data));
  //       updateUserInfo(response.data.userdata[0]);
  //       getUserProfile(Number(response.data.userdata[0].id));
  //     } else {
  //       if (response.message.includes('Invalid Login')) {
  //         showToast(AppMessages.invalidCreds);
  //       } else {
  //         showToast(AppMessages.unableLogin);
  //       }
  //       setLoading(false);
  //     }
  //   } catch (error) {
  //     showToast(AppMessages.unableLogin);
  //     setLoading(false);
  //     console.log('Error arises on login ', error);
  //   }
  // };

  // const getUserProfile = async (id: number) => {
  //   try {
  //     let data = {
  //       teacherid: id,
  //     };
  //     const response = await userProfileService(data);
  //     // console.log('Response of user  profile ', response);
  //     if (response.statusCode == 200) {
  //       if (response.data.profile.length > 0) {
  //         updateUserProfile(response.data);
  //         navigation.pop();
  //         setTimeout(() => {
  //           navigation.replace('bottomTabs', {screen: 'Dashboard'});
  //         }, timeoutDelay);
  //       } else {
  //         setTimeout(() => {
  //           setIsShowPopUp(true);
  //         }, timeoutDelay);
  //       }
  //     } else {
  //       showToast(AppMessages.unableLogin);
  //     }
  //   } catch (error) {
  //     showToast(AppMessages.unableLogin);
  //     console.log('Erorr arises on getting teacher profile');
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const onSelectRole = (role: IRole) => {
    setSelectedrole(role);
    setIsShow(false);

    const isSelectedStudent =
      role?.rolename?.toLowerCase().includes('student') || false;

    if (!isSelectedStudent) {
      setHasNoEmail(false);
    }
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
        showToast(AppMessages.wentWrong);
      }
      console.warn('Google sign-in error', error);
    }
  };

  const onPressLogin = () => {
    navigation.replace('Login', {});
  };

  const onPressSelectRole = () => {
    setIsShow(true);
  };

  const onHidePopUp = () => {
    setIsShowPopUp(false);
    navigation.replace('Login', {});
  };

  const onPressGotoProfile = () => {
    navigation.replace('CompleteProfile', {
      isFromLogin: true,
    });
  };

  const onPressTogglePassword = () => {
    setIsShowPassword(!isShowPassword);
  };

  const onPressToggleConfirmPassword = () => {
    setIsShowConfirmPassword(!isShowConfrimPassword);
  };

  const onHidePopUpSendEmail = () => {
    setIsShowEmailSendPopup(false);
  };

  const onPressSendEMail = () => {
    setIsShowEmailSendPopup(false);

    navigation.navigate('ForgetPassword', {
      isFromRegister: true,
      password: userInfo.password,
      email: isStudent && hasNoEmail ? userInfo.parentemail : userInfo.email,
      Registerotp: otp,
    });
  };

  return (
    <Register
      loading={loading}
      roles={roles}
      isShowPopUp={isShowPopUp}
      isShowEmailSendPopup={isShowEmailSendPopup}
      isSHow={isSHow}
      isShowPassword={isShowPassword}
      isShowConfrimPassword={isShowConfrimPassword}
      selectedRole={selectedRole}
      userInfo={userInfo}
      errors={errors}
      hasNoEmail={hasNoEmail}
      onToggleHasNoEmail={onToggleHasNoEmail}
      onChange={onChange}
      onSelectRole={onSelectRole}
      onPressRegister={onPressRegister}
      onpressGoogle={onpressGoogle}
      onPressLogin={onPressLogin}
      onPressSelectRole={onPressSelectRole}
      onHidePopUp={onHidePopUp}
      onPressGotoProfile={onPressGotoProfile}
      onPressTogglePassword={onPressTogglePassword}
      onPressToggleConfirmPassword={onPressToggleConfirmPassword}
      onHidePopUpSendEmail={onHidePopUpSendEmail}
      onPressSendEMail={onPressSendEMail}
    />
  );
};

export default RegisterScreen;