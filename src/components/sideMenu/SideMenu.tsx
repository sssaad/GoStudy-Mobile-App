// import React from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import Ionic from 'react-native-vector-icons/Ionicons';
// import {AppColors} from '../../constants/AppColors';
// import {
//   normalizeFont,
//   normalizeHeight,
//   normalizeWidth,
// } from '../../utils/CommonFunctions';
// import CustomText from '../common/reuseable/CustomText';
// import {activeOpacity} from '../../constants/AppConstants';
// import {IUser} from '../../@types/ApiInterfaces/IAuthentication';
// import LogoutPopup from '../common/popups/LogOutPopup';
// import { SafeAreaView } from 'react-native-safe-area-context';

// interface Iprops {
//   userInfo: IUser | null;
//   onPressBack: () => void;
//   onPressLogout: () => void;
//   onPressNotes: () => void;
//   onPressPayments: () => void;
//   onpressProfile: () => void;
//   // New props for the popup
//   isLogoutPopupVisible: boolean;
//   onConfirmLogout: () => void;
//   onCancelLogout: () => void;
//   onpressMyWhiteBoard: () => void;
// }

// const greenColor = AppColors.white;
// const SideMenu = (props: Iprops) => {
//   return (
//     <SafeAreaView style={{flex:1}}>
//       <View style={styles.container}>
//       <ScrollView>
//         {/* Back Button */}
//         <View style={styles.header}>
//           <TouchableOpacity
//             style={styles.backButton}
//             onPress={props.onPressBack}>
//             <Icon
//               name="arrow-left"
//               size={normalizeFont(25)}
//               color={AppColors.mainHeading}
//             />
//           </TouchableOpacity>
//           <CustomText
//             fontSize={20}
//             fontType="semiBold"
//             text={'Menu'}
//             color={AppColors.mainHeading}
//           />
//         </View>
//         <TouchableOpacity
//           style={styles.menuItem}
//           activeOpacity={activeOpacity}
//           onPress={props.onpressProfile}>
//           <Ionic name="person-outline" size={24} color={greenColor} />
//           <CustomText
//             fontSize={18}
//             fontType="medium"
//             text={'My Profile'}
//             style={{
//               marginLeft: 15,
//             }}
//             color={greenColor}
//           />
//         </TouchableOpacity>
        

//         {props.userInfo?.roleid !== 2 && (
//           <TouchableOpacity
//             style={styles.menuItem}
//             activeOpacity={activeOpacity}
//             onPress={props.onPressPayments}>
//             <Icon
//               name="credit-card-outline"
//               size={normalizeFont(25)}
//               color={greenColor}
//             />
//             <CustomText
//               fontSize={18}
//               fontType="medium"
//               text={'Payments'}
//               style={{
//                 marginLeft: 15,
//               }}
//               color={greenColor}
//             />
//           </TouchableOpacity>
//         )}

//         {props.userInfo?.roleid === 2 ? (
//           <TouchableOpacity
//             style={styles.menuItem}
//             activeOpacity={activeOpacity}
//             onPress={props.onpressMyWhiteBoard}>
//             <Icon name="note-text-outline" size={24} color={greenColor} />
//             <CustomText
//               fontSize={18}
//               fontType="medium"
//               text={'My WhiteBoard'}
//               style={{
//                 marginLeft: 15,
//               }}
//               color={greenColor}
//             />
//           </TouchableOpacity>
//         ) : null
//         // <TouchableOpacity
//         //   style={styles.menuItem}
//         //   activeOpacity={activeOpacity}
//         //   onPress={props.onPressNotes}>
//         //   <Icon name="note-text-outline" size={24} color={greenColor} />
//         //   <CustomText
//         //     fontSize={18}
//         //     fontType="medium"
//         //     text={'Notes'}
//         //     style={{
//         //       marginLeft: 15,
//         //     }}
//         //     color={greenColor}
//         //   />
//         // </TouchableOpacity>
//         }

