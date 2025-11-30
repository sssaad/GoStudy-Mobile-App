import {useEffect, useState} from 'react';
import Login from '../../components/authentication/Login';
import {useUserContext} from '../../context/Context';
import {IRole} from '../../@types/ApiInterfaces/IAuthentication';
import {AppMessages} from '../../constants/AppMessages';
import {handleGoogleLogin, mmkv, showToast} from '../../utils/CommonFunctions';
import {
  SignInResponse,
  isErrorWithCode,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import {emailRegex, simplePasswordRegex} from '../../constants/Regex';
import {userLoginService} from '../../services/AuthenticatonServices';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import {userProfileService} from '../../services/DashBoardServices';
import React from 'react';
import {timeoutDelay} from '../../constants/Config';

const LoginScreen = ({navigation, route}: MainStackScreenProps<'Login'>) => {
  const {teacherId, selectedTeacher, isTickFlag} = route?.params ?? {};
  const {isInternetConnected, roles, updateUserInfo, updateUserProfile} =
    useUserContext();
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedRole, setSelectedrole] = useState<null | IRole>(null);
  const [isSHow, setIsShow] = useState(false);
  const [isShowPassword, setIsShowPassword] = useState(true);

  const [userInfo, setUserInfo] = useState({
    email: 'alpha101@gmail.com',
    password: 'Ab1234@',
  });

  // const [userInfo, setUserInfo] = useState({
  //   email: 'aakashrokas17@gmail.com',
  //   password: 'Bismahaps@17',
  // });
  // const [userInfo, setUserInfo] = useState({
  //   email: 'aakashde@gmail.com',
  //   password: 'aakashde123',
  // });
  // const [userInfo, setUserInfo] = useState({
  //   email: '',
  //   password: '',
  // });
  // const [userInfo, setUserInfo] = useState({
  //   email: 'saad.malik70@gmail.com',
  //   password: '0Lyl1234',
  // });
  const [errors, setErrors] = useState({
    email: '',
    password: '',
  });
  const [isShowPopUp, setIsShowPopUp] = useState(false);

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
    if (!userInfo.email.trim()) {
      newErrors.email = AppMessages.emailRequired;
    } else if (!emailRegex.test(userInfo.email.trim())) {
      newErrors.email = AppMessages.invalidEmail;
    }

    // Password validation
    if (!userInfo.password.trim()) {
      newErrors.password = AppMessages.passwordRequired;
    } else if (!simplePasswordRegex.test(userInfo.password.trim())) {
      newErrors.password = AppMessages.weakPassword;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const onPressLogin = () => {
    try {
      if (!isInternetConnected) {
        showToast(AppMessages.internet);
        return;
      }
      // if (!selectedRole) {
      //   showToast(AppMessages.selectRole);
      //   return;
      // }
      // if (handleValidateFields()) {
      setLoading(true);
      handleLogin();
      // }
    } catch (error) {}
  };
  const handleLogin = async () => {
    try {
      let data = {
        userid: userInfo.email,
        password: userInfo.password,
      };
      const response = await userLoginService(data);
      // console.log('Rep of login ::', response);
      if (response.statusCode === 200) {
        // mmkv.set('token', global.token);
        mmkv.set('creds', JSON.stringify(data));
        updateUserInfo(response.data.userdata[0]);
        getUserProfile(Number(response.data.userdata[0].id));
      } else {
        if (response.message.includes('Invalid Login')) {
          showToast(AppMessages.invalidCreds);
        } else {
          showToast(AppMessages.unableLogin);
        }
        setLoading(false);
      }
    } catch (error) {
      showToast(AppMessages.unableLogin);
      setLoading(false);
      console.log('Error arises on login ', error);
    }
  };
  const onSelectRole = (role: IRole) => {
    setSelectedrole(role);
    setIsShow(false);
  };
  const onpressGoogle = async () => {
    try {
      const result: SignInResponse = await handleGoogleLogin();
      // console.log('reult', result);
      navigation.replace('bottomTabs', {screen: 'Dashboard'});
    } catch (error: any) {
      if (
        !(
          isErrorWithCode(error) && error.code === statusCodes.SIGN_IN_CANCELLED
        )
      ) {
        // showErrorMessage(AppMessages.loginWentWrong);
      } else {
        // something went wrong
      }
      console.warn('Google sign-in error', error);
    }
  };
  const onPressForget = () => {
    navigation.navigate('ForgetPassword', {isFromRegister: false});
  };
  const onPressRegister = () => {
    navigation.navigate('Register');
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
          if (teacherId || selectedTeacher) {
            setTimeout(() => {
              navigation.replace('BookTeacherProfile', {
                teacherId: teacherId!,
                selectedTeacher: selectedTeacher!,
                isTickFlag: isTickFlag!,
                isFromLogin: true,
              });
            }, timeoutDelay);
          } else {
            setTimeout(() => {
              navigation.replace('bottomTabs', {screen: 'Dashboard'});
            }, timeoutDelay);
          }
        } else {
          setTimeout(() => {
            setIsShowPopUp(true);
          }, timeoutDelay);
        }
      } else {
        showToast(AppMessages.unableLogin);
      }
    } catch (error) {
      showToast(AppMessages.unableLogin);
      console.log('Erorr arises on getting teacher profile');
    } finally {
      setLoading(false);
    }
  };
  const onHidePopUp = () => {
    setIsShowPopUp(false);
    // navigation.replace('Login');
  };
  const onPressGotoProfile = () => {
    navigation.replace('CompleteProfile', {
      isFromLogin: true,
    });
  };
  const onPressSelectRole = () => {
    setIsShow(true);
  };
  const onPressTogglePassword = () => {
    setIsShowPassword(!isShowPassword);
  };
  return (
    <Login
      loading={loading}
      roles={roles}
      isShowPassword={isShowPassword}
      isSHow={isSHow}
      isShowPopUp={isShowPopUp}
      selectedRole={selectedRole}
      userInfo={userInfo}
      errors={errors}
      onChange={onChange}
      onSelectRole={onSelectRole}
      onPressLogin={onPressLogin}
      onpressGoogle={onpressGoogle}
      onPressForget={onPressForget}
      onPressRegister={onPressRegister}
      onHidePopUp={onHidePopUp}
      onPressGotoProfile={onPressGotoProfile}
      onPressSelectRole={onPressSelectRole}
      onPressTogglePassword={onPressTogglePassword}
    />
  );
};
export default LoginScreen;
