import React, {useState} from 'react';
import Assignment from '../../components/BottomTab/Assignment';

const AssignmentScreen = () => {
  const [selectedSubject, setSelectedSubject] = useState(0);

  const onPressSubject = (val: number) => {
    setSelectedSubject(val);
  };

  return (
    <Assignment
      selectedSubject={selectedSubject}
      onPressSubject={onPressSubject}
    />
  );
};

export default AssignmentScreen;
