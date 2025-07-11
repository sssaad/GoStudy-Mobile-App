import Schedule from '../../components/BottomTab/Schedule';
import React, {useEffect, useState} from 'react';
import moment, {Moment} from 'moment';
import {useUserContext} from '../../context/Context';
import {sessionService} from '../../services/DashBoardServices';
import {IUpcommingSession} from '../../@types/ApiInterfaces/IDashBoard';
import {
  AppScreenProps,
  MainStackScreenProps,
} from '../../@types/NavigationTypes';
import {showToast} from '../../utils/CommonFunctions';
import {AppMessages} from '../../constants/AppMessages';
interface DayBoxProps {
  date: string;
  dayOfWeek: string;
  sessions: IUpcommingSession[];
}
let orignalList: IUpcommingSession[] = [];

const ScheduleScreen = ({navigation}: AppScreenProps<'Schedule'>) => {
  const {userInfo} = useUserContext();
  const [loading, setLoading] = useState(true);
  const [monthPickerVisible, setMonthPickerVisible] = useState(false);
  const [scheduleList, setScheduleList] = useState<DayBoxProps[]>([]);
  const [parentScrollEnabled, setParentScrollEnabled] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState<moment.Moment>(
    moment().startOf('month'),
  );

  useEffect(() => {
    setLoading(true);
    getSessions();
  }, []);
  const getSessions = async () => {
    try {
      let data = {};
      if (userInfo?.roleid === 2) {
        data = {
          teacherid: userInfo?.id!,
        };
      } else {
        data = {
          studentid: userInfo?.id!,
        };
      }

      const response = await sessionService(data);
      if (response.statusCode === 200) {
        // console.log('sessionn resp::', response);
        orignalList = response.data.session_data;
        buildCalenderData(response.data.session_data, selectedMonth);
      } else {
        // error
        setScheduleList([]);
      }
    } catch (error) {
      console.log('Eror arises on getting session');
    } finally {
      setLoading(false);
    }
  };

  const buildCalenderData = (
    sessionList: IUpcommingSession[],
    month: moment.Moment,
  ) => {
    try {
      const startOfMonth = month.clone().startOf('month');
      const daysInMonth = startOfMonth.daysInMonth();
      const newData: DayBoxProps[] = [];

      for (let i = 0; i < daysInMonth; i++) {
        const date = startOfMonth.clone().add(i, 'days');
        const dateStr = date.format('YYYY-MM-DD');
        const sessions = sessionList.filter(item => item.bookdate === dateStr);
        newData.push({
          date: dateStr,
          dayOfWeek: date.format('ddd'),
          sessions,
        });
      }

      setScheduleList(newData);
    } catch (error) {
      console.error('Error building calendar data:', error);
    }
  };
  const openPicker = () => {
    setMonthPickerVisible(true);
  };
  const closePicker = () => {
    setMonthPickerVisible(false);
  };

  const onSelectMonth = (month: Moment) => {
    setSelectedMonth(month.clone().startOf('month'));
    buildCalenderData(orignalList, month.clone().startOf('month'));
  };
  const onPressJoinSession = (id: number) => {
    const findId = orignalList.findIndex(findItem => findItem.bookingid === id);
    if (findId !== -1 && userInfo?.roleid !== 4) {
      const item = {
        ...orignalList[findId],
      };
      const endTime = moment(item.slot_end, 'HH:mm:ss');
      const currentTime = moment();
      // if (currentTime.isBefore(endTime)) {
      navigation.navigate('Video', {
        information: item,
      });
      // } else {
      //   showToast(AppMessages.slotended);
      // }
    }
  };
  const onPressSideMenu = () => {
    navigation.navigate('SideMenu');
  };
  const onPressNotification = () => {
    navigation.navigate('Notification');
  };
  const onPressBookTeacher = () => {
    navigation.navigate('BookTeacher');
  };
  return (
    <Schedule
      loading={loading}
      userInfo={userInfo}
      monthPickerVisible={monthPickerVisible}
      selectedMonth={selectedMonth}
      scheduleList={scheduleList}
      parentScrollEnabled={parentScrollEnabled}
      setParentScrollEnabled={setParentScrollEnabled}
      openPicker={openPicker}
      closePicker={closePicker}
      onSelectMonth={onSelectMonth}
      onPressJoinSession={onPressJoinSession}
      onPressSideMenu={onPressSideMenu}
      onPressNotification={onPressNotification}
      onPressBookTeacher={onPressBookTeacher}
    />
  );
};

export default ScheduleScreen;
