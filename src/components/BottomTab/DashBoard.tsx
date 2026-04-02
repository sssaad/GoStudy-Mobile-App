import React, {act, memo, useState} from 'react';
import {
  View,
  StyleSheet,
  Image,
  ImageBackground,
  FlatList,
  ScrollView,
  Text,
  Touchable,
  TouchableOpacity,
  TextInput,
  RefreshControl,
} from 'react-native';
import {
  imageAspectHeight,
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
  shadowProperties,
} from '../../utils/CommonFunctions';
import CustomText from '.././common/reuseable/CustomText';
import CustomTouchableOpacity from '.././common/reuseable/CustomTouchable';
import {CardColors} from '../../constants/Config';
import YoutubePlayer from 'react-native-youtube-iframe';
import {IUser} from '../../@types/ApiInterfaces/IAuthentication';
import moment from 'moment';
import {
  IAllAssignment,
  IBookingTeacher,
  IChild,
  IChildPerformance,
  ICount,
  ITeacher,
  ITeacherRating,
  IUpcomminAssignment,
  IUpcommingSession,
} from '../../@types/ApiInterfaces/IDashBoard';
import {AppColors} from '../../constants/AppColors';
import {AppMessages} from '../../constants/AppMessages';
import {activeOpacity, borderRadius} from '../../constants/AppConstants';
import Loader from '../common/reuseable/Loader';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {ISelectedChild} from '../../@types/ApiInterfaces/IProfileInterfaces';
import {CustomDropdown} from '../common/popups/GenderPopup';
import * as Progress from 'react-native-progress';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import {LineChart, PieChart} from 'react-native-gifted-charts';
import {getEnrolledStudentsService, upcomingAssignmentService} from '../../services/DashBoardServices';
import {teacherProfileService} from '../../services/DashBoardServices';
import DeletePopup from '../common/popups/DeletePopup';
import {SafeAreaView} from 'react-native-safe-area-context';
import {
  IFutureBookingItem,
  MonthlySubscription,
  SubscriptionDetailsData,
} from '../../@types/ApiInterfaces/IBookTeachers';
import ManageSubscriptionPopup from '../common/popups/ManageSubscriptionPopup';
import SubscriptionDetailPopup from '../common/popups/SubscriptionDetailPopup';

