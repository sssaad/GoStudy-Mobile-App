import React, {useState} from 'react';
import Assignment from '../../components/BottomTab/Assignment';
import {useUserContext} from '../../context/Context';

const AssignmentScreen = () => {
  const {allAssignments} = useUserContext();
  const [selectedSubject, setSelectedSubject] = useState(0);

  const onPressSubject = (val: number) => {
    setSelectedSubject(val);
  };

  return (
    <Assignment
      allAssignments={allAssignments}
      selectedSubject={selectedSubject}
      onPressSubject={onPressSubject}
    />
  );
};

export default AssignmentScreen;
