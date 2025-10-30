import {useEffect, useState} from 'react';
import Loader from '../../components/common/reuseable/Loader';
import {StyleSheet, Text, View} from 'react-native';
import {addEventListener} from '@react-native-community/netinfo';
import {useUserContext} from '../../context/Context';
import {Fonts} from '../../constants/AppFonts';
import {AppColors} from '../../constants/AppColors';
import {AppMessages} from '../../constants/AppMessages';
import {
  getRoleService,
  getTokenService,
  userLoginService,
} from '../../services/AuthenticatonServices';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import {IRole} from '../../@types/ApiInterfaces/IAuthentication';
import {mmkv, showToast} from '../../utils/CommonFunctions';
import {userProfileService} from '../../services/DashBoardServices';
import React from 'react';
const WalkThroughScreen = ({
  navigation,
  route,
}: MainStackScreenProps<'Walkthrough'>) => {
  const {
    updateIsInternetConnected,
    updateRoles,
    updateUserProfile,
    updateUserInfo,
  } = useUserContext();
  useUserContext();
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    initialization();
  }, [route.params]);

  const initialization = async () => {
    try {
      console.log('Patrams on walkthrough ::', route.params);
      handleNetworkInfo();
      getToken();
    } catch (e) {
      showError();
    }
  };

  const handleNetworkInfo = async () => {
    try {
      setTimeout(() => {
        addEventListener(state => {
          console.log('Connection type', state.type);
          console.log('Is connected?', state.isConnected);
          updateIsInternetConnected(state.isConnected!);
        });
      }, 100);
    } catch (error) {
      console.log('Error arises on checking network info');
    }
  };
  const getToken = async () => {
    try {
      const response = await getTokenService();
      console.log('token resp::', response);
      if (response.statusCode === 200) {
        global.token = response.Token;
        getRoles();
      } else {
        showError();
      }
    } catch (error) {
      showError();
    }
  };
  const getRoles = async () => {
    try {
      const response = await getRoleService();
      console.log('Roles res:::', response);
      if (response.statusCode === 200) {
        handleFilterRoles(response.data) ?? [];
        console.log('Roles res:::', response);
        // setLoading(false);
        const mmkvresult = mmkv.getString('creds');
        let parseResult;

        if (route.params?.navigationstate === 'BookTeacher') {
          navigation.replace('BookTeacher', {
            subjectname: route.params?.subjectname,
          });
          return;
        }

        if (mmkvresult) {
          parseResult = JSON.parse(mmkvresult);
          handleLogin();
        } else {
          navigation.replace(route.params?.navigationstate as any);
        }
      } else {
        showError();
      }
    } catch (error) {
      showError();
    }
  };
  const handleFilterRoles = (data: IRole[]) => {
    try {
      const allowedRoles = ['student', 'teacher', 'parent'];
      const filteredRoles = data.filter(role =>
        allowedRoles.includes(role.rolename),
      );
      updateRoles(filteredRoles);
    } catch (error) {}
  };
  const showError = () => {
    setLoading(false);
    setErrorMsg(AppMessages.initializationFailed);
  };

  const onRetry = () => {
    setLoading(true);
    setErrorMsg('');
    initialization();
  };

  const handleLogin = async () => {
    try {
      const mmkvresult = mmkv.getString('creds');
      let parseResult;
      if (mmkvresult) {
        parseResult = JSON.parse(mmkvresult);
      }

      let data = {
        userid: parseResult.userid,
        password: parseResult.password,
      };
      const response = await userLoginService(data);
      // console.log('Rep of login ::', response);
      if (response.statusCode === 200) {
        // mmkv.set('token', global.token);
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
      // showToast(AppMessages.unableLogin);
      setErrorMsg(AppMessages.initializationFailed);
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
          // navigation.pop();

          navigation.replace('bottomTabs', {screen: 'Dashboard'});
        } else {
          // setIsShowPopUp(true);
          navigation.replace('Login', {});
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
  return (
    <View style={styles.container}>
      {errorMsg ? (
        <Text style={styles.errorText}>
          {errorMsg}
          <Text onPress={onRetry} style={{color: AppColors.lightBlueText}}>
            {' '}
            try again
          </Text>
        </Text>
      ) : (
        <Loader loading={loading} isnotTransparent={true} />
      )}
    </View>
  );
};
export default WalkThroughScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: 'rgba(0,0,0,0.4)',
    backgroundColor: AppColors.parentbg,
  },
  errorText: {
    color: AppColors.black,
    fontFamily: Fonts.medium,
    fontSize: 16,
    width: '90%',
    alignSelf: 'center',
    textAlign: 'center',
  },
  lottie: {
    height: '70%',
    width: '70%',
  },
});
