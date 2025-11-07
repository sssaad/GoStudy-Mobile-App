import React, {memo} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';
import moment, {Moment} from 'moment';
import MonthPickerPopUp from '../common/popups/MonthPickerPopUp';
import CustomText from '../common/reuseable/CustomText';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import {activeOpacity} from '../../constants/AppConstants';
import Loader from '../common/reuseable/Loader';
import {AppColors} from '../../constants/AppColors';
import {IUpcommingSession} from '../../@types/ApiInterfaces/IDashBoard';
import {IUser} from '../../@types/ApiInterfaces/IAuthentication';
import LinearGradient from 'react-native-linear-gradient';
import {ISchedulePopUp} from '../../@types/CommonTypes';
import SchedulePopUp from '../common/popups/SchedulePopUp';

interface Session {
  bookingid: number;
  bookdate: string;
  subjectname: string;
}

interface DayBoxProps {
  date: string;
  dayOfWeek: string;
  sessions: Session[];
  onScrollStateChange?: (scrollEnabled: boolean) => void;
  onPressJoinSession?: (id: number) => void;
}

interface Iprops extends ISchedulePopUp {
  loading: boolean;
  userInfo: IUser | null;
  scheduleList: DayBoxProps[];
  parentScrollEnabled: boolean;
  setParentScrollEnabled: any;
  monthPickerVisible: boolean;
  selectedMonth: Moment;
  openPicker: () => void;
  closePicker: () => void;
  onSelectMonth: (month: Moment) => void;
  onPressJoinSession: (id: number) => void;
  onPressBookTeacher: () => void;
  onPressSideMenu: () => void;
  onPressNotification: () => void;
}

const screenWidth = Dimensions.get('window').width;
const numColumns = 3;
const boxPadding = 16;
const boxSpacing = 12;
const boxWidth = (screenWidth - (numColumns + 1) * boxSpacing) / numColumns;

