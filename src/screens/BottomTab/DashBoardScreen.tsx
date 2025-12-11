import React, {useEffect, useState} from 'react';
import {useUserContext} from '../../context/Context';
import {
  acceptRequestService,
  allAssignmentsService,
  bookTeacherParentService,
  bookTeacherService,
  cancelPlanService,
  countSerivice,
  DeleteInvite,
  getallperformanceService,
  getChildRequestService,
  getParentRequestService,
  messagesServices,
  sentParentInvite,
  sessionService,
  teacherRatingServices,
  upcomingAssignmentService,
  userProfileService,
} from '../../services/DashBoardServices';
import {
  IAllAssignment,
  IBookingTeacher,
  IChild,
  IChildPerformance,
  ICount,
  ITeacherRating,
  IUpcomminAssignment,
  IUpcommingSession,
} from '../../@types/ApiInterfaces/IDashBoard';
import moment from 'moment';
import DashBoard from '../../components/BottomTab/DashBoard';
import {AppScreenProps} from '../../@types/NavigationTypes';
import {ref} from '@react-native-firebase/database';
import {
  IGrade,
  ISelectedChild,
} from '../../@types/ApiInterfaces/IProfileInterfaces';
import {showToast} from '../../utils/CommonFunctions';
import {AppMessages} from '../../constants/AppMessages';
import RNFS from 'react-native-fs';
import {timeoutDelay} from '../../constants/Config';
import {
  IFutureBookingItem,
  IMonthlyResponse,
  MonthlySubscription,
  SubscriptionDetailsData,
} from '../../@types/ApiInterfaces/IBookTeachers';
import {
  FutureCountsService,
  getMonhtlySubscriptionService,
  GetPricing,
  getSubsbcriptionDetailsService,
} from '../../services/bookingTeacherServices';

const scoreMap: Record<string, number> = {
  Excellent: 20,
  Good: 16,
  Satisfactory: 12,
  Poor: 8,
  'Very Poor': 4,
};
type FeedbackEntry = {
  created_at: string;
  punctuality: string;
  engagement: string;
  behaviour: string;
  understanding: string;
  final_class_grade: string;
  teachername: string;
  id: number;
  sessionid: number;
  studentid: number;
  teacherid: number;
  teacher_feedback: string;
  studentname: string;
  studentimage: string;
};

