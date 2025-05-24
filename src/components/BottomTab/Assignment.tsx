import React from 'react';
import {View, Text} from 'react-native';
import CustomText from '../common/reuseable/CustomText';

const Assignment = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
      }}>
      <CustomText fontSize={30} text={'Coming Soon !'} fontType={'bold'} />
    </View>
  );
};

export default Assignment;
