// import {
//   Image,
//   ScrollView,
//   StyleSheet,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import {ITeachersProfile} from '../../@types/ApiInterfaces/IBookTeachers';
// import {AppColors} from '../../constants/AppColors';
// import {
//   normalizeFont,
//   normalizeHeight,
//   normalizeWidth,
// } from '../../utils/CommonFunctions';
// import CustomText from '../common/reuseable/CustomText';
// import {activeOpacity} from '../../constants/AppConstants';
// import SimpleHeader from '../common/SimpleHeader';
// import React from 'react';
// import {SafeAreaView} from 'react-native-safe-area-context';
// import {IGrade} from '../../@types/ApiInterfaces/IProfileInterfaces';

// interface Iprops {
//   item: ITeachersProfile;
//   isselected: boolean;
//   selectedSlotDates: string;
//   priceAccordingToGrade: IGrade | undefined;
//   onpressBookNow: () => void;
//   onPressBack: () => void;
//   onPressStripe: () => void;
//   onpressBlockBooking: () => void;
// }
// const BookPayment = (props: Iprops) => {
//   return (
//     <SafeAreaView
//       edges={['top']}
//       style={{
//         flex: 1,
//         backgroundColor: AppColors.white,
//       }}>
//       <View
//         style={{
//           flex: 1,
//           backgroundColor: AppColors.parentbg,
//         }}>
//         <SimpleHeader title={'Payment'} onPressBack={props.onPressBack} />
//         <ScrollView
//           style={{
//             flex: 1,
//             backgroundColor: AppColors.parentbg,
//             paddingHorizontal: normalizeWidth(10),
//             paddingVertical: normalizeHeight(20),
//           }}
//           contentContainerStyle={{
//             // flex: 1,
//             flexGrow: 1,
//           }}>
//           {/* main view */}
//           <View
//             style={{
//               width: '100%',
//               borderColor: AppColors.borderColor,
//               // borderWidth: 0.8,
//               flex: 1,
//               paddingVertical: normalizeHeight(30),
//               paddingHorizontal: normalizeWidth(20),
//             }}>
//             {/* image main view */}

//             <View
//               style={{
//                 width: '100%',
//                 alignItems: 'center',
//                 flexDirection: 'row',
//               }}>
//               <Image
//                 source={{uri: props.item.imagepath}}
//                 style={{
//                   width: normalizeWidth(100),
//                   height: normalizeWidth(100),
//                   borderRadius: normalizeFont(6),
//                 }}
//                 resizeMode="contain"
//               />
//               <View
//                 style={{
//                   paddingLeft: normalizeWidth(15),
//                 }}>
//                 <CustomText
//                   fontSize={14}
//                   fontType="regular"
//                   text={props.item.subjectname ?? ''}
//                   color={AppColors.mainHeading}
//                 />
//                 <CustomText
//                   fontSize={16}
//                   fontType="medium"
//                   text={`${props.item.firstname} ${props.item.lastname}`}
//                   color={AppColors.mainHeading}
//                 />
//                 <View
//                   style={{
//                     flexDirection: 'row',
//                     // alignItems: 'center',
//                   }}>
//                   <Image
//                     source={require('../../assets/images/bookteacher/verified-icon.webp')}
//                     style={{
//                       width: normalizeWidth(25),
//                       height: normalizeWidth(25),
//                       marginRight: normalizeWidth(5),
//                       marginLeft: normalizeWidth(-7),
//                     }}
//                     resizeMode="cover"
//                   />
//                   <CustomText
//                     fontSize={16}
//                     fontType="regular"
//                     text={`Verified`}
//                     color={AppColors.mainHeading}
//                   />
//                 </View>
//               </View>
//             </View>

//             <View
//               style={{
//                 width: '100%',
//                 alignSelf: 'center',
//                 height: 1,
//                 backgroundColor: AppColors.borderColor,
//                 marginTop: normalizeHeight(50),
//               }}
//             />