import RegisterModal from '../common/popups/RegisterModal';
import { Modal } from 'react-native';
type ChartDataItem = {
  value: number;
  label: string; // e.g., "Apr 24"
};
type Subject = {
  subjectname: string;
};
interface IProps
  extends IBanner,
    IUpcommingCard,
    IInfo,
    IUpcomingAssingment,
    ICourseInstrucotrs,
    IUpcomingDeadlines,
    IChildProps {
  loading: boolean;
  isShowManagePlanPopup: boolean;
  isShowSubsDetailsPopup: boolean;
  subsriptionDetails: SubscriptionDetailsData | null;
  haveaChildren: boolean;
  futureCounts: IFutureBookingItem[];
  monhltySubsription: MonthlySubscription[];
  totalPercentageAssignment: number;
  isShowChildDropDown: boolean;
  chartData: ChartDataItem[];
  parentRequestlist: IChild[];
  teacherRating: ITeacherRating[];
  onpressVideo: (id: number) => void;
  onPressJoinSession: (item: IUpcommingSession) => void;
  onPressBookTeacher: () => void;
  onPressSideMenu: () => void;
  handleSelectDropDownItem: (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => void;
  onPressNotification: () => void;
  onhideDropDownchild: () => void;
  onPressAcceptRequest: (item: IChild) => void;
  onPressDenyRequest: (item: IChild) => void;
  onRefresh: () => void;
  onpressSubscribeNow: () => void;
  onPressManagePlan: () => void;
  onHideManagePlanPopup: () => void;
  onCancelledPlan: () => void;
  onViewPlanDetails: () => void;
  onSelectDownloadInVoice: (url: string) => void;
  onHidePlanDetails: () => void;
}
interface IBanner {
  userInfo: IUser | null;
}
interface IUpcommingCard {
  upcommingSessions: IUpcommingSession[];
}
interface IInfo {
  counts: ICount | null;
  userInfo: IUser | null;
}

interface IUpcomingAssingment {
  upcomingAssignments: IUpcomminAssignment | null;
}
interface IUpcomingDeadlines {
  allAssignments: IAllAssignment[];
  onDownloadFile: (url: string, fileName: string) => void;
}
interface ICourseInstrucotrs {
  bookedteachersList: IBookingTeacher[];
  userInfo: IUser | null;
}
interface IChildProps {
  childList: ISelectedChild[];
  isAddChild: boolean;
  isSentInvite: boolean;
  childListorignal: IChild[];
  isShowChildSection: boolean;
  showChildEmailField: boolean;
  childEmail: string;
  childPerformance: IChildPerformance[];
  selectedChild: ISelectedChild | null;
  onShowChildDropDown: () => void;
  onAddAnotherChild: () => void;
  onHideChildAdd: () => void;
  onpressaddChild: () => void;
  onChangeChildEmail: (text: string) => void;
  onPressSentinvite: () => void;
  onPressDeleteChild: (id: number) => void;
  onPressAnotherChild: () => void;
  onpressShowChildSection: () => void;
  onpressHideChildSection: () => void;
}

const Header = memo(
  ({
    userInfo,
    haveaChildren,
    onPressBookTeacher,
    onPressSideMenu,
    onPressNotification,
  }: {
    userInfo: IUser | null;
    haveaChildren: boolean;
    onPressBookTeacher: () => void;
    onPressSideMenu: () => void;
    onPressNotification: () => void;
  }) => (
    <LinearGradient
      // colors={['#062E52', '#062E52', '#2399F3', '#2399F3']}
      colors={['#2399F3', '#062E52']}
      locations={[0, 0.5, 0.5, 1]}
      start={{x: 0, y: 0}} // left
      end={{x: 1, y: 0}}
      style={styles.headerConatiner}>
      <View
        style={{
          width: '100%',
          flexDirection: 'row',
          paddingVertical: normalizeHeight(15),
          paddingHorizontal: normalizeWidth(20),
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <View style={styles.iconConatiner}>
          <TouchableOpacity
            activeOpacity={activeOpacity}
            onPress={onPressSideMenu}>
            <Image
              source={require('../../assets/images/home/navigationIcon.webp')}
              style={{height: normalizeWidth(20), width: normalizeWidth(26)}}
              resizeMode="contain"
              tintColor={AppColors.white}
            />
          </TouchableOpacity>
          <CustomText
            fontSize={20}
            text={'Dashboard'}
            fontType={'medium'}
            style={{
              marginLeft: normalizeWidth(16),
              marginTop: normalizeWidth(5),
              alignItems: 'center',
              justifyContent: 'center',
            }}
            color={AppColors.white}
          />
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          {(userInfo?.roleid === 3 ||
            (userInfo?.roleid === 4 && haveaChildren)) && (
            <TouchableOpacity
              activeOpacity={activeOpacity}
              onPress={onPressBookTeacher}
              style={{
                width: normalizeWidth(110),
                height: normalizeHeight(35),
                // backgroundColor: AppColors.darkYellow,
                backgroundColor: AppColors.lightBlueText,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: normalizeFont(7),
                marginRight: normalizeWidth(10),
              }}>
              <CustomText
                fontSize={12}
                fontType="medium"
                text={'Book a Teacher'}
                color={AppColors.white}
              />
            </TouchableOpacity>
          )}
          {userInfo?.roleid !== 4 && (
            <TouchableOpacity
              activeOpacity={activeOpacity}
              onPress={onPressNotification}>
              <Image
                source={require('../../assets/images/home/notificationIcon.webp')}
                style={{height: normalizeWidth(40), width: normalizeWidth(40)}}
                resizeMode="contain"
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </LinearGradient>
  ),
);

const UpCommingsessionCard = memo(
  ({
    item,
    index,
    userInfo,
    onPressJoinSession,
  }: {
    item: IUpcommingSession;
    index: number;
    userInfo: IUser | null;
    onPressJoinSession: (item: IUpcommingSession) => void;
  }) => {
    const themeIndex = index % CardColors.upCommingCardThemes.length;
    const theme = CardColors.upCommingCardThemes[themeIndex];

    return (
      <View style={styles.upcommingCardMainConatiner}>
        <View style={styles.timeContainer}>
          <CustomText
            fontSize={14}
            text={moment(item.slot_start, 'HH:mm:ss').format('HH:mm')}
            fontType={'semiBold'}
            color="#908F8C"
          />
          <View
            style={[styles.dotContainer, {backgroundColor: theme.iconColor}]}
          />
        </View>

        <View
          style={[styles.upcommingInnerCard, {backgroundColor: theme.bgColor}]}>
          <Image
            source={theme.icon}
            style={{width: normalizeWidth(24), height: normalizeWidth(24)}}
            resizeMode="contain"
          />
          <View style={styles.subjectContainer}>
            <CustomText
              fontSize={11}
              text={`${item.subjectname}`}
              fontType={'bold'}
              color={theme.iconColor}
            />
            <CustomText
              fontSize={9}
              text={
                userInfo?.roleid === 2
                  ? `with ${item.studentname}`
                  : `with ${item.teachername}`
              }
              fontType={'medium'}
              color={theme.iconColor}
              numberOfLines={1}
              style={{
                width: normalizeWidth(115),
              }}
            />
            <CustomText
              fontSize={11}
              text={`${moment(item.slot_start, 'HH:mm:ss').format(
                'HH:mm',
              )}-${moment(item.slot_end, 'HH:mm:ss').format('HH:mm')}`}
              style={{marginTop: 2}}
              fontType={'bold'}
              color={theme.iconColor}
            />
          </View>
          <CustomTouchableOpacity
            text={'Join Now'}
            onPress={() => {
              onPressJoinSession(item);
            }}
            style={{position: 'absolute', right: 15}}
            fontSize={7}
            // disabled
            backgroundColor={theme.iconColor}
            textColor={'white'}
            paddingHorizontal={10}
            paddingVertical={4}
            fontType={'medium'}
          />
        </View>
      </View>
    );
  },
);

const InfoCard = memo((props: IInfo) => (
  <>
    <View
      style={{...styles.infoCardContainer, marginRight: normalizeWidth(15)}}>
      <Image
        source={require('../../assets/images/home/Assignment.webp')}
        style={{
          width: normalizeWidth(61),
          height: normalizeWidth(61),
          right: 0,
          position: 'absolute',
        }}
      />
      <View style={{bottom: 11, position: 'absolute'}}>
        <CustomText
          fontSize={25}
          text={props.counts?.totalassignment ?? ''}
          fontType={'bold'}
          color={AppColors.upCommingCard.pinkIcon}
          style={{marginLeft: normalizeWidth(13)}}
        />
        <CustomText
          fontSize={9}
          text={'My Assignments'}
          fontType={'bold'}
          color={AppColors.black}
          style={{marginLeft: normalizeWidth(13)}}
        />
      </View>
    </View>
    {/* <View style={styles.infoCardContainer}>
      <Image
        source={require('../../assets/images/home/recordedSession.webp')}
        style={{
          width: normalizeWidth(61),
          height: normalizeWidth(61),
          right: 0,
          position: 'absolute',
        }}
      />
      <View style={{bottom: 11, position: 'absolute'}}>
        <CustomText
          fontSize={25}
          text={props.counts?.totalrecordings ?? ''}
          fontType={'bold'}
          color={AppColors.upCommingCard.darkBlueIcon}
          style={{marginLeft: normalizeWidth(13)}}
        />
        <CustomText
          fontSize={9}
          text={'Recorded Sessions'}
          fontType={'bold'}
          color={AppColors.black}
          style={{marginLeft: normalizeWidth(13)}}
        />
      </View>
    </View> */}

    <View style={styles.infoCardContainer}>
      
      <Image
        source={require('../../assets/images/home/EnrolledIcon.webp')}
        style={{
          width: normalizeWidth(61),
          height: normalizeWidth(61),
          right: 0,
          position: 'absolute',
        }}
      />
      <View style={{bottom: 11, position: 'absolute'}}>
        <CustomText
          fontSize={25}
          text={props.counts?.totalbooking ?? ''}
          fontType={'bold'}
          color={AppColors.upCommingCard.yellowIcon}
          style={{marginLeft: normalizeWidth(13)}}
        />
        <CustomText
          fontSize={9}
          text={
            props.userInfo?.roleid == 2
              ? 'Enrolled Students'
              : 'Enrolled Sessions'
          }
          fontType={'bold'}
          color={AppColors.black}
          style={{ marginLeft: normalizeWidth(13)}}
        />
      </View>
    </View>
  </>
));
const MainBanner = memo((props: IBanner) => {
  return (
    <ImageBackground
  source={
    props.userInfo?.roleid === 2
      ? require('../../assets/images/home/TeacherBanner.png')   // Teacher wali image
      : props.userInfo?.roleid === 3
      ? require('../../assets/images/home/StudentBanner.png')   // Student wali image
      : require('../../assets/images/home/ParentBanner.png')    // Parent wali image
  }
  style={{
    width: normalizeWidth(392),
    height: imageAspectHeight(392, 291),
    alignSelf: 'center',
    marginTop: normalizeHeight(16),
    paddingHorizontal: normalizeWidth(20),
    paddingTop: normalizeHeight(26),
    borderRadius: normalizeWidth(15),   // jitna round chahiye
    overflow: 'hidden',       
  }}
  resizeMode="stretch"
>
  {/* aapka neeche ka pura code jaisa ka taisa */}
  <View style={styles.infoConatiner}>
    <Image
      source={
        props.userInfo?.imagepath
          ? { uri: props.userInfo?.imagepath }
          : require('../../assets/images/home/profileImage.webp')
      }
      style={{
        width: normalizeWidth(70),
        height: normalizeWidth(70),
        borderRadius: 100,
      }}
      resizeMode="contain"
    />

    <View style={styles.innerInfoContainer}>
      <CustomText
        fontSize={11}
        text={moment(props.userInfo?.createddate).format('MMMM D, YYYY')}
        fontType={'regular'}
        color="white"
      />
      <CustomText
        fontSize={18}
        text={`Welcome back, ${props.userInfo?.fullname ?? 'User'}!`}
        fontType={'semiBold'}
        color="white"
        style={{marginTop: normalizeHeight(11)}}
      />
      <CustomText
        fontSize={11}
        text={`Always stay updated in your ${
          props.userInfo?.roleid === 2
            ? 'teacher'
            : props.userInfo?.roleid === 3
            ? 'student'
            : 'parent'
        } portal`}
        fontType={'regular'}
        color="white"
        style={{marginTop: normalizeHeight(3)}}
      />
    </View>
  </View>
</ImageBackground>

  );
});
// const UpcomingDeadlines = memo((props: IUpcomingDeadlines) => {
//   return (
//     <View style={styles.instructorContainer}>
//       <View style={styles.instructorTextConatiner}>
//         <CustomText
//           fontSize={18}
//           text={'Upcoming Deadlines'}
//           fontType={'semiBold'}
//           color={AppColors.mainHeading}
//         />
//       </View>
//       <FlatList
//         style={{marginTop: normalizeHeight(15)}}
//         data={props.allAssignments}
//         showsHorizontalScrollIndicator={false}
//         keyExtractor={(_, index) => index.toString()}
//         showsVerticalScrollIndicator={false}
//         renderItem={({item}: {item: IAllAssignment}) => {
//           const daysLeft = moment(item.duedate).diff(
//             moment().startOf('day'),
//             'days',
//           );
//           return (
//             <View style={{width: '100%', marginTop: normalizeHeight(10)}}>
//               <View
//                 style={{
//                   flexDirection: 'row',
//                   alignItems: 'center',
//                 }}>
//                 <View
//                   style={{
//                     width: normalizeWidth(11),
//                     height: normalizeWidth(11),
//                     backgroundColor: 'rgba(235, 12, 12, 0.8)',
//                     // backgroundColor: AppColors.lightBlueText,
//                     borderRadius: 100,
//                     marginRight: normalizeWidth(10),
//                   }}></View>
//                 <View>
//                   <CustomText
//                     fontSize={14}
//                     fontType="medium"
//                     text={`${item.subjectname} Assignment`}
//                     lineHeight={14}
//                     color={AppColors.black}
//                   />
//                   {daysLeft >= 0 && (
//                     <TouchableOpacity
//                       activeOpacity={activeOpacity}
//                       onPress={() => {
//                         props.onDownloadFile(
//                           item.assignmentpath,
//                           item.studentname ? item.studentname : '',
//                         );
//                       }}
//                       style={{
//                         borderRadius: normalizeFont(6),
//                         paddingVertical: normalizeHeight(6),
//                         paddingHorizontal: normalizeWidth(10),
//                         backgroundColor: AppColors.lightBlueText,
//                         alignItems: 'center',
//                         justifyContent: 'center',
//                         marginTop: normalizeHeight(5),
//                         marginLeft: normalizeWidth(5),
//                       }}>
//                       <CustomText
//                         fontSize={13}
//                         fontType="medium"
//                         text={'Download'}
//                         lineHeight={14}
//                         color={AppColors.white}
//                       />
//                     </TouchableOpacity>
//                   )}
//                 </View>

//                 <View
//                   style={{
//                     alignItems: 'center',
//                   }}>
//                   {daysLeft >= 0 && (
//                     <CustomText
//                       fontSize={10}
//                       fontType="light"
//                       text={
//                         daysLeft >= 0
//                           ? daysLeft === 0
//                             ? `Due Last Day`
//                             : daysLeft === 1
//                             ? `Due within 01 Day`
//                             : `Due in ${daysLeft} Days`
//                           : ''
//                       }
//                       lineHeight={14}
//                       color={AppColors.black}
//                       style={{
//                         marginBottom: normalizeHeight(-7),
//                       }}
//                     />
//                   )}
//                   <CustomText
//                     fontSize={11}
//                     fontType="regular"
//                     text={item.duedate}
//                     style={{
//                       marginTop: normalizeHeight(14),
//                       backgroundColor: 'rgba(235, 12, 12, 0.8)',
//                       // backgroundColor: AppColors.lightBlueText,
//                       borderRadius: normalizeWidth(32),
//                       paddingHorizontal: normalizeWidth(10),
//                       paddingTop: normalizeHeight(7),
//                       paddingBottom: normalizeHeight(5),
//                       color: AppColors.white,
//                       minWidth: normalizeWidth(110),
//                       textAlign: 'center',
//                       marginLeft: normalizeWidth(20),
//                     }}
//                   />
//                 </View>
//               </View>
//             </View>
//           );
//         }}
//         ListEmptyComponent={() => {
//           return (
//             <View
//               style={{
//                 width: '100%',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 minHeight: normalizeHeight(100),
//               }}>
//               <CustomText
//                 fontSize={14}
//                 text={AppMessages.noAssignments}
//                 fontType={'bold'}
//                 color={AppColors.placeholder}
//                 style={{textAlign: 'center', width: '100%'}}
//               />
//             </View>
//           );
//         }}
//       />
//     </View>
//   );
// });


const UpcomingDeadlines = memo((props: IUpcomingDeadlines) => {
  return (
    <View style={styles.instructorContainer}>
      <View style={styles.instructorTextConatiner}>
        <CustomText
          fontSize={18}
          text={'Upcoming Deadlines'}
          fontType={'semiBold'}
          color={AppColors.mainHeading}
        />
      </View>

      {/* ✅ NEW FILTER ADDED (nothing removed) */}
      <FlatList
        style={{marginTop: normalizeHeight(15)}}
        data={(props.allAssignments || []).filter(item => {
          if (!item?.duedate || item.duedate === '0000-00-00')
            return false;

          const daysLeft = moment(item.duedate).diff(
            moment().startOf('day'),
            'days',
          );

          return daysLeft >= 0; // only upcoming
        })}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({item}: {item: IAllAssignment}) => {
          const daysLeft = moment(item.duedate).diff(
            moment().startOf('day'),
            'days',
          );

          return (
            <View style={{width: '100%', marginTop: normalizeHeight(10)}}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <View
                  style={{
                    width: normalizeWidth(11),
                    height: normalizeWidth(11),
                    backgroundColor: 'rgba(235, 12, 12, 0.8)',
                    borderRadius: 100,
                    marginRight: normalizeWidth(10),
                  }}
                />

                <View>
                  <CustomText
                    fontSize={14}
                    fontType="medium"
                    text={`${item.subjectname} Assignment`}
                    lineHeight={14}
                    color={AppColors.black}
                  />

                  {daysLeft >= 0 && (
                    <TouchableOpacity
                      activeOpacity={activeOpacity}
                      onPress={() => {
                        props.onDownloadFile(
                          item.assignmentpath,
                          item.studentname ? item.studentname : '',
                        );
                      }}
                      style={{
                        borderRadius: normalizeFont(6),
                        paddingVertical: normalizeHeight(6),
                        paddingHorizontal: normalizeWidth(10),
                        backgroundColor: AppColors.lightBlueText,
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginTop: normalizeHeight(5),
                        marginLeft: normalizeWidth(5),
                      }}>
                      <CustomText
                        fontSize={13}
                        fontType="medium"
                        text={'Download'}
                        lineHeight={14}
                        color={AppColors.white}
                      />
                    </TouchableOpacity>
                  )}
                </View>

                <View
                  style={{
                    alignItems: 'center',
                  }}>
                  {daysLeft >= 0 && (
                    <CustomText
                      fontSize={10}
                      fontType="light"
                      text={
                        daysLeft >= 0
                          ? daysLeft === 0
                            ? `Due Last Day`
                            : daysLeft === 1
                            ? `Due within 01 Day`
                            : `Due in ${daysLeft} Days`
                          : ''
                      }
                      lineHeight={14}
                      color={AppColors.black}
                      style={{
                        marginBottom: normalizeHeight(-7),
                      }}
                    />
                  )}

                  <CustomText
                    fontSize={11}
                    fontType="regular"
                    text={item.duedate}
                    style={{
                      marginTop: normalizeHeight(14),
                      backgroundColor: 'rgba(235, 12, 12, 0.8)',
                      borderRadius: normalizeWidth(32),
                      paddingHorizontal: normalizeWidth(10),
                      paddingTop: normalizeHeight(7),
                      paddingBottom: normalizeHeight(5),
                      color: AppColors.white,
                      minWidth: normalizeWidth(110),
                      textAlign: 'center',
                      marginLeft: normalizeWidth(20),
                    }}
                  />
                </View>
              </View>
            </View>
          );
        }}

        ListEmptyComponent={() => {
          return (
            <View
              style={{
                width: '100%',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: normalizeHeight(100),
              }}>
              <CustomText
                fontSize={14}
                text={AppMessages.noAssignments}
                fontType={'bold'}
                color={AppColors.placeholder}
                style={{textAlign: 'center', width: '100%'}}
              />
            </View>
          );
        }}
      />
    </View>
  );
});
const CourseInsctructor = memo((props: ICourseInstrucotrs) => {
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [selectedInstructor, setSelectedInstructor] = useState<any>(null);
  const [loadingInstructor, setLoadingInstructor] = useState<boolean>(false);
  const [studentDetails, setStudentDetails] = useState<any>(null);

  const isTeacher = props.userInfo?.roleid === 2;

  const getInstructorDetails = async(
  teacherId: number,
  classuserid: string
) => {
    try {
      setModalVisible(true);
      setLoadingInstructor(true);

      // ✅ FIX: separate variables (IMPORTANT)
      const profileRes = await teacherProfileService(teacherId);

      // 🔥 STUDENT API (ONLY TEACHER)
      if (isTeacher) {
        const studentRes = await getEnrolledStudentsService(
  teacherId,
  classuserid
);

        if (studentRes?.statusCode === 200) {
          const student = studentRes.data?.student_data?.[0] || null;

          // 🔥 EDUCATION PARSE
          if (student?.studentEducation) {
            try {
              const parsed = JSON.parse(student.studentEducation);
              student.educationParsed = parsed[0] || null;
            } catch (e) {}
          }

          setStudentDetails(student);
        } else {
          setStudentDetails(null);
        }
      }

      if (profileRes?.statusCode === 200) {
        setSelectedInstructor(profileRes.data);
      } else {
        setSelectedInstructor(null);
      }

    } catch (e) {
      console.log(e);
    } finally {
      setLoadingInstructor(false);
    }
  };

  const profile = selectedInstructor?.profile?.[0];

  return (
    <View style={styles.instructorContainer}>
       <View style={styles.instructorTextConatiner}>
        <CustomText
  fontSize={20}
  text={
    props.userInfo?.roleid === 2
      ? 'Enrolled Students'
      : 'My Tutors'
  }
  fontType={'semiBold'}
  color={AppColors.mainHeading}
   style={{ marginBottom: 10 }}
/>
      </View>
      {/* LIST */}
      <FlatList
        horizontal
        data={props.bookedteachersList || []}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({item}: any) => {
          const id =
            props.userInfo?.roleid === 3 || props.userInfo?.roleid === 4
              ? item.teacherid
              : item.studentid;

          return (
            <TouchableOpacity
  onPress={() => {
    const teacherId = item?.teacherid;

    if (!teacherId) {
      console.log('Missing teacherId ❌', item);
      return;
    }

    // 🔥 STUDENT LOGIN (Tutor open karega)
    if (props.userInfo?.roleid === 3 || props.userInfo?.roleid === 4) {
      getInstructorDetails(teacherId);
    }

    // 🔥 TEACHER LOGIN (Student API ke liye classuserid chahiye)
    else if (props.userInfo?.roleid === 2) {
      const classId = item?.classuserid;

      if (classId) {
        getInstructorDetails(teacherId, String(classId));
      } else {
        console.log('Missing classuserid ❌', item);
      }
    }
  }}
>
              
              <View style={{alignItems: 'center'}}>
                
                <Image
                  source={{
                    uri:
                      props.userInfo?.roleid === 3 || props.userInfo?.roleid === 4
                        ? item.teacherimage
                        : item.studentimage,
                  }}
                  style={styles.avatar}
                />
                <CustomText
                  fontSize={10}
                  text={props.userInfo?.roleid === 3 || props.userInfo?.roleid === 4
                    ? item.teachername
                    : item.studentname} fontType={'bold'}                />
              </View>
            </TouchableOpacity>
          );
        }}
      />

      {/* MODAL */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>

            {loadingInstructor ? (
              <Loader loading={true} />
            ) : isTeacher ? (

              // 🔥 STUDENT UI ONLY
              <>
                <View style={styles.headerRow}>
                  <Text style={styles.title}>Student Details</Text>
                  <TouchableOpacity onPress={() => setModalVisible(false)}>
                    <Text style={{fontSize: 18}}>✕</Text>
                  </TouchableOpacity>
                </View>

                <ScrollView>

                  {/* TOP */}
                  <View style={styles.topCard}>
                    <View style={styles.profileRow}>
                      {/* <Image
                        source={{uri: studentDetails?.imagepath}}
                        style={styles.profileImage}
                      /> */}
                      <Image
  source={require('../../assets/images/home/dumyImage.png')}
  style={styles.profileImage}
/>
                      <View>
                        <Text style={styles.name}>
                          {studentDetails?.studentname || '-'}
                        </Text>
                        <Text>
                          {studentDetails?.nationalityname || '-'}
                        </Text>
                        <Text>
                          Year: {studentDetails?.educationParsed?.degree || '-'}
                        </Text>
                      </View>
                    </View>
                  </View>

                  {/* PERSONAL */}
                  <Text style={styles.sectionTitle}>Personal Details</Text>

                  <View style={styles.row}>
                    <View style={styles.box}>
                      <Text style={{fontWeight:"bold"}}>Student Name</Text>
                      <Text>{studentDetails?.studentname || '-'}</Text>
                    </View>

                    <View style={styles.box}>
                      <Text style={{fontWeight:"bold"}}>Email</Text>
                      <Text>{studentDetails?.studentemail || '-'}</Text>
                    </View>
                  </View>

                  <View style={styles.row}>
                    <View style={styles.box}>
                      <Text style={{fontWeight:"bold"}}>Nationality</Text>
                      <Text>{studentDetails?.nationalityname || '-'}</Text>
                    </View>

                    <View style={styles.box}>
                      <Text style={{fontWeight:"bold"}}>Gender</Text>
                      <Text>{studentDetails?.studentgender || '-'}</Text>
                    </View>
                  </View>

                  <View style={styles.row}>
                    <View style={styles.box}>
                      <Text style={{fontWeight:"bold"}}>Date of Birth</Text>
                      <Text>{studentDetails?.studentdob || '-'}</Text>
                    </View>

                    <View style={styles.box}>
                      <Text style={{fontWeight:"bold"}}>Year / Grade</Text>
                      <Text>{studentDetails?.educationParsed?.degree || '-'}</Text>
                    </View>
</View>
                  {/* EDUCATION */}
                  <Text style={styles.sectionTitle}>Educational Details</Text>

                  <View style={styles.row}>
                    <View style={styles.box}>
                      <Text style={{fontWeight:"bold"}}>School</Text>
                      <Text>{studentDetails?.educationParsed?.university || '-'}</Text>
                    </View>

                    <View style={styles.box}>
                      <Text style={{fontWeight:"bold"}}>Curriculum</Text>
                      <Text>{studentDetails?.educationParsed?.specialization || '-'}</Text>
                    </View>
                  </View>

                </ScrollView>
              </>
            ) : profile ? (

              // ✅ ORIGINAL TUTOR UI (100% SAME)
              <>
                <View style={styles.headerRow}>
                  <Text style={styles.title}>Tutor Details</Text>
                  <TouchableOpacity onPress={() => setModalVisible(false)}>
                    <Text style={{fontSize: 18}}>✕</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.topCard}>
                  <View style={styles.profileRow}>
                    <Image source={{uri: profile.imagepath}} style={styles.profileImage} />
                    <View style={{flex: 1}}>
                      <Text style={styles.name}>
                        {profile.firstname} {profile.lastname}
                      </Text>
                      <Text style={styles.email}>{profile.email}</Text>
                    </View>
                  </View>

                  <View style={styles.tagsRow}>
                    <View style={styles.tag}>
                      <Text style={styles.tagText}>
                        Nationality: {profile.nationalityname}
                      </Text>
                    </View>
                    <View style={styles.tag}>
                      <Text style={styles.tagText}>
                        Gender: {profile.gender}
                      </Text>
                    </View>
                  </View>
                </View>

                <ScrollView showsVerticalScrollIndicator={false}>
                  <Text style={styles.sectionTitle}>Personal Details</Text>

                  <View style={styles.row}>
                    <View style={styles.box}>
                      <Text style={styles.label}>Tutor Name</Text>
                      <Text style={styles.value}>
                        {profile.firstname} {profile.lastname}
                      </Text>
                    </View>

                    <View style={styles.box}>
                      <Text style={styles.label}>Email</Text>
                      <Text style={styles.value}>{profile.email}</Text>
                    </View>
                  </View>

                  <View style={styles.row}>
                    <View style={styles.box}>
                      <Text style={styles.label}>Nationality</Text>
                      <Text style={styles.value}>{profile.nationalityname}</Text>
                    </View>

                    <View style={styles.box}>
                      <Text style={styles.label}>Gender</Text>
                      <Text style={styles.value}>{profile.gender}</Text>
                    </View>
                  </View>

                  <Text style={styles.sectionTitle}>Professional Details</Text>

                  <View style={styles.row}>
                    <View style={styles.boxLarge}>
                      <Text style={styles.label}>Headline</Text>
                      <Text style={styles.value}>{profile.headline}</Text>
                    </View>

                    <View style={styles.boxLarge}>
                      <Text style={styles.label}>Introduction</Text>
                      <Text style={styles.value}>{profile.intro}</Text>
                    </View>
                  </View>

                  <View style={styles.boxFull}>
                    <Text style={styles.label}>Bio</Text>
                    <Text style={styles.value}>{profile.motivedesc}</Text>
                  </View>

                  <Text style={styles.sectionTitle}>Subjects</Text>

                  <View style={styles.subjectContainer}>
                    {selectedInstructor?.teachingprofile_subjects?.map(
                      (item: any, index: number) => (
                        <View key={index} style={styles.subjectTag}>
                          <Text style={styles.subjectText}>
                            {item.subjectname}
                          </Text>
                        </View>
                      ),
                    )}
                  </View>
                </ScrollView>
              </>
            ) : null}

          </View>
        </View>
      </Modal>
    </View>
  );
});
const RenderChildPerformance = memo(({item}: {item: IChildPerformance}) => {
  const behaviourrating =
    item.behaviour === 'Excellent'
      ? 5
      : item.behaviour === 'Satisfactory'
      ? 3
      : item.behaviour === 'Very Poor'
      ? 2
      : item.behaviour === 'Poor'
      ? 1
      : 0;
  const engagmentrating =
    item.behaviour === 'Excellent'
      ? 5
      : item.behaviour === 'Satisfactory'
      ? 3
      : item.behaviour === 'Very Poor'
      ? 2
      : item.behaviour === 'Poor'
      ? 1
      : 0;
  const understandingrating =
    item.behaviour === 'Excellent'
      ? 5
      : item.behaviour === 'Satisfactory'
      ? 3
      : item.behaviour === 'Very Poor'
      ? 2
      : item.behaviour === 'Poor'
      ? 1
      : 0;
  const punctualityrating =
    item.behaviour === 'Excellent'
      ? 5
      : item.behaviour === 'Satisfactory'
      ? 3
      : item.behaviour === 'Very Poor'
      ? 2
      : item.behaviour === 'Poor'
      ? 1
      : 0;
  const finalrating =
    item.behaviour === 'Excellent'
      ? 5
      : item.behaviour === 'Satisfactory'
      ? 3
      : item.behaviour === 'Very Poor'
      ? 2
      : item.behaviour === 'Poor'
      ? 1
      : 0;
  return (
    <View
      style={{
        width: normalizeWidth(360),
        minHeight: normalizeHeight(200),
        backgroundColor: AppColors.white,
        marginRight: normalizeHeight(15),
        borderRadius: normalizeFont(8),
        borderColor: AppColors.borderColor,
        borderWidth: 0.9,
        paddingHorizontal: normalizeWidth(15),
        paddingVertical: normalizeHeight(15),
      }}>
      <View
        style={{
          width: '100%',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <CustomText
          fontSize={14}
          fontType="regular"
          text={`By: ${item.teachername}`}
          color={AppColors.black}
        />
        <CustomText
          fontSize={14}
          fontType="regular"
          text={moment(item.created_at, 'YYYY-MM-DD').format('YYYY-MM-DD')}
          color={AppColors.black}
        />
      </View>
      <View
        style={{
          width: '100%',
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: normalizeHeight(20),
        }}>
        {/* <Progress.Circle size={30} indeterminate={true} /> */}
        <Progress.Circle
          size={normalizeFont(60)}
          progress={
            item.behaviour === 'Excellent'
              ? 1
              : item.behaviour === 'Satisfactory'
              ? 0.7
              : item.behaviour === 'Very Poor'
              ? 0
              : item.behaviour === 'Poor'
              ? 0.2
              : 0.2
          }
          // showsText={true}
          color="#4A90E2"
          thickness={5}
          borderWidth={0}
          unfilledColor="#e0e0e0"
          // formatText={(progress: any) => `${Math.round(progress * 100)}%`}
        />
      </View>
      {/* all message of start man view  */}
      <View
        style={{
          width: '100%',
          marginTop: normalizeHeight(20),
        }}>
        {/* start view  */}

        <View
          style={{
            width: '100%',
            marginTop: normalizeHeight(7),
          }}>
          <View
            style={{
              flexDirection: 'row',
              // alignItems: 'center',
            }}>
            <CustomText
              fontSize={14}
              fontType="regular"
              text={'Behaviour: '}
              color={AppColors.black}
            />
            <CustomText
              fontSize={14}
              fontType="regular"
              text={item.behaviour}
              color={AppColors.black}
              style={{
                marginRight: normalizeWidth(5),
              }}
            />
            {[...Array(5)].map((_, index) => (
              <Icon
                key={index}
                name={'star'}
                size={normalizeFont(16)}
                color={
                  index < behaviourrating
                    ? AppColors.darkYellow
                    : AppColors.borderColor
                }
              />
            ))}
          </View>
        </View>
        {/* engagment */}
        <View
          style={{
            width: '100%',
            marginTop: normalizeHeight(7),
          }}>
          <View
            style={{
              flexDirection: 'row',
              // alignItems: 'center',
            }}>
            <CustomText
              fontSize={14}
              fontType="regular"
              text={'Engagment: '}
              color={AppColors.black}
            />
            <CustomText
              fontSize={14}
              fontType="regular"
              text={item.behaviour}
              color={AppColors.black}
              style={{
                marginRight: normalizeWidth(5),
              }}
            />
            {[...Array(5)].map((_, index) => (
              <Icon
                key={index}
                name={'star'}
                size={normalizeFont(16)}
                color={
                  index < engagmentrating
                    ? AppColors.darkYellow
                    : AppColors.borderColor
                }
              />
            ))}
          </View>
        </View>
        {/* understanding  */}
        <View
          style={{
            width: '100%',
            marginTop: normalizeHeight(7),
          }}>
          <View
            style={{
              flexDirection: 'row',
              // alignItems: 'center',
            }}>
            <CustomText
              fontSize={14}
              fontType="regular"
              text={'Understanding: '}
              color={AppColors.black}
            />
            <CustomText
              fontSize={14}
              fontType="regular"
              text={item.behaviour}
              color={AppColors.black}
              style={{
                marginRight: normalizeWidth(5),
              }}
            />
            {[...Array(5)].map((_, index) => (
              <Icon
                key={index}
                name={'star'}
                size={normalizeFont(16)}
                color={
                  index < understandingrating
                    ? AppColors.darkYellow
                    : AppColors.borderColor
                }
              />
            ))}
          </View>
        </View>
        {/* punctuality  */}
        <View
          style={{
            width: '100%',
            marginTop: normalizeHeight(7),
          }}>
          <View
            style={{
              flexDirection: 'row',
              // alignItems: 'center',
            }}>
            <CustomText
              fontSize={14}
              fontType="regular"
              text={'Punctuality: '}
              color={AppColors.black}
            />
            <CustomText
              fontSize={14}
              fontType="regular"
              text={item.behaviour}
              color={AppColors.black}
              style={{
                marginRight: normalizeWidth(5),
              }}
            />
            {[...Array(5)].map((_, index) => (
              <Icon
                key={index}
                name={'star'}
                size={normalizeFont(16)}
                color={
                  index < punctualityrating
                    ? AppColors.darkYellow
                    : AppColors.borderColor
                }
              />
            ))}
          </View>
        </View>
        {/* final Grade */}
        <View
          style={{
            width: '100%',
            marginTop: normalizeHeight(7),
          }}>
          <View
            style={{
              flexDirection: 'row',
              // alignItems: 'center',
            }}>
            <CustomText
              fontSize={14}
              fontType="regular"
              text={'Final Grade: '}
              color={AppColors.black}
            />
            <CustomText
              fontSize={14}
              fontType="regular"
              text={item.behaviour}
              color={AppColors.black}
              style={{
                marginRight: normalizeWidth(5),
              }}
            />
            {[...Array(5)].map((_, index) => (
              <Icon
                key={index}
                name={'star'}
                size={normalizeFont(16)}
                color={
                  index < finalrating
                    ? AppColors.darkYellow
                    : AppColors.borderColor
                }
              />
            ))}
          </View>
        </View>
        {/* decription */}
        <View
          style={{
            width: '100%',
            backgroundColor: AppColors.borderColor,
            borderRadius: normalizeFont(4),
            paddingHorizontal: normalizeWidth(10),
            paddingVertical: normalizeHeight(5),
            marginTop: normalizeHeight(15),
          }}>
          <CustomText
            fontSize={12}
            fontType="regular"
            text={item.teacher_feedback}
            color={AppColors.white}
          />
        </View>
      </View>
    </View>
  );
});
const ChildSection = memo((props: IChildProps) => {
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  return (
    <View
      style={{
        width: '100%',
        paddingHorizontal: normalizeWidth(5),
        marginTop: normalizeHeight(20),
      }}>
      <View
        style={{
          width: '100%',
        }}>
        <View
          style={{
            width: '100%',
            alignSelf: 'center',
          }}>
          {props.isShowChildSection && (
            <>
              <View
                style={{
                  width: '100%',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                <CustomText
                  fontSize={18}
                  text={'Your Children'}
                  fontType={'semiBold'}
                  color={AppColors.black}
                />
                <TouchableOpacity
                  onPress={props.onpressHideChildSection}
                  activeOpacity={activeOpacity}>
                  <Feather name="x" size={normalizeFont(20)} color="#000" />
                </TouchableOpacity>
              </View>
              <CustomText
                fontSize={13}
                text={`These are your Children Accounts. Add your Children email to view their progress.`}
                fontType={'medium'}
                color={AppColors.black}
                style={{
                  marginTop: normalizeHeight(5),
                  width: '95%',
                }}
              />
              {!props.isSentInvite ? (
                <View
                  style={{
                    width: '100%',
                    alignItems: 'center',
                    backgroundColor: '#38BDF8',
                    borderRadius: normalizeFont(7),
                    paddingVertical: normalizeHeight(30),
                    justifyContent: 'center',
                  }}>
                  <CustomText
                    fontSize={16}
                    text={`Ready to add your child`}
                    fontType={'bold'}
                    color={AppColors.black}
                    style={{
                      marginTop: normalizeHeight(5),
                      width: '95%',
                      textAlign: 'center',
                    }}
                  />

                  <CustomText
                    fontSize={12}
                    text={`Click "Add a child" to create a new account for your child or connect to an existing account`}
                    fontType={'medium'}
                    color={AppColors.white}
                    style={{
                      marginTop: normalizeHeight(5),
                      width: '85%',
                      textAlign: 'center',
                    }}
                  />
                  {props.isAddChild ? (
                    <View
                      style={{
                        width: '100%',
                        alignItems: 'center',
                        marginTop: normalizeHeight(15),
                      }}>
                      <TextInput
                        value={props.childEmail}
                        placeholder="Child Email Address"
                        placeholderTextColor={AppColors.placeholder}
                        style={{
                          width: '90%',
                          alignSelf: 'center',
                          color: AppColors.black,
                          fontSize: normalizeFont(14),
                          backgroundColor: AppColors.white,
                          textAlign: 'center',
                          borderRadius: normalizeFont(6),
                        }}
                        onChangeText={text => {
                          props.onChangeChildEmail(text);
                        }}
                      />

                      <TouchableOpacity
                        onPress={props.onPressSentinvite}
                        activeOpacity={activeOpacity}
                        style={{
                          width: normalizeWidth(100),
                          height: normalizeHeight(40),
                          backgroundColor: AppColors.blueText,
                          marginTop: normalizeHeight(20),
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderRadius: normalizeFont(6),
                        }}>
                        <CustomText
                          fontSize={12}
                          fontType="medium"
                          text={'Sent Invite'}
                          color={AppColors.white}
                        />
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <TouchableOpacity
                      activeOpacity={activeOpacity}
                      onPress={props.onAddAnotherChild}
                      style={{
                        width: normalizeWidth(100),
                        height: normalizeHeight(40),
                        backgroundColor: AppColors.blueText,
                        marginTop: normalizeHeight(15),
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: normalizeFont(6),
                      }}>
                      <CustomText
                        fontSize={13}
                        text={`Add a child`}
                        fontType={'medium'}
                        color={AppColors.white}
                      />
                    </TouchableOpacity>
                  )}
                </View>
              ) : (
                <View
                  style={{
                    width: '100%',
                    alignItems: 'center',
                    backgroundColor: '#38BDF8',
                    borderRadius: normalizeFont(7),
                    paddingVertical: normalizeHeight(30),
                    justifyContent: 'center',
                  }}>
                  <CustomText
                    fontSize={16}
                    text={props.childEmail}
                    fontType={'bold'}
                    color={AppColors.white}
                    style={{
                      marginTop: normalizeHeight(5),
                      width: '95%',
                      textAlign: 'center',
                    }}
                  />
                  <CustomText
                    fontSize={14}
                    // text={`We invited ${props.childEmail} and are waiting for a response.`}
                    text={`The invitation has been sent Successfully.`}
                    fontType={'medium'}
                    color={AppColors.white}
                    style={{
                      marginTop: normalizeHeight(2),
                      width: '95%',
                      textAlign: 'center',
                    }}
                  />
                  <View
                    style={{
                      width: '100%',
                      alignItems: 'flex-end',
                      paddingRight: normalizeWidth(20),
                      marginTop: normalizeHeight(10),
                    }}>
                    <TouchableOpacity
                      activeOpacity={activeOpacity}
                      onPress={props.onPressAnotherChild}
                      style={{
                        width: normalizeWidth(100),
                        height: normalizeHeight(40),
                        backgroundColor: AppColors.blueText,
                        marginTop: normalizeHeight(15),
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: normalizeFont(6),
                      }}>
                      <CustomText
                        fontSize={13}
                        text={`Add Another `}
                        fontType={'medium'}
                        color={AppColors.white}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              )}

              {props.childListorignal.length > 0 && (
                <View
                  style={{
                    width: '100%',
                    backgroundColor: '#DBEAFE',
                    paddingVertical: normalizeHeight(20),
                    borderRadius: normalizeFont(6),
                    paddingHorizontal: normalizeWidth(10),
                    marginTop: normalizeHeight(20),
                  }}>
                  <CustomText
                    fontSize={18}
                    fontType="bold"
                    text={'All Requests'}
                    color={AppColors.black}
                  />

                  {props.childListorignal.map((item, index) => {
                    return (
                      <View
                        style={{
                          width: '100%',
                          marginTop: normalizeHeight(10),
                        }}>
                        <View
                          style={{
                            width: '100%',
                            // flexDirection: 'row',
                            // alignItems: 'center',
                            // justifyContent: 'space-between',
                            // backgroundColor: 'red',
                          }}>
                          {item.status === 'Accepted' ? (
                            <View
                              style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                              }}>
                              <CustomText
                                fontSize={12}
                                fontType="regular"
                                text={`Request accepted by ${item.firstname} ${item.lastname}`}
                                color={AppColors.black}
                                style={{
                                  width: '60%',
                                }}
                              />
                              <View
                                style={{
                                  width: normalizeWidth(70),
                                  height: normalizeHeight(40),
                                  borderColor: '#4ade80',
                                  backgroundColor: 'rgba(22, 163, 74, 0.2)',
                                  borderWidth: 0.6,
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  borderRadius: normalizeFont(5),
                                }}>
                                <CustomText
                                  fontSize={11}
                                  fontType="light"
                                  text={'Accepted'}
                                  color={'#16a34a'}
                                />
                              </View>
                              <TouchableOpacity
                                activeOpacity={activeOpacity}
                                onPress={() => {
                                  props.onPressDeleteChild(item.request_id);
                                }}
                                style={{
                                  width: normalizeWidth(50),
                                  height: normalizeHeight(40),
                                  borderColor: AppColors.danger,
                                  backgroundColor: AppColors.white,
                                  borderWidth: 0.6,
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  borderRadius: normalizeFont(5),
                                }}>
                                <Feather
                                  name="trash-2"
                                  size={normalizeFont(15)}
                                  color={AppColors.danger}
                                />
                              </TouchableOpacity>
                            </View>
                          ) : (
                            <View
                              style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                              }}>
                              <CustomText
                                fontSize={12}
                                fontType="regular"
                                text={`Request sent to ${item.firstname} ${item.lastname}`}
                                color={AppColors.black}
                                style={{
                                  width: '60%',
                                }}
                              />
                              <View
                                style={{
                                  width: normalizeWidth(70),
                                  height: normalizeHeight(40),
                                  borderColor: '#facc15',
                                  backgroundColor: 'rgba(250, 204, 21, 0.2)',
                                  borderWidth: 0.6,
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  borderRadius: normalizeFont(5),
                                }}>
                                <CustomText
                                  fontSize={11}
                                  fontType="light"
                                  text={item.status}
                                  color={'#ca8a04'}
                                />
                              </View>
                              <TouchableOpacity
                                activeOpacity={activeOpacity}
                                onPress={() => {
                                  props.onPressDeleteChild(item.request_id);
                                }}
                                style={{
                                  width: normalizeWidth(50),
                                  height: normalizeHeight(40),
                                  borderColor: AppColors.danger,
                                  backgroundColor: AppColors.white,
                                  borderWidth: 0.6,
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  borderRadius: normalizeFont(5),
                                }}>
                                <Feather
                                  name="trash-2"
                                  size={normalizeFont(15)}
                                  color={AppColors.danger}
                                />
                              </TouchableOpacity>
                            </View>
                          )}
                        </View>
                      </View>
                    );
                  })}
                </View>
              )}
            </>
          )}

          {/* selected child */}
          {props.selectedChild && (
            <>
              <CustomText
                fontSize={18}
                fontType="bold"
                text={'Selected Child'}
                color={AppColors.black}
                style={{
                  marginTop: normalizeHeight(10),
                }}
              />

              <View style={styles.textInpuViews}>
                <TouchableOpacity
                  style={styles.dropDownView}
                  activeOpacity={activeOpacity}
                  onPress={() => {
                    props.onShowChildDropDown();
                  }}>
                  <CustomText
                    fontSize={14}
                    fontType="regular"
                    text={
                      props.selectedChild?.childName
                        ? props.selectedChild?.childName
                        : ''
                    }
                    color={AppColors.black}
                  />
                  <Icon
                    name="arrow-drop-down"
                    size={normalizeFont(25)}
                    color={AppColors.black}
                  />
                </TouchableOpacity>
              </View>
            </>
          )}

          {!props.isShowChildSection && (
            <TouchableOpacity
              activeOpacity={activeOpacity}
              onPress={props.onpressShowChildSection}
              style={{
                width: normalizeWidth(250),
                height: normalizeHeight(50),
                backgroundColor: AppColors.lightBlueText,
                borderRadius: normalizeFont(5),
                alignItems: 'center',
                justifyContent: 'center',
                alignSelf: 'center',
              }}>
              <CustomText
                fontSize={14}
                fontType="medium"
                text={'Add another child'}
                color={AppColors.white}
              />
              
            </TouchableOpacity>
          )}
           {!props.isShowChildSection && (
            <TouchableOpacity
              activeOpacity={activeOpacity}
             onPress={() => {
  console.log("Pressed");
  setShowRegisterModal(true);
}}
              style={{
                width: normalizeWidth(250),
                height: normalizeHeight(50),
                marginTop: normalizeHeight(10),
                backgroundColor: "#4ee44e",
                borderRadius: normalizeFont(5),
                borderColor: AppColors.lightBlueText,
                borderWidth: 0.8,
                alignItems: 'center',
                justifyContent: 'center',
                alignSelf: 'center',
              }}>
              <CustomText
                fontSize={14}
                fontType="medium"
                text={'Signup on Behalf of Your Child'}
                color={AppColors.white}
              />
              
            </TouchableOpacity>
          )}
           {showRegisterModal && (
  <RegisterModal
    visible={showRegisterModal}
    onClose={() => setShowRegisterModal(false)}
  />
)}
        </View>
       
      </View>
     
    </View>
  );
});

const DashBoard = (props: IProps) => {
  const performanceData = [
    {value: props.totalPercentageAssignment, color: '#F37AB4'},
    {
      value: 100 - props.totalPercentageAssignment,
      color: 'rgba(243, 122, 180, 0.2)',
    },
  ];

  const checkIsAccepted = (parentRequestlist: IChild[]) => {
    const result = parentRequestlist.every(item => item.status === 'Accepted');
    return !result;
  };
  interface IRatingRender {
    item: ITeacherRating;
  }

  const RenderRating = (props: IRatingRender) => {
    return (
      <View style={styles.renderRatingView}>
        <Image
          source={{uri: props.item.imagepath}}
          style={{
            width: normalizeWidth(40),
            height: normalizeWidth(40),
            borderRadius: 100,
          }}
          resizeMode="contain"
        />
        <CustomText
          fontSize={18}
          fontType="medium"
          text={props.item.studentname}
          color={AppColors.black}
          style={{
            marginVertical: normalizeHeight(15),
          }}
        />
        <View style={{flexDirection: 'row'}}>
          {[...Array(5)].map((_, index) => (
            <FontAwesome
              key={index}
              name="star"
              size={normalizeFont(20)}
              color={
                index < props.item.rating
                  ? AppColors.darkYellow
                  : AppColors.borderColor
              }
              style={{marginRight: normalizeWidth(7)}}
            />
          ))}
        </View>
        <CustomText
          fontSize={12}
          fontType="regular"
          text={props.item.review}
          color={AppColors.black}
          style={{
            marginVertical: normalizeHeight(20),
            textAlign: 'center',
          }}
        />
      </View>
    );
  };
  interface IRatingprops {
    teacherRating: ITeacherRating[];
  }
  const RatingSection = (props: IRatingprops) => {
    return (
      <View style={styles.ratingMainView}>
        <CustomText
          fontSize={16}
          fontType="bold"
          text={`What my students say`}
          color={AppColors.mainHeading}
          style={{
            marginVertical: normalizeHeight(20),
          }}
        />
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={props.teacherRating}
          renderItem={({item}) => {
            return <RenderRating item={item} />;
          }}
        />
      </View>
    );
  };

  const expiryDate =
    props.monhltySubsription.length > 0
      ? props.monhltySubsription[0]?.stripe_subscription?.items.data[0]
          ?.current_period_end
      : 0;

  const expirationDate = moment.unix(expiryDate);
  const formattedExpiration = expirationDate.format('ddd MMM YYYY');
  const today = moment();
  const daysRemaining = expirationDate.diff(today, 'days');
  return (
    <SafeAreaView edges={['top']} style={{flex: 1}}>
      <View style={styles.mainConatiner}>
        <Header
          userInfo={props.userInfo}
          haveaChildren={props.haveaChildren}
          onPressBookTeacher={props.onPressBookTeacher}
          onPressSideMenu={props.onPressSideMenu}
          onPressNotification={props.onPressNotification}
        />

        <Loader loading={props.loading} isnotTransparent />

        <ManageSubscriptionPopup
          isVisible={props.isShowManagePlanPopup}
          onHidePopUp={props.onHideManagePlanPopup}
          onCancelledPlan={props.onCancelledPlan}
          status={props.monhltySubsription[0]?.status}
          remainingSessions={`You still have ${props.monhltySubsription[0]?.remaining_bookings} sessions to book before your next billing date.`}
          monthsSessionCounts={`${props.monhltySubsription[0]?.used_bookings}/${props.monhltySubsription[0]?.no_of_products}`}
        />

        <SubscriptionDetailPopup
          isVisible={props.isShowSubsDetailsPopup}
          subsriptionDetails={props.subsriptionDetails}
          monhltySubsription={props.monhltySubsription}
          onHidePopUp={props.onHidePlanDetails}
          status={props.monhltySubsription[0]?.status}
          onSelectDownloadInVoice={props.onSelectDownloadInVoice}
        />
        <CustomDropdown<ISelectedChild>
          isVisible={props.isShowChildDropDown}
          data={props.childList}
          labelKey="childName"
          selectedItem={props.selectedChild}
          onSelect={props.handleSelectDropDownItem}
          placeholder=""
          onhideDropDown={props.onhideDropDownchild}
        />
        <ScrollView
          style={{marginBottom: 100}}
          refreshControl={
            <RefreshControl
              refreshing={props.loading}
              onRefresh={props.onRefresh}
            />
          }>
          <View style={styles.innerConatiner}>
            <MainBanner userInfo={props.userInfo} />

            {props.counts && (
              <View
                style={{
                  marginTop: normalizeHeight(22),
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginHorizontal: normalizeWidth(10),
                }}>
                <InfoCard counts={props.counts} userInfo={props.userInfo} />
              </View>
            )}

            {props.userInfo?.roleid === 3 &&
              props.parentRequestlist.length > 0 &&
              checkIsAccepted(props.parentRequestlist) && (
                <View
                  style={{
                    width: '100%',
                    backgroundColor: '#38BDF8',
                    borderRadius: normalizeFont(7),
                    paddingVertical: normalizeHeight(30),
                    alignItems: 'center',
                    marginTop: normalizeHeight(20),
                  }}>
                  <CustomText
                    fontSize={14}
                    text={`${props.parentRequestlist[0]?.firstname} ${props.parentRequestlist[0]?.firstname} wants to register as your parent:`}
                    fontType={'bold'}
                    color={AppColors.mainHeading}
                  />
                  <View
                    style={{
                      width: '100%',
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginTop: normalizeHeight(30),
                    }}>
                    <TouchableOpacity
                      activeOpacity={activeOpacity}
                      onPress={() => {
                        props.onPressAcceptRequest(props.parentRequestlist[0]);
                      }}
                      style={{
                        width: normalizeWidth(150),
                        height: normalizeHeight(60),
                        borderColor: '#16a34a',
                        borderWidth: 1,
                        borderRadius: normalizeFont(6),
                        backgroundColor: '#16a34a',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                      <CustomText
                        fontSize={14}
                        text={'Accept as Parent'}
                        fontType={'medium'}
                        color={AppColors.white}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity
                      activeOpacity={activeOpacity}
                      onPress={() => {
                        props.onPressDenyRequest(props.parentRequestlist[0]);
                      }}
                      style={{
                        width: normalizeWidth(150),
                        height: normalizeHeight(60),
                        borderColor: AppColors.danger,
                        borderWidth: 1,
                        borderRadius: normalizeFont(6),
                        backgroundColor: 'rgba(248, 113, 113, 0.6)',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginLeft: normalizeWidth(10),
                      }}>
                      <CustomText
                        fontSize={14}
                        text={'Deny Request'}
                        fontType={'medium'}
                        color={AppColors.danger}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              )}

              {props.userInfo?.roleid === 2 && (
  <View
    style={{
      marginTop: 15,
      backgroundColor: '#fff',
      borderRadius: 12,
      padding: 10,
    }}>

    <CustomText
      text="Click to See Whiteboard Tutorial"
      fontSize={12}
      fontType="bold"
      style={{marginBottom: 4}}
    />

    <YoutubePlayer
      height={200}
      play={false}
      videoId={'SNoNaAbcsI4'}
    />

    <CustomText
      text="Watch the full step-by-step whiteboard guide."
      fontSize={12}
      color="#000000"
      fontType={'bold'}
      style={{marginTop: 6}}
    />
  </View>
)}

            {/* upcomming */}
            {props.userInfo?.roleid !== 4 && (
              <View style={styles.upComingContainer}>
                <View style={styles.upCommingInnerContainer}>
                  <View>
                    <CustomText
                      fontSize={14}
                      text={'Upcoming Sessions'}
                      fontType={'bold'}
                      color={AppColors.mainHeading}
                    />

                    {props.upcommingSessions.length > 0 && (
                      <CustomText
                        fontSize={14}
                        text={moment(
                          props.upcommingSessions[0]?.bookdate,
                          'YYYY-MM-DD',
                        ).format('D MMM YYYY, dddd')}
                        fontType={'bold'}
                        color="#908F8C"
                        style={{marginTop: normalizeHeight(5)}}
                      />
                    )}
                  </View>
                </View>

                <FlatList
                  data={props.upcommingSessions}
                  contentContainerStyle={{marginTop: normalizeHeight(24)}}
                  renderItem={({item, index}) => (
                    <UpCommingsessionCard
                      item={item}
                      index={index}
                      userInfo={props.userInfo}
                      onPressJoinSession={props.onPressJoinSession}
                    />
                  )}
                  keyExtractor={(item, index) => index.toString()}
                  ListEmptyComponent={() => {
                    return (
                      <View
                        style={{
                          width: '100%',
                          alignItems: 'center',
                          justifyContent: 'center',
                          minHeight: normalizeHeight(300),
                        }}>
                        <CustomText
                          fontSize={14}
                          text={
                            props.userInfo?.roleid === 3
                              ? AppMessages.noSession
                              : AppMessages.noassignedSession
                          }
                          fontType={'bold'}
                          color={AppColors.black}
                        />
                      </View>
                    );
                  }}
                />
              </View>
            )}
            {props.userInfo?.roleid === 4 && (
              <ChildSection
                childList={props.childList}
                isAddChild={props.isAddChild}
                childEmail={props.childEmail}
                isShowChildSection={props.isShowChildSection}
                isSentInvite={props.isSentInvite}
                childListorignal={props.childListorignal}
                showChildEmailField={props.showChildEmailField}
                childPerformance={props.childPerformance}
                selectedChild={props.selectedChild}
                onShowChildDropDown={props.onShowChildDropDown}
                onAddAnotherChild={props.onAddAnotherChild}
                onHideChildAdd={props.onHideChildAdd}
                onpressaddChild={props.onpressaddChild}
                onChangeChildEmail={props.onChangeChildEmail}
                onPressSentinvite={props.onPressSentinvite}
                onPressDeleteChild={props.onPressDeleteChild}
                onPressAnotherChild={props.onPressAnotherChild}
                onpressHideChildSection={props.onpressHideChildSection}
                onpressShowChildSection={props.onpressShowChildSection}
              />
            )}
            {/* upcoming deadlines  */}
            {props.userInfo?.roleid !== 4 &&
              props.allAssignments.length > 0 && (
                <UpcomingDeadlines
                  allAssignments={props.allAssignments}
                  onDownloadFile={props.onDownloadFile}
                />
              )}

            {(props.userInfo?.roleid === 3 || props.userInfo?.roleid === 4) && (
              <View
                style={{
                  width: '100%',
                  minHeight: normalizeHeight(200),
                  elevation: 2,
                  backgroundColor: '#fff',
                  marginTop: normalizeHeight(20),
                  borderRadius: normalizeFont(15),
                  alignItems: 'center',
                  paddingVertical: normalizeHeight(10),
                  // paddingHorizontal:  normalizeHeight(15),
                 
                }}>
                  <View
                  style={{flexDirection:"row"}}
                  >
                    <View 
                    style={{marginRight:normalizeHeight(10)}}
                    >
                  <Image 
                   source={require('../../assets/images/popupicons/credit-card-icon.png')}
                                  style={{
                                    width: normalizeWidth(32),
                                    height: normalizeWidth(32),
                                   
                                  }}
                                  resizeMode="contain"
                  />
                  </View>
                <CustomText
              //  style={{ alignSelf: 'center',}}
                  fontSize={20}
                  fontType="bold"
                  text={'Block Booking Credits'}
                />
</View>
                <View
                  style={{
                    width: '90%',
                    // paddingHorizontal: normalizeWidth(30),
                    paddingVertical: normalizeHeight(17),
                    backgroundColor: '#e3e2e2ff',
                    borderRadius: normalizeFont(10),
                    marginVertical: normalizeHeight(10),
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingHorizontal: normalizeWidth(15),
                  }}>
                  <CustomText
                    fontSize={13}
                    fontType="bold"
                    text={'Total Credits'}
                  />
                  <CustomText
                    fontSize={13}
                    fontType="bold"
                    text={
                      props.monhltySubsription?.length === 0
                        ? '0'
                        : props.monhltySubsription[0]?.used_bookings +
                          props.monhltySubsription[0]?.remaining_bookings
                    }
                  />
                </View>
                <View
                  style={{
                    width: '90%',
                    // paddingHorizontal: normalizeWidth(30),
                    paddingVertical: normalizeHeight(17),
                    backgroundColor: '#e3e2e2ff',
                    borderRadius: normalizeFont(10),
                    marginVertical: normalizeHeight(10),
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingHorizontal: normalizeWidth(15),
                  }}>
                  <CustomText
                    fontSize={13}
                    fontType="bold"
                    text={'Remaining Credits'}
                  />
                  <CustomText
                    fontSize={13}
                    fontType="bold"
                    text={
                      props.monhltySubsription?.length === 0
                        ? '0'
                        : props.monhltySubsription[0]?.remaining_bookings
                    }
                  />
                </View>

                {props.monhltySubsription[0]?.status?.toLowerCase() ===
                  'ative' && (
                  <>
                    <View
                      style={{
                        backgroundColor: '#c6ecc4ff',
                        // alignSelf: 'flex-start',
                        paddingVertical: normalizeHeight(13),
                        paddingHorizontal: normalizeWidth(20),
                        borderRadius: 100,
                        marginLeft: normalizeWidth(20),
                        marginTop: normalizeHeight(5),
                      }}>
                      <CustomText
                        fontSize={13}
                        fontType="bold"
                        text={`${daysRemaining} days left`}
                      />
                    </View>
                    <CustomText
                      fontSize={16}
                      fontType="bold"
                      text={`Valid up to ${formattedExpiration}`}
                      style={{
                        marginTop: normalizeHeight(10),
                      }}
                    />
                  </>
                )}

                {props.monhltySubsription.length === 0 && (
                  <TouchableOpacity
                    activeOpacity={activeOpacity}
                    onPress={props.onpressSubscribeNow}
                    style={{
                      paddingHorizontal: normalizeWidth(20),
                      paddingVertical: normalizeHeight(10),
                      borderRadius: 100,
                      borderWidth: 0.8,
                      borderColor: AppColors.lightBlueText,
                      marginTop: normalizeHeight(13),
                    }}>
                    <CustomText
                      fontSize={14}
                      fontType="bold"
                      text={'Book Credits Now'}
                      color={AppColors.lightBlueText}
                    />
                  </TouchableOpacity>
                )}
              </View>
            )}

            {(props.userInfo?.roleid === 3 || props.userInfo?.roleid === 4) && (
              <>
                {props.monhltySubsription.length === 0 ? (
                  <View
                    style={{
                      width: '100%',
                      height: normalizeHeight(200),
                      elevation: 2,
                      backgroundColor: '#fff',
                      marginTop: normalizeHeight(20),
                      borderRadius: normalizeFont(15),
                      alignItems: 'center',
                      paddingVertical: normalizeHeight(10),
                    }}>
                        <View
                  style={{flexDirection:"row"}}
                  >
                  <View 
                    style={{marginRight:normalizeHeight(10)}}
                    >
                  <Image 
                   source={require('../../assets/images/popupicons/credit-card-icon.png')}
                                  style={{
                                    width: normalizeWidth(32),
                                    height: normalizeWidth(32),
                                   
                                  }}
                                  resizeMode="contain"
                  />
                  </View>
                    <CustomText
                      fontSize={20}
                      fontType="bold"
                      text={'Monthly Subscription'}
                    />
                    </View>
                    {props.monhltySubsription.length === 0 ? (
                      <View
                        style={{
                          paddingHorizontal: normalizeWidth(30),
                          paddingVertical: normalizeHeight(10),
                          backgroundColor: '#e8d5deff',
                          borderRadius: 100,
                          marginVertical: normalizeHeight(10),
                        }}>
                        <CustomText
                          fontSize={11}
                          fontType="bold"
                          text={'No Subscription found'}
                          color="red"
                        />
                      </View>
                    ) : (
                      ''
                    )}

                    <TouchableOpacity
                      activeOpacity={activeOpacity}
                      onPress={props.onpressSubscribeNow}
                      style={{
                        paddingHorizontal: normalizeWidth(20),
                        paddingVertical: normalizeHeight(10),
                        borderRadius: 100,
                        borderWidth: 0.8,
                        borderColor: AppColors.lightBlueText,
                        marginTop: normalizeHeight(20),
                      }}>
                      <CustomText
                        fontSize={14}
                        fontType="bold"
                        text={'Subscribe Now'}
                        color={AppColors.lightBlueText}
                      />
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View
                    style={{
                      width: '100%',
                      minHeight: normalizeHeight(200),
                      elevation: 1,
                      backgroundColor: '#fff',
                      marginTop: normalizeHeight(20),
                      borderRadius: normalizeFont(7),
                      alignItems: 'center',
                      paddingVertical: normalizeHeight(10),
                    }}>
                    <View
                      style={{
                        width: '100%',
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingHorizontal: normalizeWidth(15),
                      }}>
                      <CustomText
                        fontSize={16}
                        fontType="bold"
                        text={'Monthly Subscription'}
                      />

                      <View
                        style={{
                          paddingHorizontal: normalizeWidth(20),
                          paddingVertical: normalizeHeight(10),
                          backgroundColor:
                            props.monhltySubsription[0]?.status?.toLowerCase() ===
                            'active'
                              ? '#ebf3f0ff'
                              : '#e8d5deff',
                          borderRadius: 100,
                          marginVertical: normalizeHeight(10),
                        }}>
                        <CustomText
                          fontSize={11}
                          fontType="bold"
                          text={
                            props.monhltySubsription[0]?.status?.toLowerCase() ===
                            'active'
                              ? 'Active'
                              : props.monhltySubsription[0]?.status?.toLowerCase() ===
                                'canceled'
                              ? 'Cancelled'
                              : props.monhltySubsription[0]?.is_expired
                              ? 'Expired'
                              : ''
                          }
                          color={
                            props.monhltySubsription[0]?.status?.toLowerCase() ===
                            'active'
                              ? '#134406ff'
                              : 'red'
                          }
                        />
                      </View>
                    </View>

                    <View
                      style={{
                        width: '100%',
                        paddingHorizontal: normalizeWidth(15),
                      }}>
                      {/* plan */}
                      <View
                        style={{
                          width: '100%',
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginTop: normalizeHeight(20),
                        }}>
                        <CustomText
                          fontSize={16}
                          fontType="regular"
                          text={'Plan'}
                        />

                        <CustomText
                          fontSize={16}
                          fontType="bold"
                          text={props.monhltySubsription[0].package_name
                            .split('.')[0]
                            .slice(0, 9)}
                        />
                      </View>
                      {/* price */}
                      <View
                        style={{
                          width: '100%',
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginTop: normalizeHeight(10),
                        }}>
                        <CustomText
                          fontSize={16}
                          fontType="regular"
                          text={'Price'}
                        />

                        <CustomText
                          fontSize={16}
                          fontType="bold"
                          text={`${
                            props.monhltySubsription[0]?.package_price
                          } ${props.monhltySubsription[0]?.stripe_subscription?.plan.currency?.toLocaleUpperCase()}/${
                            props.monhltySubsription[0]?.stripe_subscription
                              ?.plan.interval
                          }`}
                        />
                      </View>
                      {/* session this  month  */}
                      <View
                        style={{
                          width: '100%',
                          flexDirection: 'row',
                          alignItems: 'flex-end',
                          justifyContent: 'space-between',
                          marginTop: normalizeHeight(-20),
                        }}>
                        <CustomText
                          fontSize={16}
                          fontType="regular"
                          text={'Sessions of this month'}
                        />

                        <CustomText
                          fontSize={16}
                          fontType="bold"
                          text={`
                    ${props.monhltySubsription[0]?.used_bookings}/${props.monhltySubsription[0]?.no_of_products}`}
                        />
                      </View>
                    </View>
                    <View
                      style={{
                        width: '100%',
                        paddingHorizontal: normalizeWidth(20),
                        marginTop: normalizeHeight(10),
                      }}>
                      <CustomText
                        fontSize={16}
                        fontType="regular"
                        text={`You still have ${props.monhltySubsription[0]?.remaining_bookings} sessions to book before your next billing date.`}
                        style={{
                          width: '100%',
                          textAlign: 'center',
                        }}
                      />
                    </View>

                    <View
                      style={{
                        width: '100%',
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingHorizontal: normalizeWidth(10),
                      }}>
                      <TouchableOpacity
                        activeOpacity={activeOpacity}
                        onPress={props.onPressManagePlan}
                        style={{
                          paddingHorizontal: normalizeWidth(20),
                          paddingVertical: normalizeHeight(10),
                          borderRadius: 100,
                          borderWidth: 0.8,
                          borderColor: AppColors.lightBlueText,
                          marginTop: normalizeHeight(20),
                        }}>
                        <CustomText
                          fontSize={14}
                          fontType="bold"
                          text={'Manage Plan'}
                          color={AppColors.lightBlueText}
                        />
                      </TouchableOpacity>
                      <TouchableOpacity
                        activeOpacity={activeOpacity}
                        onPress={props.onViewPlanDetails}
                        style={{
                          paddingHorizontal: normalizeWidth(20),
                          paddingVertical: normalizeHeight(10),
                          borderRadius: 100,
                          borderWidth: 0.8,
                          borderColor: AppColors.lightBlueText,
                          marginTop: normalizeHeight(20),
                          backgroundColor: AppColors.lightBlueText,
                        }}>
                        <CustomText
                          fontSize={14}
                          fontType="bold"
                          text={'View Details'}
                          color={AppColors.white}
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                )}
              </>
            )}
            {/*  Course Instrucutor*/}
            {props.bookedteachersList.length > 0 && (
              <CourseInsctructor
                bookedteachersList={props.bookedteachersList}
                userInfo={props.userInfo}
              />
            )}
            {props.teacherRating && props.teacherRating?.length > 0 && (
              <RatingSection teacherRating={props.teacherRating} />
            )}

            <View
              style={{
                marginTop: normalizeHeight(80),
              }}></View>
            {/*  Banner Instrucutor*/}
            {props.upcomingAssignments && (
              <LinearGradient
                colors={['rgba(6, 46, 82, 1)', 'rgba(35, 153, 243, 1)']} // Light blue to dark blue
                start={{x: 0, y: 0}} // top
                end={{x: 0, y: 1}}
                locations={[0, 1]}
                style={{
                  width: '100%',
                  minHeight: normalizeHeight(359),
                  borderRadius: normalizeFont(10),
                  marginBottom: normalizeHeight(20),
                }}>
                <View
                  style={{
                    width: '50%',
                    alignSelf: 'center',
                    // height: normalizeHeight(100),
                    backgroundColor: AppColors.lightBlueText,
                    borderRadius: normalizeFont(10),
                    marginTop: normalizeHeight(-40),
                    alignItems: 'center',
                    paddingBottom: normalizeHeight(10),
                  }}>
                  <Image
                    source={{
                      uri:
                        props.userInfo?.roleid === 2
                          ? props.upcomingAssignments?.studentimage
                          : props.upcomingAssignments?.teacherimage,
                    }}
                    style={{
                      width: normalizeWidth(50),
                      height: normalizeWidth(50),
                      borderColor: AppColors.backgorundColor,
                      borderWidth: 1,
                      borderRadius: 100,
                      marginTop: normalizeHeight(-20),
                    }}
                  />

                  <CustomText
                    fontSize={14}
                    text={
                      props.userInfo?.roleid === 2
                        ? `Prof.${
                            props.upcomingAssignments?.studentname ?? ''
                          } `
                        : `Prof.${
                            props.upcomingAssignments?.teachername ?? ''
                          } `
                    }
                    fontType={'bold'}
                    color={AppColors.white}
                    style={{
                      marginTop: normalizeHeight(10),
                    }}
                  />
                </View>
                <View
                  style={{
                    width: '100%',
                    paddingHorizontal: normalizeWidth(25),
                  }}>
                  <CustomText
                    fontSize={18}
                    text={'Assignment Deadline '}
                    fontType={'bold'}
                    color={AppColors.white}
                    style={{
                      marginTop: normalizeHeight(10),
                    }}
                  />
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginTop: normalizeHeight(20),
                    }}>
                    <Image
                      source={require('../../assets/images/popupicons/calender-icon.png')}
                      style={{
                        width: normalizeWidth(40),
                        height: normalizeWidth(40),
                        marginRight: normalizeWidth(10),
                      }}
                      resizeMode="cover"
                    />
                    <View
                      style={{
                        width: '100%',
                      }}>
                      <CustomText
                        fontSize={14}
                        text={'Date'}
                        fontType={'regular'}
                        color={AppColors.white}
                      />
                      <CustomText
                        fontSize={14}
                        text={props.upcomingAssignments?.duedate ?? ''}
                        fontType={'medium'}
                        color={AppColors.white}
                      />
                    </View>
                  </View>
                  {/* time  */}

                  <View
                    style={{
                      width: '100%',
                      marginTop: normalizeHeight(10),
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}>
                    <Image
                      source={require('../../assets/images/popupicons/Hour-glass-icon.png')}
                      style={{
                        width: normalizeWidth(40),
                        height: normalizeWidth(40),
                        marginRight: normalizeWidth(10),
                      }}
                      resizeMode="cover"
                    />

                    <View
                      style={{
                        width: '100%',
                      }}>
                      <CustomText
                        fontSize={14}
                        text={'Time'}
                        fontType={'regular'}
                        color={AppColors.white}
                      />
                      <CustomText
                        fontSize={14}
                        text={'12:00 AM'}
                        fontType={'medium'}
                        color={AppColors.white}
                      />
                    </View>
                  </View>
                </View>
                {props.userInfo?.roleid === 3 && (
                  //  props.upcomingAssignments.assignmentpath && (
                  <TouchableOpacity
                    onPress={() => {
                      props.onDownloadFile(
                        props.upcomingAssignments?.assignmentpath
                          ? props.upcomingAssignments?.assignmentpath
                          : '',
                        props.upcomingAssignments?.subjectname
                          ? props.upcomingAssignments?.subjectname
                          : '',
                      );
                    }}
                    style={{
                      width: '90%',
                      alignSelf: 'center',
                      borderRadius: normalizeFont(100),
                      paddingVertical: normalizeHeight(15),
                      backgroundColor: AppColors.lightBlueText,
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginTop: normalizeHeight(60),
                      marginBottom: normalizeHeight(20),
                    }}>
                    <CustomText
                      fontSize={14}
                      text={`Download`}
                      fontType={'bold'}
                      color={AppColors.white}
                    />
                  </TouchableOpacity>
                )}
              </LinearGradient>
            )}

            {props.userInfo?.roleid !== 2 &&
              props.chartData &&
              props.chartData.length > 0 && (
                <View
                  style={{
                    width: '100%',
                  }}>
                  <CustomText
                    fontSize={18}
                    text={'Performance'}
                    fontType={'semiBold'}
                    color={AppColors.black}
                    style={{
                      marginVertical: normalizeHeight(20),
                    }}
                  />

                  {props.userInfo?.roleid !== 2 &&
                    props.chartData &&
                    props.chartData.length > 0 && (
                      <View
                        style={{
                          width: '100%',
                          borderColor: AppColors.borderColor,
                          borderWidth: 0.6,
                          borderRadius: normalizeFont(4),
                          paddingHorizontal: normalizeWidth(10),
                          paddingTop: normalizeHeight(10),

                          paddingBottom: normalizeHeight(20),
                          marginBottom: normalizeHeight(20),
                        }}>
                        {/* <View
                  style={{
                    width: '100%',
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                  <View
                    style={{
                      width: normalizeWidth(10),
                      height: normalizeWidth(10),
                      backgroundColor: '#F37AB4',
                      marginRight: normalizeWidth(5),
                      borderRadius: 100,
                    }}
                  />
                  <CustomText
                    fontSize={14}
                    text={'Assignment Submission Performance'}
                    fontType={'regular'}
                    color={AppColors.black}
                    style={{
                      marginVertical: normalizeHeight(10),
                    }}
                  />
                </View> */}
                        <View
                          style={{
                            width: '100%',
                            alignItems: 'center',
                            overflow: 'hidden',
                          }}>
                          <LineChart
                            areaChart
                            data={props.chartData}
                            color={'#F2B949'}
                            dataPointsColor={'#F2B949'}
                            startFillColor="#F2B949"
                            endFillColor="#FFFFFF"
                            startOpacity={0.7}
                            endOpacity={0}
                            maxValue={100}
                            // yAxisTextStyle={{color: AppColors.lightBlueText}}
                            xAxisLabelTextStyle={{
                              // color: AppColors.lightBlueText,
                              fontSize: normalizeFont(10), // reduce this further if needed
                              width: normalizeWidth(60), // increase width to give space to the label
                              textAlign: 'center',
                              marginLeft: normalizeWidth(40),
                              marginTop: normalizeHeight(-7),
                            }}
                            xAxisLabelsVerticalShift={10}
                            spacing={80}
                            xAxisLabelTexts={
                              props.chartData.length > 0
                                ? props.chartData.map(item => item.label)
                                : []
                            }
                          />
                        </View>
                      </View>
                    )}
                </View>
              )}

            {props.userInfo?.roleid !== 2 &&
              props.totalPercentageAssignment !== -1 && (
                <View
                  style={{
                    width: '100%',
                  }}>
                  <CustomText
                    fontSize={18}
                    text={'Performance'}
                    fontType={'semiBold'}
                    color={AppColors.black}
                    style={{
                      marginVertical: normalizeHeight(20),
                    }}
                  />

                  <View
                    style={{
                      width: '100%',
                      borderColor: AppColors.borderColor,
                      borderWidth: 0.6,
                      borderRadius: normalizeFont(4),
                      paddingHorizontal: normalizeWidth(10),
                      paddingTop: normalizeHeight(10),

                      paddingBottom: normalizeHeight(20),
                      marginBottom: normalizeHeight(20),
                    }}>
                    <View
                      style={{
                        width: '100%',
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <View
                        style={{
                          width: normalizeWidth(10),
                          height: normalizeWidth(10),
                          backgroundColor: '#F37AB4',
                          marginRight: normalizeWidth(5),
                          borderRadius: 100,
                        }}
                      />
                      <CustomText
                        fontSize={14}
                        text={'Assignment Submission Performance'}
                        fontType={'regular'}
                        color={AppColors.black}
                        style={{
                          marginVertical: normalizeHeight(10),
                        }}
                      />
                    </View>
                    <View
                      style={{
                        width: '100%',
                        alignItems: 'center',
                      }}>
                      <PieChart
                        data={performanceData}
                        donut
                        radius={70}
                        innerRadius={50}
                        centerLabelComponent={() => (
                          <Text
                            style={{
                              fontSize: normalizeFont(18),
                              fontWeight: 'bold',
                              color: '#F37AB4',
                            }}>
                            {props.totalPercentageAssignment}%
                          </Text>
                        )}
                      />
                    </View>
                  </View>
                </View>
              )}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  instructorTextConatiner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  instructorContainer: {
    backgroundColor: 'white',
    // backgroundColor: AppColors.backgorundColor,
    marginTop: normalizeHeight(40),
    borderRadius: 20,
    paddingVertical: normalizeHeight(21),
    paddingHorizontal: normalizeWidth(19),
    ...shadowProperties(5),
    marginHorizontal: 3,
  },
  upcommingCardMainConatiner: {
    width: '100%',
    height: normalizeHeight(80),
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: normalizeWidth(1),
    flexDirection: 'row',
  },
  subjectContainer: {marginLeft: normalizeWidth(14)},
  upcommingInnerCard: {
    borderRadius: 5,
    alignItems: 'center',

    paddingHorizontal: normalizeWidth(14),
    paddingVertical: normalizeHeight(8),
    width: normalizeWidth(234),

    backgroundColor: '#D5D8F2',
    flexDirection: 'row',
  },
  dotContainer: {
    width: normalizeWidth(12),
    height: normalizeWidth(12),
    position: 'absolute',
    right: normalizeWidth(-5),

    borderRadius: normalizeWidth(12),
  },
  timeContainer: {
    paddingHorizontal: normalizeWidth(17),
    width: '23%',
    borderRightWidth: 1.5,
    marginLeft: 20,
    justifyContent: 'center',
    borderRightColor: '#E2E3EF',
    height: '100%',
  },
  upCommingInnerContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: normalizeWidth(17),
  },
  upComingContainer: {
    backgroundColor: 'white',
    // backgroundColor: AppColors.backgorundColor,
    marginTop: normalizeHeight(40),
    paddingHorizontal: normalizeWidth(17),
    paddingVertical: normalizeHeight(24),
    borderRadius: 20,

    marginHorizontal: 5,
    ...shadowProperties(5),
  },
  infoCardContainer: {
    flex: 1,
    backgroundColor: AppColors.white,
    width: normalizeWidth(120),
    marginVertical: normalizeHeight(10),
    height: normalizeHeight(130),
    borderRadius: 10,
    ...shadowProperties(10),
  },
  infoConatiner: {flexDirection: 'row'},
  innerInfoContainer: {
    width: normalizeWidth(232),

    marginLeft: normalizeWidth(15),
  },
  headerConatiner: {
    backgroundColor: '#D0EBCB',
    // backgroundColor: AppColors.backgorundColor,
  },
  innerConatiner: {
    paddingHorizontal: normalizeWidth(20),
  },
  iconConatiner: {
    flexDirection: 'row',

    alignItems: 'center',
  },
  mainConatiner: {
    flex: 1,
    // backgroundColor: 'rgba(0, 0, 0, 0.85)',
    backgroundColor: AppColors.parentbg,
  },
  textInpuViews: {
    marginBottom: normalizeHeight(15),
    borderRadius: borderRadius,
    borderColor: AppColors.borderColor,
    borderWidth: 0.6,
  },
  dropDownView: {
    // borderColor: '#E6E6E6',
    // borderWidth: 1,
    paddingLeft: normalizeWidth(13),
    paddingRight: normalizeWidth(13),
    paddingVertical: normalizeHeight(15),
    borderRadius: borderRadius,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingMainView: {
    width: '100%',
    paddingLeft: normalizeWidth(15),
    marginBottom: normalizeHeight(70),
  },
  renderRatingView: {
    width: normalizeWidth(350),
    minHeight: normalizeHeight(280),
    // backgroundColor: AppColors.backgorundColor,
    marginRight: normalizeWidth(15),
    borderRadius: normalizeFont(6),
    alignItems: 'center',
    paddingHorizontal: normalizeWidth(15),
    paddingVertical: normalizeHeight(20),
    borderColor: AppColors.borderColor,
    borderWidth: 1,
  },
  avatar: {
  width: normalizeWidth(86),
  height: normalizeWidth(86),
  borderRadius: normalizeWidth(86),
  borderWidth: 3,
  borderColor: '#0097EE',
  marginHorizontal: normalizeWidth(11),
},

modalContainer: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.5)',
  justifyContent: 'center',
  alignItems: 'center',
},



headerRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
},

modalContent: {
  width: '92%',
  height: '85%',
  backgroundColor: '#fff',
  borderRadius: 12,
  padding: 15,
},

title: {
  fontSize: 16,
  fontWeight: '600',
},

topCard: {
  borderWidth: 1,
  borderColor: '#E5E7EB',
  borderRadius: 10,
  padding: 12,
  marginTop: 10,
},

profileRow: {
  flexDirection: 'row',
  alignItems: 'center',
},

profileImage: {
   width: normalizeWidth(60),
  height: normalizeWidth(60),
  borderRadius: 100,
  backgroundColor: '#f2f2f2',
  borderWidth: 1,
  borderColor: '#e0e0e0',
  marginRight:12
},

name: {
  fontWeight: '600',
  fontSize: 14,
},

email: {
  fontSize: 12,
  color: '#6B7280',
},

tagsRow: {
  flexDirection: 'row',
  marginTop: 10,
},

tag: {
  backgroundColor: '#E6F4FF',
  borderColor: '#2196F3',
  borderWidth: 1,
  paddingVertical: 4,
  paddingHorizontal: 10,
  borderRadius: 20,
  marginRight: 8,
},

tagText: {
  fontSize: 12,
  color: '#2196F3',
},

sectionTitle: {
  marginTop: 15,
  fontWeight: '600',
  fontSize: 14,
},

row: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginTop: 10,
},

box: {
  width: '48%',
  borderWidth: 1,
  borderColor: '#E5E7EB',
  borderRadius: 8,
  padding: 10,
  
},

boxLarge: {
  width: '48%',
  borderWidth: 1,
  borderColor: '#E5E7EB',
  borderRadius: 8,
  padding: 10,
},

boxFull: {
  width: '100%',
  borderWidth: 1,
  borderColor: '#E5E7EB',
  borderRadius: 8,
  padding: 10,
  marginTop: 10,
},

label: {
  fontSize: 12,
  color: '#6B7280',
},

value: {
  fontSize: 14,
  fontWeight:"bold",
  marginTop: 4,
},

subjectContainer: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  marginTop: 10,
},

subjectTag: {
  backgroundColor: '#E6F4FF',
  borderColor: '#2196F3',
  borderWidth: 1,
  paddingVertical: 5,
  paddingHorizontal: 12,
  borderRadius: 20,
  marginRight: 8,
  marginBottom: 8,
},

subjectText: {
  color: '#2196F3',
  fontSize: 12,
},
});

export default DashBoard;
