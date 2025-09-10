import {CommonActions} from '@react-navigation/native';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import SideMenu from '../../components/sideMenu/SideMenu';
import {useUserContext} from '../../context/Context';
import {mmkv} from '../../utils/CommonFunctions';

const SideMenuScreen = ({navigation}: MainStackScreenProps<'SideMenu'>) => {
  const {
    isInternetConnected,
    updateRoles,
    userInfo,
    updateUserInfo,
    updateBookedTeachersList,
    updateUserProfile,
    updateMessages,
    updateAllAssignments,
  } = useUserContext();
  const onPressBack = () => {
    navigation.goBack();
  };

  const onPressPayments = () => {
    navigation.navigate('PaymentRecords');
  };
  const onPressNotes = () => {
    navigation.navigate('Notes');
  };
  const onPressLogout = () => {
    // updateRoles([]);
    updateUserInfo(null);
    updateBookedTeachersList([]);
    updateUserProfile(null);
    updateMessages([]);
    updateAllAssignments([]);
    mmkv.delete('creds');
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{name: 'Login'}],
      }),
    );
  };
  const onpressProfile = () => {
    navigation.navigate('CompleteProfile', {isFromLogin: false});
  };
  return (
    <SideMenu
      userInfo={userInfo}
      onPressBack={onPressBack}
      onPressPayments={onPressPayments}
      onPressNotes={onPressNotes}
      onPressLogout={onPressLogout}
      onpressProfile={onpressProfile}
    />
  );
};
export default SideMenuScreen;
