import React, {useEffect, useState} from 'react';
import {useUserContext} from '../../context/Context';
import {
  allAssignmentsService,
  bookTeacherParentService,
  bookTeacherService,
  countSerivice,
  getallperformanceService,
  getParentRequestService,
  messagesServices,
  sessionService,
  upcomingAssignmentService,
  userProfileService,
} from '../../services/DashBoardServices';
import {
  IAllAssignment,
  IBookingTeacher,
  IChild,
  IChildPerformance,
  ICount,
  IUpcomminAssignment,
  IUpcommingSession,
} from '../../@types/ApiInterfaces/IDashBoard';
import moment from 'moment';
import DashBoard from '../../components/BottomTab/DashBoard';
import {AppScreenProps} from '../../@types/NavigationTypes';
import {ref} from '@react-native-firebase/database';
import {ISelectedChild} from '../../@types/ApiInterfaces/IProfileInterfaces';
let orignalchildList: IChild[] = [];
const DashBoardScreen = ({navigation}: AppScreenProps<'Dashboard'>) => {
  const {
    userInfo,
    bookedteachersList,
    allAssignments,
    updateBookedTeachersList,
    updateUserProfile,
    updateMessages,
    updateAllAssignments,
    refresh,
  } = useUserContext();
  const [loading, setLoading] = useState(false);
  const [counts, setCounts] = useState<ICount | null>(null);
  const [upcommingSessions, setUpcommingSessions] = useState<
    IUpcommingSession[]
  >([]);
  const [upcomingAssignments, setUpcomingAssignments] =
    useState<IUpcomminAssignment | null>(null);
  const [childList, setChildList] = useState<ISelectedChild[]>([]);
  const [selectedChild, setSelectedChild] = useState<ISelectedChild | null>(
    null,
  );
  const [isShowChildDropDown, setIsShowChildDropDown] = useState(false);
  const [childPerformance, setchildPerformance] = useState<IChildPerformance[]>(
    [],
  );
  const [isAddChild, setIsAddChild] = useState(false);
  const [showChildEmailField, setShowChildEmailField] = useState(false);
  const [childEmail, setChildEmail] = useState('');

  useEffect(() => {
    setLoading(true);
    let promise: Promise<any>[] = [];
    promise.push(getUpcomingSessions());
    promise.push(getUpcomingAssignments());
    if (userInfo?.roleid === 4) {
      promise.push(getbookedTeachersListParentSection());
      promise.push(getParentRequest());
      promise.push(getAllPerformance());
    } else {
      promise.push(getbookedTeachersList());
    }

    promise.push(getAllAssignments());
    promise.push(getCounts());
    promise.push(getUserProfile());
    Promise.all(promise).finally(() => {
      setLoading(false);
    });
  }, [refresh]);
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
        userInfo?.roleid === 3 || userInfo?.roleid === 4 ? true : false,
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
        userInfo?.roleid === 3 || userInfo?.roleid === 4 ? true : false,
      );
      // console.log('USer inof roles ::::', userInfo?.roleid);
      // console.log('+++++', userInfo?.roleid === 3 ? true : false);

      console.log('booked Teachers list response :', response);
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
  const getbookedTeachersListParentSection = async () => {
    try {
      let data = {
        studentid: '85',
        teacherid: '',
      };

      const response = await bookTeacherParentService(data);

      console.log('booked Teachers list parent section :', response);
      if (response.statusCode === 200) {
        let update: IBookingTeacher[] = [];

        response.data.bookingteachers!.forEach(item => {
          const result = update.some(
            subItem => subItem.teachername === item.teachername,
          );
          if (!result) {
            update.push(item);
          }
        });

        updateBookedTeachersList(update);
      }
    } catch (error) {
      console.log('Error arises on getting teachers list', error);
    }
  };

  const getParentRequest = async () => {
    try {
      let data = {
        parentid: userInfo?.id,
      };

      const response = await getParentRequestService(data);

      // console.log('get parent request : :', response);
      if (response.statusCode === 200) {
        orignalchildList = response.data.student_data;
        const updateArray: ISelectedChild[] = [];
        response.data.student_data.forEach(item => {
          const obj = {
            id: String(item.userid),
            childName: item.firstname + ' ' + item.lastname,
          };
          updateArray.push(obj);
        });
        setChildList(updateArray);
        setSelectedChild({
          id: String(response.data.student_data[0].userid),
          childName:
            response.data.student_data[0].firstname +
            ' ' +
            response.data.student_data[0].lastname,
        });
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
          studentid: userInfo?.roleid === 4 ? '58' : userInfo?.id!,
        };
      }
      const response = await allAssignmentsService(
        data,
        userInfo?.roleid === 3 || userInfo?.roleid === 4 ? true : false,
      );
      // console.log('Reposne of all assignments :::', response);
      if (response.statusCode === 200) {
        updateAllAssignments(response.data.assignment_data);
      }
    } catch (error) {
      console.log('error arises on getting all assignments ');
    }
  };
  const getAllPerformance = async () => {
    try {
      let data = {
        studentid: '58',
      };

      const response = await getallperformanceService(data);
      console.log('Reposne of all performnace  ::::', response);
      if (response.statusCode === 200) {
        setchildPerformance(response.data);
        // updateAllAssignments(response.data.assignment_data);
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
  const onPressNotification = () => {
    navigation.navigate('Notification');
  };
  const handleSelectDropDownItem = (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => {
    setSelectedChild(item);
    setIsShowChildDropDown(false);
  };
  const onhideDropDownchild = () => {
    setIsShowChildDropDown(false);
  };
  const onShowChildDropDown = () => {
    setIsShowChildDropDown(true);
  };
  const onAddAnotherChild = () => {
    setIsAddChild(true);
  };
  const onHideChildAdd = () => {
    setIsAddChild(false);
    setShowChildEmailField(false);
  };
  const onpressaddChild = () => {
    // setIsAddChild(false);
    setShowChildEmailField(true);
  };
  const onChangeChildEmail = (text: string) => {
    setChildEmail(text);
  };
  const onPressSentinvite = () => {
    setIsAddChild(false);
    setShowChildEmailField(false);
    setChildEmail('');
  };
  return (
    <DashBoard
      loading={loading}
      counts={counts}
      userInfo={userInfo}
      allAssignments={allAssignments}
      childList={childList}
      selectedChild={selectedChild}
      isAddChild={isAddChild}
      showChildEmailField={showChildEmailField}
      childEmail={childEmail}
      childPerformance={childPerformance}
      upcomingAssignments={upcomingAssignments}
      bookedteachersList={bookedteachersList}
      upcommingSessions={upcommingSessions}
      onpressVideo={onpressVideo}
      isShowChildDropDown={isShowChildDropDown}
      onPressJoinSession={onPressJoinSession}
      onPressBookTeacher={onPressBookTeacher}
      onPressSideMenu={onPressSideMenu}
      onPressNotification={onPressNotification}
      handleSelectDropDownItem={handleSelectDropDownItem}
      onhideDropDownchild={onhideDropDownchild}
      onShowChildDropDown={onShowChildDropDown}
      onAddAnotherChild={onAddAnotherChild}
      onHideChildAdd={onHideChildAdd}
      onpressaddChild={onpressaddChild}
      onChangeChildEmail={onChangeChildEmail}
      onPressSentinvite={onPressSentinvite}
    />
  );
};

export default DashBoardScreen;
