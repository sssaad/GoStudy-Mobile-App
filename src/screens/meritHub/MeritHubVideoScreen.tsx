import {useCallback, useEffect, useState} from 'react';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import MeritHubVideo from '../../components/meritHub/MeritHubVideo';
import {useUserContext} from '../../context/Context';
import {showToast} from '../../utils/CommonFunctions';
import {AppMessages} from '../../constants/AppMessages';
import {ReviewService} from '../../services/bookingTeacherServices';
import {BackHandler} from 'react-native';
import {PreventRemoveContext, useFocusEffect} from '@react-navigation/native';
import {pick, types} from '@react-native-documents/picker';
import React from 'react';
import moment from 'moment';
import {
  addParentService,
  getAssignmentService,
  getPerformanceService,
  updatemeritPerformance,
  updateUserImageService,
} from '../../services/ProfileServices';
let checkShowpopUp = false;
let assignmentId = -1;

const MeritHubVideoScreen = ({
  navigation,
  route,
}: MainStackScreenProps<'MeritHubVideo'>) => {
  const {userInfo, updateRefresh, refresh} = useUserContext();
  const {item} = route?.params;
  const [videoUrl, setVideoUrl] = useState('');
  const [isShowPopUp, setIsShowPopUp] = useState(false);
  const [rating, setRating] = useState(0);
  const [reviewInput, setReviewinput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isShowInfo, setIsShowInfo] = useState(false);
  const [isshowTeacherModal, setIsshowTeacherModal] = useState(false);
  const [isShowCalender, setIsShowCalender] = useState(false);
  const [list, setList] = useState([
    {
      id: 1,
      title: 'Excellent',
    },
    {
      id: 2,
      title: 'Good',
    },
    {
      id: 3,
      title: 'Satisfactory',
    },
    {
      id: 4,
      title: 'Poor',
    },
    {
      id: 5,
      title: 'Very Poor',
    },
  ]);
  const [teacherFormList, setTeacherFormList] = useState({
    punctuality: '',
    engagement: '',
    behaviour: '',
    understanding: '',
    final_class_grade: '',
    teacher_feedback: '',
  });
  const [assgiment, setAssignment] = useState({
    title: '',
    description: '',
    duedate: '',
    assignmentpath: '',
  });
  const [isShowPopupInner, setIsShowPopupInner] = useState<
    | ''
    | 'punctuality'
    | 'engagement'
    | 'behaviour'
    | 'understanding'
    | 'final_class_grade'
    | 'teacher_feedback'
  >('');
  useEffect(() => {
    setVideoUrl(item.session_link);
    if (userInfo?.roleid === 2) {
      getPerformnace();
      getassignment();
    }
    return () => {
      checkShowpopUp = false;
      assignmentId = -1;
    };
  }, []);

  useFocusEffect(
    useCallback(() => {
      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onPressBack,
      );

      return () => subscription.remove();
    }, [isShowInfo, isShowPopUp, navigation, isshowTeacherModal, userInfo]),
  );

  const getPerformnace = async () => {
    try {
      let data = {
        tablename: 'performance',
        conditions: [{sessionid: item.bookingid}],
      };
      const response = await getPerformanceService(data);
      console.log('Reoosne of  performanxce::', response);
      if (response.statusCode === 200) {
        if (response.data && response.data?.length > 0) {
          let item = response.data[0];
          setTeacherFormList(prev => ({
            ...prev,
            behaviour: item.behaviour,
            engagement: item.engagement,
            final_class_grade: item.final_class_grade,
            punctuality: item.punctuality,
            teacher_feedback: item.teacher_feedback,
            understanding: item.understanding,
          }));
        }
      }
    } catch (error) {
      console.log('Error arises on getting performance');
    }
  };
  const getassignment = async () => {
    try {
      let data = {
        tablename: 'assignment',
        conditions: [{session_id: item.bookingid}],
      };
      const response = await getAssignmentService(data);
      console.log('Reoosne of  assignment::', response);
      if (response.statusCode === 200) {
        if (response.data && response.data.length > 0) {
          assignmentId = Number(response.data[0].id);
          let item = response.data[0];
          setAssignment(prev => ({
            ...prev,
            assignmentpath: item.assignmentpath,
            description: item.description,
            duedate: item.duedate,
            title: item.title,
          }));
        }
      }
    } catch (error) {
      console.log('Error arises on getting assignment');
    }
  };

  const onPressBack = useCallback(() => {
    console.log('check show popup :::', checkShowpopUp, isShowInfo);

    if (checkShowpopUp) {
      // ...
    } else if (userInfo?.roleid === 2) {
      if (isshowTeacherModal) {
        setIsshowTeacherModal(false);
        // navigation.replace('bottomTabs', {screen: 'Dashboard'});
        navigation.goBack();
      } else {
        setIsshowTeacherModal(true);
      }
    } else if (!checkShowpopUp) {
      setIsShowInfo(true);
    } else if (!isShowInfo) {
      setIsShowInfo(true);
    }
    return true;
  }, [isShowInfo, checkShowpopUp, isshowTeacherModal]);
  const onPressEndsession = () => {
    if (userInfo?.roleid === 2) {
      if (isshowTeacherModal) {
        setIsshowTeacherModal(false);
        // navigation.replace('bottomTabs', {screen: 'Dashboard'});
        navigation.goBack();
      } else {
        setIsshowTeacherModal(true);

        // navigation.goBack();
      }
    } else {
      setIsShowInfo(true);
    }
  };
  const onhideInfo = () => {
    setIsShowInfo(false);
    setIsShowPopUp(true);
    checkShowpopUp = true;
  };
  const onhidePopup = () => {
    // setIsShowPopUp(false);
  };
  const onSelectRating = (starIndex: number) => {
    setRating(starIndex);
  };
  const onChangeReviewText = (text: string) => {
    setReviewinput(text);
  };
  const onPressSaveReview = async () => {
    try {
      if (rating === 0) {
        showToast('Rating  is required');
        return;
      }
      setIsShowPopUp(false);
      setLoading(true);
      let data = {
        tablename: 'rating_review',
        conditions: [{id: '15'}],
        updatedata: [{rating: rating, review: reviewInput}],
      };
      const resposne = await ReviewService(data);
      // console.log('Reposne ::::', resposne);
      updateRefresh(!refresh);
      navigation.replace('bottomTabs', {screen: 'Dashboard'});
    } catch (error) {
      showToast(AppMessages.wentWrong);
    } finally {
      setLoading(false);
    }
  };
  const onPressStayOncall = () => {
    setIsShowInfo(false);
  };
  const onClosePopup = () => {
    setIsShowPopupInner('');
  };
  const onPressShowInnerModal = (
    state:
      | ''
      | 'punctuality'
      | 'engagement'
      | 'behaviour'
      | 'understanding'
      | 'final_class_grade'
      | 'teacher_feedback',
  ) => {
    setIsShowPopupInner(state);
  };
  const onChange = (text: string, field: keyof typeof assgiment) => {
    setAssignment(prev => ({
      ...prev,
      [field]: text,
    }));
  };

  const onHideTeacherModal = () => {
    setIsshowTeacherModal(false);
    navigation.goBack();
  };
  const onPressShowCalender = () => {
    setIsShowCalender(true);
  };
  const onHideCalender = (event: any, selectedDate: Date) => {
    setIsShowCalender(prev => !prev);
    if (event.type !== 'set' || !selectedDate) {
      return;
    }

    const newDateStr = moment(selectedDate).format('YYYY-MM-DD');
    setAssignment(prev => ({
      ...prev!,
      duedate: newDateStr,
    }));
  };

  const onBrowse = async () => {
    try {
      const results = await pick({
        type: [types.allFiles],
        allowMultiSelection: false,
        // other options if needed
      });
      const [first] = results;
      // Now `first` has { uri, name, size, type, ... }
      let data = {
        uri: first.uri,
        name: first.name,
        size: first.size,
        type: first.type,
      };
      console.log('Check data :::::', data);
      setLoading(true);
      const response = await updateUserImageService(data);
      // console.log('file pathn :::', response.data.file_path);
      if (response.statusCode === 200) {
        setAssignment(pre => ({
          ...pre,
          assignmentpath: response.data.file_path,
        }));
      } else {
        showToast(AppMessages.uploadFail);
      }
    } catch (err: any) {
      if (err.name === 'UserCancelled') {
        console.log('User canceled document picker');
      } else {
        showToast(AppMessages.uploadFail);
        console.error('DocumentPicker error:', err);
      }
    } finally {
      setLoading(false);
    }
  };

  const onPressSubmit = async () => {
    try {
      console.log('check item ::', item);
      if (teacherFormList.teacher_feedback.trim() === '') {
        showToast('Feedback is required');
        return;
      }

      setLoading(true);

      let dataperformance = {
        tablename: 'performance',
        studentid: item?.studentid,
        teacherid: item?.teacherid,
        sessionid: item?.bookingid,
        punctuality: teacherFormList.punctuality,
        engagement: teacherFormList.engagement,
        behaviour: teacherFormList.behaviour,
        understanding: teacherFormList.understanding,
        final_class_grade: teacherFormList.final_class_grade,
        teacher_feedback: teacherFormList.teacher_feedback,
      };
      console.log('data performance::', dataperformance);
      const resposne = await addParentService(dataperformance);
      console.log('respsone of adding performance :::', resposne);
      if (resposne.statusCode === 200) {
      } else {
      }

      const assignmentData = {
        tablename: 'assignment',
        conditions: [{id: assignmentId}],
        updatedata: [
          {
            assignmentpath: assgiment.assignmentpath,
            title: assgiment.title,
            duedate: assgiment.duedate,
            description: assgiment.description,
          },
        ],
      };
      console.log('addginment data ::', assignmentData);
      const resposneAssignment = await updatemeritPerformance(assignmentData);
      console.log('respsone of updating assignment :::', resposneAssignment);
      navigation.replace('bottomTabs', {screen: 'Dashboard'});
    } catch (error) {
      console.log('Error arises on submiting ', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <MeritHubVideo
      list={list}
      isShowCalender={isShowCalender}
      assgiment={assgiment}
      teacherFormList={teacherFormList}
      isShowPopupInner={isShowPopupInner}
      setTeacherFormList={setTeacherFormList}
      rating={rating}
      isshowTeacherModal={isshowTeacherModal}
      loading={loading}
      videoUrl={videoUrl}
      reviewInput={reviewInput}
      userInfo={userInfo}
      item={item}
      isShowPopUp={isShowPopUp}
      onPressBack={onPressBack}
      onPressEndsession={onPressEndsession}
      onhidePopup={onhidePopup}
      onSelectRating={onSelectRating}
      onPressSaveReview={onPressSaveReview}
      onChangeReviewText={onChangeReviewText}
      onhideInfo={onhideInfo}
      isShowInfo={isShowInfo}
      onPressStayOncall={onPressStayOncall}
      onClosePopup={onClosePopup}
      onChange={onChange}
      onHideTeacherModal={onHideTeacherModal}
      onPressShowInnerModal={onPressShowInnerModal}
      onPressShowCalender={onPressShowCalender}
      onHideCalender={onHideCalender}
      onBrowse={onBrowse}
      onPressSubmit={onPressSubmit}
    />
  );
};
export default MeritHubVideoScreen;
