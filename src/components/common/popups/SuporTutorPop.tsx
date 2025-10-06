import React, {useEffect, useState} from 'react';
import {
  Modal,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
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
  isshowsuperTutor: boolean;
  onHideSuperTutor: () => void;
  onPressclearSuporTutor: () => void;
  onSelectSuperTutor: (item: {id: number; value: string}) => void;
}
const SuporTutorPop = (props: Iprops) => {
  return (
    <>
      {/* Dropdown Display Box */}

      {/* Modal Popup */}
      <Modal
        visible={props.isshowsuperTutor}
        transparent
        animationType="fade"
        onRequestClose={props.onHideSuperTutor}>
        <TouchableOpacity
          style={styles.overlay}
          onPress={props.onHideSuperTutor}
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
            <TouchableOpacity
              onPress={() => {
                props.onSelectSuperTutor({
                  id: 1,
                  value: 'Super Tutors',
                });
              }}
              activeOpacity={activeOpacity}
              style={{
                flexDirection: 'row',
              }}>
              <Icon
                name="star"
                size={normalizeFont(25)}
                color={AppColors.lightBlueText}
              />
              <View
                style={{
                  marginLeft: normalizeWidth(10),
                  paddingRight: normalizeHeight(50),
                }}>
                <CustomText
                  fontSize={14}
                  fontType="bold"
                  text={'Super Tutors'}
                  // numberOfLines={1}

                  color={AppColors.lightBlueText}
                />
                <CustomText
                  fontSize={13}
                  fontType="regular"
                  text={'Only high rated and reliable tutors'}
                  // numberOfLines={1}

                  color={AppColors.mainHeading}
                />
              </View>
            </TouchableOpacity>

            {/* line  */}
            <View
              style={{
                width: '100%',
                height: 0.8,
                backgroundColor: AppColors.borderColor,
                marginVertical: normalizeHeight(30),
              }}
            />

            <TouchableOpacity
              onPress={() => {
                props.onSelectSuperTutor({
                  id: 2,
                  value: 'Professional Tutors',
                });
              }}
              activeOpacity={activeOpacity}
              style={{
                flexDirection: 'row',
              }}>
              <Icon
                name="star"
                size={normalizeFont(25)}
                color={AppColors.lightBlueText}
              />
              <View
                style={{
                  marginLeft: normalizeWidth(10),
                  paddingRight: normalizeHeight(50),
                }}>
                <CustomText
                  fontSize={14}
                  fontType="bold"
                  text={'Professional Tutors'}
                  // numberOfLines={1}

                  color={AppColors.mainHeading}
                />
                <CustomText
                  fontSize={13}
                  fontType="regular"
                  text={
                    'Only highly qualified tutors with verified teaching certificates'
                  }
                  // numberOfLines={1}

                  color={AppColors.mainHeading}
                />
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={activeOpacity}
              onPress={props.onPressclearSuporTutor}
              style={{
                width: normalizeWidth(90),
                height: normalizeHeight(40),
                backgroundColor: AppColors.borderColor,
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: normalizeHeight(40),
              }}>
              <CustomText
                fontSize={12}
                fontType="regular"
                text={'Clear All'}
                // numberOfLines={1}

                color={AppColors.mainHeading}
              />
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

export default SuporTutorPop;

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
    padding: 20,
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
