import React, {useEffect, useState} from 'react';
import {
  Modal,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Image,
} from 'react-native';
import {AppColors} from '../../../constants/AppColors';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../../utils/CommonFunctions';
import Icon from 'react-native-vector-icons/FontAwesome';
import CustomText from '../reuseable/CustomText';
import {activeOpacity} from '../../../constants/AppConstants';
interface Iprops {
  isShowInfo: boolean;
  onhideInfo: () => void;
  onPressStayOncall: () => void;
}
const InfoPopUp = (props: Iprops) => {
  return (
    <>
      {/* Dropdown Display Box */}

      {/* Modal Popup */}
      <Modal
        visible={props.isShowInfo}
        transparent
        animationType="fade"
        // onRequestClose={props.onhideInfo}
      >
        <TouchableOpacity
          style={styles.overlay}
          //   onPress={props.onhideInfo}
          activeOpacity={1}>
          <TouchableOpacity
            activeOpacity={1}
            style={{
              width: '90%',
              alignSelf: 'center',
              backgroundColor: AppColors.white,
              minHeight: normalizeHeight(300),
              paddingHorizontal: normalizeWidth(15),
              paddingVertical: normalizeHeight(40),
              borderRadius: normalizeFont(7),
            }}>
            <Image
              source={require('../../../assets/images/subscription/questionicon.png')}
              style={{
                width: normalizeWidth(50),
                height: normalizeWidth(50),
                alignSelf: 'center',
              }}
              resizeMode="cover"
            />

            <CustomText
              fontSize={14}
              fontType="medium"
              text={
                'You are currently in a video session. If you switch screens, your session may be interrupted. Are you sure you want to leave?'
              }
              color={AppColors.black}
              style={{
                marginTop: normalizeHeight(20),
                textAlign: 'center',
              }}
            />
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <TouchableOpacity
                activeOpacity={activeOpacity}
                onPress={props.onPressStayOncall}
                style={{
                  width: normalizeWidth(150),
                  height: normalizeHeight(60),
                  // paddingHorizontal: normalizeWidth(30),
                  // paddingVertical: normalizeHeight(14),
                  backgroundColor: AppColors.lightBlueText,
                  borderRadius: normalizeFont(5),
                  alignItems: 'center',
                  justifyContent: 'center',
                  alignSelf: 'center',
                  marginTop: normalizeHeight(40),
                  marginRight: normalizeWidth(20),
                }}>
                <CustomText
                  fontSize={14}
                  fontType="medium"
                  text={'Stay on Call'}
                  color={AppColors.white}
                />
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={activeOpacity}
                onPress={props.onhideInfo}
                style={{
                  width: normalizeWidth(150),
                  height: normalizeHeight(60),
                  // paddingHorizontal: normalizeWidth(30),
                  // paddingVertical: normalizeHeight(14),
                  backgroundColor: AppColors.borderColor,
                  borderRadius: normalizeFont(5),
                  alignItems: 'center',
                  justifyContent: 'center',
                  alignSelf: 'center',
                  marginTop: normalizeHeight(40),
                }}>
                <CustomText
                  fontSize={14}
                  fontType="medium"
                  text={'Leave'}
                  color={AppColors.black}
                />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

export default InfoPopUp;

const styles = StyleSheet.create({
  dropdown: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 6,
    // backgroundColor: AppColors.lightBlueText,
    marginVertical: 10,
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    padding: normalizeWidth(15),
  },
  modalContent: {
    // backgroundColor: AppColors.backgorundColor,
    borderRadius: 10,
    paddingVertical: 12,
    maxHeight: 300,
    borderWidth: 1,
    borderColor: AppColors.borderColor,
    backgroundColor: AppColors.white,
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  itemText: {
    fontSize: 16,
    color: AppColors.black,
  },
});
