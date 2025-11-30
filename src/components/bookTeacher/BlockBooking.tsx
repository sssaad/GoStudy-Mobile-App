import {ScrollView, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import SimpleHeader from '../common/SimpleHeader';
import CustomText from '../common/reuseable/CustomText';
import {AppColors} from '../../constants/AppColors';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import {activeOpacity} from '../../constants/AppConstants';
import BlockBookingPopUp from '../common/popups/BlockBookingPopUp';
import MonthlyPopUp from '../common/popups/MonthlyPopUp';
interface IProps {
  isShowBlockBooking: boolean;
  dropDownBlockBookingid: string;
  isShowMonthlyPopUp: boolean;

  selectedMonthlySubscriptionid: string;
  isShowMothlySelectionPopup: boolean;
  onPressBack: () => void;
  onPressBookTeacher: () => void;
  onPressBlockBookingButton: () => void;
  onHideBlockBooking: () => void;
  onselectDropDown: (id: string) => void;
  onSelectBlockNow: () => void;

  onPressShowMonthlyPopup: () => void;
  onPressHideMonthlyPopup: () => void;
  onshowMonthlyDropDown: () => void;
  onSelectMonthlySubsbription: (id: string) => void;

  onShowMonthlySelectionPopup: () => void;
  onSelectPayment: () => void;
}
const BlockBooking = (props: IProps) => {
  return (
    <SafeAreaView edges={['top']} style={{flex: 1}}>
      <SimpleHeader
        title={'Our Pricing Plans'}
        onPressBack={props.onPressBack}
        backgroundColor="#0B1A2A"
      />
      <BlockBookingPopUp
        dropDownBlockBookingid={props.dropDownBlockBookingid}
        isVisible={props.isShowBlockBooking}
        onHideBlockBooking={props.onHideBlockBooking}
        onselectDropDown={props.onselectDropDown}
        onSelectBlockNow={props.onSelectBlockNow}
      />

      <MonthlyPopUp
        isShowMonthlyPopUp={props.isShowMonthlyPopUp}
        onShowMonthlySelectionPopup={props.onShowMonthlySelectionPopup}
        isShowMothlySelectionPopup={props.isShowMothlySelectionPopup}
        selectedMonthlySubscriptionid={props.selectedMonthlySubscriptionid}
        onPressHideMonthlyPopup={props.onPressHideMonthlyPopup}
        onshowMonthlyDropDown={props.onshowMonthlyDropDown}
        onSelectMonthlySubsbription={props.onSelectMonthlySubsbription}
        onSelectPayment={props.onSelectPayment}
      />
      <View style={styles.parentView}>
        {/* <Loader loading={props.loading} isnotTransparent /> */}

        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingBottom: normalizeHeight(40),
          }}>
          <CustomText
            fontSize={14}
            fontType="medium"
            text={`Flexible, Affordable, and Personalised Learning Options for Every Student.`}
            color={AppColors.borderColor}
            style={{
              textAlign: 'center',
              marginTop: normalizeHeight(20),
            }}
          />

          <View style={styles.mainCard}>
            <CustomText
              fontSize={16}
              fontType="bold"
              text={`Cost Per Session`}
              color={AppColors.lightBlueText}
              style={{
                textAlign: 'center',
              }}
            />
            <CustomText
              fontSize={13}
              fontType="medium"
              text={`Pay as you go -- perfect for flexible learners.`}
              color={AppColors.borderColor}
              style={{
                marginTop: normalizeHeight(15),
              }}
            />
            <View style={styles.itemMainView}>
              <View style={styles.item}>
                <CustomText
                  fontSize={13}
                  fontType="regular"
                  text={`Year 1-5:  `}
                  color={AppColors.borderColor}
                />
                <CustomText
                  fontSize={13}
                  fontType="bold"
                  text={`250 AED Per Hour`}
                  color={AppColors.borderColor}
                />
              </View>
              <View style={styles.item}>
                <CustomText
                  fontSize={13}
                  fontType="regular"
                  text={`Year 6:  `}
                  color={AppColors.borderColor}
                />
                <CustomText
                  fontSize={13}
                  fontType="bold"
                  text={`300 AED Per Hour`}
                  color={AppColors.borderColor}
                />
              </View>
              <View style={styles.item}>
                <CustomText
                  fontSize={13}
                  fontType="regular"
                  text={`Year 7:  `}
                  color={AppColors.borderColor}
                />
                <CustomText
                  fontSize={13}
                  fontType="bold"
                  text={`350 AED Per Hour`}
                  color={AppColors.borderColor}
                />
              </View>
              <View style={styles.item}>
                <CustomText
                  fontSize={13}
                  fontType="regular"
                  text={`Year 8:  `}
                  color={AppColors.borderColor}
                />
                <CustomText
                  fontSize={13}
                  fontType="bold"
                  text={`350 AED Per Hour`}
                  color={AppColors.borderColor}
                />
              </View>
              <View style={styles.item}>
                <CustomText
                  fontSize={13}
                  fontType="regular"
                  text={`Year 9:  `}
                  color={AppColors.borderColor}
                />
                <CustomText
                  fontSize={13}
                  fontType="bold"
                  text={`400 AED Per Hour`}
                  color={AppColors.borderColor}
                />
              </View>
              <View style={styles.item}>
                <CustomText
                  fontSize={13}
                  fontType="regular"
                  text={`Year 10:  `}
                  color={AppColors.borderColor}
                />
                <CustomText
                  fontSize={13}
                  fontType="bold"
                  text={`450 AED Per Hour`}
                  color={AppColors.borderColor}
                />
              </View>
              <View style={styles.item}>
                <CustomText
                  fontSize={13}
                  fontType="regular"
                  text={`Year 11:  `}
                  color={AppColors.borderColor}
                />
                <CustomText
                  fontSize={13}
                  fontType="bold"
                  text={`500 AED Per Hour`}
                  color={AppColors.borderColor}
                />
              </View>
              <View style={styles.item}>
                <CustomText
                  fontSize={13}
                  fontType="regular"
                  text={`Year 12:  `}
                  color={AppColors.borderColor}
                />
                <CustomText
                  fontSize={13}
                  fontType="bold"
                  text={`500 AED Per Hour`}
                  color={AppColors.borderColor}
                />
              </View>
              <View style={styles.item}>
                <CustomText
                  fontSize={13}
                  fontType="regular"
                  text={`Year 13:  `}
                  color={AppColors.borderColor}
                />
                <CustomText
                  fontSize={13}
                  fontType="bold"
                  text={`550 AED Per Hour`}
                  color={AppColors.borderColor}
                />
              </View>
              <TouchableOpacity
                onPress={props.onPressBookTeacher}
                activeOpacity={activeOpacity}
                style={styles.booknowButton}>
                <CustomText
                  fontSize={15}
                  fontType="medium"
                  text={`Book Now`}
                  color={AppColors.white}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.mainCard}>
            <CustomText
              fontSize={16}
              fontType="bold"
              text={`Block Booking`}
              color={AppColors.lightBlueText}
              style={{
                textAlign: 'center',
              }}
            />
            <CustomText
              fontSize={13}
              fontType="medium"
              text={`Save more when you book in block.`}
              color={AppColors.borderColor}
              style={{
                marginTop: normalizeHeight(15),
                textAlign: 'center',
              }}
            />
            <View
              style={{
                marginTop: normalizeHeight(20),
              }}>
              <CustomText
                fontSize={16}
                fontType="bold"
                text={`5 lessons -> Save 5% per session`}
                color={AppColors.lightBlueText}
                style={{
                  textAlign: 'center',
                }}
              />
              <CustomText
                fontSize={13}
                fontType="medium"
                text={`Saving from 62 AED to 135 AED when block booking 5 sessions.`}
                color={AppColors.borderColor}
                style={{
                  marginTop: normalizeHeight(15),
                  textAlign: 'center',
                }}
              />
            </View>
            <View
              style={{
                marginTop: normalizeHeight(20),
              }}>
              <CustomText
                fontSize={16}
                fontType="bold"
                text={`10 lessons -> Save 15% per session`}
                color={AppColors.lightBlueText}
                style={{
                  textAlign: 'center',
                }}
              />
              <CustomText
                fontSize={13}
                fontType="medium"
                text={`Saving from 375 AED to 825 AED when block booking 10 sessions.`}
                color={AppColors.borderColor}
                style={{
                  marginTop: normalizeHeight(15),
                  textAlign: 'center',
                }}
              />
            </View>
            <CustomText
              fontSize={13}
              fontType="medium"
              text={`Book any subject, any tutor within 60 days.`}
              color={AppColors.borderColor}
              style={{
                marginTop: normalizeHeight(15),
                textAlign: 'center',
              }}
            />
            <TouchableOpacity
              onPress={props.onPressBlockBookingButton}
              activeOpacity={activeOpacity}
              style={styles.booknowButton}>
              <CustomText
                fontSize={15}
                fontType="medium"
                text={`Book Now`}
                color={AppColors.white}
              />
            </TouchableOpacity>
          </View>

          <View style={{...styles.mainCard, alignItems: 'center'}}>
            <CustomText
              fontSize={16}
              fontType="bold"
              text={`Monthly Subscription`}
              color={AppColors.lightBlueText}
              style={{
                textAlign: 'center',
              }}
            />
            <CustomText
              fontSize={13}
              fontType="medium"
              text={`For consistent learners who want all-in-one value.`}
              color={AppColors.borderColor}
              style={{
                marginTop: normalizeHeight(15),
                textAlign: 'center',
              }}
            />
            <View style={styles.item}>
              <CustomText
                fontSize={13}
                fontType="regular"
                text={`Year 1-6:  `}
                color={AppColors.borderColor}
              />
              <CustomText
                fontSize={13}
                fontType="bold"
                text={`2000 AED`}
                color={AppColors.borderColor}
              />
            </View>
            <View style={styles.item}>
              <CustomText
                fontSize={13}
                fontType="regular"
                text={`Year 7-9:  `}
                color={AppColors.borderColor}
              />
              <CustomText
                fontSize={13}
                fontType="bold"
                text={`2750 AED`}
                color={AppColors.borderColor}
              />
            </View>
            <View style={styles.item}>
              <CustomText
                fontSize={13}
                fontType="regular"
                text={`Year 10-13:  `}
                color={AppColors.borderColor}
              />
              <CustomText
                fontSize={13}
                fontType="bold"
                text={`3750 AED`}
                color={AppColors.borderColor}
              />
            </View>
            <CustomText
              fontSize={13}
              fontType="medium"
              text={`10 sessions per month across any subject with any tutor.`}
              color={AppColors.borderColor}
              style={{
                marginTop: normalizeHeight(15),
                textAlign: 'center',
              }}
            />
            <CustomText
              fontSize={13}
              fontType="medium"
              text={`Monthly subscription includes a dedicated 24 hour AI Powered Homework Helper on the student dashboard along with access to your recorded sessions to review.`}
              color={AppColors.borderColor}
              style={{
                marginTop: normalizeHeight(15),
                textAlign: 'center',
              }}
            />

            <TouchableOpacity
              onPress={props.onPressShowMonthlyPopup}
              activeOpacity={activeOpacity}
              style={styles.booknowButton}>
              <CustomText
                fontSize={15}
                fontType="medium"
                text={`Book Now`}
                color={AppColors.white}
              />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default BlockBooking;
const styles = StyleSheet.create({
  parentView: {
    flex: 1,
    backgroundColor: '#0B1A2A',
    paddingHorizontal: normalizeWidth(20),
  },
  itemMainView: {
    width: '100%',
    alignItems: 'center',
    marginTop: normalizeHeight(20),
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: normalizeHeight(10),
  },
  booknowButton: {
    width: '50%',
    backgroundColor: AppColors.lightBlueText,
    paddingHorizontal: normalizeWidth(20),
    paddingVertical: normalizeHeight(14),
    borderRadius: normalizeFont(32),
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: normalizeHeight(30),
  },
  mainCard: {
    borderRadius: normalizeFont(10),
    borderWidth: 0.6,
    borderColor: AppColors.lightBlueText,
    marginTop: normalizeHeight(30),
    paddingHorizontal: normalizeHeight(15),
    paddingVertical: normalizeHeight(20),
  },
});
