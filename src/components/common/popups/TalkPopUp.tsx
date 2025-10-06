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
  image: string;
  title: string;
  description: string;
  onhidePopUp: () => void;
}

export function TalkPopup(props: IProps) {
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
              source={{uri: props.image}}
              resizeMode="cover"
              style={{
                width: normalizeWidth(100),
                height: normalizeWidth(100),
                borderRadius: 100,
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
            <CustomText
              fontSize={14}
              fontType="medium"
              text={'Check your notification in the Student Dashboard'}
              color={AppColors.lightBlueText}
              style={{
                marginTop: normalizeHeight(20),
              }}
            />
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    // backgroundColor: 'rgba(0,0,0,0.3)',
    backgroundColor: AppColors.white,
    justifyContent: 'center',
    paddingHorizontal: normalizeHeight(15),
  },
  modalContent: {
    backgroundColor: AppColors.white,
    borderRadius: normalizeFont(10),
    paddingVertical: normalizeHeight(30),
    borderWidth: 1,
    borderColor: AppColors.borderColor,
    minHeight: normalizeHeight(390),
    elevation: 10,
  },
});