const DayBox: React.FC<DayBoxProps> = ({
  date,
  dayOfWeek,
  sessions,
  onScrollStateChange,
  onPressJoinSession,
}) => {
  const calenderdate = new Date(date); // or s.sessiondate
  const nowDtae = new Date();
  const isFuture = calenderdate > nowDtae;
  return (
    <View style={styles.dayBox}>
      <Text style={styles.dayOfWeek}>{dayOfWeek}</Text>
      <Text style={styles.date}>{moment(date).format('D')}</Text>

      <View style={styles.subjectRow}>
        <ScrollView
          style={styles.subjectList}
          showsVerticalScrollIndicator
          nestedScrollEnabled
          contentContainerStyle={{paddingRight: 4}}
          onScrollBeginDrag={() => onScrollStateChange?.(false)}
          onScrollEndDrag={() => onScrollStateChange?.(true)}
          onTouchStart={() => onScrollStateChange?.(false)}
          onTouchEnd={() => onScrollStateChange?.(true)}>
          {sessions.length > 0 ? (
            sessions.map((s, index) => {
              const sessionDate = new Date(s.bookdate); // or s.sessiondate
              const now = new Date();
              const isPast = sessionDate < now;
              return (
                <>
                  {!isPast ? (
                    <TouchableOpacity
                      activeOpacity={activeOpacity}
                      onPress={() => {
                        onPressJoinSession?.(s.bookingid);
                      }}
                      key={index}
                      style={styles.subjectBox}>
                      <Text style={styles.subjectText}>{s.subjectname}</Text>
                    </TouchableOpacity>
                  ) : (
                    <CustomText
                      fontSize={10}
                      fontType="medium"
                      text={'No Available slots'}
                      color={AppColors.borderColor}
                      style={{
                        marginTop: normalizeHeight(20),
                      }}
                    />
                  )}
                </>
              );
            })
          ) : (
            <>
              {!isFuture && (
                <CustomText
                  fontSize={10}
                  fontType="medium"
                  text={'No Available slots'}
                  color={AppColors.borderColor}
                  style={{
                    marginTop: normalizeHeight(20),
                  }}
                />
              )}
            </>
          )}
        </ScrollView>
      </View>
    </View>
  );
};
const Header = memo(
  ({
    userInfo,
    onPressBookTeacher,
    onPressSideMenu,
    onPressNotification,
  }: {
    userInfo: IUser | null;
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
     <View style={{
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

const Schedule = (props: Iprops) => {
  console.log('++++', props.scheduleList);
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: AppColors.parentbg,
      }}>
      <Loader loading={props.loading} isnotTransparent />
      <Header
        userInfo={props.userInfo}
        onPressBookTeacher={props.onPressBookTeacher}
        onPressSideMenu={props.onPressSideMenu}
        onPressNotification={props.onPressNotification}
      />
      <SchedulePopUp
        userInfo={props.userInfo}
        isShowPopUp={props.isShowPopUp}
        selectedSession={props.selectedSession}
        onPreeJoinnowPopUp={props.onPreeJoinnowPopUp}
        onPressHidePopUp={props.onPressHidePopUp}
      />
      <TouchableOpacity
        style={{
          marginVertical: normalizeHeight(20),
          flexDirection: 'row',
          marginLeft: normalizeWidth(20),
          backgroundColor: AppColors.parentbg,
          // alignItems: 'center',
        }}
        activeOpacity={activeOpacity}
        onPress={props.openPicker}>
        <CustomText
          fontSize={normalizeFont(20)}
          fontType="semiBold"
          text={props.selectedMonth.format('MMMM YYYY')}
          color={AppColors.black}
        />
        <Icon name="keyboard-arrow-down" size={24} color={AppColors.black} />
      </TouchableOpacity>
      <ScrollView
        style={styles.container}
        scrollEnabled={props.parentScrollEnabled}>
        <MonthPickerPopUp
          visible={props.monthPickerVisible}
          onClose={props.closePicker}
          onSelectMonth={props.onSelectMonth}
        />

        <View style={styles.grid}>
          {props.scheduleList.length > 0 ? (
            <>
              {props.scheduleList.map((day, idx) => (
                <DayBox
                  key={idx}
                  date={day.date}
                  dayOfWeek={day.dayOfWeek}
                  sessions={day.sessions}
                  onScrollStateChange={props.setParentScrollEnabled}
                  onPressJoinSession={props.onPressJoinSession}
                />
              ))}
            </>
          ) : (
            <>
              {props.loading ? null : (
                <View
                  style={{
                    width: '100%',
                    alignSelf: 'center',

                    marginTop: normalizeHeight(200),
                  }}>
                  <CustomText
                    fontSize={normalizeFont(17)}
                    fontType="semiBold"
                    style={{textAlign: 'center'}}
                    text={'No schedules available at the moment.'}
                    color={AppColors.black}
                  />
                </View>
              )}
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Schedule;

const styles = StyleSheet.create({
  container: {
    padding: boxSpacing,
    // backgroundColor: '#f9f9f9',
    backgroundColor: AppColors.parentbg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: normalizeHeight(170),
  },
  dayBox: {
    width: boxWidth,
    height: 120,
    // backgroundColor: '#fff',
    marginBottom: boxSpacing,
    padding: boxPadding / 2,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: AppColors.borderColor,
  },
  dayOfWeek: {
    fontSize: 12,
    fontWeight: 'bold',
    color: AppColors.black,
  },
  date: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
    color: AppColors.black,
  },
  subjectRow: {
    // flexDirection: 'row',
    flex: 1,
  },
  subjectList: {
    // flex: 1,
    // maxHeight: '100%',
    height: 60,
  },
  subjectBox: {
    // backgroundColor: '#eaf0ff',
    backgroundColor: AppColors.lightBlueText,
    borderRadius: 6,
    padding: 4,
    marginBottom: 4,
  },
  subjectText: {
    fontSize: 12,
    color: AppColors.white,
  },
  headerConatiner: {
    backgroundColor: '#D0EBCB',
    // backgroundColor: AppColors.backgorundColor,
    width: '100%',
    
  },
  innerConatiner: {
    paddingHorizontal: normalizeWidth(20),
  },
  iconConatiner: {
    flexDirection: 'row',

    alignItems: 'center',
  },
});
