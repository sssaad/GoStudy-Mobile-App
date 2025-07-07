import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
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

interface Iprops {
  loading: boolean;
  scheduleList: DayBoxProps[];
  parentScrollEnabled: boolean;
  setParentScrollEnabled: any;
  monthPickerVisible: boolean;
  selectedMonth: Moment;
  openPicker: () => void;
  closePicker: () => void;
  onSelectMonth: (month: Moment) => void;
  onPressJoinSession: (id: number) => void;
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
}) => (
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
        {sessions.map((s, index) => (
          <TouchableOpacity
            activeOpacity={activeOpacity}
            onPress={() => {
              onPressJoinSession?.(s.bookingid);
            }}
            key={index}
            style={styles.subjectBox}>
            <Text style={styles.subjectText}>{s.subjectname}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  </View>
);

const Schedule = (props: Iprops) => {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: AppColors.parentbg,
      }}>
      <Loader loading={props.loading} isnotTransparent />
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
          color={AppColors.lightBlueText}
        />
        <Icon
          name="keyboard-arrow-down"
          size={24}
          color={AppColors.lightBlueText}
        />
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
                color={AppColors.white}
              />
            </View>
          )}
        </View>
      </ScrollView>
    </View>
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
    backgroundColor: AppColors.innerCardBg,
    marginBottom: boxSpacing,
    padding: boxPadding / 2,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  dayOfWeek: {
    fontSize: 12,
    fontWeight: 'bold',
    color: AppColors.white,
  },
  date: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
    color: AppColors.white,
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
});
