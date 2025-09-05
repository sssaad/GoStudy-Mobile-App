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
} from '../../services/AuthenticatonServices';
import {
  MainStackScreenProps,
  RootStackParamList,
} from '../../@types/NavigationTypes';
import {IRole} from '../../@types/ApiInterfaces/IAuthentication';
const WalkThroughScreen = ({
  navigation,
  route,
}: MainStackScreenProps<'Walkthrough'>) => {
  const {updateIsInternetConnected, updateRoles} = useUserContext();
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    initialization();
  }, []);

  const initialization = async () => {
    try {
      handleNetworkInfo();
      getToken();
    } catch (e) {
      showError();
    }
  };

  const handleNetworkInfo = async () => {
    try {
      addEventListener(state => {
        console.log('Connection type', state.type);
        console.log('Is connected?', state.isConnected);
        updateIsInternetConnected(state.isConnected!);
      });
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
        navigation.replace(route.params?.navigationstate as any);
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