//             <View
//               style={{
//                 paddingVertical: normalizeHeight(20),
//               }}>
//               <CustomText
//                 fontSize={14}
//                 fontType="medium"
//                 text={props.selectedSlotDates}
//                 color={AppColors.mainHeading}
//               />

//               <CustomText
//                 fontSize={13}
//                 fontType="regular"
//                 text={`Time is based on your location`}
//                 color={AppColors.mainHeading}
//               />
//             </View>

//             <View
//               style={{
//                 width: '100%',
//                 alignSelf: 'center',
//                 height: 1,
//                 backgroundColor: AppColors.borderColor,
//                 marginBottom: normalizeHeight(50),
//               }}
//             />

//             {/* order main vieew */}

//             <View
//               style={{
//                 width: '100%',
//               }}>
//               <CustomText
//                 fontSize={18}
//                 fontType="bold"
//                 text={'Your Order'}
//                 color={AppColors.mainHeading}
//               />
//               {/* time slot  */}
//               <View
//                 style={{
//                   width: '100%',
//                   flexDirection: 'row',
//                   alignItems: 'center',
//                   justifyContent: 'space-between',
//                   marginTop: normalizeHeight(10),
//                 }}>
//                 <CustomText
//                   fontSize={16}
//                   fontType="bold"
//                   text={'Timeslot:'}
//                   color={AppColors.mainHeading}
//                 />
//                 <CustomText
//                   fontSize={15}
//                   fontType="regular"
//                   text={props.selectedSlotDates.slice(-13)}
//                   color={AppColors.mainHeading}
//                 />
//               </View>

//               {/* date  */}
//               <View
//                 style={{
//                   width: '100%',
//                   flexDirection: 'row',
//                   alignItems: 'center',
//                   justifyContent: 'space-between',
//                   marginTop: normalizeHeight(10),
//                 }}>
//                 <CustomText
//                   fontSize={16}
//                   fontType="bold"
//                   text={'Date:'}
//                   color={AppColors.mainHeading}
//                 />
//                 <CustomText
//                   fontSize={15}
//                   fontType="regular"
//                   text={props.selectedSlotDates.slice(10, 21)}
//                   color={AppColors.mainHeading}
//                 />
//               </View>
//               {/* total  */}
//               <View
//                 style={{
//                   width: '100%',
//                   flexDirection: 'row',
//                   alignItems: 'center',
//                   justifyContent: 'space-between',
//                   marginTop: normalizeHeight(10),
//                 }}>
//                 <CustomText
//                   fontSize={16}
//                   fontType="bold"
//                   text={'Total:'}
//                   color={AppColors.mainHeading}
//                 />
//                 <CustomText
//                   fontSize={15}
//                   fontType="regular"
//                   text={
//                     props.priceAccordingToGrade
//                       ? `AED${props.priceAccordingToGrade.price_per_hour}`
//                       : `AED${props.item.fees}`
//                   }
//                   color={AppColors.lightBlueText}
//                 />
//               </View>
//             </View>

//             {/* last view */}

