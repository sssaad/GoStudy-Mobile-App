import React, {memo} from 'react';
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
import {IUser} from '../../@types/ApiInterfaces/IAuthentication';
import moment from 'moment';
import {
  IAllAssignment,
  IBookingTeacher,
  ICount,
  ITeacher,
  IUpcomminAssignment,
  IUpcommingSession,
} from '../../@types/ApiInterfaces/IDashBoard';
import {AppColors} from '../../constants/AppColors';
import {AppMessages} from '../../constants/AppMessages';
import {activeOpacity} from '../../constants/AppConstants';
import {UserInfo} from 'react-native-agora';
interface IProps
  extends IBanner,
    IUpcommingCard,
    IInfo,
    IUpcomingAssingment,
    ICourseInstrucotrs,
    IUpcomingDeadlines {
  loading: boolean;
  onpressVideo: (id: number) => void;
  onPressJoinSession: (item: IUpcommingSession) => void;
  onPressBookTeacher: () => void;
  onPressSideMenu: () => void;
}
interface IBanner {
  userInfo: IUser | null;
}
interface IUpcommingCard {
  upcommingSessions: IUpcommingSession[];
}
interface IInfo {
  counts: ICount | null;
}

interface IUpcomingAssingment {
  upcomingAssignments: IUpcomminAssignment | null;
}
interface IUpcomingDeadlines {
  allAssignments: IAllAssignment[];
}
interface ICourseInstrucotrs {
  bookedteachersList: IBookingTeacher[];
  userInfo: IUser | null;
}

