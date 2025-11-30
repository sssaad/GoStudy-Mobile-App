import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import SimpleHeader from '../common/SimpleHeader';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import {AppColors} from '../../constants/AppColors';
import CustomText from '../common/reuseable/CustomText';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import {activeOpacity} from '../../constants/AppConstants';

interface Iprops {
  noofclasses: string;
  price: string;

  onPressBack: () => void;
}

const BlockBookingPayment = (props: Iprops) => {
  return (
    <SafeAreaView edges={['top']} style={{flex: 1}}>
      <View
        style={{
          width: '100%',
          flexDirection: 'row',
          paddingVertical: normalizeHeight(15),
          paddingHorizontal: normalizeWidth(20),
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <TouchableOpacity style={styles.backbutton} onPress={props.onPressBack}>
          <FontAwesome6
            name="arrow-left-long"
            size={normalizeFont(20)}
            color={
              // props.backgroundColor ? AppColors.white : AppColors.mainHeading
              AppColors.black
            }
          />
        </TouchableOpacity>
        <CustomText
          fontSize={20}
          text={'Payment'}
          fontType={'medium'}
          style={{marginLeft: normalizeWidth(16)}}
          color={
            // props.backgroundColor ? AppColors.white : AppColors.mainHeading
            AppColors.black
          }
        />
      </View>
      <ScrollView>
        <View
          style={{
            marginTop: normalizeHeight(40),
            paddingHorizontal: normalizeWidth(20),
          }}>
          <View
            style={{
              //   marginHorizontal: normalizeWidth(20),
              borderWidth: 0.8,
              borderColor: AppColors.borderColor,
              minHeight: 100,
              borderRadius: normalizeFont(5),
              paddingHorizontal: normalizeHeight(10),
              paddingVertical: normalizeHeight(20),
            }}>
            <CustomText
              fontSize={18}
              fontType="bold"
              text={`Block Booking`}
              color={AppColors.mainHeading}
              style={{
                marginTop: normalizeHeight(-6),
              }}
            />
            <View
              style={{
                height: 1,
                backgroundColor: AppColors.borderColor,
                marginTop: normalizeHeight(10),
              }}
            />

            <CustomText
              fontSize={14}
              fontType="bold"
              text={`Your Order`}
              color={AppColors.mainHeading}
              style={{
                marginTop: normalizeHeight(20),
              }}
            />
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <CustomText
                fontSize={14}
                fontType="regular"
                text={`${props.noofclasses} Lessons Block Booking`}
                color={AppColors.mainHeading}
                style={{
                  marginTop: normalizeHeight(20),
                }}
              />
              <CustomText
                fontSize={14}
                fontType="regular"
                text={`AED ${props.price}`}
                color={AppColors.mainHeading}
                style={{
                  marginTop: normalizeHeight(20),
                }}
              />
            </View>
            <View
              style={{
                width: '100%',
                backgroundColor: 'rgba(42, 159, 255, 0.2)',
                paddingHorizontal: normalizeWidth(10),
                marginTop: normalizeHeight(20),
                paddingVertical: normalizeHeight(20),
                flexDirection: 'row',
              }}>
              <Image
                source={require('../../assets/images/bookteacher/tick.png')}
                tintColor={'black'}
                style={{
                  width: normalizeWidth(35),
                  height: normalizeWidth(35),
                  borderRadius: normalizeFont(6),
                  marginRight: normalizeWidth(3),
                }}
                resizeMode="contain"
              />
              <View
                style={{
                  width: '90%',
                }}>
                <CustomText
                  fontSize={15}
                  fontType="bold"
                  text={`Free Replacement or refund`}
                  color={'#6b7280'}
                />
                <CustomText
                  fontSize={15}
                  fontType="medium"
                  text={`Try another tutor for free or get a refund.`}
                  color={'#6b7280'}
                  style={{
                    marginTop: normalizeHeight(-6),
                  }}
                />
              </View>
            </View>
          </View>
          <CustomText
            fontSize={18}
            fontType="bold"
            text={`Pay With Stripe`}
            color={AppColors.mainHeading}
            style={{
              marginTop: normalizeHeight(20),
            }}
          />
          <TouchableOpacity
            // onPress={props.onpressBookNow}
            activeOpacity={activeOpacity}
            style={{
              width: '100%',
              // backgroundColor: AppColors.lightBlueText,
              backgroundColor: '#9333EA',
              paddingHorizontal: normalizeWidth(20),
              paddingVertical: normalizeHeight(14),
              borderRadius: normalizeFont(10),
              alignItems: 'center',
              justifyContent: 'center',
              // position: 'absolute',
              bottom: normalizeHeight(10),
              alignSelf: 'center',
              marginTop: normalizeHeight(30),
            }}>
            <CustomText
              fontSize={15}
              fontType="medium"
              text={`Pay with stripe`}
              color={AppColors.white}
            />
          </TouchableOpacity>
          <View
            style={{
              marginHorizontal: normalizeWidth(20),
              height: 1,
              backgroundColor: AppColors.borderColor,
              marginTop: normalizeHeight(20),
            }}
          />

          <CustomText
            fontSize={12}
            fontType="regular"
            text={`It is safe to pay on GoStudy.ae as all transactions are protected by SSL encryption.
`}
            color={AppColors.borderColor}
            style={{
              textAlign: 'center',
              marginTop: normalizeHeight(20),
            }}
          />
          <View
            style={{
              marginHorizontal: normalizeWidth(20),
              height: 1,
              backgroundColor: AppColors.borderColor,
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default BlockBookingPayment;
const styles = StyleSheet.create({
  headerConatiner: {
    width: '100%',
  },
  backbutton: {
    position: 'absolute',
    left: normalizeWidth(20),
  },
});
