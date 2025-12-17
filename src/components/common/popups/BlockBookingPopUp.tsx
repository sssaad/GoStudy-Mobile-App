import React from 'react';
import {Modal, StyleSheet, TouchableOpacity, View, Image} from 'react-native';
import {AppColors} from '../../../constants/AppColors';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../../utils/CommonFunctions';
import CustomText from '../reuseable/CustomText';
import Icon from 'react-native-vector-icons/Feather';
import {activeOpacity} from '../../../constants/AppConstants';

interface IDeletePopUp {
  isVisible: boolean;
  dropDownBlockBookingid: string;
  onHideBlockBooking: () => void;
  onselectDropDown: (id: string) => void;
  onSelectBlockNow: () => void;
}

const BlockBookingPopUp = (props: IDeletePopUp) => {
  return (
    <Modal
      visible={props.isVisible}
      transparent
      animationType="fade"
      onRequestClose={props.onHideBlockBooking}>
      <TouchableOpacity
        style={styles.overlay}
        onPress={props.onHideBlockBooking}
        activeOpacity={1}>
        <TouchableOpacity style={styles.modalContent} activeOpacity={1}>
          <View style={{width: '100%'}}>
            <TouchableOpacity
              style={{
                position: 'absolute',
                top: normalizeHeight(-10),
                right: normalizeWidth(10),
                padding: normalizeHeight(10),
                zIndex: 2,
              }}
              activeOpacity={activeOpacity}
              onPress={props.onHideBlockBooking}>
              <Icon
                name="x"
                size={normalizeFont(20)}
                color={AppColors.borderColor}
              />
            </TouchableOpacity>

            <CustomText
              fontSize={18}
              fontType="bold"
              text={'Block Booking'}
              color={AppColors.lightBlueText}
              style={{
                textAlign: 'center',
              }}
            />
            <CustomText
              fontSize={14}
              fontType="medium"
              text={'Book any subject, any tutor within 60 days.'}
              color={AppColors.borderColor}
              style={{textAlign: 'center', marginTop: normalizeHeight(20)}}
            />

            <TouchableOpacity
              style={styles.mainView}
              activeOpacity={activeOpacity}
              onPress={() => {
                props.onselectDropDown('0');
              }}>
              <CustomText
                fontSize={15}
                fontType="medium"
                text={'5 Lessons - 2612.5 AED'}
                color={AppColors.white}
              />
              {props.dropDownBlockBookingid === '0' ? (
                <Icon
                  name="chevron-down"
                  size={normalizeFont(20)}
                  color="#fff"
                />
              ) : (
                <Icon
                  name="chevron-right"
                  size={normalizeFont(20)}
                  color="#fff"
                />
              )}
            </TouchableOpacity>
            {props.dropDownBlockBookingid === '0' && (
              <View style={styles.secondViewMain}>
                <CustomText
                  fontSize={13}
                  fontType="regular"
                  text={
                    'Pay now and get credits for 5 lessons to use within 60 days.'
                  }
                  color={AppColors.borderColor}
                />
                <CustomText
                  fontSize={14}
                  fontType="bold"
                  text={'Price without discount: 2750 AED.'}
                  color={AppColors.borderColor}
                  style={{
                    marginTop: normalizeHeight(10),
                  }}
                />
                <CustomText
                  fontSize={14}
                  fontType="bold"
                  text={'Price with discount: 2612.5 AED'}
                  color={AppColors.borderColor}
                  style={{
                    marginTop: normalizeHeight(3),
                  }}
                />
                <TouchableOpacity
                  onPress={props.onSelectBlockNow}
                  activeOpacity={activeOpacity}
                  style={styles.booknowButton}>
                  <CustomText
                    fontSize={14}
                    fontType="medium"
                    text={'Pay 2612.5 AED Now'}
                    color={AppColors.white}
                  />
                </TouchableOpacity>
              </View>
            )}
            {/* ---------------- */}
            <TouchableOpacity
              activeOpacity={activeOpacity}
              onPress={() => {
                props.onselectDropDown('1');
              }}
              style={styles.mainView}>
              <CustomText
                fontSize={15}
                fontType="medium"
                text={'10 Lessons - 4675 AED'}
                color={AppColors.white}
              />
              {props.dropDownBlockBookingid === '1' ? (
                <Icon
                  name="chevron-down"
                  size={normalizeFont(20)}
                  color="#fff"
                />
              ) : (
                <Icon
                  name="chevron-right"
                  size={normalizeFont(20)}
                  color="#fff"
                />
              )}
            </TouchableOpacity>
            {props.dropDownBlockBookingid === '1' && (
              <View style={styles.secondViewMain}>
                <CustomText
                  fontSize={13}
                  fontType="regular"
                  text={
                    'Pay now and get credits for 10 lessons to use within 60 days.'
                  }
                  color={AppColors.borderColor}
                />
                <CustomText
                  fontSize={14}
                  fontType="bold"
                  text={'Price without discount: 5500 AED'}
                  color={AppColors.borderColor}
                  style={{
                    marginTop: normalizeHeight(10),
                  }}
                />
                <CustomText
                  fontSize={14}
                  fontType="bold"
                  text={'Price with discount: 4675 AED'}
                  color={AppColors.borderColor}
                  style={{
                    marginTop: normalizeHeight(3),
                  }}
                />
                <TouchableOpacity
                  onPress={props.onSelectBlockNow}
                  activeOpacity={activeOpacity}
                  style={styles.booknowButton}>
                  <CustomText
                    fontSize={15}
                    fontType="medium"
                    text={'Pay 4675 AED Now'}
                    color={AppColors.white}
                  />
                </TouchableOpacity>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

export default BlockBookingPopUp;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#131f3bff',
    borderRadius: normalizeFont(10),
    paddingVertical: normalizeHeight(20),
    borderWidth: 1,
    borderColor: AppColors.borderColor,
    minHeight: normalizeHeight(250),
    elevation: 10,
  },
  mainView: {
    backgroundColor: AppColors.lightBlueText,
    minHeight: normalizeHeight(70),
    marginHorizontal: normalizeWidth(20),
    borderRadius: normalizeFont(5),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: normalizeWidth(15),
    marginTop: normalizeHeight(20),
  },
  booknowButton: {
    width: '70%',
    backgroundColor: AppColors.lightBlueText,
    paddingHorizontal: normalizeWidth(20),
    paddingVertical: normalizeHeight(8),
    borderRadius: normalizeFont(32),
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: normalizeHeight(30),
  },
  secondViewMain: {
    backgroundColor: '#212a43ff',
    minHeight: normalizeHeight(70),
    marginHorizontal: normalizeWidth(20),
    borderRadius: normalizeFont(5),
    paddingHorizontal: normalizeWidth(15),
    marginTop: normalizeHeight(20),
    borderWidth: 0.6,
    borderColor: AppColors.lightBlueText,
    paddingVertical: normalizeHeight(20),
  },
});