//         <TouchableOpacity
//           style={styles.menuItem}
//           activeOpacity={activeOpacity}
//           onPress={props.onPressLogout}>
//           <Icon name="logout" size={24} color={greenColor} />
//           <CustomText
//             fontSize={18}
//             fontType="medium"
//             text={'Logout'}
//             style={{
//               marginLeft: 15,
//             }}
//             color={greenColor}
//           />
//         </TouchableOpacity>
//       </ScrollView>

//       {/* Conditionally render the LogoutPopup based on the isLogoutPopupVisible prop */}
//       {props.isLogoutPopupVisible && (
//         <LogoutPopup
//           isLogoutPopupVisible={props.isLogoutPopupVisible}
//           onConfirmLogout={props.onConfirmLogout}
//           onCancelLogout={props.onCancelLogout}
//         />
//       )}
//     </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: '#f2f2f2',
//     paddingTop: normalizeHeight(25),
//     paddingHorizontal: normalizeWidth(25),
//     flex: 1,
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 30,
//     justifyContent: 'center',
//   },
//   backButton: {
//     position: 'absolute',
//     left: 0,
//   },
//   menuItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 20,
//     paddingVertical: 12,
//     paddingHorizontal: 10,
//     borderRadius: 10,
//     backgroundColor: '#2399F3',
//   },
// });

// export default SideMenu;
// import React from 'react';
// import {
//   View,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import Ionic from 'react-native-vector-icons/Ionicons';
// import {AppColors} from '../../constants/AppColors';
// import {
//   normalizeFont,
//   normalizeHeight,
//   normalizeWidth,
// } from '../../utils/CommonFunctions';
// import CustomText from '../common/reuseable/CustomText';
// import {activeOpacity} from '../../constants/AppConstants';
// import {IUser} from '../../@types/ApiInterfaces/IAuthentication';
// import LogoutPopup from '../common/popups/LogOutPopup';
// import {SafeAreaView} from 'react-native-safe-area-context';

// interface Iprops {
//   userInfo: IUser | null;
//   onPressBack: () => void;
//   onPressLogout: () => void;
//   onPressNotes: () => void;
//   onPressPayments: () => void;
//   onpressProfile: () => void;
//   isLogoutPopupVisible: boolean;
//   onConfirmLogout: () => void;
//   onCancelLogout: () => void;
//   onpressMyWhiteBoard: () => void;
//   onPressRecordings: () => void;
// }

// const greenColor = AppColors.white;

// const SideMenu = (props: Iprops) => {
//   return (
//     <SafeAreaView style={{flex: 1}}>
//       <View style={styles.container}>
//         <ScrollView>
//           <View style={styles.header}>
//             <TouchableOpacity
//               style={styles.backButton}
//               onPress={props.onPressBack}>
//               <Icon
//                 name="arrow-left"
//                 size={normalizeFont(25)}
//                 color={AppColors.mainHeading}
//               />
//             </TouchableOpacity>
//             <CustomText
//               fontSize={20}
//               fontType="semiBold"
//               text={'Menu'}
//               color={AppColors.mainHeading}
//             />
//           </View>

//           <TouchableOpacity
//             style={styles.menuItem}
//             activeOpacity={activeOpacity}
//             onPress={props.onpressProfile}>
//             <Ionic name="person-outline" size={24} color={greenColor} />
//             <CustomText
//               fontSize={18}
//               fontType="medium"
//               text={'My Profile'}
//               style={{
//                 marginLeft: 15,
//               }}
//               color={greenColor}
//             />
//           </TouchableOpacity>

//           {props.userInfo?.roleid !== 2 && (
//             <TouchableOpacity
//               style={styles.menuItem}
//               activeOpacity={activeOpacity}
//               onPress={props.onPressPayments}>
//               <Icon
//                 name="credit-card-outline"
//                 size={normalizeFont(25)}
//                 color={greenColor}
//               />
//               <CustomText
//                 fontSize={18}
//                 fontType="medium"
//                 text={'Payments'}
//                 style={{
//                   marginLeft: 15,
//                 }}
//                 color={greenColor}
//               />
//             </TouchableOpacity>
//           )}

