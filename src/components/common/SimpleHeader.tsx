import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import {ISimpleHeaderProps} from '../../@types/CommonTypes';
import CustomText from './reuseable/CustomText';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import {AppColors} from '../../constants/AppColors';
import LinearGradient from 'react-native-linear-gradient';
import React from 'react';

const SimpleHeader = (props: ISimpleHeaderProps) => {
  return (
    // <View
    //   style={{
    //     ...styles.headerConatiner,
    //     backgroundColor: props.backgroundColor
    //       ? props.backgroundColor
    //       : AppColors.parentbg,
    //   }}>
    <LinearGradient
      colors={['#2399F3', '#062E52']}
      locations={[0, 0.5, 0.5, 1]}
      start={{x: 0, y: 0}} // left
      end={{x: 1, y: 0}}
      style={{
        ...styles.headerConatiner,
      }}>
      <TouchableOpacity style={styles.backbutton} onPress={props.onPressBack}>
        <FontAwesome6
          name="arrow-left-long"
          size={normalizeFont(20)}
          color={
            // props.backgroundColor ? AppColors.white : AppColors.mainHeading
            AppColors.white
          }
        />
      </TouchableOpacity>
      <CustomText
        fontSize={20}
        text={props.title}
        fontType={'medium'}
        style={{marginLeft: normalizeWidth(16)}}
        color={
          // props.backgroundColor ? AppColors.white : AppColors.mainHeading
          AppColors.white
        }
      />
    </LinearGradient>
    // {/* </View> */}
  );
};
export default SimpleHeader;
const styles = StyleSheet.create({
  headerConatiner: {
    width: '100%',
    flexDirection: 'row',
    paddingVertical: normalizeHeight(15),
    paddingHorizontal: normalizeWidth(20),
    justifyContent: 'center',
    alignItems: 'center',
  },
  backbutton: {
    position: 'absolute',
    left: normalizeWidth(20),
  },
});
