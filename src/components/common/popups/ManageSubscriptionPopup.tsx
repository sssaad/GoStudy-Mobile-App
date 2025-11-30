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
  monthsSessionCounts: string;
  remainingSessions: string;
  status: string;
  onHidePopUp: () => void;
  onCancelledPlan: () => void;
}

const ManageSubscriptionPopup = (props: IDeletePopUp) => {
  return (
    <Modal
      visible={props.isVisible}
      transparent
      animationType="fade"
      onRequestClose={props.onHidePopUp}>
      <TouchableOpacity
        style={styles.overlay}
        onPress={props.onHidePopUp}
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
              onPress={props.onHidePopUp}>
              <Icon
                name="x"
                size={normalizeFont(20)}
                color={AppColors.borderColor}
              />
            </TouchableOpacity>

            <CustomText
              fontSize={18}
              fontType="bold"
              text={'Manage Subsbcription'}
              color={AppColors.lightBlueText}
              style={{
                textAlign: 'center',
              }}
            />
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingHorizontal: normalizeWidth(15),
              }}>
              <CustomText
                fontSize={14}
                fontType="medium"
                text={'This month’s sessions'}
                color={AppColors.borderColor}
                style={{textAlign: 'center', marginTop: normalizeHeight(20)}}
              />
              <CustomText
                fontSize={16}
                fontType="bold"
                text={props.monthsSessionCounts}
              />
            </View>
            <View
              style={{
                alignSelf: 'stretch',
                height: 2,
                backgroundColor: AppColors.borderColor,
                marginHorizontal: normalizeWidth(15),
              }}
            />

            <CustomText
              fontSize={12}
              fontType="regular"
              text={props.remainingSessions}
              style={{
                width: '100%',
                textAlign: 'center',
                marginTop: normalizeHeight(10),
              }}
            />

            <View
              style={{
                // width: '95%',
                // alignSelf: 'center',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingHorizontal: normalizeWidth(20),
                marginTop: normalizeHeight(-10),
              }}>
              <TouchableOpacity
                onPress={() => {}}
                activeOpacity={activeOpacity}
                style={{
                  ...styles.booknowButton,
                  marginRight: normalizeWidth(10),
                }}>
                <CustomText
                  fontSize={12}
                  fontType="medium"
                  text={`Update Card`}
                  color={AppColors.lightBlueText}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={props.onCancelledPlan}
                activeOpacity={activeOpacity}
                style={{
                  ...styles.booknowButton,
                  backgroundColor: 'red',
                  borderWidth: 0,
                }}>
                <CustomText
                  fontSize={12}
                  fontType="medium"
                  text={
                    props.status?.toLowerCase() === 'active'
                      ? 'Cancel'
                      : `Cancelled`
                  }
                  color={AppColors.white}
                />
              </TouchableOpacity>
            </View>

            <CustomText
              fontSize={10}
              fontType="regular"
              text={
                "Cancel anytime - you'll keep access until the end of the current billing period."
              }
              style={{
                width: '100%',
                textAlign: 'center',
                marginTop: normalizeHeight(10),
              }}
            />
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

export default ManageSubscriptionPopup;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: AppColors.white,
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
    // flex: 1,
    width: '40%',
    backgroundColor: AppColors.white,
    paddingHorizontal: normalizeWidth(10),
    paddingVertical: normalizeHeight(8),
    borderRadius: normalizeFont(32),
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: normalizeHeight(30),
    borderWidth: 0.6,
    borderColor: AppColors.lightBlueText,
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