const Header = memo(
  ({
    userInfo,
    onPressBookTeacher,
    onPressSideMenu,
  }: {
    userInfo: IUser | null;
    onPressBookTeacher: () => void;
    onPressSideMenu: () => void;
  }) => (
    <View style={styles.headerConatiner}>
      <View style={styles.iconConatiner}>
        <TouchableOpacity
          activeOpacity={activeOpacity}
          onPress={onPressSideMenu}>
          <Image
            source={require('../../assets/images/home/navigationIcon.webp')}
            style={{height: normalizeWidth(20), width: normalizeWidth(26)}}
            resizeMode="contain"
            tintColor={AppColors.lightBlueText}
          />
        </TouchableOpacity>
        <CustomText
          fontSize={20}
          text={'Dashboard'}
          fontType={'medium'}
          style={{marginLeft: normalizeWidth(16)}}
          color={AppColors.lightBlueText}
        />
      </View>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        {userInfo?.roleid !== 2 && (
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
        <Image
          source={require('../../assets/images/home/notificationIcon.webp')}
          style={{height: normalizeWidth(40), width: normalizeWidth(40)}}
          resizeMode="contain"
        />
      </View>
    </View>
  ),
);

const UpCommingsessionCard = memo(
  ({
    item,
    index,
    onPressJoinSession,
  }: {
    item: IUpcommingSession;
    index: number;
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
              text={item.subjectname}
              fontType={'bold'}
              color={theme.iconColor}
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
    <View style={styles.infoCardContainer}>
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
          color={AppColors.white}
          style={{marginLeft: normalizeWidth(13)}}
        />
      </View>
    </View>
    <View style={styles.infoCardContainer}>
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
          color={AppColors.white}
          style={{marginLeft: normalizeWidth(13)}}
        />
      </View>
    </View>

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
          text={'Total bookings'}
          fontType={'bold'}
          color={AppColors.white}
          style={{marginLeft: normalizeWidth(13)}}
        />
      </View>
    </View>
  </>
));
const MainBanner = memo((props: IBanner) => {
  return (
    <ImageBackground
      source={require('../../assets/images/home/HomeBanner.webp')}
      // tintColor={AppColors.backgorundColor}
      style={{
        width: normalizeWidth(392),
        height: imageAspectHeight(392, 291),
        alignSelf: 'center',
        marginTop: normalizeHeight(16),
        paddingHorizontal: normalizeWidth(20),
        paddingTop: normalizeHeight(26),
      }}
      resizeMode="stretch">
      <View style={styles.infoConatiner}>
        <Image
          source={
            props.userInfo?.imagepath
              ? {uri: props.userInfo?.imagepath}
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
            text={'Always stay updated in your student portal'}
            fontType={'regular'}
            color="white"
            style={{marginTop: normalizeHeight(3)}}
          />
        </View>
      </View>
    </ImageBackground>
  );
});
const UpcomingDeadlines = memo((props: IUpcomingDeadlines) => {
  return (
    <View style={styles.instructorContainer}>
      <View style={styles.instructorTextConatiner}>
        <CustomText
          fontSize={18}
          text={'Upcoming Deadlines'}
          fontType={'semiBold'}
          color={AppColors.lightBlueText}
        />
      </View>
      <FlatList
        style={{marginTop: normalizeHeight(15)}}
        data={props.allAssignments}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({item}: {item: IAllAssignment}) => {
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
                    backgroundColor: AppColors.lightBlueText,
                    borderRadius: 100,
                    marginRight: normalizeWidth(10),
                  }}></View>
                <CustomText
                  fontSize={14}
                  fontType="medium"
                  text={`${item.subjectname} Assignment`}
                  lineHeight={14}
                  color={AppColors.white}
                />
              </View>
              <CustomText
                fontSize={11}
                fontType="regular"
                text={item.duedate}
                style={{
                  marginTop: normalizeHeight(14),
                  // backgroundColor: 'rgba(235, 12, 12, 0.8)',
                  backgroundColor: AppColors.lightBlueText,
                  borderRadius: normalizeWidth(32),
                  paddingHorizontal: normalizeWidth(10),
                  paddingTop: normalizeHeight(7),
                  paddingBottom: normalizeHeight(5),
                  color: AppColors.white,
                }}
              />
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
  return (
    <View style={styles.instructorContainer}>
      <View style={styles.instructorTextConatiner}>
        <CustomText
          fontSize={18}
          text={
            props.userInfo?.roleid === 3
              ? 'Course Instructors'
              : 'Enrolled Sessions'
          }
          fontType={'semiBold'}
          color={AppColors.white}
        />
        {props.bookedteachersList.length > 0 && (
          <CustomText
            fontSize={12}
            text={'See All'}
            fontType={'semiBold'}
            color="#0097EE"
          />
        )}
      </View>
      <FlatList
        style={{marginTop: normalizeHeight(15)}}
        horizontal
        data={props.bookedteachersList}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({item}: {item: IBookingTeacher}) => {
          return (
            <View
              style={{
                alignItems: 'center',
              }}>
              <Image
                source={{
                  uri:
                    props.userInfo?.roleid === 3
                      ? item.teacherimage
                      : item.studentimage,
                }}
                resizeMode="contain"
                style={{
                  width: normalizeWidth(86),
                  height: normalizeWidth(86),
                  borderRadius: normalizeWidth(86),
                  borderWidth: 3,
                  borderColor: '#0097EE',
                  marginHorizontal: normalizeWidth(11),
                }}
              />
              <CustomText
                fontSize={10}
                fontType="regular"
                text={
                  props.userInfo?.roleid === 3
                    ? item.teachername
                    : item.studentname
                }
                style={{
                  marginTop: normalizeHeight(8),
                }}
              />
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
                text={
                  props.userInfo?.roleid === 3
                    ? AppMessages.noTeachers
                    : AppMessages.noassignedSession
                }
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

const DashBoard = (props: IProps) => {
  return (
    <View style={styles.mainConatiner}>
      {/* <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginVertical: 20,
        }}>
        <TouchableOpacity
          onPress={() => {
            props.onpressVideo(1);
          }}>
          <Text
            style={{
              fontSize: 30,
            }}>
            Teacher call
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            props.onpressVideo(2);
          }}>
          <Text
            style={{
              fontSize: 30,
            }}>
            Student call
          </Text>
        </TouchableOpacity>
      </View> */}
      <Header
        userInfo={props.userInfo}
        onPressBookTeacher={props.onPressBookTeacher}
        onPressSideMenu={props.onPressSideMenu}
      />
      <ScrollView style={{marginBottom: 100}}>
        <View style={styles.innerConatiner}>
          <MainBanner userInfo={props.userInfo} />

          <View
            style={{
              marginTop: normalizeHeight(22),
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginHorizontal: normalizeWidth(10),
            }}>
            <InfoCard counts={props.counts} />
          </View>

          {/* upcomming */}
          <View style={styles.upComingContainer}>
            <View style={styles.upCommingInnerContainer}>
              <View>
                <CustomText
                  fontSize={14}
                  text={'Upcoming Sessions'}
                  fontType={'bold'}
                  color={AppColors.lightBlueText}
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
              {/* <Image
                source={require('../assets/images/home/calender.webp')}
                style={{
                  width: normalizeWidth(115),
                  height: normalizeHeight(24),
                }}
              /> */}
            </View>
            <FlatList
              data={props.upcommingSessions}
              contentContainerStyle={{marginTop: normalizeHeight(24)}}
              renderItem={({item, index}) => (
                <UpCommingsessionCard
                  item={item}
                  index={index}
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
                      color={AppColors.white}
                    />
                  </View>
                );
              }}
            />
          </View>
          {/* upcoming deadlines  */}
          <UpcomingDeadlines allAssignments={props.allAssignments} />
          {/*  Course Instrucutor*/}
          <CourseInsctructor
            bookedteachersList={props.bookedteachersList}
            userInfo={props.userInfo}
          />
          <View
            style={{
              marginTop: 20,
            }}></View>
          {/*  Banner Instrucutor*/}
          {/* <Image
            source={require('../../assets/images/home/AssignmentDeadlineBanner.webp')}
            style={{
              width: normalizeWidth(359),
              height: imageAspectHeight(359, 533),
              alignSelf: 'center',
              marginTop: normalizeHeight(40),
            }}
          /> */}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  instructorTextConatiner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  instructorContainer: {
    // backgroundColor: 'white',
    backgroundColor: AppColors.backgorundColor,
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
    // backgroundColor: 'white',
    backgroundColor: AppColors.backgorundColor,
    marginTop: normalizeHeight(40),
    paddingHorizontal: normalizeWidth(17),
    paddingVertical: normalizeHeight(24),
    borderRadius: 20,

    marginHorizontal: 5,
    ...shadowProperties(5),
  },
  infoCardContainer: {
    backgroundColor: AppColors.backgorundColor,
    width: normalizeWidth(120),
    marginVertical: 5,
    height: normalizeHeight(110),
    borderRadius: 10,
    ...shadowProperties(10),
  },
  infoConatiner: {flexDirection: 'row'},
  innerInfoContainer: {
    width: normalizeWidth(232),

    marginLeft: normalizeWidth(15),
  },
  headerConatiner: {
    // backgroundColor: '#D0EBCB',
    backgroundColor: AppColors.backgorundColor,
    width: '100%',
    flexDirection: 'row',
    paddingVertical: normalizeHeight(10),
    paddingHorizontal: normalizeWidth(20),
    justifyContent: 'space-between',
    alignItems: 'center',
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
});

export default DashBoard;