//             <View
//               style={{
//                 width: '100%',
//                 backgroundColor: 'rgba(42, 159, 255, 0.2)',
//                 paddingHorizontal: normalizeWidth(10),
//                 marginTop: normalizeHeight(40),
//                 paddingVertical: normalizeHeight(20),
//                 flexDirection: 'row',
//               }}>
//               <Image
//                 source={require('../../assets/images/bookteacher/tick.png')}
//                 tintColor={'black'}
//                 style={{
//                   width: normalizeWidth(35),
//                   height: normalizeWidth(35),
//                   borderRadius: normalizeFont(6),
//                   marginRight: normalizeWidth(3),
//                 }}
//                 resizeMode="contain"
//               />
//               <View
//                 style={{
//                   width: '100%',
//                 }}>
//                 <CustomText
//                   fontSize={15}
//                   fontType="bold"
//                   text={`Free Replacement or refund`}
//                   color={'#6b7280'}
//                 />
//                 <CustomText
//                   fontSize={15}
//                   fontType="medium"
//                   text={`Try another tutor for free or get a refund`}
//                   color={'#6b7280'}
//                   style={{
//                     marginTop: normalizeHeight(-6),
//                   }}
//                 />
//               </View>
//             </View>
//             <View
//               style={{
//                 marginTop: normalizeHeight(30),
//               }}>
//               <CustomText
//                 fontSize={16}
//                 fontType="medium"
//                 text={`GoStudy.ae also Offers Block Bookings at Discounted Prices`}
//                 color={AppColors.mainHeading}
//                 style={{
//                   marginTop: normalizeHeight(-6),
//                 }}
//               />
//               <TouchableOpacity
//                 onPress={props.onpressBlockBooking}
//                 activeOpacity={activeOpacity}
//                 style={{
//                   width: '100%',
//                   backgroundColor: AppColors.lightBlueText,
//                   paddingHorizontal: normalizeWidth(20),
//                   paddingVertical: normalizeHeight(14),
//                   borderRadius: normalizeFont(10),
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   alignSelf: 'center',
//                   marginTop: normalizeHeight(20),
//                 }}>
//                 <CustomText
//                   fontSize={15}
//                   fontType="medium"
//                   text={`Book Now`}
//                   color={AppColors.white}
//                 />
//               </TouchableOpacity>
//             </View>

//             <View
//               style={{
//                 width: '100%',
//                 marginTop: normalizeHeight(30),
//               }}>
//               <CustomText
//                 fontSize={18}
//                 fontType="bold"
//                 text={`Choose How to Pay`}
//                 color={AppColors.mainHeading}
//                 style={{
//                   marginTop: normalizeHeight(-6),
//                 }}
//               />

//               <TouchableOpacity
//                 onPress={props.onpressBookNow}
//                 activeOpacity={activeOpacity}
//                 style={{
//                   width: '100%',
//                   // backgroundColor: AppColors.lightBlueText,
//                   backgroundColor: '#9333EA',
//                   paddingHorizontal: normalizeWidth(20),
//                   paddingVertical: normalizeHeight(14),
//                   borderRadius: normalizeFont(10),
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   // position: 'absolute',
//                   bottom: normalizeHeight(10),
//                   alignSelf: 'center',
//                   marginTop: normalizeHeight(30),
//                 }}>
//                 <CustomText
//                   fontSize={15}
//                   fontType="medium"
//                   text={`Pay with stripe`}
//                   color={AppColors.white}
//                 />
//               </TouchableOpacity>

//               <CustomText
//                 fontSize={12}
//                 fontType="regular"
//                 text={`It is safe to pay on GoStudy.ae as all transactions are protected by SSL encryption.
// `}
//                 color={AppColors.borderColor}
//                 style={{
//                   textAlign: 'center',
//                 }}
//               />

//               {/* <CustomText
//                 fontSize={18}
//                 fontType="bold"
//                 text={`Choose How to Pay`}
//                 color={AppColors.mainHeading}
//                 style={{
//                   marginTop: normalizeHeight(-6),
//                 }}
//               /> */}

//               {/* <View
//                 style={{
//                   flexDirection: 'row',
//                   alignItems: 'center',
//                   // justifyContent: 'space-around',
//                   width: '100%',
//                   marginTop: normalizeHeight(20),
//                 }}>
//                 <TouchableOpacity
//                   activeOpacity={activeOpacity}
//                   disabled
//                   onPress={props.onPressStripe}
//                   style={{
//                     paddingHorizontal: normalizeWidth(35),
//                     paddingVertical: normalizeHeight(10),
//                     borderColor: AppColors.black,
//                     borderWidth: 1,
//                     borderRadius: normalizeFont(10),
//                     flexDirection: 'row',
//                     alignItems: 'flex-end',
//                     justifyContent: 'center',
//                   }}>
//                   <Image
//                     source={require('../../assets/images/bookteacher/card-icon.jpg')}
//                     style={{
//                       width: normalizeWidth(35),
//                       height: normalizeWidth(35),
//                       marginRight: normalizeWidth(10),
//                     }}
//                     resizeMode="cover"
//                   />