type ChartDataItem = {
  value: number;
  label: string; // e.g., "Apr 24"
};
type Assignment = {
  id: number;
  marks_obtained: number | null;
  status: string;
};
let orignalchildList: IChild[] = [];
global.childId = -1;
const DashBoardScreen = ({navigation}: AppScreenProps<'Dashboard'>) => {
  const {
    userInfo,
    bookedteachersList,
    allAssignments,
    updateBookedTeachersList,
    updateUserProfile,
    updateMessages,
    updateAllAssignments,
    updateRefresh,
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
  const [childListorignal, setChildListOrignal] = useState<IChild[]>([]);
  const [parentRequestlist, setParentRequestList] = useState<IChild[]>([]);
  const [isSentInvite, setIsSendInvite] = useState(false);
  const [totalPercentageAssignment, setTotalPercentageAssignment] =
    useState<number>(-1);
  const [chartData, setChartData] = useState<ChartDataItem[]>([]);
  const [isShowChildSection, setIsShowChildSection] = useState(false);
  const [teacherRating, setTeacherRating] = useState<ITeacherRating[]>([]);
  const [haveaChildren, setHaveaChildren] = useState(false);
  const [futureCounts, setFutureCounts] = useState<IFutureBookingItem[]>([]);
  const [subsriptionDetails, setSubsriptionDetails] =
    useState<SubscriptionDetailsData | null>(null);

  const [monhltySubsription, setMonhtlySubscription] = useState<
    MonthlySubscription[]
  >([]);

  const [isShowManagePlanPopup, setIsShowManagePlanPopup] = useState(false);

  const [isShowSubsDetailsPopup, setisShowSubsDetailsPopup] = useState(false);
  useEffect(() => {
    setLoading(true);
    let promise: Promise<any>[] = [];
    promise.push(getUpcomingSessions());
    if (userInfo?.roleid !== 4) {
      promise.push(getUpcomingAssignments());
    }

    if (userInfo?.roleid === 4) {
      // promise.push(getbookedTeachersListParentSection());
      promise.push(getParentRequest());
    } else {
      promise.push(getAllPerformance(userInfo?.id!));
      promise.push(getChildRequest());
      promise.push(getbookedTeachersList());
    }

    if (userInfo?.roleid === 2) {
      promise.push(getTeacherRating());
    }
    promise.push(getAllAssignments());
    if (userInfo?.roleid !== 4) {
      promise.push(getCounts());
    }
    promise.push(getUserProfile());
    if (userInfo?.roleid === 3 || userInfo?.roleid === 4) {
      promise.push(getFutureCounts());
      promise.push(getMonhtlySubscription());
      promise.push(getSubscritionDetails());
    }

    Promise.all(promise).finally(() => {
      setLoading(false);
    });
    return () => {
      global.childId = -1;
    };
  }, [refresh]);

  const getFutureCounts = async () => {
    try {
      let data = {
        tablename: 'bookteacher',
        conditions: [{studentid: userInfo?.id, bookdate: 'CURDATE()'}],
        studentid: userInfo?.id,
      };
      const response = await FutureCountsService(data);
      console.log('Response of future counts :::: ', response);
      if (response.statusCode == 200) {
        setFutureCounts(response.data);
      }
    } catch (error) {
      console.log('Erorr arises on getting payment profile');
    }
  };

  const getMonhtlySubscription = async () => {
    try {
      let data = {userid: userInfo?.id};
      const response = await getMonhtlySubscriptionService(data);
      console.log('Response of monthly subscription :::: ', response);
      if (response.statusCode == 200) {
        setMonhtlySubscription(response.data);
      }
    } catch (error) {
      console.log('Erorr arises on getting payment profile');
    }
  };

  const getSubscritionDetails = async () => {
    try {
      console.log('++++++++++++++++');
      let data = {userid: userInfo?.id};
      const response = await getSubsbcriptionDetailsService(data);
      console.log('Response of  subscription Details :::: ', response);
      if (response.statusCode == 200) {
        setSubsriptionDetails(response.data);
      }
    } catch (error) {
      console.log('Erorr arises on  subscription details ', error);
    }
  };

  const getTeacherRating = async () => {
    try {
      let data = {
        teacherid: userInfo?.id,
      };
      const response = await teacherRatingServices(data);
      //   console.log('Response of teacher rating ', response);
      if (response.statusCode == 200) {
        setTeacherRating(response.data);
      } else {
        setTeacherRating([]);
      }
    } catch (error) {
      console.log('Erorr arises on getting booking  teacher profile ', error);
    }
  };

  const getChildRequest = async () => {
    try {
      let data = {
        studentid: userInfo?.id,
      };

      const response = await getChildRequestService(data);
      console.log('get parent request : : :', response);
      if (response.statusCode === 200) {
        setParentRequestList(response.data.parent_data);
      }

      if (response.statusCode === 200) {
      }
    } catch (error) {
      console.log('Error arises on getting parent  request', error);
    }
  };
  const getUpcomingAssignments = async () => {
    try {
      let data = {
        userid: userInfo?.roleid === 4 ? childId : userInfo?.id!,
        type:
          userInfo?.roleid === 2
            ? 'teacher'
            : userInfo?.roleid === 3
            ? 'student'
            : userInfo?.roleid === 4
            ? 'student'
            : '-1',
      };
      const response = await upcomingAssignmentService(data);
      console.log('Resposne of upcoming assignments :::', response);
      if (response.statusCode === 200) {
        setUpcomingAssignments(response.data.upcoming_assignment_data[0]);
      } else {
        console.log('setting nullll');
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
      } else if (userInfo?.roleid === 4) {
        data = {
          studentid: global.childId,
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
    } else if (userInfo?.roleid === 4) {
      data = {studentid: global.childId, teacherid: '', cdate: '2025-09-11'};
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
  const getbookedTeachersListParentSection = async (id: number) => {
    try {
      let data = {
        studentid: id,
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
      console.log(
        'Error arises on getting parent section  teachers list',
        error,
      );
    }
  };

  const getParentRequest = async () => {
    try {
      let data = {
        parentid: userInfo?.id,
      };

      const response = await getParentRequestService(data);

      console.log('get parent request ::::::::::: : :', response);
      if (response.statusCode === 200) {
        const acceptedChildren = response.data.student_data.filter(
          item => item.status === 'Accepted',
        );
        orignalchildList = response.data.student_data;

        if (acceptedChildren.length > 0) {
          setHaveaChildren(true);
          setChildListOrignal(orignalchildList);
          const updateArray: ISelectedChild[] = [];
          acceptedChildren.forEach(item => {
            const obj = {
              id: String(item.userid),
              childName: item.firstname + ' ' + item.lastname,
            };
            updateArray.push(obj);
          });

          setChildList(updateArray);
          setSelectedChild({
            id: String(acceptedChildren[0].userid),
            childName:
              acceptedChildren[0].firstname +
              ' ' +
              acceptedChildren[0].lastname,
          });
          global.childId = acceptedChildren[0].userid;

          if (userInfo?.roleid === 4) {
            await getAllAssignments();
            await getCounts();
          }
          await getAllPerformance(acceptedChildren[0].userid);
          await getbookedTeachersListParentSection(acceptedChildren[0].userid);
          await getUpcomingAssignments();
          await getUpcomingSessions();
          await getAllPerformance(acceptedChildren[0].userid);
        } else {
          setHaveaChildren(false);
        }
      }
    } catch (error) {
      console.log('Error arises on getting parent request list', error);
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
          studentid: userInfo?.roleid === 4 ? global.childId : userInfo?.id!,
        };
      }
      const response = await allAssignmentsService(
        data,
        userInfo?.roleid === 3 || userInfo?.roleid === 4 ? true : false,
      );
      // console.log('Reposne of all assignments :::', response);
      if (response.statusCode === 200) {
        updateAllAssignments(response.data.assignment_data);
        setTotalPercentageAssignment(
          calculateAssignmentPercentage(response.data.assignment_data),
        );
      }
    } catch (error) {
      console.log('error arises on getting all assignments ');
    }
  };

  const calculateAssignmentPercentage = (assignments: Assignment[]): number => {
    const uniqueAssignments = new Map<number, Assignment>();

    assignments.forEach(assignment => {
      if (!uniqueAssignments.has(assignment.id)) {
        uniqueAssignments.set(assignment.id, assignment);
      }
    });

    const filteredAssignments = Array.from(uniqueAssignments.values());

    const totalAssignments = filteredAssignments.length;
    if (totalAssignments === 0) return 0;

    const totalObtainedMarks = filteredAssignments.reduce((sum, item) => {
      return sum + (item.marks_obtained ?? 0);
    }, 0);

    const totalPossibleMarks = totalAssignments * 100;
    const percentage = (totalObtainedMarks / totalPossibleMarks) * 100;

    return parseFloat(percentage.toFixed(2));
  };

  const getAllPerformance = async (id: number) => {
    try {
      let data = {
        studentid: id,
      };
      console.log('get all performance is called ::::::');

      const response = await getallperformanceService(data);

      // console.log('Reposne of all performnace  ::::', response);
      if (response.statusCode === 200) {
        setchildPerformance(response.data);
        const result = transformFeedbackToChartData(response.data);
        setChartData(result);
      }
    } catch (error) {
      console.log('error arises on getting all assignments ');
    }
  };

  const transformFeedbackToChartData = (
    data: FeedbackEntry[],
  ): ChartDataItem[] => {
    const uniqueSessions = new Map<string, FeedbackEntry>();

    data.forEach(entry => {
      const uniqueKey = `${entry.created_at}-${entry.teachername}`;
      if (!uniqueSessions.has(uniqueKey)) {
        uniqueSessions.set(uniqueKey, entry);
      }
    });

    const finalList = Array.from(uniqueSessions.values());
    console.log('final list ::::', finalList);

    return finalList.map(entry => {
      const totalScore =
        (scoreMap[entry.punctuality] ?? 0) +
        (scoreMap[entry.engagement] ?? 0) +
        (scoreMap[entry.behaviour] ?? 0) +
        (scoreMap[entry.understanding] ?? 0) +
        (scoreMap[entry.final_class_grade] ?? 0);

      const percentage = (totalScore / 100) * 100; // max 100

      const date = new Date(entry.created_at);
      // const formattedLabel = date.toLocaleDateString('en-US', {
      //   month: 'short',
      //   day: 'numeric',
      // }); // e.g., "Apr 24"
      const formattedLabel = entry.teachername;

      return {
        value: percentage,
        label: formattedLabel,
      };
    });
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
    // navigation.navigate('Video', {
    //   information: item,
    // });

    navigation.navigate('MeritHubVideo', {
      item: item,
    });
  };
  const onPressBookTeacher = () => {
    navigation.navigate('BookTeacher', {subjectname: ''});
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
    setLoading(true);
    global.childId = item.id;
    let promise: Promise<any>[] = [];
    promise.push(getAllPerformance(item.id));
    promise.push(getbookedTeachersListParentSection(item.id));
    promise.push(getCounts());
    promise.push(getUpcomingAssignments());
    Promise.all(promise).finally(() => {
      setLoading(false);
    });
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
    handleSentInvite();
  };
  const handleSentInvite = async () => {
    try {
      setLoading(true);
      let data = {
        student_email: childEmail,
        parentid: userInfo?.id!,
      };

      const response = await sentParentInvite(data);
      console.log('Reposne of invite send :::', response);
      if (response.statusCode === 200) {
        await getParentRequest();
        setIsSendInvite(true);
        // showToast(`We invited ${childEmail} and are waiting for a response.`);
      } else if (response.statusCode === 404) {
        showToast(response?.message);
      } else {
        showToast(`Invalid Email Address`);
      }
    } catch (error) {
      showToast(AppMessages.wentWrong);
      console.log('Error arises on handle send invite ', error);
    } finally {
      setLoading(false);
    }
  };
  const onPressDeleteChild = async (id: number) => {
    try {
      setLoading(true);

      const data = {
        tablename: 'userrelation',
        conditions: [{id}],
      };

      const response = await DeleteInvite(data);
      console.log('Response of delete invite :::', response);

      if (response.statusCode === 200) {
        // filter list first
        const filtered = childListorignal.filter(
          item => item.request_id !== id,
        );

        // update state
        setChildListOrignal(filtered);

        // update selected child from filtered list
        if (filtered.length > 0) {
          setSelectedChild({
            id: String(filtered[0].userid),
            childName: `${filtered[0].firstname} ${filtered[0].lastname}`,
          });
        } else {
          setSelectedChild(null);
        }
        global.childId = -1;
        setchildPerformance([]);
        updateRefresh(!refresh);
        setUpcomingAssignments(null);
        updateBookedTeachersList([]);
        setchildPerformance([]);
        setChartData([]);
        setCounts(null);
        setTotalPercentageAssignment(-1);
        updateRefresh(!refresh);
      } else {
        showToast(AppMessages.wentWrong);
      }
    } catch (error) {
      console.log('Error arises on deleting invite ', error);
      showToast(AppMessages.wentWrong);
    } finally {
      setLoading(false);
    }
  };

  const onPressAcceptRequest = async (item: IChild) => {
    try {
      setLoading(true);
      let data = {
        tablename: 'userrelation',
        conditions: [
          {
            id: item.request_id,
            studentid: userInfo?.id,
            parentid: item.userid,
          },
        ],
        updatedata: [{status: 'Accepted'}],
      };
      console.log('Data :::', data);
      const response = await acceptRequestService(data);
      console.log('Reposne of accept request :::', response);
      if (response.statusCode === 200) {
        showToast('You Accept the request');
        setParentRequestList([]);
      } else {
        showToast(AppMessages.wentWrong);
      }
    } catch (error) {
      showToast(AppMessages.wentWrong);
      console.log('Errro arises on accepting request ', error);
    } finally {
      setLoading(false);
    }
  };
  const onPressDenyRequest = async (item: IChild) => {
    try {
      setLoading(true);
      let data = {
        tablename: 'userrelation',
        conditions: [
          {id: item.request_id, studentid: userInfo?.id, parentid: item.userid},
        ],
        updatedata: [{status: 'Rejected'}],
      };
      const response = await DeleteInvite(data);
      console.log('Reposne of accept request :::', response);
      if (response.statusCode === 200) {
        showToast('You Reject the request');
        setParentRequestList([]);
      } else {
        showToast(AppMessages.wentWrong);
      }
    } catch (error) {
      showToast(AppMessages.wentWrong);
      console.log('Errro arises on accepting request ', error);
    } finally {
      setLoading(false);
    }
  };
  const onPressAnotherChild = () => {
    setIsSendInvite(false);
  };

  const onpressShowChildSection = () => {
    setIsShowChildSection(true);
  };

  const onpressHideChildSection = () => {
    setIsShowChildSection(false);
    setIsAddChild(false);
    setShowChildEmailField(false);
    setChildEmail('');
  };

  const onDownloadFile = async (url: string, fileName: string) => {
    try {
      if (url === '') {
        showToast('File not available. Please try again later.');
        return;
      }

      const filePath = RNFS.DocumentDirectoryPath + `/${fileName}`;

      const download = RNFS.downloadFile({
        fromUrl: url,
        toFile: filePath,
        background: true,
        discretionary: true,
      });

      const result = await download.promise;
      if (result.statusCode === 200) {
        console.log('File downloaded to:', filePath);
        showToast('File downloaded Successfully');
        // you can open it with react-native-file-viewer if needed
      } else {
        showToast(AppMessages.wentWrong);
        console.log('Download failed:', result.statusCode);
      }
    } catch (error) {
      showToast(AppMessages.wentWrong);
      console.error(error);
    }
  };

  const onRefresh = () => {
    try {
      setLoading(true);
      let promise: Promise<any>[] = [];
      promise.push(getUpcomingSessions());
      if (userInfo?.roleid !== 4) {
        promise.push(getUpcomingAssignments());
      }

      if (userInfo?.roleid === 4) {
        // promise.push(getbookedTeachersListParentSection());
        promise.push(getParentRequest());
      } else {
        promise.push(getAllPerformance(userInfo?.id!));
        promise.push(getChildRequest());
        promise.push(getbookedTeachersList());
      }

      if (userInfo?.roleid === 2) {
        promise.push(getTeacherRating());
      }
      promise.push(getAllAssignments());
      if (userInfo?.roleid !== 4) {
        promise.push(getCounts());
      }
      promise.push(getUserProfile());

      Promise.all(promise).finally(() => {
        setLoading(false);
      });
    } catch (error) {
      setLoading(false);
    }
  };

  const onpressSubscribeNow = () => {
    navigation.navigate('BlockBooking', {
      isFromHome: true,
    });
  };

  const onPressManagePlan = () => {
    setIsShowManagePlanPopup(true);
  };
  const onHideManagePlanPopup = () => {
    setIsShowManagePlanPopup(false);
  };

  const onCancelledPlan = async () => {
    try {
      console.log('++++');
      setIsShowManagePlanPopup(false);
      setLoading(true);
      let data = {
        userid: userInfo?.id,
        subscription_id: monhltySubsription[0]?.stripe_subscription_id,
      };

      const response = await cancelPlanService(data);
      console.log('Reposne of invite send :::', response);
      if (response.statusCode === 200) {
        updateRefresh(!refresh);
        showToast('Plan Cancelled Successfully');
      }
    } catch (error) {
      console.log('Eror arises on cancle plan ', error);
      showToast(AppMessages.wentWrong);
    } finally {
      setLoading(true);
    }
  };

  const onViewPlanDetails = () => {
    setisShowSubsDetailsPopup(true);
  };

  const onHidePlanDetails = () => {
    setisShowSubsDetailsPopup(false);
  };

  const onSelectDownloadInVoice = async (url: string) => {
    setisShowSubsDetailsPopup(false);

    navigation.navigate('WebView', {
      uri: url,
    });
  };

  return (
    <DashBoard
      loading={loading}
      isShowSubsDetailsPopup={isShowSubsDetailsPopup}
      isShowManagePlanPopup={isShowManagePlanPopup}
      subsriptionDetails={subsriptionDetails}
      futureCounts={futureCounts}
      monhltySubsription={monhltySubsription}
      teacherRating={teacherRating}
      counts={counts}
      chartData={chartData}
      userInfo={userInfo}
      totalPercentageAssignment={totalPercentageAssignment}
      isSentInvite={isSentInvite}
      allAssignments={allAssignments}
      childList={childList}
      parentRequestlist={parentRequestlist}
      selectedChild={selectedChild}
      isAddChild={isAddChild}
      haveaChildren={haveaChildren}
      childListorignal={childListorignal}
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
      onPressDeleteChild={onPressDeleteChild}
      onPressAcceptRequest={onPressAcceptRequest}
      onPressDenyRequest={onPressDenyRequest}
      onPressAnotherChild={onPressAnotherChild}
      onpressShowChildSection={onpressShowChildSection}
      onpressHideChildSection={onpressHideChildSection}
      isShowChildSection={isShowChildSection}
      onDownloadFile={onDownloadFile}
      onRefresh={onRefresh}
      onpressSubscribeNow={onpressSubscribeNow}
      onPressManagePlan={onPressManagePlan}
      onHideManagePlanPopup={onHideManagePlanPopup}
      onCancelledPlan={onCancelledPlan}
      onViewPlanDetails={onViewPlanDetails}
      onSelectDownloadInVoice={onSelectDownloadInVoice}
      onHidePlanDetails={onHidePlanDetails}
    />
  );
};

export default DashBoardScreen;
