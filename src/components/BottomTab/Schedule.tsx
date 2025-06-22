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
          <View key={index} style={styles.subjectBox}>
            <Text style={styles.subjectText}>{s.subjectname}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  </View>
);

const Schedule = (props: Iprops) => {
  return (
    <>
      <Loader loading={props.loading} isnotTransparent />
      <TouchableOpacity
        style={{
          marginVertical: normalizeHeight(20),
          flexDirection: 'row',
          marginLeft: normalizeWidth(20),
          // alignItems: 'center',
        }}
        activeOpacity={activeOpacity}
        onPress={props.openPicker}>
        <CustomText
          fontSize={normalizeFont(20)}
          fontType="semiBold"
          text={props.selectedMonth.format('MMMM YYYY')}
        />
        <Icon name="keyboard-arrow-down" size={24} color="#333" />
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
          {props.scheduleList.map((day, idx) => (
            <DayBox
              key={idx}
              date={day.date}
              dayOfWeek={day.dayOfWeek}
              sessions={day.sessions}
              onScrollStateChange={props.setParentScrollEnabled}
            />
          ))}
        </View>
      </ScrollView>
    </>
  );
};

export default Schedule;

const styles = StyleSheet.create({
  container: {
    padding: boxSpacing,
    backgroundColor: '#f9f9f9',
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
    backgroundColor: '#fff',
    marginBottom: boxSpacing,
    padding: boxPadding / 2,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  dayOfWeek: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
  },
  date: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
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
    backgroundColor: '#eaf0ff',
    borderRadius: 6,
    padding: 4,
    marginBottom: 4,
  },
  subjectText: {
    fontSize: 12,
    color: '#333',
  },
});
