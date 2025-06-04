import React, {useEffect, useState} from 'react';
import {useUserContext} from '../../context/Context';
import {
  countSerivice,
  sessionService,
  teacherListService,
} from '../../services/DashBoardServices';
import {ICount, IUpcommingSession} from '../../@types/ApiInterfaces/IDashBoard';
import moment from 'moment';
import DashBoard from '../../components/BottomTab/DashBoard';
import {AppScreenProps} from '../../@types/NavigationTypes';

const DashBoardScreen = ({navigation}: AppScreenProps<'Dashboard'>) => {
  const {userInfo, teachersList, updateTeachersList} = useUserContext();
  const [loading, setLoading] = useState(false);
  const [counts, setCounts] = useState<ICount | null>(null);
  const [upcommingSessions, setUpcommingSessions] = useState<
    IUpcommingSession[]
  >([]);
  useEffect(() => {
    setLoading(true);
    let promise: Promise<any>[] = [];
    promise.push(getCounts());
    promise.push(getUpcomingSessions());
    promise.push(getTeachersList());
    Promise.all(promise).finally(() => {
      setLoading(false);
    });
  }, []);
  const getCounts = async () => {
    try {
      let data = {
        studentid: userInfo?.id!,
      };
      const response = await countSerivice(data);
      if (response.statusCode === 200) {
        setCounts(response.data.tablecounts);
      } else {
        setCounts(null);

        // error
      }
    } catch (error) {
      console.log('Error arises on getting count ', error);
    } finally {
      setLoading(false);
    }
  };
  const getUpcomingSessions = async () => {
    let data = {
      studentid: userInfo?.id!,
    };
    const response = await sessionService(data);
    if (response.statusCode === 200) {
      // console.log('sessionn resp::', response);
      const currentDate = moment().format('YYYY-MM-DD');
      const result = response.data.session_data.filter(
        item => item.bookdate === currentDate,
      );
      setUpcommingSessions(result);
    } else {
      setUpcommingSessions([]);
      // error
    }
  };
  const getTeachersList = async () => {
    try {
      const response = await teacherListService();
      console.log('Teachers list response :::', response);
      if (response.statusCode === 200) {
        updateTeachersList(response.data);
      } else {
        // erro
      }
    } catch (error) {
      console.log('Error arises on getting teachers list', error);
    }
  };
  const onpressVideo = (id: number) => {
    navigation.navigate('Video', {
      uniqueId: id,
    });
  };
  return (
    <DashBoard
      loading={loading}
      counts={counts}
      userInfo={userInfo}
      teachersList={teachersList}
      upcommingSessions={upcommingSessions}
      onpressVideo={onpressVideo}
    />
  );
};

export default DashBoardScreen;
