// // import {
// //   BottomStackParamList,
// //   RootStackParamList,
// // } from '../@types/NavigationTypes';

// // import {createNativeStackNavigator} from '@react-navigation/native-stack';
// // import RegisterScreen from '../screens/Authentication/RegisterScreen';
// // import WalkThroughScreen from '../screens/Authentication/WalkThroughScreen';
// // import LoginScreen from '../screens/Authentication/LoginScreen';
// // import ForgetPasswordScreen from '../screens/Authentication/ForgetPasswordScreen';
// // import ResetPasswordScreen from '../screens/Authentication/ResetPasswordScreen';
// // import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
// // import BottomTabBar from './CustomBottomTab';
// // import DashBoardScreen from '../screens/BottomTab/DashBoardScreen';
// // import ScheduleScreen from '../screens/BottomTab/ScheduleScreen';
// // import ProfileScreen from '../screens/BottomTab/ProfileScreen';
// // import AssignmentScreen from '../screens/BottomTab/AssignmentScreen';
// // import VideoCallScreen from '../screens/agora/VideocallScreen';
// // import BookTeacherScreen from '../screens/sideMenu/bookTeacher/BookTeacherScreen';
// // import SideMenuScreen from '../screens/sideMenu/SideMenuScreen';
// // import PaymentRecordScreen from '../screens/sideMenu/PaymentsRecordScreen';
// // import CompleteProfileScreen from '../screens/sideMenu/CompleteProfileScreen';
// // import SplashScreen from '../screens/onboarding/SplashScreen';
// // import PaymentScreen from '../screens/payment/PaymentScreen';
// // import BookTeacherProfileScreen from '../screens/sideMenu/bookTeacher/BookTeacherProfileScreen';
// // import NotificationScreen from '../screens/notifications/NotificationScreen';
// // import ChatScreen from '../screens/notifications/ChatScreen';
// // import MeritHubVideoScreen from '../screens/meritHub/MeritHubVideoScreen';
// // import NotesScreen from '../screens/sideMenu/NotesScreen';
// // import OnboardingScreen from '../screens/onboarding/OnBoardingScreen';
// // import BookPaymentScreen from '../screens/sideMenu/bookTeacher/BookPaymentScreen';
// // import CategoriesScreen from '../screens/onboarding/CategoriesScreen';
// // import React from 'react';
// // import MyWhiteBoardScreen from '../screens/sideMenu/MyWhiteBoardScreen';
// // import blockBookingScreen from '../screens/sideMenu/bookTeacher/BlockBookingScreen';
// // import BlockBookingPaymentScreen from '../screens/sideMenu/bookTeacher/BlockBookingPaymentScreen';
// // import CustomWebView from '../components/common/CustomWebView';
// // import BlockPaymentScreen from '../screens/payment/BlockPaymentScreen';

// // const Stack = createNativeStackNavigator<RootStackParamList>();
// // const Bottom = createBottomTabNavigator<BottomStackParamList>();
// // export const StackNavigation = () => {
// //   return (
// //     <Stack.Navigator
// //       initialRouteName="Splash"
// //       screenOptions={{
// //         headerShown: false,
// //         animation: 'slide_from_right',
// //       }}>
// //       <Stack.Screen
// //         name="bottomTabs"
// //         component={BottomNavigation}
// //         options={{headerShown: false}}
// //       />
// //       <Stack.Screen name="Splash" component={SplashScreen} />
// //       <Stack.Screen name="Walkthrough" component={WalkThroughScreen} />
// //       <Stack.Screen name="Register" component={RegisterScreen} />
// //       <Stack.Screen name="Login" component={LoginScreen} />
// //       <Stack.Screen name="ForgetPassword" component={ForgetPasswordScreen} />
// //       <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
// //       <Stack.Screen name="Video" component={VideoCallScreen} />
// //       <Stack.Screen name="BookTeacher" component={BookTeacherScreen} />
// //       <Stack.Screen name="SideMenu" component={SideMenuScreen} />
// //       <Stack.Screen name="PaymentRecords" component={PaymentRecordScreen} />
// //       <Stack.Screen name="CompleteProfile" component={CompleteProfileScreen} />
// //       <Stack.Screen
// //         name="BookTeacherProfile"
// //         component={BookTeacherProfileScreen}
// //       />

