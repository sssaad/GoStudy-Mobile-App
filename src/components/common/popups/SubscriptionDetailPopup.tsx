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
import {
  MonthlySubscription,
  SubscriptionDetailsData,
} from '../../../@types/ApiInterfaces/IBookTeachers';
import moment from 'moment';

interface IDeletePopUp {
  isVisible: boolean;
  monhltySubsription: MonthlySubscription[];
  subsriptionDetails: SubscriptionDetailsData | null;
  status: string;
  onHidePopUp: () => void;
  onSelectDownloadInVoice: (url: string) => void;
}

const SubscriptionDetailPopup = (props: IDeletePopUp) => {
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
              fontSize={14}
              fontType="bold"
              text={props.monhltySubsription[0]?.package_name?.split('.')[0]}
              color={AppColors.lightBlueText}
              style={{
                textAlign: 'center',
              }}
            />

            <View
              style={{
                width: '100%',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingHorizontal: normalizeWidth(10),
                marginTop: normalizeHeight(10),
              }}>
              <View
                style={{
                  paddingHorizontal: normalizeWidth(12),
                  paddingVertical: normalizeHeight(10),
                  backgroundColor: '#f2f0f0ff',
                  borderRadius: 100,
                }}>
                <CustomText
                  fontSize={11}
                  fontType="bold"
                  text={'Auto-renewing'}
                  color={'#929090ff'}
                />
              </View>
              <View
                style={{
                  paddingHorizontal: normalizeWidth(20),
                  paddingVertical: normalizeHeight(10),
                  backgroundColor:
                    props.monhltySubsription[0]?.status?.toLowerCase() ===
                    'active'
                      ? '#ebf3f0ff'
                      : '#e8d5deff',
                  borderRadius: 100,
                  marginVertical: normalizeHeight(10),
                }}>
                <CustomText
                  fontSize={11}
                  fontType="bold"
                  text={
                    props.monhltySubsription[0]?.status?.toLowerCase() ===
                    'active'
                      ? 'Active'
                      : props.monhltySubsription[0]?.status?.toLowerCase() ===
                        'canceled'
                      ? 'Cancelled'
                      : props.monhltySubsription[0]?.is_expired
                      ? 'Expired'
                      : ''
                  }
                  color={
                    props.monhltySubsription[0]?.status?.toLowerCase() ===
                    'active'
                      ? '#134406ff'
                      : 'red'
                  }
                />
              </View>
            </View>

            {/* price secrion */}

            <View
              style={{
                width: '100%',
                paddingHorizontal: normalizeWidth(20),
                marginTop: normalizeHeight(10),
              }}>
              {/* price */}
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <CustomText fontSize={13} fontType="regular" text={'Price :'} />

                <CustomText
                  fontSize={13}
                  fontType="bold"
                  text={`${
                    props.monhltySubsription[0]?.package_price
                  } ${props.monhltySubsription[0]?.stripe_subscription?.plan.currency?.toLocaleUpperCase()}/${
                    props.monhltySubsription[0]?.stripe_subscription?.plan
                      .interval
                  }`}
                  style={{
                    marginLeft: normalizeWidth(10),
                  }}
                />
              </View>

              {/* next billing  */}
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <CustomText
                  fontSize={13}
                  fontType="regular"
                  text={'Next Billing :'}
                />

                <CustomText
                  fontSize={13}
                  fontType="bold"
                  text={moment(
                    props.monhltySubsription[0]?.stripe_subscription.items
                      .data[0]?.current_period_end * 1000,
                  ).format('DD MMM YYYY')}
                  style={{
                    marginLeft: normalizeWidth(10),
                  }}
                />
              </View>
              {/* 
              payment method  */}

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <CustomText
                  fontSize={13}
                  fontType="regular"
                  text={'Payment Method :'}
                />

                <CustomText
                  fontSize={13}
                  fontType="bold"
                  text={`**** ${props.subsriptionDetails?.paymentMethod.card.last4} (${props.subsriptionDetails?.paymentMethod.card.brand})`}
                  style={{
                    marginLeft: normalizeWidth(10),
                  }}
                />
              </View>
            </View>

            <View
              style={{
                alignSelf: 'stretch',
                height: 2,
                backgroundColor: AppColors.borderColor,
                marginHorizontal: normalizeWidth(15),
                marginTop: normalizeHeight(20),
              }}
            />

            <View
              style={{
                width: '100%',
                paddingHorizontal: normalizeWidth(15),
              }}>
              <CustomText
                fontSize={15}
                fontType="medium"
                text={'Previous Invoices'}
                style={{
                  width: '100%',
                  marginTop: normalizeHeight(10),
                }}
              />
              <View
                style={{
                  width: '100%',
                  //   flexDirection: 'row',
                  //   alignItems: 'center',
                  //   justifyContent: 'space-between',
                }}>
                {props.subsriptionDetails?.subscription_db.map(item => {
                  return (
                    <View
                      style={{
                        width: '100%',
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginTop: normalizeHeight(10),
                      }}>
                      <CustomText
                        fontSize={12}
                        fontType="medium"
                        text={`${item.package_price} AED`}
                      />
                      <CustomText
                        fontSize={12}
                        fontType="medium"
                        text={moment(item.purchase_date).format('DD MMM YYYY')}
                      />
                      <TouchableOpacity
                        onPress={() => {
                          props.onSelectDownloadInVoice(
                            item?.stripe_receipt_url,
                          );
                        }}
                        activeOpacity={activeOpacity}
                        style={{
                          ...styles.booknowButton,
                        }}>
                        <CustomText
                          fontSize={10}
                          fontType="medium"
                          text={`Download invoice`}
                          color={AppColors.lightBlueText}
                        />
                      </TouchableOpacity>
                    </View>
                  );
                })}
              </View>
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

export default SubscriptionDetailPopup;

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
    // width: '40%',
    backgroundColor: AppColors.white,
    paddingHorizontal: normalizeWidth(10),
    paddingVertical: normalizeHeight(7),
    borderRadius: normalizeFont(32),
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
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
