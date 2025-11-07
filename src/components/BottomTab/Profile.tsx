import React, {memo} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import CustomText from '../common/reuseable/CustomText';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import {AppColors} from '../../constants/AppColors';
import Loader from '../common/reuseable/Loader';
import SimpleHeader from '../common/SimpleHeader';
import {Fonts} from '../../constants/AppFonts';
import {activeOpacity} from '../../constants/AppConstants';
import CustomTextInput from '../common/reuseable/CustomTextInput';
import {IUserProfileData} from '../../@types/ApiInterfaces/IDashBoard';
import moment from 'moment';
import {IUser} from '../../@types/ApiInterfaces/IAuthentication';
import LinearGradient from 'react-native-linear-gradient';
import {SafeAreaView} from 'react-native-safe-area-context';
interface IProps {
  userInfo: IUser | null;
  loading: boolean;
  nationality: string;
  language: string;
  level: string;
  userProfile: IUserProfileData | null;
  onPressButton: () => void;
  onPressBack: () => void;
  onPressBookTeacher: () => void;
  onPressSideMenu: () => void;
  onPressNotification: () => void;
}
const Header = memo(
  ({
    userInfo,
    onPressBookTeacher,
    onPressSideMenu,
    onPressNotification,
  }: {
    userInfo: IUser | null;
    onPressBookTeacher: () => void;
    onPressSideMenu: () => void;
    onPressNotification: () => void;
  }) => (
    <LinearGradient
      // colors={['#062E52', '#062E52', '#2399F3', '#2399F3']}
      colors={['#2399F3', '#062E52']}
      locations={[0, 0.5, 0.5, 1]}
      start={{x: 0, y: 0}} // left
      end={{x: 1, y: 0}}
      style={styles.headerConatiner}>
      <View
        style={{
          width: '100%',
          flexDirection: 'row',
          paddingVertical: normalizeHeight(15),
          paddingHorizontal: normalizeWidth(20),
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <View style={styles.iconConatiner}>
          <TouchableOpacity
            activeOpacity={activeOpacity}
            onPress={onPressSideMenu}>
            <Image
              source={require('../../assets/images/home/navigationIcon.webp')}
              style={{height: normalizeWidth(20), width: normalizeWidth(26)}}
              resizeMode="contain"
              tintColor={AppColors.white}
            />
          </TouchableOpacity>
          <CustomText
            fontSize={20}
            text={'Dashboard'}
            fontType={'medium'}
            style={{
              marginLeft: normalizeWidth(16),
              marginTop: normalizeWidth(5),
              alignItems: 'center',
              justifyContent: 'center',
            }}
            color={AppColors.white}
          />
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          {userInfo?.roleid !== 2 && (
            <TouchableOpacity
              activeOpacity={activeOpacity}
              onPress={onPressBookTeacher}
              style={{
                width: normalizeWidth(110),
                height: normalizeHeight(35),
                // backgroundColor: AppColors.darkYellow,
                backgroundColor: AppColors.lightBlueText,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: normalizeFont(7),
                marginRight: normalizeWidth(10),
              }}>
              <CustomText
                fontSize={12}
                fontType="medium"
                text={'Book a Teacher'}
                color={AppColors.white}
              />
            </TouchableOpacity>
          )}
          {userInfo?.roleid !== 4 && (
            <TouchableOpacity
              activeOpacity={activeOpacity}
              onPress={onPressNotification}>
              <Image
                source={require('../../assets/images/home/notificationIcon.webp')}
                style={{height: normalizeWidth(40), width: normalizeWidth(40)}}
                resizeMode="contain"
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </LinearGradient>
  ),
);
const Profile = (props: IProps) => {
  return (
    <SafeAreaView edges={['top']} style={{flex: 1}}>
      <View style={styles.container}>
        <Loader loading={props.loading} isnotTransparent />
        {/* <SimpleHeader
        title={'My Profile'}
        onPressBack={props.onPressBack}
        backgroundColor="#0B1A2A"
      /> */}
        <Header
          userInfo={props.userInfo}
          onPressBookTeacher={props.onPressBookTeacher}
          onPressSideMenu={props.onPressSideMenu}
          onPressNotification={props.onPressNotification}
        />
        <View style={styles.innerContainer}>
          <View style={styles.detailsView}>
            <View style={styles.userImageShadowView}>
              <TouchableOpacity
                style={{...styles.userImageView}}
                activeOpacity={activeOpacity}
                disabled>
                <Image
                  resizeMode="cover"
                  style={styles.userImage}
                  source={
                    props.userProfile?.profile[0].imagepath
                      ? {uri: props.userProfile?.profile[0].imagepath}
                      : require('../../assets/images/bottomTab/userprofile.png')
                  }
                />
              </TouchableOpacity>
            </View>

            <View style={styles.userInformationView}>
              <CustomText
                text="Personal Information"
                fontSize={normalizeFont(18)}
                color={AppColors.mainHeading}
                fontType="medium"
                style={{
                  marginBottom: normalizeHeight(28),
                }}
              />

              <View style={styles.valuesView}>
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  style={{
                    flex: 1,
                  }}>
                  <View style={styles.textInpuViews}>
                    <CustomText
                      fontSize={15}
                      fontType="medium"
                      text={'First Name'}
                      color={AppColors.mainHeading}
                      style={{
                        marginBottom: normalizeHeight(7),
                        marginLeft: normalizeWidth(7),
                        marginTop: normalizeHeight(5),
                      }}
                    />

                    <CustomTextInput
                      editable={false}
                      style={[
                        styles.textInput,
                        {
                          borderColor:
                            //  props.inputError?.name
                            //   ? AppColors.errorRed
                            //   :
                            AppColors.borderColor,
                        },
                      ]}
                      maxLength={25}
                      placeholder="First Name"
                      placeholderTextColor={AppColors.placeholderColor}
                      value={props.userProfile?.profile[0]?.firstname}
                      fontFamily="medium"
                      onChangeText={
                        (val: string) => {}
                        // props.handleInputChange('name', val)
                      }
                    />
                  </View>

                  <View style={styles.textInpuViews}>
                    <CustomText
                      fontSize={15}
                      fontType="medium"
                      text={'Last Name'}
                      color={AppColors.mainHeading}
                      style={{
                        marginBottom: normalizeHeight(7),
                        marginLeft: normalizeWidth(7),
                        marginTop: normalizeHeight(5),
                      }}
                    />
                    <CustomTextInput
                      editable={false}
                      style={[
                        styles.textInput,
                        {
                          borderColor:
                            //  props.inputError?.name
                            //   ? AppColors.errorRed
                            //   :
                            AppColors.borderColor,
                        },
                      ]}
                      maxLength={25}
                      placeholder="Last Name"
                      placeholderTextColor={AppColors.placeholderColor}
                      value={props.userProfile?.profile[0]?.lastname}
                      fontFamily="medium"
                      onChangeText={
                        (val: string) => {}
                        // props.handleInputChange('name', val)
                      }
                    />
                  </View>
                  <View style={styles.textInpuViews}>
                    <CustomText
                      fontSize={15}
                      fontType="medium"
                      text={'Email'}
                      color={AppColors.mainHeading}
                      style={{
                        marginBottom: normalizeHeight(7),
                        marginLeft: normalizeWidth(7),
                        marginTop: normalizeHeight(5),
                      }}
                    />
                    <CustomTextInput
                      editable={false}
                      style={[
                        styles.textInput,
                        {
                          borderColor:
                            //  props.inputError?.name
                            //   ? AppColors.errorRed
                            //   :
                            AppColors.borderColor,
                        },
                      ]}
                      maxLength={25}
                      placeholder="Email"
                      placeholderTextColor={AppColors.placeholderColor}
                      value={props.userProfile?.profile[0]?.email}
                      fontFamily="medium"
                      onChangeText={
                        (val: string) => {}
                        // props.handleInputChange('name', val)
                      }
                    />
                  </View>

                  <View style={styles.textInpuViews}>
                    <CustomText
                      fontSize={15}
                      fontType="medium"
                      text={'Date of Birth'}
                      color={AppColors.mainHeading}
                      style={{
                        marginBottom: normalizeHeight(7),
                        marginLeft: normalizeWidth(7),
                        marginTop: normalizeHeight(5),
                      }}
                    />
                    <CustomTextInput
                      editable={false}
                      style={[
                        styles.textInput,
                        {
                          borderColor:
                            //  props.inputError?.name
                            //   ? AppColors.errorRed
                            //   :
                            AppColors.borderColor,
                        },
                      ]}
                      maxLength={25}
                      placeholder=""
                      placeholderTextColor={AppColors.placeholderColor}
                      value={moment(
                        moment().format(props.userProfile?.profile[0].dob),
                      ).format('YYYY/MM/DD')}
                      fontFamily="medium"
                      onChangeText={
                        (val: string) => {}
                        // props.handleInputChange('name', val)
                      }
                    />
                  </View>
                  <View style={styles.textInpuViews}>
                    <CustomText
                      fontSize={15}
                      fontType="medium"
                      text={'Phone Number'}
                      color={AppColors.mainHeading}
                      style={{
                        marginBottom: normalizeHeight(7),
                        marginLeft: normalizeWidth(7),
                        marginTop: normalizeHeight(5),
                      }}
                    />
                    <CustomTextInput
                      editable={false}
                      style={[
                        styles.textInput,
                        {
                          borderColor:
                            //  props.inputError?.name
                            //   ? AppColors.errorRed
                            //   :
                            AppColors.borderColor,
                        },
                      ]}
                      maxLength={25}
                      placeholder="Phone Number"
                      placeholderTextColor={AppColors.placeholderColor}
                      value={props.userProfile?.profile[0]?.phonenumber}
                      fontFamily="medium"
                      onChangeText={
                        (val: string) => {}
                        // props.handleInputChange('name', val)
                      }
                    />
                  </View>
                  {props.userInfo?.roleid === 2 && (
                    <>
                      {' '}
                      <View style={styles.textInpuViews}>
                        <CustomText
                          fontSize={15}
                          fontType="medium"
                          text={'Passport Id'}
                          color={AppColors.mainHeading}
                          style={{
                            marginBottom: normalizeHeight(7),
                            marginLeft: normalizeWidth(7),
                            marginTop: normalizeHeight(5),
                          }}
                        />
                        <CustomTextInput
                          editable={false}
                          style={[
                            styles.textInput,
                            {
                              borderColor:
                                //  props.inputError?.name
                                //   ? AppColors.errorRed
                                //   :
                                AppColors.borderColor,
                            },
                          ]}
                          maxLength={25}
                          placeholder="Passport Id"
                          placeholderTextColor={AppColors.placeholderColor}
                          value={props.userProfile?.profile[0]?.passportid}
                          fontFamily="medium"
                          onChangeText={
                            (val: string) => {}
                            // props.handleInputChange('name', val)
                          }
                        />
                      </View>
                      <View style={styles.textInpuViews}>
                        <CustomText
                          fontSize={15}
                          fontType="medium"
                          text={'Driving License'}
                          color={AppColors.mainHeading}
                          style={{
                            marginBottom: normalizeHeight(7),
                            marginLeft: normalizeWidth(7),
                            marginTop: normalizeHeight(5),
                          }}
                        />
                        <CustomTextInput
                          editable={false}
                          style={[
                            styles.textInput,
                            {
                              borderColor:
                                //  props.inputError?.name
                                //   ? AppColors.errorRed
                                //   :
                                AppColors.borderColor,
                            },
                          ]}
                          maxLength={25}
                          placeholder="Driving License"
                          placeholderTextColor={AppColors.placeholderColor}
                          value={props.userProfile?.profile[0]?.drivinglicense}
                          fontFamily="medium"
                          onChangeText={
                            (val: string) => {}
                            // props.handleInputChange('name', val)
                          }
                        />
                      </View>
                    </>
                  )}
                  {props.userInfo?.roleid === 3 && (
                    <View style={styles.textInpuViews}>
                      <CustomText
                        fontSize={15}
                        fontType="medium"
                        text={'Parent Email'}
                        color={AppColors.mainHeading}
                        style={{
                          marginBottom: normalizeHeight(7),
                          marginLeft: normalizeWidth(7),
                          marginTop: normalizeHeight(5),
                        }}
                      />
                      <CustomTextInput
                        editable={false}
                        style={[
                          styles.textInput,
                          {
                            borderColor:
                              //  props.inputError?.name
                              //   ? AppColors.errorRed
                              //   :
                              AppColors.borderColor,
                          },
                        ]}
                        maxLength={25}
                        placeholder="Parent Emial"
                        placeholderTextColor={AppColors.placeholderColor}
                        value={props.userProfile?.profile[0]?.parentemail}
                        fontFamily="medium"
                        onChangeText={
                          (val: string) => {}
                          // props.handleInputChange('name', val)
                        }
                      />
                    </View>
                  )}
                  <View style={styles.textInpuViews}>
                    <CustomText
                      fontSize={15}
                      fontType="medium"
                      text={'Gender'}
                      color={AppColors.mainHeading}
                      style={{
                        marginBottom: normalizeHeight(7),
                        marginLeft: normalizeWidth(7),
                        marginTop: normalizeHeight(5),
                      }}
                    />
                    <CustomTextInput
                      editable={false}
                      style={[
                        styles.textInput,
                        {
                          borderColor:
                            //  props.inputError?.name
                            //   ? AppColors.errorRed
                            //   :
                            AppColors.borderColor,
                        },
                      ]}
                      maxLength={25}
                      placeholder="Gender"
                      placeholderTextColor={AppColors.placeholderColor}
                      value={props.userProfile?.profile[0].gender}
                      fontFamily="medium"
                      onChangeText={
                        (val: string) => {}
                        // props.handleInputChange('name', val)
                      }
                    />
                  </View>

                  {/* <View style={styles.textInpuViews}>
                  <CustomTextInput
                    editable={false}
                    style={[
                      styles.textInput,
                      {
                        borderColor:
                          //  props.inputError?.name
                          //   ? AppColors.errorRed
                          //   :
                          AppColors.borderColor,
                      },
                    ]}
                    maxLength={25}
                    placeholder=""
                    placeholderTextColor={AppColors.placeholderColor}
                    value={props.level}
                    fontFamily="medium"
                    onChangeText={
                      (val: string) => {}
                      // props.handleInputChange('name', val)
                    }
                  />
                </View> */}
                  <View
                    style={{
                      width: '100%',
                      marginBottom: normalizeHeight(70),
                      marginTop: normalizeHeight(15),
                    }}>
                    <TouchableOpacity
                      onPress={props.onPressButton}
                      activeOpacity={activeOpacity}
                      style={{
                        width: '100%',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: AppColors.lightBlueText,
                        paddingVertical: normalizeHeight(12),
                        borderRadius: 100,
                      }}>
                      <CustomText
                        fontSize={15}
                        fontType="medium"
                        text={'Update'}
                        color={AppColors.white}
                      />
                    </TouchableOpacity>
                  </View>
                </ScrollView>
              </View>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Profile;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    // backgroundColor: AppColors.backgorundColor,
  },
  innerContainer: {
    flex: 1,
    width: '90%',
    alignSelf: 'center',
    paddingVertical: normalizeHeight(16),
    paddingHorizontal: normalizeWidth(16),
    backgroundColor: AppColors.white,
    // backgroundColor: AppColors.backgorundColor,
    borderRadius: 20,
    marginTop: normalizeHeight(12),
    marginBottom: normalizeHeight(9.6),
  },
  detailsView: {
    flex: 1,
    paddingBottom: 65,
  },
  userImageShadowView: {
    alignItems: 'center',
  },
  userImageView: {},
  userImage: {
    height: normalizeWidth(145.35),
    width: normalizeWidth(145.35),
    borderRadius: normalizeWidth(145.35),
  },
  userInformationView: {
    flex: 1,
    marginTop: normalizeHeight(24),
  },
  valuesView: {
    flex: 1,
  },
  textInpuViews: {
    marginBottom: normalizeHeight(15),
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E6E6E6',
    paddingLeft: normalizeWidth(13),
    paddingRight: normalizeWidth(13),
    fontSize: normalizeFont(14),
    color: AppColors.black,
    fontFamily: Fonts.regular,
    marginRight: normalizeWidth(2),
    // backgroundColor: AppColors.innerCardBg,
  },
  updateButton: {
    alignSelf: 'center',
    position: 'absolute',
    bottom: 15,
  },
  genderMainView: {
    borderWidth: 1,
    borderRadius: 8,
    borderColor: AppColors.borderColor,
    marginBottom: 8,
  },
  genderView: {
    borderWidth: 1,
    borderRadius: 6,
    borderColor: AppColors.borderColor,
    paddingHorizontal: 10,
    height: 45,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconView: {},
  genderSelectionView: {
    paddingVertical: normalizeHeight(13),
    paddingLeft: normalizeWidth(12),
  },
  genderValueView: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  icon: {
    marginRight: normalizeWidth(13),
  },
  titleView: {
    marginBottom: normalizeHeight(12),
  },
  headerConatiner: {
    backgroundColor: '#D0EBCB',
    // backgroundColor: AppColors.backgorundColor,
    width: '100%',
  },
  innerConatiner: {
    paddingHorizontal: normalizeWidth(20),
  },
  iconConatiner: {
    flexDirection: 'row',

    alignItems: 'center',
  },
});