//           {props.userInfo?.roleid === 2 ? (
//             <TouchableOpacity
//               style={styles.menuItem}
//               activeOpacity={activeOpacity}
//               onPress={props.onpressMyWhiteBoard}>
//               <Icon name="note-text-outline" size={24} color={greenColor} />
//               <CustomText
//                 fontSize={18}
//                 fontType="medium"
//                 text={'My WhiteBoard'}
//                 style={{
//                   marginLeft: 15,
//                 }}
//                 color={greenColor}
//               />
//             </TouchableOpacity>
//           ) : null}

//           {props.userInfo?.roleid === 3 && (
//             <TouchableOpacity
//               style={styles.menuItem}
//               activeOpacity={activeOpacity}
//               onPress={props.onPressRecordings}>
//               <Icon name="play-box-multiple-outline" size={24} color={greenColor} />
//               <CustomText
//                 fontSize={18}
//                 fontType="medium"
//                 text={'Recordings'}
//                 style={{
//                   marginLeft: 15,
//                 }}
//                 color={greenColor}
//               />
//             </TouchableOpacity>
//           )}

//           <TouchableOpacity
//             style={styles.menuItem}
//             activeOpacity={activeOpacity}
//             onPress={props.onPressLogout}>
//             <Icon name="logout" size={24} color={greenColor} />
//             <CustomText
//               fontSize={18}
//               fontType="medium"
//               text={'Logout'}
//               style={{
//                 marginLeft: 15,
//               }}
//               color={greenColor}
//             />
//           </TouchableOpacity>
//         </ScrollView>

//         {props.isLogoutPopupVisible && (
//           <LogoutPopup
//             isLogoutPopupVisible={props.isLogoutPopupVisible}
//             onConfirmLogout={props.onConfirmLogout}
//             onCancelLogout={props.onCancelLogout}
//           />
//         )}
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: '#f2f2f2',
//     paddingTop: normalizeHeight(25),
//     paddingHorizontal: normalizeWidth(25),
//     flex: 1,
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 30,
//     justifyContent: 'center',
//   },
//   backButton: {
//     position: 'absolute',
//     left: 0,
//   },
//   menuItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 20,
//     paddingVertical: 12,
//     paddingHorizontal: 10,
//     borderRadius: 10,
//     backgroundColor: '#2399F3',
//   },
// });

// export default SideMenu;
import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionic from 'react-native-vector-icons/Ionicons';
import {AppColors} from '../../constants/AppColors';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import CustomText from '../common/reuseable/CustomText';
import {activeOpacity} from '../../constants/AppConstants';
import {IUser} from '../../@types/ApiInterfaces/IAuthentication';
import LogoutPopup from '../common/popups/LogOutPopup';
import {SafeAreaView} from 'react-native-safe-area-context';

interface Iprops {
  userInfo: IUser | null;
  onPressBack: () => void;
  onPressLogout: () => void;
  onPressNotes: () => void;
  onPressPayments: () => void;
  onpressProfile: () => void;
  isLogoutPopupVisible: boolean;
  onConfirmLogout: () => void;
  onCancelLogout: () => void;
  onpressMyWhiteBoard: () => void;
  onPressRecordings: () => void;
  onPressReview: () => void;
}

const greenColor = AppColors.white;

