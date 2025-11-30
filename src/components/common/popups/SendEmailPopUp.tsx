import React, {useEffect, useState} from 'react';
import {
  Modal,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import {AppColors} from '../../../constants/AppColors';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../../utils/CommonFunctions';
import CustomText from '../reuseable/CustomText';
import {activeOpacity} from '../../../constants/AppConstants';

interface IProps {
  isVisible: boolean;
  title: string;
  description: string;
  onhidePopUp: () => void;
  onPressGotoProfile: () => void;
}

export function SendEmailPopUp(props: IProps) {
  return (
    <Modal
      visible={props.isVisible}
      transparent
      animationType="fade"
      onRequestClose={props.onhidePopUp}>
      <TouchableOpacity
        style={styles.overlay}
        onPress={props.onhidePopUp}
        activeOpacity={1}>
        <TouchableOpacity style={styles.modalContent} activeOpacity={1}>
          <View style={{width: '100%', alignItems: 'center'}}>
            <Image
              source={require('../../../assets/images/subscription/questionicon.png')}
              resizeMode="cover"
              style={{
                width: normalizeWidth(100),
                height: normalizeWidth(100),
              }}
            />
            <CustomText
              fontSize={18}
              fontType="medium"
              text={props.title}
              color={AppColors.lightBlueText}
              style={{
                marginVertical: normalizeHeight(20),
              }}
            />
            <CustomText
              fontSize={14}
              fontType="regular"
              text={props.description}
              color={AppColors.black}
              style={{
                textAlign: 'center',
                marginHorizontal: normalizeWidth(25),
              }}
              lineHeight={normalizeFont(24)}
            />
            <View
              style={{
                width: '100%',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <TouchableOpacity
                activeOpacity={activeOpacity}
                onPress={props.onhidePopUp}
                style={{
                  backgroundColor: AppColors.lightBlueText,
                  paddingVertical: normalizeHeight(10),
                  paddingHorizontal: normalizeWidth(20),
                  borderRadius: normalizeFont(10),
                  marginTop: normalizeHeight(20),
                  marginRight: normalizeWidth(15),
                }}>
                <CustomText
                  fontSize={18}
                  fontType="medium"
                  text={'No, Cancel'}
                  color={AppColors.white}
                />
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={activeOpacity}
                onPress={props.onPressGotoProfile}
                style={{
                  backgroundColor: AppColors.borderColor,
                  paddingVertical: normalizeHeight(10),
                  paddingHorizontal: normalizeWidth(25),
                  borderRadius: normalizeFont(10),
                  marginTop: normalizeHeight(20),
                }}>
                <CustomText
                  fontSize={18}
                  fontType="medium"
                  text={'Yes Register'}
                  color={AppColors.mainHeading}
                />
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    // backgroundColor: 'rgba(0,0,0,0.7)',
    backgroundColor: AppColors.white,
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: AppColors.white,
    // backgroundColor: '#38BDF8',
    borderRadius: normalizeFont(10),
    paddingVertical: normalizeHeight(20),
    borderWidth: 1,
    borderColor: AppColors.borderColor,
    minHeight: normalizeHeight(350),
    elevation: 10,
  },
});
