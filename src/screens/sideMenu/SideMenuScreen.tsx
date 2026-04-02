// import React, {useState} from 'react';
// import {CommonActions} from '@react-navigation/native';
// import {MainStackScreenProps} from '../../@types/NavigationTypes';
// import SideMenu from '../../components/sideMenu/SideMenu';
// import {useUserContext} from '../../context/Context';
// import {mmkv} from '../../utils/CommonFunctions';
// import {timeoutDelay} from '../../constants/Config';

// const SideMenuScreen = ({navigation}: MainStackScreenProps<'SideMenu'>) => {
//   // State to control the visibility of the logout popup
//   const [isLogoutPopupVisible, setIsLogoutPopupVisible] = useState(false);

//   const {
//     isInternetConnected,
//     updateRoles,
//     userInfo,
//     updateUserInfo,
//     updateBookedTeachersList,
//     updateUserProfile,
//     updateMessages,
//     updateAllAssignments,
//   } = useUserContext();

//   const onPressBack = () => {
//     navigation.goBack();
//   };

//   const onPressPayments = () => {
//     navigation.navigate('PaymentRecords');
//   };
//   const onPressNotes = () => {
//     navigation.navigate('Notes');
//   };

//   // This function is called to open the popup, not to log out immediately
//   const onPressLogout = () => {
//     setIsLogoutPopupVisible(true);
//   };

//   // This function is triggered when the user confirms logout
//   const onConfirmLogout = () => {
//     updateUserInfo(null);
//     updateBookedTeachersList([]);
//     updateUserProfile(null);
//     updateMessages([]);
//     updateAllAssignments([]);
//     mmkv.delete('creds');
//     navigation.dispatch(
//       CommonActions.reset({
//         index: 0,
//         routes: [{name: 'Login'}],
//       }),
//     );
//     // Hide the popup after the action is complete
//     setTimeout(() => {
//       setIsLogoutPopupVisible(false);
//     }, timeoutDelay);
//   };

//   // This function is triggered when the user cancels logout
//   const onCancelLogout = () => {
//     setIsLogoutPopupVisible(false);
//   };

//   const onpressProfile = () => {
//     navigation.navigate('CompleteProfile', {isFromLogin: false});
//   };

//   const onpressMyWhiteBoard = () => {
//     navigation.navigate('WhiteBoard');
//   };

//   return (
//     <SideMenu
//       userInfo={userInfo}
//       onPressBack={onPressBack}
//       onPressPayments={onPressPayments}
//       onPressNotes={onPressNotes}
//       onPressLogout={onPressLogout}
//       onpressProfile={onpressProfile}
//       // Pass the state and handler functions to the SideMenu component
//       isLogoutPopupVisible={isLogoutPopupVisible}
//       onConfirmLogout={onConfirmLogout}
//       onCancelLogout={onCancelLogout}
//       onpressMyWhiteBoard={onpressMyWhiteBoard}
//     />
//   );
// };
// export default SideMenuScreen;
// import React, {useState} from 'react';
// import {CommonActions} from '@react-navigation/native';
// import {MainStackScreenProps} from '../../@types/NavigationTypes';
// import SideMenu from '../../components/sideMenu/SideMenu';
// import {useUserContext} from '../../context/Context';
// import {mmkv} from '../../utils/CommonFunctions';
// import {timeoutDelay} from '../../constants/Config';

// const SideMenuScreen = ({navigation}: MainStackScreenProps<'SideMenu'>) => {
//   const [isLogoutPopupVisible, setIsLogoutPopupVisible] = useState(false);

//   const {
//     isInternetConnected,
//     updateRoles,
//     userInfo,
//     updateUserInfo,
//     updateBookedTeachersList,
//     updateUserProfile,
//     updateMessages,
//     updateAllAssignments,
//   } = useUserContext();

//   const onPressBack = () => {
//     navigation.goBack();
//   };

//   const onPressPayments = () => {
//     navigation.navigate('PaymentRecords');
//   };

//   const onPressNotes = () => {
//     navigation.navigate('Notes');
//   };

//   const onPressLogout = () => {
//     setIsLogoutPopupVisible(true);
//   };

//   const onConfirmLogout = () => {
//     updateUserInfo(null);
//     updateBookedTeachersList([]);
//     updateUserProfile(null);
//     updateMessages([]);
//     updateAllAssignments([]);
//     mmkv.delete('creds');
//     navigation.dispatch(
//       CommonActions.reset({
//         index: 0,
//         routes: [{name: 'Login'}],
//       }),
//     );

//     setTimeout(() => {
//       setIsLogoutPopupVisible(false);
//     }, timeoutDelay);
//   };

//   const onCancelLogout = () => {
//     setIsLogoutPopupVisible(false);
//   };

//   const onpressProfile = () => {
//     navigation.navigate('CompleteProfile', {isFromLogin: false});
//   };

//   const onpressMyWhiteBoard = () => {
//     navigation.navigate('WhiteBoard');
//   };

//   const onPressRecordings = () => {
//     navigation.navigate('Recordings');
//   };

//   return (
//     <SideMenu
//       userInfo={userInfo}
//       onPressBack={onPressBack}
//       onPressPayments={onPressPayments}
//       onPressNotes={onPressNotes}
//       onPressLogout={onPressLogout}
//       onpressProfile={onpressProfile}
//       isLogoutPopupVisible={isLogoutPopupVisible}
//       onConfirmLogout={onConfirmLogout}
//       onCancelLogout={onCancelLogout}
//       onpressMyWhiteBoard={onpressMyWhiteBoard}
//       onPressRecordings={onPressRecordings}
//     />
//   );
// };

// export default SideMenuScreen;
import React, {useState} from 'react';
import {CommonActions} from '@react-navigation/native';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import SideMenu from '../../components/sideMenu/SideMenu';
import {useUserContext} from '../../context/Context';
import {mmkv} from '../../utils/CommonFunctions';
import {timeoutDelay} from '../../constants/Config';

const SideMenuScreen = ({navigation}: MainStackScreenProps<'SideMenu'>) => {
  const [isLogoutPopupVisible, setIsLogoutPopupVisible] = useState(false);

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
    setIsLogoutPopupVisible(true);
  };

  const onConfirmLogout = () => {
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

    setTimeout(() => {
      setIsLogoutPopupVisible(false);
    }, timeoutDelay);
  };

  const onCancelLogout = () => {
    setIsLogoutPopupVisible(false);
  };

  const onpressProfile = () => {
    navigation.navigate('CompleteProfile', {isFromLogin: false});
  };

  const onpressMyWhiteBoard = () => {
    navigation.navigate('WhiteBoard');
  };

  const onPressRecordings = () => {
    navigation.navigate('Recordings');
  };

   // ✅ SAME FUNCTION (Student + Teacher dono use karenge)
  const onPressReview = () => {
    navigation.navigate('Review');
  };

  return (
    <SideMenu
      userInfo={userInfo}
      onPressBack={onPressBack}
      onPressPayments={onPressPayments}
      onPressNotes={onPressNotes}
      onPressLogout={onPressLogout}
      onpressProfile={onpressProfile}
      isLogoutPopupVisible={isLogoutPopupVisible}
      onConfirmLogout={onConfirmLogout}
      onCancelLogout={onCancelLogout}
      onpressMyWhiteBoard={onpressMyWhiteBoard}
      onPressRecordings={onPressRecordings}
      onPressReview={onPressReview} // ✅ NEW
    />
  );
};

export default SideMenuScreen;