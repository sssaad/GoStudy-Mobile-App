import React, {useEffect, useState} from 'react';
import {
  Modal,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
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
  isShowPopUp: boolean;
  reviewInput: string;
  rating: number;
  onhidePopup: () => void;
  onSelectRating: (starIndex: number) => void;
  onChangeReviewText: (text: string) => void;
  onPressSaveReview: () => void;
}
const RatingPopUp = (props: Iprops) => {
  return (
    <>
      {/* Dropdown Display Box */}

      {/* Modal Popup */}
      <Modal
        visible={props.isShowPopUp}
        transparent
        animationType="fade"
        // onRequestClose={props.onhidePopup}
      >
        <TouchableOpacity
          style={styles.overlay}
          // onPress={props.onhidePopup}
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
              <View
  style={{
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  }}>
  {/* <TouchableOpacity
    onPress={props.onPressSaveReview}
    activeOpacity={activeOpacity}
    style={{
      position: 'absolute',
      top: normalizeHeight(-32),
      right: normalizeWidth(-2),
      padding: normalizeWidth(10),
      zIndex: 1,
    }}>
    <Icon name="close" size={normalizeFont(22)} color={AppColors.black} />
  </TouchableOpacity> */}
</View>
            <CustomText
              fontSize={18}
              fontType="bold"
              text={'Rate & Review'}
              color={AppColors.black}
              style={{
                marginTop: normalizeHeight(10),
                textAlign: 'center',
              }}
            />
            <View
              style={{
                width: '100%',
                // paddingHorizontal: normalizeWidth(20),
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: normalizeHeight(10),
              }}>
              {[...Array(5)].map((_, i) => {
                const starNumber = i + 1;
                return (
                  <TouchableOpacity
                    key={starNumber}
                    onPress={() => props.onSelectRating(i + 1)}
                    style={{
                      marginRight: normalizeWidth(10),
                    }}
                    activeOpacity={activeOpacity}>
                    <Icon
                      name={'star'}
                      size={normalizeFont(20)}
                      color={
                        starNumber <= props.rating
                          ? '#FFD700'
                          : AppColors.borderColor
                      }
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
            <TextInput
              style={{
                width: '100%',
                borderWidth: 0.8,
                borderColor: AppColors.borderColor,
                height: normalizeHeight(180),
                marginTop: normalizeHeight(40),
                borderRadius: normalizeFont(5),
                paddingLeft: normalizeWidth(10),
              }}
              multiline
              placeholder="Write your review here..."
              placeholderTextColor={AppColors.borderColor}
              value={props.reviewInput}
              numberOfLines={10}
              onChangeText={props.onChangeReviewText}
              textAlignVertical="top"
            />

            <TouchableOpacity
              activeOpacity={activeOpacity}
              onPress={props.onPressSaveReview}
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
              }}>
              <CustomText
                fontSize={14}
                fontType="medium"
                text={'Submit'}
                color={AppColors.white}
              />
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

export default RatingPopUp;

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
