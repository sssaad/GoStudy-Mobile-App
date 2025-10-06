import {Image, Modal, StyleSheet, TouchableOpacity, View} from 'react-native';
import {ISchedulePopUp} from '../../../@types/CommonTypes';
import {AppColors} from '../../../constants/AppColors';
import {
  capitalizeWords,
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../../utils/CommonFunctions';
import CustomText from '../reuseable/CustomText';
import React from 'react';

const SchedulePopUp = (props: ISchedulePopUp) => {
  return (
    <Modal
      visible={props.isShowPopUp}
      transparent
      animationType="fade"
      onRequestClose={props.onPressHidePopUp}>
      <TouchableOpacity
        style={styles.overlay}
        onPress={props.onPressHidePopUp}
        activeOpacity={1}>
        <TouchableOpacity style={styles.modalContent} activeOpacity={1}>
          <View
            style={{
              width: '100%',
              //   paddingHorizontal: normalizeWidth(20),
              // alignItems: 'center',
            }}>
            <CustomText
              fontSize={18}
              fontType="bold"
              text={'SATs Session'}
              color={AppColors.lightBlueText}
              style={{
                marginVertical: normalizeHeight(20),
                paddingLeft: normalizeWidth(20),
              }}
            />
            <View
              style={{
                width: '100%',
                height: 1,
                backgroundColor: AppColors.borderColor,
              }}
            />

            <View
              style={{
                paddingLeft: normalizeWidth(20),
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: normalizeHeight(30),
                }}>
                <Image
                  source={require('../../../assets/images/popupicons/calendar-icon.png')}
                  style={{
                    width: normalizeWidth(25),
                    height: normalizeWidth(25),
                    marginRight: normalizeWidth(12),
                    
                  }}
                  resizeMode="contain"
                />
                <CustomText
                  fontSize={14}
                  fontType="medium"
                  text={`Book Date : ${props.selectedSession?.bookdate}`}
                  color={AppColors.black}
                  style={{marginTop:normalizeHeight(5)}}
                />
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: normalizeHeight(15),
                }}>
                <Image
                  source={require('../../../assets/images/popupicons/user-icon.png')}
                  style={{
                    width: normalizeWidth(22),
                    height: normalizeWidth(22),
                    marginRight: normalizeWidth(13),
                  }}
                  tintColor={AppColors.blueText}
                  resizeMode="contain"
                />
                <CustomText
                  fontSize={14}
                  fontType="medium"
                  text={
                    props.userInfo?.roleid === 2
                      ? `Student : ${capitalizeWords(
                          String(props.selectedSession?.studentname),
                        )}`
                      : `Teacher : ${capitalizeWords(
                          String(props.selectedSession?.teachername),
                        )}`
                  }
                  color={AppColors.black}
                  style={{marginTop:normalizeHeight(7)}}
                />{' '}
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: normalizeHeight(15),
                }}>
                <Image
                  source={require('../../../assets/images/popupicons/Timer-icon.png')}
                  style={{
                    width: normalizeWidth(25),
                    height: normalizeWidth(25),
                    marginRight: normalizeWidth(12),
                  }}
                  tintColor={AppColors.darkYellow}
                  resizeMode="contain"
                />
                <CustomText
                  fontSize={14}
                  fontType="medium"
                  text={`Time : ${props.selectedSession?.slot_start} - ${props.selectedSession?.slot_end}`}
                  color={AppColors.black}
                  style={{
                    marginTop: normalizeHeight(6),
                  }}
                />{' '}
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: normalizeHeight(15),
                }}>
                <Image
                  source={require('../../../assets/images/popupicons/check-icon.png')}
                  style={{
                    width: normalizeWidth(25),
                    height: normalizeWidth(25),
                    marginRight: normalizeWidth(13),
                  }}
                  tintColor={AppColors.blueText}
                  resizeMode="contain"
                />
                <CustomText
                  fontSize={14}
                  fontType="medium"
                  text={`Booking ID : ${props.selectedSession?.bookingid}`}
                  color={AppColors.black}
                  style={{
                    marginTop: normalizeHeight(6),
                  }}
                />{' '}
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: normalizeHeight(15),
                }}>
                <Image
                  source={require('../../../assets/images/popupicons/credit-card-icon.png')}
                  style={{
                    width: normalizeWidth(25),
                    height: normalizeWidth(25),
                    marginRight: normalizeWidth(12),
                  }}
                  tintColor={AppColors.danger}
                  resizeMode="contain"
                />
                <CustomText
                  fontSize={14}
                  fontType="medium"
                  text={`Payment : ${props.selectedSession?.payment_status}`}
                  color={AppColors.black}
                  style={{
                    marginTop: normalizeHeight(6),
                  }}
                />{' '}
              </View>
            </View>

            <TouchableOpacity
              onPress={() => {
                props.onPreeJoinnowPopUp(
                  Number(props.selectedSession?.bookingid),
                );
              }}
              style={{
                width: '90%',
                alignSelf: 'center',
                paddingVertical: normalizeHeight(15),
                backgroundColor: AppColors.lightBlueText,
                alignItems: 'center',
                borderRadius: normalizeWidth(100),
                marginTop: normalizeHeight(20),
                marginBottom: normalizeHeight(10),
              }}>
              <CustomText
                fontSize={14}
                fontType="medium"
                text={'Join Now'}
                color={AppColors.white}
              />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};
export default SchedulePopUp;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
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