// //       <Stack.Screen name="Payment" component={PaymentScreen} />
// //       <Stack.Screen name="Notification" component={NotificationScreen} />
// //       <Stack.Screen name="Chat" component={ChatScreen} />
// //       <Stack.Screen name="MeritHubVideo" component={MeritHubVideoScreen} />
// //       <Stack.Screen name="Notes" component={NotesScreen} />
// //       <Stack.Screen name="Onboarding" component={OnboardingScreen} />
// //       <Stack.Screen name="BookPayment" component={BookPaymentScreen} />
// //       <Stack.Screen name="Categories" component={CategoriesScreen} />
// //       <Stack.Screen name="WhiteBoard" component={MyWhiteBoardScreen} />
// //       <Stack.Screen name="BlockBooking" component={blockBookingScreen} />
// //       <Stack.Screen
// //         name="BlockBookingPayment"
// //         component={BlockBookingPaymentScreen}
// //       />

// //       <Stack.Screen name="WebView" component={CustomWebView} />

// //       <Stack.Screen name="BlockPayment" component={BlockPaymentScreen} />
// //     </Stack.Navigator>
// //   );
// // };
// // export const BottomNavigation = () => {
// //   return (
// //     <Bottom.Navigator
// //       initialRouteName="Dashboard"
// //       backBehavior="initialRoute"
// //       screenOptions={{
// //         headerShown: false,
// //         animation: 'none',
// //       }}
// //       tabBar={props => <BottomTabBar {...props} />}>
// //       <Bottom.Screen name="Dashboard" component={DashBoardScreen} />
// //       <Bottom.Screen name="Schedule" component={ScheduleScreen} />
// //       <Bottom.Screen name="Assignments" component={AssignmentScreen} />
// //       <Bottom.Screen name="MyProfile" component={ProfileScreen} />
// //     </Bottom.Navigator>
// //   );
// // };

// // export default StackNavigation;
// import {
//   BottomStackParamList,
//   RootStackParamList,
// } from '../@types/NavigationTypes';

// import {createNativeStackNavigator} from '@react-navigation/native-stack';
// import RegisterScreen from '../screens/Authentication/RegisterScreen';
// import WalkThroughScreen from '../screens/Authentication/WalkThroughScreen';
// import LoginScreen from '../screens/Authentication/LoginScreen';
// import ForgetPasswordScreen from '../screens/Authentication/ForgetPasswordScreen';
// import ResetPasswordScreen from '../screens/Authentication/ResetPasswordScreen';
// import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
// import BottomTabBar from './CustomBottomTab';
// import DashBoardScreen from '../screens/BottomTab/DashBoardScreen';
// import ScheduleScreen from '../screens/BottomTab/ScheduleScreen';
// import ProfileScreen from '../screens/BottomTab/ProfileScreen';
// import AssignmentScreen from '../screens/BottomTab/AssignmentScreen';
// import VideoCallScreen from '../screens/agora/VideocallScreen';
// import BookTeacherScreen from '../screens/sideMenu/bookTeacher/BookTeacherScreen';
// import SideMenuScreen from '../screens/sideMenu/SideMenuScreen';
// import PaymentRecordScreen from '../screens/sideMenu/PaymentsRecordScreen';
// import CompleteProfileScreen from '../screens/sideMenu/CompleteProfileScreen';
// import SplashScreen from '../screens/onboarding/SplashScreen';
// import PaymentScreen from '../screens/payment/PaymentScreen';
// import BookTeacherProfileScreen from '../screens/sideMenu/bookTeacher/BookTeacherProfileScreen';
// import NotificationScreen from '../screens/notifications/NotificationScreen';
// import ChatScreen from '../screens/notifications/ChatScreen';
// import MeritHubVideoScreen from '../screens/meritHub/MeritHubVideoScreen';
// import NotesScreen from '../screens/sideMenu/NotesScreen';
// import OnboardingScreen from '../screens/onboarding/OnBoardingScreen';
// import BookPaymentScreen from '../screens/sideMenu/bookTeacher/BookPaymentScreen';
// import CategoriesScreen from '../screens/onboarding/CategoriesScreen';
// import React from 'react';
// import MyWhiteBoardScreen from '../screens/sideMenu/MyWhiteBoardScreen';
// import blockBookingScreen from '../screens/sideMenu/bookTeacher/BlockBookingScreen';
// import BlockBookingPaymentScreen from '../screens/sideMenu/bookTeacher/BlockBookingPaymentScreen';
// import CustomWebView from '../components/common/CustomWebView';
// import BlockPaymentScreen from '../screens/payment/BlockPaymentScreen';
// import RecordingsScreen from '../screens/sideMenu/RecordingsScreen';