//                   <CustomText
//                     fontSize={16}
//                     fontType="medium"
//                     text={`Card`}
//                     color={AppColors.black}
//                   />
//                 </TouchableOpacity>

//                 <TouchableOpacity
//                   activeOpacity={activeOpacity}
//                   onPress={props.onPressStripe}
//                   style={{
//                     paddingHorizontal: normalizeWidth(30),
//                     paddingVertical: normalizeHeight(10),
//                     borderColor: AppColors.black,
//                     borderWidth: 1,
//                     borderRadius: normalizeFont(10),
//                     flexDirection: 'row',
//                     alignItems: 'flex-end',
//                     justifyContent: 'center',
//                     marginLeft: normalizeWidth(20),
//                   }}>
//                   <Image
//                     source={require('../../assets/images/bookteacher/stripe.jpg')}
//                     style={{
//                       width: normalizeWidth(35),
//                       height: normalizeWidth(35),
//                       marginRight: normalizeWidth(10),
//                     }}
//                     resizeMode="contain"
//                   />

//                   <CustomText
//                     fontSize={16}
//                     fontType="medium"
//                     text={`Stripe`}
//                     color={AppColors.black}
//                   />
//                 </TouchableOpacity>
//               </View> */}

//               {/* <TouchableOpacity
//                 onPress={props.onpressBookNow}
//                 activeOpacity={activeOpacity}
//                 disabled={!props.isselected}
//                 style={{
//                   width: '100%',
//                   backgroundColor: props.isselected
//                     ? AppColors.lightBlueText
//                     : AppColors.borderColor,
//                   paddingHorizontal: normalizeWidth(20),
//                   paddingVertical: normalizeHeight(14),
//                   borderRadius: normalizeFont(10),
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   // position: 'absolute',
//                   bottom: normalizeHeight(10),
//                   alignSelf: 'center',
//                   marginTop: normalizeHeight(70),
//                 }}>
//                 <CustomText
//                   fontSize={15}
//                   fontType="medium"
//                   text={`Book Now`}
//                   color={AppColors.white}
//                 />
//               </TouchableOpacity> */}

//               <View
//                 style={{
//                   width: '100%',
//                   height: 50,
//                 }}
//               />
//             </View>
//           </View>
//         </ScrollView>
//       </View>
//     </SafeAreaView>
//   );
// };
// export default BookPayment;

// const style = StyleSheet.create({});

import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  TextInput, // ✅ added
} from 'react-native';
import {ITeachersProfile} from '../../@types/ApiInterfaces/IBookTeachers';
import {AppColors} from '../../constants/AppColors';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import CustomText from '../common/reuseable/CustomText';
import {activeOpacity} from '../../constants/AppConstants';
import SimpleHeader from '../common/SimpleHeader';
import React, {useState} from 'react'; // ✅ added
import {SafeAreaView} from 'react-native-safe-area-context';
import {IGrade} from '../../@types/ApiInterfaces/IProfileInterfaces';

interface Iprops {
  item: ITeachersProfile;
  isselected: boolean;
  selectedSlotDates: string;
  priceAccordingToGrade: IGrade | undefined;
  onpressBookNow: () => void;
  onPressBack: () => void;
  onPressStripe: () => void;
  onpressBlockBooking: () => void;
}

