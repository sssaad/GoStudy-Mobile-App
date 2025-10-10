import Schedule from '../../components/BottomTab/Schedule';
import React, {useCallback, useEffect, useState} from 'react';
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
import {useFocusEffect} from '@react-navigation/native';
import {timeoutDelay} from '../../constants/Config';
interface DayBoxProps {
  date: string;
  dayOfWeek: string;
  sessions: IUpcommingSession[];
}
let orignalList: IUpcommingSession[] = [];

const ScheduleScreen = ({navigation}: AppScreenProps<'Schedule'>) => {
  const {userInfo, refresh} = useUserContext();
  const [loading, setLoading] = useState(true);
  const [monthPickerVisible, setMonthPickerVisible] = useState(false);
  const [scheduleList, setScheduleList] = useState<DayBoxProps[]>([]);
  const [parentScrollEnabled, setParentScrollEnabled] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState<moment.Moment>(
    moment().startOf('month'),
  );
  const [isShowPopUp, setIsShowPopUp] = useState(false);
  const [selectedSession, setSelectedSession] =
    useState<IUpcommingSession | null>(null);

  useFocusEffect(
    useCallback(() => {
      getSessions();
    }, [refresh, userInfo]),
  );
  const getSessions = async () => {
    try {
      setLoading(true);
      let data = {};
      if (userInfo?.roleid === 4) {
        data = {
          studentid: global.childId,
          teacherid: '',
        };
      } else {
        if (userInfo?.roleid === 2) {
          data = {
            teacherid: userInfo?.id!,
          };
        } else {
          data = {
            studentid: userInfo?.id!,
          };
        }
      }

      const response = await sessionService(data);
      console.log('REpsone ::::::::', response);
      if (response.statusCode === 200) {
        orignalList = response.data.session_data;
        buildCalenderData(response.data.session_data, selectedMonth);
      } else {
        // error
        buildCalenderData([], selectedMonth);
        // setScheduleList([]);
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
        console.log('also check filter  session ::', sessions);
        newData.push({
          date: dateStr,
          dayOfWeek: date.format('ddd'),
          sessions,
        });
      }

      setScheduleList(newData);
      console.log('Check updted schdule ::', newData);
    } catch (error) {
      console.error('Error building calendar data:', error);
    } finally {
      setLoading(false);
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

  const onPressSideMenu = () => {
    navigation.navigate('SideMenu');
  };
  const onPressNotification = () => {
    navigation.navigate('Notification');
  };
  const onPressBookTeacher = () => {
    navigation.navigate('BookTeacher', {});
  };
  const onPressJoinSession = (id: number) => {
    if (userInfo?.roleid === 4) {
      return;
    }
    const findId = orignalList.findIndex(findItem => findItem.bookingid === id);
    if (findId !== -1 && userInfo?.roleid !== 4) {
      const item = {
        ...orignalList[findId],
      };
      setSelectedSession(item);
    }

    setIsShowPopUp(true);
  };
  const onPreeJoinnowPopUp = (id: number) => {
    const findId = orignalList.findIndex(findItem => findItem.bookingid === id);
    if (findId !== -1 && userInfo?.roleid !== 4) {
      const item = {
        ...orignalList[findId],
      };
      setIsShowPopUp(false);

      setTimeout(() => {
        navigation.navigate('MeritHubVideo', {
          item: item,
        });
      }, timeoutDelay);
    }
  };
  const onPressHidePopUp = () => {
    setIsShowPopUp(false);
  };
  return (
    <Schedule
      loading={loading}
      userInfo={userInfo}
      isShowPopUp={isShowPopUp}
      selectedSession={selectedSession}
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
      onPreeJoinnowPopUp={onPreeJoinnowPopUp}
      onPressHidePopUp={onPressHidePopUp}
    />
  );
};

export default ScheduleScreen;
