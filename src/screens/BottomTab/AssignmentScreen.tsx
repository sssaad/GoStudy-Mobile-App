import React, {useCallback, useState} from 'react';
import Assignment from '../../components/BottomTab/Assignment';
import {useUserContext} from '../../context/Context';
import {AppScreenProps} from '../../@types/NavigationTypes';
import {allAssignmentsService} from '../../services/DashBoardServices';
import {useFocusEffect} from '@react-navigation/native';

const AssignmentScreen = ({navigation}: AppScreenProps<'Assignments'>) => {
  const {allAssignments, userInfo, updateAllAssignments} = useUserContext();
  const [selectedSubject, setSelectedSubject] = useState(0);
  const [loading, setLoading] = useState(false);
  useFocusEffect(
    useCallback(() => {
      getAllAssignments();
    }, [userInfo]),
  );

  const getAllAssignments = async () => {
    try {
      setLoading(true);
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
      }
    } catch (error) {
      console.log('error arises on getting all assignments ');
    } finally {
      setLoading(false);
    }
  };

  const onPressSubject = (val: number) => {
    setSelectedSubject(val);
  };

  const onPressSideMenu = () => {
    navigation.navigate('SideMenu');
  };
  const onPressNotification = () => {
    navigation.navigate('Notification');
  };
  const onPressBookTeacher = () => {
    navigation.navigate('BookTeacher', {subjectname: ''});
  };
  return (
    <Assignment
      loading={loading}
      userInfo={userInfo}
      allAssignments={allAssignments}
      selectedSubject={selectedSubject}
      onPressSubject={onPressSubject}
      onPressSideMenu={onPressSideMenu}
      onPressNotification={onPressNotification}
      onPressBookTeacher={onPressBookTeacher}
    />
  );
};

export default AssignmentScreen;