// const Stack = createNativeStackNavigator<RootStackParamList>();
// const Bottom = createBottomTabNavigator<BottomStackParamList>();

// export const StackNavigation = () => {
//   return (
//     <Stack.Navigator
//       initialRouteName="Splash"
//       screenOptions={{
//         headerShown: false,
//         animation: 'slide_from_right',
//       }}>
//       <Stack.Screen
//         name="bottomTabs"
//         component={BottomNavigation}
//         options={{headerShown: false}}
//       />
//       <Stack.Screen name="Splash" component={SplashScreen} />
//       <Stack.Screen name="Walkthrough" component={WalkThroughScreen} />
//       <Stack.Screen name="Register" component={RegisterScreen} />
//       <Stack.Screen name="Login" component={LoginScreen} />
//       <Stack.Screen name="ForgetPassword" component={ForgetPasswordScreen} />
//       <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
//       <Stack.Screen name="Video" component={VideoCallScreen} />
//       <Stack.Screen name="BookTeacher" component={BookTeacherScreen} />
//       <Stack.Screen name="SideMenu" component={SideMenuScreen} />
//       <Stack.Screen name="PaymentRecords" component={PaymentRecordScreen} />
//       <Stack.Screen name="CompleteProfile" component={CompleteProfileScreen} />
//       <Stack.Screen
//         name="BookTeacherProfile"
//         component={BookTeacherProfileScreen}
//       />
//       <Stack.Screen name="Payment" component={PaymentScreen} />
//       <Stack.Screen name="Notification" component={NotificationScreen} />
//       <Stack.Screen name="Chat" component={ChatScreen} />
//       <Stack.Screen name="MeritHubVideo" component={MeritHubVideoScreen} />
//       <Stack.Screen name="Notes" component={NotesScreen} />
//       <Stack.Screen name="Onboarding" component={OnboardingScreen} />
//       <Stack.Screen name="BookPayment" component={BookPaymentScreen} />
//       <Stack.Screen name="Categories" component={CategoriesScreen} />
//       <Stack.Screen name="WhiteBoard" component={MyWhiteBoardScreen} />
//       <Stack.Screen name="BlockBooking" component={blockBookingScreen} />
//       <Stack.Screen
//         name="BlockBookingPayment"
//         component={BlockBookingPaymentScreen}
//       />
//       <Stack.Screen name="WebView" component={CustomWebView} />
//       <Stack.Screen name="BlockPayment" component={BlockPaymentScreen} />
//       <Stack.Screen name="Recordings" component={RecordingsScreen} />
//     </Stack.Navigator>
//   );
// };

// export const BottomNavigation = () => {
//   return (
//     <Bottom.Navigator
//       initialRouteName="Dashboard"
//       backBehavior="initialRoute"
//       screenOptions={{
//         headerShown: false,
//         animation: 'none',
//       }}
//       tabBar={props => <BottomTabBar {...props} />}>
//       <Bottom.Screen name="Dashboard" component={DashBoardScreen} />
//       <Bottom.Screen name="Schedule" component={ScheduleScreen} />
//       <Bottom.Screen name="Assignments" component={AssignmentScreen} />
//       <Bottom.Screen name="MyProfile" component={ProfileScreen} />
//     </Bottom.Navigator>
//   );
// };

// export default StackNavigation;
import {
  BottomStackParamList,
  RootStackParamList,
} from '../@types/NavigationTypes';

