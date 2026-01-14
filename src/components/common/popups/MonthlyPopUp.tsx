import React from 'react';
import {
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
  Image,
  ScrollView,
} from 'react-native';
import {AppColors} from '../../../constants/AppColors';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../../utils/CommonFunctions';
import CustomText from '../reuseable/CustomText';
import {activeOpacity} from '../../../constants/AppConstants';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
interface IProps {
  isShowMonthlyPopUp: boolean;
  selectedMonthlySubscriptionid: string;
  isShowMothlySelectionPopup: boolean;
  onPressHideMonthlyPopup: () => void;
  onshowMonthlyDropDown: () => void;
  onSelectMonthlySubsbription: (id: string) => void;
  onShowMonthlySelectionPopup: () => void;
  onSelectPayment: () => void;
}

const MonthlyPopUp = (props: IProps) => {
  return (
    <Modal
      visible={props.isShowMonthlyPopUp}
      transparent
      animationType="fade"
      onRequestClose={props.onPressHideMonthlyPopup}>
      <TouchableOpacity
        style={styles.overlay}
        onPress={props.onPressHideMonthlyPopup}
        activeOpacity={1}>
        <TouchableOpacity style={styles.modalContent} activeOpacity={1}>
          <View
            style={{
              width: '100%',
            }}>
            <TouchableOpacity
              style={{
                position: 'absolute',
                top: normalizeHeight(-10),
                right: normalizeWidth(10),
                padding: normalizeHeight(10),
                zIndex: 2,
              }}
              activeOpacity={activeOpacity}
              onPress={props.onPressHideMonthlyPopup}>
              <Feather
                name="x"
                size={normalizeFont(20)}
                color={AppColors.borderColor}
              />
            </TouchableOpacity>

            <CustomText
              fontSize={14}
              fontType="bold"
              text={'Book Credits And Monthly Subscription'}
              color={AppColors.lightBlueText}
              style={{
                textAlign: 'center',
              }}
            />
            <CustomText
              fontSize={12}
              fontType="medium"
              text={'For consistent learners who want all-in-one value.'}
              color={AppColors.borderColor}
              style={{
                textAlign: 'center',
                marginTop: normalizeHeight(20),
                marginHorizontal: normalizeWidth(10),
              }}
            />

            <View style={styles.mainView}>
              {' '}
              <CustomText
                fontSize={10}
                fontType="regular"
                text={'Choose Student’s Year Group or Grade'}
                color={AppColors.white}
              />
              <TouchableOpacity
                activeOpacity={activeOpacity}
                onPress={props.onShowMonthlySelectionPopup}
                style={{
                  backgroundColor: '#092a47ff',
                  borderRadius: normalizeFont(5),
                  flexDirection: 'row',
                  paddingHorizontal: normalizeWidth(10),
                  marginTop: normalizeHeight(20),
                  borderWidth: 0.6,
                  borderColor: AppColors.lightBlueText,
                  paddingVertical: normalizeHeight(15),
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                <CustomText
                  fontSize={11}
                  fontType="bold"
                  text={
                    props.selectedMonthlySubscriptionid === '0'
                      ? 'Year 1-6 - 2000 AED / month'
                      : props.selectedMonthlySubscriptionid === '1'
                      ? 'Year 7-9 - 2750 AED / month'
                      : 'Year 10-13 - 3750 AED / month'
                  }
                  color={AppColors.white}
                />

                <Icon
                  name="keyboard-arrow-down"
                  size={normalizeFont(20)}
                  color="#fff"
                />
              </TouchableOpacity>
              {props.isShowMothlySelectionPopup && (
                <View
                  style={{
                    width: '100%',
                    height: 200,
                    backgroundColor: AppColors.backgorundColor,
                    position: 'absolute',
                    zIndex: 9,
                    alignSelf: 'center',
                    borderRadius: normalizeFont(5),
                    top: normalizeHeight(110),
                    paddingVertical: normalizeHeight(20),
                  }}>
                  <TouchableOpacity
                    style={{
                      marginTop: normalizeHeight(10),
                      alignItems: 'center',
                      backgroundColor:
                        props.selectedMonthlySubscriptionid === '0'
                          ? AppColors.lightBlueText
                          : 'transparent',
                      paddingVertical: normalizeHeight(8),
                    }}
                    activeOpacity={activeOpacity}
                    onPress={() => {
                      props.onSelectMonthlySubsbription('0');
                    }}>
                    <CustomText
                      fontSize={11}
                      fontType="bold"
                      text={'Year 1-6 - 2000 AED / month'}
                      color={AppColors.white}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={{
                      marginTop: normalizeHeight(20),
                      alignItems: 'center',
                      backgroundColor:
                        props.selectedMonthlySubscriptionid === '1'
                          ? AppColors.lightBlueText
                          : 'transparent',
                      paddingVertical: normalizeHeight(8),
                    }}
                    activeOpacity={activeOpacity}
                    onPress={() => {
                      props.onSelectMonthlySubsbription('1');
                    }}>
                    <CustomText
                      fontSize={11}
                      fontType="bold"
                      text={'Year 7-9 - 2750 AED / month'}
                      color={AppColors.white}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={{
                      marginTop: normalizeHeight(20),
                      alignItems: 'center',
                      backgroundColor:
                        props.selectedMonthlySubscriptionid === '2'
                          ? AppColors.lightBlueText
                          : 'transparent',
                      paddingVertical: normalizeHeight(8),
                    }}
                    activeOpacity={activeOpacity}
                    onPress={() => {
                      props.onSelectMonthlySubsbription('2');
                    }}>
                    <CustomText
                      fontSize={11}
                      fontType="bold"
                      text={'Year 10-13 - 3750 AED / month'}
                      color={AppColors.white}
                    />
                  </TouchableOpacity>
                </View>
              )}
            </View>

            <View
              style={{
                backgroundColor: '#092a47ff',
                borderRadius: normalizeFont(5),
                marginHorizontal: normalizeWidth(10),
                flexDirection: 'row',
                paddingHorizontal: normalizeWidth(10),
                marginTop: normalizeHeight(20),
                borderWidth: 0.6,
                borderColor: AppColors.lightBlueText,
                paddingVertical: normalizeHeight(15),
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <CustomText
                fontSize={11}
                fontType="bold"
                text={'10 Sessions per Month'}
                color={AppColors.white}
              />
              <CustomText
                fontSize={11}
                fontType="bold"
                text={'From 2000 AED / month'}
                color={AppColors.white}
              />
            </View>

            <View
              style={{
                width: '100%',
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: normalizeHeight(20),
                marginLeft: normalizeWidth(8),
                marginRight: normalizeHeight(10),
              }}>
              <View
                style={{
                  flex: 1,
                  paddingHorizontal: normalizeWidth(5),
                }}>
                <CustomText
                  fontSize={12}
                  fontType="bold"
                  text={'Any subject, any tutor'}
                  color={AppColors.white}
                />
                <CustomText
                  fontSize={11}
                  fontType="regular"
                  text={
                    'Use your 10 sessions across Maths, English, Science and more with any GoStudy tutor.'
                  }
                  color={AppColors.white}
                />

                <CustomText
                  fontSize={12}
                  fontType="bold"
                  text={'Recorded sessions'}
                  color={AppColors.white}
                />
                <CustomText
                  fontSize={11}
                  fontType="regular"
                  text={
                    'Watch your lesson recordings again for revision whenever you need.'
                  }
                  color={AppColors.white}
                />
              </View>
              {/* right side  */}
              <View
                style={{
                  flex: 1,
                  paddingHorizontal: normalizeWidth(5),
                }}>
                <CustomText
                  fontSize={12}
                  fontType="bold"
                  text={'Any subject, any tutor'}
                  color={AppColors.white}
                />
                <CustomText
                  fontSize={11}
                  fontType="regular"
                  text={
                    'Use your 10 sessions across Maths, English, Science and more with any GoStudy tutor.'
                  }
                  color={AppColors.white}
                />
                <CustomText
                  fontSize={12}
                  fontType="bold"
                  text={'Flexibility & value'}
                  color={AppColors.white}
                />
                <CustomText
                  fontSize={11}
                  fontType="regular"
                  text={
                    'A single monthly payment instead of booking every session one-by-one.'
                  }
                  color={AppColors.white}
                />
              </View>
            </View>

            <TouchableOpacity
              onPress={props.onSelectPayment}
              activeOpacity={activeOpacity}
              style={styles.booknowButton}>
              <CustomText
                fontSize={14}
                fontType="medium"
                text={`Start Monthly Subscription`}
                color={AppColors.white}
              />
            </TouchableOpacity>
            <CustomText
              fontSize={10}
              fontType="regular"
              text={
                'By starting your subscription you agree to our Terms & Conditions. Your plan renews automatically every month and you can cancel anytime.'
              }
              color={AppColors.white}
              style={{
                marginHorizontal: normalizeWidth(10),
                marginTop: normalizeHeight(20),
              }}
            />
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

export default MonthlyPopUp;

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
    elevation: 10,
    minHeight: normalizeHeight(700),
  },
  mainView: {
    backgroundColor: '#092a47ff',
    minHeight: normalizeHeight(70),
    marginHorizontal: normalizeWidth(10),
    borderRadius: normalizeFont(5),
    paddingHorizontal: normalizeWidth(15),
    marginTop: normalizeHeight(20),
    borderWidth: 0.6,
    borderColor: AppColors.lightBlueText,
    paddingVertical: normalizeHeight(15),
  },
  booknowButton: {
    width: '95%',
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
    marginHorizontal: normalizeWidth(10),
    borderRadius: normalizeFont(5),
    paddingHorizontal: normalizeWidth(15),
    marginTop: normalizeHeight(20),
    borderWidth: 0.6,
    borderColor: AppColors.lightBlueText,
    paddingVertical: normalizeHeight(20),
  },
});