const BookPayment = (props: Iprops) => {
  const [promoCode, setPromoCode] = useState(''); // ✅ added

  return (
    <SafeAreaView
      edges={['top']}
      style={{
        flex: 1,
        backgroundColor: AppColors.white,
      }}>
      <View
        style={{
          flex: 1,
          backgroundColor: AppColors.parentbg,
        }}>
        <SimpleHeader title={'Payment'} onPressBack={props.onPressBack} />
        <ScrollView
          style={{
            flex: 1,
            backgroundColor: AppColors.parentbg,
            paddingHorizontal: normalizeWidth(10),
            paddingVertical: normalizeHeight(20),
          }}
          contentContainerStyle={{
            flexGrow: 1,
          }}>
          {/* main view */}
          <View
            style={{
              width: '100%',
              borderColor: AppColors.borderColor,
              flex: 1,
              paddingVertical: normalizeHeight(30),
              paddingHorizontal: normalizeWidth(20),
            }}>
            {/* image main view */}

            <View
              style={{
                width: '100%',
                alignItems: 'center',
                flexDirection: 'row',
              }}>
              <Image
                source={{uri: props.item.imagepath}}
                style={{
                  width: normalizeWidth(100),
                  height: normalizeWidth(100),
                  borderRadius: normalizeFont(6),
                }}
                resizeMode="contain"
              />
              <View
                style={{
                  paddingLeft: normalizeWidth(15),
                }}>
                <CustomText
                  fontSize={14}
                  fontType="regular"
                  text={props.item.subjectname ?? ''}
                  color={AppColors.mainHeading}
                />
                <CustomText
                  fontSize={16}
                  fontType="medium"
                  text={`${props.item.firstname} ${props.item.lastname}`}
                  color={AppColors.mainHeading}
                />
                <View
                  style={{
                    flexDirection: 'row',
                  }}>
                  <Image
                    source={require('../../assets/images/bookteacher/verified-icon.webp')}
                    style={{
                      width: normalizeWidth(25),
                      height: normalizeWidth(25),
                      marginRight: normalizeWidth(5),
                      marginLeft: normalizeWidth(-7),
                    }}
                    resizeMode="cover"
                  />
                  <CustomText
                    fontSize={16}
                    fontType="regular"
                    text={`Verified`}
                    color={AppColors.mainHeading}
                  />
                </View>
              </View>
            </View>

            <View
              style={{
                width: '100%',
                alignSelf: 'center',
                height: 1,
                backgroundColor: AppColors.borderColor,
                marginTop: normalizeHeight(50),
              }}
            />

            <View
              style={{
                paddingVertical: normalizeHeight(20),
              }}>
              <CustomText
                fontSize={14}
                fontType="medium"
                text={props.selectedSlotDates}
                color={AppColors.mainHeading}
              />

              <CustomText
                fontSize={13}
                fontType="regular"
                text={`Time is based on your location`}
                color={AppColors.mainHeading}
              />
            </View>

            <View
              style={{
                width: '100%',
                alignSelf: 'center',
                height: 1,
                backgroundColor: AppColors.borderColor,
                marginBottom: normalizeHeight(50),
              }}
            />

            {/* order main vieew */}

            <View
              style={{
                width: '100%',
              }}>
              <CustomText
                fontSize={18}
                fontType="bold"
                text={'Your Order'}
                color={AppColors.mainHeading}
              />

              {/* time slot  */}
              <View
                style={{
                  width: '100%',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: normalizeHeight(10),
                }}>
                <CustomText
                  fontSize={16}
                  fontType="bold"
                  text={'Timeslot:'}
                  color={AppColors.mainHeading}
                />
                <CustomText
                  fontSize={15}
                  fontType="regular"
                  text={props.selectedSlotDates.slice(-13)}
                  color={AppColors.mainHeading}
                />
              </View>

              {/* date  */}
              <View
                style={{
                  width: '100%',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: normalizeHeight(10),
                }}>
                <CustomText
                  fontSize={16}
                  fontType="bold"
                  text={'Date:'}
                  color={AppColors.mainHeading}
                />
                <CustomText
                  fontSize={15}
                  fontType="regular"
                  text={props.selectedSlotDates.slice(10, 21)}
                  color={AppColors.mainHeading}
                />
              </View>

              {/* total  */}
              <View
                style={{
                  width: '100%',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: normalizeHeight(10),
                }}>
                <CustomText
                  fontSize={16}
                  fontType="bold"
                  text={'Total:'}
                  color={AppColors.mainHeading}
                />
                <CustomText
                  fontSize={15}
                  fontType="regular"
                  text={
                    props.priceAccordingToGrade
                      ? `AED${props.priceAccordingToGrade.price_per_hour}`
                      : `AED${props.item.fees}`
                  }
                  color={AppColors.lightBlueText}
                />
              </View>

              {/* 🔥 PROMO CODE (ADDED EXACTLY HERE) */}
             <View
  style={{
    flexDirection: 'row',
    marginTop: normalizeHeight(15),
    alignItems: 'center',
  }}>
  
  <TextInput
    placeholder="Enter a promo code"
    placeholderTextColor="#9ca3af" // ✅ placeholder visible
    value={promoCode}
    onChangeText={setPromoCode}
    style={{
      flex: 1,
      borderWidth: 1,
      borderColor: '#d1d5db',
      borderRadius: normalizeFont(6),
      paddingHorizontal: normalizeWidth(12),
      height: normalizeHeight(50), // ✅ height fix
      backgroundColor: '#f9fafb',
      fontSize: normalizeFont(14), // ✅ text cut fix
    }}
  />

  <TouchableOpacity
    activeOpacity={activeOpacity}
    style={{
      marginLeft: normalizeWidth(10),
      backgroundColor: AppColors.lightBlueText,
      paddingHorizontal: normalizeWidth(18),
      height: normalizeHeight(45), // ✅ same height
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: normalizeFont(6),
    }}>
    <CustomText
      fontSize={14}
      fontType="medium"
      text={'Apply'}
      color={AppColors.white}
    />
  </TouchableOpacity>
</View>
            </View>

            {/* LAST VIEW (UNCHANGED) */}

            <View
              style={{
                width: '100%',
                backgroundColor: 'rgba(42, 159, 255, 0.2)',
                paddingHorizontal: normalizeWidth(10),
                marginTop: normalizeHeight(40),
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
              <View style={{width: '100%'}}>
                <CustomText
                  fontSize={15}
                  fontType="bold"
                  text={`Free Replacement or refund`}
                  color={'#6b7280'}
                />
                <CustomText
                  fontSize={15}
                  fontType="medium"
                  text={`Try another tutor for free or get a refund`}
                  color={'#6b7280'}
                  style={{
                    marginTop: normalizeHeight(-6),
                  }}
                />
              </View>
            </View>

            {/* BAQI CODE SAME (NO CHANGE) */}

            <View style={{marginTop: normalizeHeight(30)}}>
              <CustomText
                fontSize={16}
                fontType="medium"
                text={`GoStudy.ae also Offers Block Bookings at Discounted Prices`}
                color={AppColors.mainHeading}
              />
              <TouchableOpacity
                onPress={props.onpressBlockBooking}
                activeOpacity={activeOpacity}
                style={{
                  width: '100%',
                  backgroundColor: AppColors.lightBlueText,
                  paddingHorizontal: normalizeWidth(20),
                  paddingVertical: normalizeHeight(14),
                  borderRadius: normalizeFont(10),
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: normalizeHeight(20),
                }}>
                <CustomText
                  fontSize={15}
                  fontType="medium"
                  text={`Book Now`}
                  color={AppColors.white}
                />
              </TouchableOpacity>
            </View>

            <View style={{width: '100%', marginTop: normalizeHeight(30)}}>
              <CustomText
                fontSize={18}
                fontType="bold"
                text={`Choose How to Pay`}
                color={AppColors.mainHeading}
              />

              <TouchableOpacity
                onPress={props.onpressBookNow}
                activeOpacity={activeOpacity}
                style={{
                  width: '100%',
                  backgroundColor: '#9333EA',
                  paddingHorizontal: normalizeWidth(20),
                  paddingVertical: normalizeHeight(14),
                  borderRadius: normalizeFont(10),
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: normalizeHeight(30),
                }}>
                <CustomText
                  fontSize={15}
                  fontType="medium"
                  text={`Pay with stripe`}
                  color={AppColors.white}
                />
              </TouchableOpacity>

              <CustomText
                fontSize={12}
                fontType="regular"
                text={`It is safe to pay on GoStudy.ae as all transactions are protected by SSL encryption.`}
                color={AppColors.borderColor}
                style={{
                  textAlign: 'center',
                }}
              />

              <View style={{width: '100%', height: 50}} />
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default BookPayment;

const style = StyleSheet.create({});
