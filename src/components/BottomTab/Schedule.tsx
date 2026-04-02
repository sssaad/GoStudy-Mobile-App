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
const boxWidth =
  (screenWidth - (numColumns + 1) * boxSpacing) / numColumns;

const DayBox: React.FC<DayBoxProps> = ({
  date,
  dayOfWeek,
  sessions,
  onScrollStateChange,
  onPressJoinSession,
}) => {
  // ✅ FIX (future logic)
  const today = moment().startOf('day');
  const isFuture = moment(date).isAfter(today);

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
              const sessionDate = new Date(s.bookdate);
              const now = new Date();
              const isPast = sessionDate < now;

              return (
                <TouchableOpacity
                  activeOpacity={activeOpacity}
                  onPress={() => {
                    if (!isPast) {
                      onPressJoinSession?.(s.bookingid);
                    }
                  }}
                  key={index}
                  style={[
                    styles.subjectBox,
                    isPast && {backgroundColor: '#ccc'},
                  ]}>
                  <Text style={styles.subjectText}>
                    {s.subjectname}
                  </Text>
                </TouchableOpacity>
              );
            })
          ) : (
            // ✅ FIX: only show for past & today
            !isFuture && (
              <CustomText
                fontSize={10}
                fontType="medium"
                text={'No Available slots'}
                color={AppColors.borderColor}
                style={{marginTop: normalizeHeight(20)}}
              />
            )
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
      colors={['#2399F3', '#062E52']}
      locations={[0, 0.5, 0.5, 1]}
      start={{x: 0, y: 0}}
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
          <TouchableOpacity onPress={onPressSideMenu}>
            <Image
              source={require('../../assets/images/home/navigationIcon.webp')}
              style={{
                height: normalizeWidth(20),
                width: normalizeWidth(26),
              }}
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
            }}
            color={AppColors.white}
          />
        </View>

        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          {userInfo?.roleid !== 2 && (
            <TouchableOpacity
              onPress={onPressBookTeacher}
              style={{
                width: normalizeWidth(110),
                height: normalizeHeight(35),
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
            <TouchableOpacity onPress={onPressNotification}>
              <Image
                source={require('../../assets/images/home/notificationIcon.webp')}
                style={{
                  height: normalizeWidth(40),
                  width: normalizeWidth(40),
                }}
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
  return (
    <SafeAreaView
      style={{flex: 1, backgroundColor: AppColors.parentbg}}>
      <Loader loading={props.loading} isnotTransparent />

      <Header
        userInfo={props.userInfo}
        onPressBookTeacher={props.onPressBookTeacher}
        onPressSideMenu={props.onPressSideMenu}
        onPressNotification={props.onPressNotification}
      />

      <SchedulePopUp {...props} />

      <TouchableOpacity
        style={{
          marginVertical: normalizeHeight(20),
          flexDirection: 'row',
          marginLeft: normalizeWidth(20),
        }}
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
            props.scheduleList.map((day, idx) => (
              <DayBox
                key={idx}
                date={day.date}
                dayOfWeek={day.dayOfWeek}
                sessions={day.sessions}
                onScrollStateChange={props.setParentScrollEnabled}
                onPressJoinSession={props.onPressJoinSession}
              />
            ))
          ) : (
            !props.loading && (
              <View style={{marginTop: normalizeHeight(200)}}>
                <CustomText
                  fontSize={normalizeFont(17)}
                  fontType="semiBold"
                  style={{textAlign: 'center'}}
                  text={'No schedules available at the moment.'}
                  color={AppColors.black}
                />
              </View>
            )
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
    flex: 1,
  },
  subjectList: {
    height: 60,
  },
  subjectBox: {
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
    width: '100%',
  },
  iconConatiner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});