const SideMenu = (props: Iprops) => {
  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={styles.container}>
        <ScrollView>
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={props.onPressBack}>
              <Icon
                name="arrow-left"
                size={normalizeFont(25)}
                color={AppColors.mainHeading}
              />
            </TouchableOpacity>
            <CustomText
              fontSize={20}
              fontType="semiBold"
              text={'Menu'}
              color={AppColors.mainHeading}
            />
          </View>

          {/* Profile */}
          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={activeOpacity}
            onPress={props.onpressProfile}>
            <Ionic name="person-outline" size={24} color={greenColor} />
            <CustomText
              fontSize={18}
              fontType="medium"
              text={'My Profile'}
              style={{marginLeft: 15}}
              color={greenColor}
            />
          </TouchableOpacity>

          {/* Payments */}
          {props.userInfo?.roleid !== 2 && (
            <TouchableOpacity
              style={styles.menuItem}
              activeOpacity={activeOpacity}
              onPress={props.onPressPayments}>
              <Icon
                name="credit-card-outline"
                size={normalizeFont(25)}
                color={greenColor}
              />
              <CustomText
                fontSize={18}
                fontType="medium"
                text={'Payments'}
                style={{marginLeft: 15}}
                color={greenColor}
              />
            </TouchableOpacity>
          )}

          {/* Whiteboard */}
          {props.userInfo?.roleid === 2 ? (
            <TouchableOpacity
              style={styles.menuItem}
              activeOpacity={activeOpacity}
              onPress={props.onpressMyWhiteBoard}>
              <Icon name="note-text-outline" size={24} color={greenColor} />
              <CustomText
                fontSize={18}
                fontType="medium"
                text={'My WhiteBoard'}
                style={{marginLeft: 15}}
                color={greenColor}
              />
            </TouchableOpacity>
          ) : null}

          {/* Recordings */}
          {(props.userInfo?.roleid === 3 || props.userInfo?.roleid === 4) && (
            <TouchableOpacity
              style={styles.menuItem}
              activeOpacity={activeOpacity}
              onPress={props.onPressRecordings}>
              <Icon
                name="play-box-multiple-outline"
                size={24}
                color={greenColor}
              />
              <CustomText
                fontSize={18}
                fontType="medium"
                text={'Recordings'}
                style={{marginLeft: 15}}
                color={greenColor}
              />
            </TouchableOpacity>
          )}

          {/* ✅ STUDENT REVIEWS */}
          {(props.userInfo?.roleid === 3 || props.userInfo?.roleid === 4) && (
            <TouchableOpacity
              style={styles.menuItem}
              activeOpacity={activeOpacity}
              onPress={props.onPressReview}>
              <Icon name="star-outline" size={24} color={greenColor} />
              <CustomText
                fontSize={18}
                fontType="medium"
                text={'Reviews'}
                style={{marginLeft: 15}}
                color={greenColor}
              />
            </TouchableOpacity>
          )}

          {/* ✅ TEACHER RATINGS (NEW) */}
          {props.userInfo?.roleid === 2 && (
            <TouchableOpacity
              style={styles.menuItem}
              activeOpacity={activeOpacity}
              onPress={props.onPressReview}>
              <Icon name="star-outline" size={24} color={greenColor} />
              <CustomText
                fontSize={18}
                fontType="medium"
                text={'Feedbacks'}
                style={{marginLeft: 15}}
                color={greenColor}
              />
            </TouchableOpacity>
          )}

          {/* Logout */}
          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={activeOpacity}
            onPress={props.onPressLogout}>
            <Icon name="logout" size={24} color={greenColor} />
            <CustomText
              fontSize={18}
              fontType="medium"
              text={'Logout'}
              style={{marginLeft: 15}}
              color={greenColor}
            />
          </TouchableOpacity>
        </ScrollView>

        {props.isLogoutPopupVisible && (
          <LogoutPopup
            isLogoutPopupVisible={props.isLogoutPopupVisible}
            onConfirmLogout={props.onConfirmLogout}
            onCancelLogout={props.onCancelLogout}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f2f2f2',
    paddingTop: normalizeHeight(25),
    paddingHorizontal: normalizeWidth(25),
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    left: 0,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: '#2399F3',
  },
});

export default SideMenu;