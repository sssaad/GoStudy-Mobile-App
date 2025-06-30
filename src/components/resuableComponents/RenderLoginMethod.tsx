import React, {memo} from 'react';
import {View, StyleSheet, Image, TouchableOpacity} from 'react-native';
import {normalizeHeight, normalizeWidth} from '../../utils/CommonFunctions';
import CustomText from '../common/reuseable/CustomText';
import {activeOpacity} from '../../constants/AppConstants';
import {AppColors} from '../../constants/AppColors';

interface IProps {
  onpressGoogle: () => void;
}
const RenderLoginMethod = (props: IProps) => {
  return (
    <View>
      {/* <Image
        source={require('../../assets/images/subscription/loginImage.webp')}
        style={{width: normalizeWidth(289), height: normalizeHeight(35)}}
      /> */}
      <View>
        <CustomText
          fontSize={12}
          text={'or login with'}
          fontType={'semiBold'}
          style={{marginLeft: normalizeWidth(16), textAlign: 'center'}}
          color={AppColors.white}
        />
      </View>

      <TouchableOpacity
        style={styles.btnStyling}
        activeOpacity={activeOpacity}
        onPress={props.onpressGoogle}>
        <View style={styles.innerBtn}>
          <Image
            source={require('../../assets/images/subscription/googleIcon.png')}
            style={{width: normalizeWidth(15), height: normalizeWidth(15)}}
            resizeMode="contain"
          />
          <CustomText
            fontSize={12}
            text={'Google'}
            fontType={'semiBold'}
            style={{marginLeft: normalizeWidth(16)}}
            color={AppColors.white}
          />
        </View>
      </TouchableOpacity>
      {/* facebook */}
      {/* <TouchableOpacity style={styles.btnStyling}>
        <View style={styles.innerBtn}>
          <Image
            source={require('../../assets/images/subscription/facebookIcon.png')}
            style={{width: normalizeWidth(7), height: normalizeWidth(15)}}
            resizeMode="contain"
          />
          <CustomText
            fontSize={12}
            text={'Facebook'}
            fontType={'semiBold'}
            style={{marginLeft: normalizeWidth(16)}}
          />
        </View>
      </TouchableOpacity> */}
    </View>
  );
};

const styles = StyleSheet.create({
  btnStyling: {
    width: normalizeWidth(290),
    backgroundColor: AppColors.lightBlueText,
    borderColor: 'lightgrey',
    borderWidth: 1,
    height: normalizeHeight(50),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
    marginVertical: normalizeHeight(12),
  },
  innerBtn: {
    flexDirection: 'row',

    alignItems: 'center',
  },
});

export default memo(RenderLoginMethod);
