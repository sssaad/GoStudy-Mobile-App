import React, {useState} from 'react';
import Assignment from '../../components/BottomTab/Assignment';
import {useUserContext} from '../../context/Context';
import {AppScreenProps} from '../../@types/NavigationTypes';

const AssignmentScreen = ({navigation}: AppScreenProps<'Assignments'>) => {
  const {allAssignments, userInfo} = useUserContext();
  const [selectedSubject, setSelectedSubject] = useState(0);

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
