import React, {useEffect, useState} from 'react';
import {useUserContext} from '../../context/Context';
import {
  allAssignmentsService,
  bookTeacherService,
  countSerivice,
  messagesServices,
  sessionService,
  upcomingAssignmentService,
  userProfileService,
} from '../../services/DashBoardServices';
import {
  IAllAssignment,
  IBookingTeacher,
  ICount,
  IUpcomminAssignment,
  IUpcommingSession,
} from '../../@types/ApiInterfaces/IDashBoard';
import moment from 'moment';
import DashBoard from '../../components/BottomTab/DashBoard';
import {AppScreenProps} from '../../@types/NavigationTypes';

const DashBoardScreen = ({navigation}: AppScreenProps<'Dashboard'>) => {
  const {
    userInfo,
    bookedteachersList,
    allAssignments,
    updateBookedTeachersList,
    updateUserProfile,
    updateMessages,
    updateAllAssignments,
  } = useUserContext();
  const [loading, setLoading] = useState(false);
  const [counts, setCounts] = useState<ICount | null>(null);
  const [upcommingSessions, setUpcommingSessions] = useState<
    IUpcommingSession[]
  >([]);
  const [upcomingAssignments, setUpcomingAssignments] =
    useState<IUpcomminAssignment | null>(null);

  useEffect(() => {
    setLoading(true);
    let promise: Promise<any>[] = [];
    promise.push(getUpcomingSessions());
    promise.push(getUpcomingAssignments());
    promise.push(getbookedTeachersList());
    promise.push(getAllAssignments());
    promise.push(getCounts());
    promise.push(getUserProfile());
    promise.push(getMessages());
    Promise.all(promise).finally(() => {
      setLoading(false);
    });
  }, []);
  const getUpcomingAssignments = async () => {
    try {
      let data = {
        userid: userInfo?.id!,
        type:
          userInfo?.roleid === 2
            ? 'teacher'
            : userInfo?.roleid === 3
            ? 'student'
            : userInfo?.roleid === 4
            ? 'parent'
            : '-1',
      };
      const response = await upcomingAssignmentService(data);
      // console.log('Resposne of upcoming assignments :::', response);
      if (response.statusCode === 200) {
        setUpcomingAssignments(response.data.upcoming_assignment_data[0]);
      } else {
        setUpcomingAssignments(null);
      }
    } catch (error) {
      console.log('erorr arises on upcoming assignments ');
    }
  };
  const getCounts = async () => {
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

      const response = await countSerivice(
        data,
        userInfo?.roleid === 3 ? true : false,
      );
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
  const getbookedTeachersList = async () => {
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

      const response = await bookTeacherService(
        data,
        userInfo?.roleid === 3 ? true : false,
      );
      // console.log('USer inof roles ::::', userInfo?.roleid);
      // console.log('+++++', userInfo?.roleid === 3 ? true : false);

      // console.log('booked Teachers list response :', response);
      if (response.statusCode === 200) {
        let update: IBookingTeacher[] = [];
        if (userInfo?.roleid === 3) {
          response.data.bookingteachers!.forEach(item => {
            const result = update.some(
              subItem => subItem.teacherid === item.teacherid,
            );
            if (!result) {
              update.push(item);
            }
          });
        } else {
          response.data.student_data!.forEach(item => {
            const result = update.some(
              subItem => subItem.studentname === item.studentname,
            );
            if (!result) {
              update.push(item);
            }
          });
        }

        updateBookedTeachersList(update);
      }
    } catch (error) {
      console.log('Error arises on getting teachers list', error);
    }
  };
  const getAllAssignments = async () => {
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
      const response = await allAssignmentsService(
        data,
        userInfo?.roleid === 3 ? true : false,
      );
      // console.log('Reposne of all assignments :::', response);
      if (response.statusCode === 200) {
        updateAllAssignments(response.data.assignment_data);
      }
    } catch (error) {
      console.log('error arises on getting all assignments ');
    }
  };
  const getUserProfile = async () => {
    try {
      let data = {
        teacherid: userInfo?.id!,
      };
      const response = await userProfileService(data);
      // console.log('Response of user  profile ', response);
      if (response.statusCode == 200) {
        updateUserProfile(response.data);
      }
    } catch (error) {
      console.log('Erorr arises on getting teacher profile');
    }
  };

  const getMessages = async () => {
    try {
      let data = {};
      if (userInfo?.roleid === 2) {
        data = {
          tablename: 'chatmessage',
          conditions: [{teacherid: userInfo?.id}],
        };
      } else {
        data = {
          tablename: 'chatmessage',
          conditions: [{studentid: userInfo?.id}],
        };
      }

      const response = await messagesServices(data);
      // console.log('Response of messages ::::', response);
      if (response.statusCode === 200) {
        updateMessages(response.data);
      }
    } catch (error) {
      console.log('Error arises on getting chat ');
    }
  };

  const onpressVideo = (id: number) => {
    // navigation.navigate('Video', {
    //   id: id,
    // });
  };
  const onPressJoinSession = (item: IUpcommingSession) => {
    navigation.navigate('Video', {
      information: item,
    });
  };
  const onPressBookTeacher = () => {
    navigation.navigate('BookTeacher');
  };
  const onPressSideMenu = () => {
    navigation.navigate('SideMenu');
  };
  return (
    <DashBoard
      loading={loading}
      counts={counts}
      userInfo={userInfo}
      allAssignments={allAssignments}
      upcomingAssignments={upcomingAssignments}
      bookedteachersList={bookedteachersList}
      upcommingSessions={upcommingSessions}
      onpressVideo={onpressVideo}
      onPressJoinSession={onPressJoinSession}
      onPressBookTeacher={onPressBookTeacher}
      onPressSideMenu={onPressSideMenu}
    />
  );
};

export default DashBoardScreen;