import {createNativeStackNavigator} from '@react-navigation/native-stack';
import RegisterScreen from '../screens/Authentication/RegisterScreen';
import WalkThroughScreen from '../screens/Authentication/WalkThroughScreen';
import LoginScreen from '../screens/Authentication/LoginScreen';
import ForgetPasswordScreen from '../screens/Authentication/ForgetPasswordScreen';
import ResetPasswordScreen from '../screens/Authentication/ResetPasswordScreen';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import BottomTabBar from './CustomBottomTab';
import DashBoardScreen from '../screens/BottomTab/DashBoardScreen';
import ScheduleScreen from '../screens/BottomTab/ScheduleScreen';
import ProfileScreen from '../screens/BottomTab/ProfileScreen';
import AssignmentScreen from '../screens/BottomTab/AssignmentScreen';
import VideoCallScreen from '../screens/agora/VideocallScreen';
import BookTeacherScreen from '../screens/sideMenu/bookTeacher/BookTeacherScreen';
import SideMenuScreen from '../screens/sideMenu/SideMenuScreen';
import PaymentRecordScreen from '../screens/sideMenu/PaymentsRecordScreen';
import CompleteProfileScreen from '../screens/sideMenu/CompleteProfileScreen';
import SplashScreen from '../screens/onboarding/SplashScreen';
import PaymentScreen from '../screens/payment/PaymentScreen';
import BookTeacherProfileScreen from '../screens/sideMenu/bookTeacher/BookTeacherProfileScreen';
import NotificationScreen from '../screens/notifications/NotificationScreen';
import ChatScreen from '../screens/notifications/ChatScreen';
import MeritHubVideoScreen from '../screens/meritHub/MeritHubVideoScreen';
import NotesScreen from '../screens/sideMenu/NotesScreen';
import OnboardingScreen from '../screens/onboarding/OnBoardingScreen';
import BookPaymentScreen from '../screens/sideMenu/bookTeacher/BookPaymentScreen';
import CategoriesScreen from '../screens/onboarding/CategoriesScreen';
import React from 'react';
import MyWhiteBoardScreen from '../screens/sideMenu/MyWhiteBoardScreen';
import blockBookingScreen from '../screens/sideMenu/bookTeacher/BlockBookingScreen';
import BlockBookingPaymentScreen from '../screens/sideMenu/bookTeacher/BlockBookingPaymentScreen';
import CustomWebView from '../components/common/CustomWebView';
import BlockPaymentScreen from '../screens/payment/BlockPaymentScreen';
import RecordingsScreen from '../screens/sideMenu/RecordingsScreen';
import ReviewScreen from '../screens/sideMenu/ReviewScreen'; // ✅ NEW

const Stack = createNativeStackNavigator<RootStackParamList>();
const Bottom = createBottomTabNavigator<BottomStackParamList>();

export const StackNavigation = () => {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}>
      <Stack.Screen
        name="bottomTabs"
        component={BottomNavigation}
        options={{headerShown: false}}
      />
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Walkthrough" component={WalkThroughScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="ForgetPassword" component={ForgetPasswordScreen} />
      <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
      <Stack.Screen name="Video" component={VideoCallScreen} />
      <Stack.Screen name="BookTeacher" component={BookTeacherScreen} />
      <Stack.Screen name="SideMenu" component={SideMenuScreen} />
      <Stack.Screen name="PaymentRecords" component={PaymentRecordScreen} />
      <Stack.Screen name="CompleteProfile" component={CompleteProfileScreen} />
      <Stack.Screen
        name="BookTeacherProfile"
        component={BookTeacherProfileScreen}
      />
      <Stack.Screen name="Payment" component={PaymentScreen} />
      <Stack.Screen name="Notification" component={NotificationScreen} />
      <Stack.Screen name="Chat" component={ChatScreen} />
      <Stack.Screen name="MeritHubVideo" component={MeritHubVideoScreen} />
      <Stack.Screen name="Notes" component={NotesScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="BookPayment" component={BookPaymentScreen} />
      <Stack.Screen name="Categories" component={CategoriesScreen} />
      <Stack.Screen name="WhiteBoard" component={MyWhiteBoardScreen} />
      <Stack.Screen name="BlockBooking" component={blockBookingScreen} />
      <Stack.Screen
        name="BlockBookingPayment"
        component={BlockBookingPaymentScreen}
      />
      <Stack.Screen name="WebView" component={CustomWebView} />
      <Stack.Screen name="BlockPayment" component={BlockPaymentScreen} />
      <Stack.Screen name="Recordings" component={RecordingsScreen} />

      {/* ✅ NEW */}
      <Stack.Screen name="Review" component={ReviewScreen} />
    </Stack.Navigator>
  );
};

export const BottomNavigation = () => {
  return (
    <Bottom.Navigator
      initialRouteName="Dashboard"
      backBehavior="initialRoute"
      screenOptions={{
        headerShown: false,
        animation: 'none',
      }}
      tabBar={props => <BottomTabBar {...props} />}>
      <Bottom.Screen name="Dashboard" component={DashBoardScreen} />
      <Bottom.Screen name="Schedule" component={ScheduleScreen} />
      <Bottom.Screen name="Assignments" component={AssignmentScreen} />
      <Bottom.Screen name="MyProfile" component={ProfileScreen} />
    </Bottom.Navigator>
  );
};

export default StackNavigation;