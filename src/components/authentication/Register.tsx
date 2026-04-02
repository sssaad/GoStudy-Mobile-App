import React from 'react';
import {Linking} from 'react-native';

import {
  FlatList,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Switch,
} from 'react-native';
import CustomText from '../common/reuseable/CustomText';
import {
  capitalizeWords,
  imageAspectHeight,
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import {Fonts} from '../../constants/AppFonts';
import CustomTouchableOpacity from '../common/reuseable/CustomTouchable';
import {AppColors} from '../../constants/AppColors';
import RenderLoginMethod from '../resuableComponents/RenderLoginMethod';
import {ILoader} from '../../@types/CommonTypes';
import {IRole} from '../../@types/ApiInterfaces/IAuthentication';
import {activeOpacity, borderRadius} from '../../constants/AppConstants';
import Loader from '../common/reuseable/Loader';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {ProfilePopUp} from '../common/popups/ProfilePopUp';
import Feather from 'react-native-vector-icons/Feather';
import FastImage from 'react-native-fast-image';
import PhoneInput from 'react-native-phone-input';
import CountryPicker, {Country} from 'react-native-country-picker-modal';
import {useEffect, useRef, useState} from 'react';
import {KeyboardAvoidingView} from 'react-native-keyboard-controller';
import {SafeAreaView} from 'react-native-safe-area-context';
import {SendEmailPopUp} from '../common/popups/SendEmailPopUp';
import YoutubePlayer from 'react-native-youtube-iframe';

interface IProps extends ILoader {
  roles: IRole[];
  userInfo: IUserInfo;
  isShowPopUp: boolean;
  isShowEmailSendPopup: boolean;
  errors: IUserInfo;
  isSHow: boolean;
  isShowPassword: boolean;
  isShowConfrimPassword: boolean;
  selectedRole: IRole | null;
  hasNoEmail: boolean;
  onToggleHasNoEmail: () => void;
  onSelectRole: (role: IRole) => void;
  onChange: (key: string, value: string) => void;
  onPressRegister: () => void;
  onpressGoogle: () => void;
  onPressLogin: () => void;
  onPressSelectRole: () => void;
  onHidePopUp: () => void;
  onPressGotoProfile: () => void;
  onPressTogglePassword: () => void;
  onPressToggleConfirmPassword: () => void;
  onPressSendEMail: () => void;
  onHidePopUpSendEmail: () => void;
}

interface IUserInfo {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  parentemail: string;
}

const Register = (props: IProps) => {
  const [countryCode, setCountryCode] = useState<string>('PK');
  const [countryPickerVisible, setCountryPickerVisible] =
    useState<boolean>(false);

  const phoneInputRef = useRef<PhoneInput | null>(null);

  const isStudent =
    props.selectedRole?.rolename?.toLowerCase().includes('student') || false;

  useEffect(() => {
    if (phoneInputRef.current) {
      phoneInputRef.current.selectCountry(countryCode.toLowerCase());
    }
  }, [countryCode]);

  const onSelectCountry = (country: Country): void => {
    setCountryCode(country.cca2);
    setCountryPickerVisible(false);
    if (phoneInputRef.current) {
      phoneInputRef.current.selectCountry(country.cca2.toLowerCase());
    }
  };

  const toggleCountryPicker = (): void => {
    setCountryPickerVisible(!countryPickerVisible);
  };

  return (
    <SafeAreaView edges={['top']} style={{flex: 1}}>
      <View style={styles.mainContainer}>
        <Loader loading={props.loading} />

        <ProfilePopUp
          description="Complete your profile to use all features."
          isVisible={props.isShowPopUp}
          onhidePopUp={props.onHidePopUp}
          title=""
          onPressGotoProfile={props.onPressGotoProfile}
        />

        <SendEmailPopUp
          description="You're Registering as a Student, Do You Confirm ?"
          isVisible={props.isShowEmailSendPopup}
          onhidePopUp={props.onHidePopUpSendEmail}
          title=""
          onPressGotoProfile={props.onPressSendEMail}
        />

        <KeyboardAvoidingView behavior="height">
          <ScrollView
            style={styles.innerContainer}
            showsVerticalScrollIndicator={false}>
            <View
              style={{
                height: imageAspectHeight(402, 237),
                width: '100%',
                overflow: 'hidden',
              }}>
              <YoutubePlayer
                height={imageAspectHeight(402, 237)}
                width={'100%'}
                play={true}
                videoId={
                  props.selectedRole?.rolename.includes('teacher')
                    ? 'LYPwJboN5aI'
                    : props.selectedRole?.rolename.includes('parent')
                    ? 'mv6-Zt2ZBSg'
                    : 'mv6-Zt2ZBSg'
                }
                initialPlayerParams={{
                  controls: false,
                  modestbranding: true,
                  rel: false,
                }}
              />
            </View>

            <View
              style={{
                width: '100%',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <TouchableOpacity
                onPress={() => {
                  props.onSelectRole(props.roles[1]);
                }}>
                <FastImage
                  source={require('../../assets/images/subscription/studentGif.gif')}
                  style={{
                    width: props.selectedRole?.rolename.includes('student')
                      ? normalizeWidth(60)
                      : normalizeWidth(45),
                    height: props.selectedRole?.rolename.includes('student')
                      ? normalizeWidth(60)
                      : normalizeWidth(45),
                    borderRadius: 100,
                  }}
                  resizeMode="contain"
                />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  props.onSelectRole(props.roles[0]);
                }}>
                <FastImage
                  source={require('../../assets/images/subscription/teacherGif.gif')}
                  style={{
                    width: props.selectedRole?.rolename.includes('teacher')
                      ? normalizeWidth(60)
                      : normalizeWidth(45),
                    height: props.selectedRole?.rolename.includes('teacher')
                      ? normalizeWidth(60)
                      : normalizeWidth(45),
                    marginHorizontal: normalizeWidth(20),
                    borderRadius: 100,
                  }}
                  resizeMode="contain"
                />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  props.onSelectRole(props.roles[2]);
                }}>
                <FastImage
                  source={require('../../assets/images/subscription/parentGif.gif')}
                  style={{
                    width: props.selectedRole?.rolename.includes('parent')
                      ? normalizeWidth(60)
                      : normalizeWidth(45),
                    height: props.selectedRole?.rolename.includes('parent')
                      ? normalizeWidth(60)
                      : normalizeWidth(45),
                    borderRadius: 100,
                  }}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            <Image
              source={require('../../assets/images/subscription/learnImageLogin.png')}
              style={{
                alignSelf: 'center',
                width: normalizeWidth(206),
                height: normalizeWidth(106),
                marginTop: normalizeHeight(8),
              }}
              resizeMode="contain"
            />

            <View style={styles.registerContainer}>
              <View
                style={{
                  width: '100%',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  paddingHorizontal: normalizeWidth(20),
                }}>
                <View style={{marginRight: normalizeHeight(17)}}>
                  <CustomText
                    fontSize={normalizeFont(14)}
                    fontType="bold"
                    color={AppColors.black}
                    text={`You're Registering as a ${
                      props.selectedRole?.rolename
                        ? capitalizeWords(props.selectedRole?.rolename)
                        : ''
                    }`}
                  />
                </View>

                <TouchableOpacity
                  onPress={props.onPressSelectRole}
                  activeOpacity={activeOpacity}
                  style={{
                    paddingHorizontal: normalizeWidth(15),
                    paddingVertical: normalizeHeight(6),
                    borderRadius: normalizeFont(5),
                    borderColor: AppColors.borderColor,
                    borderWidth: 0.6,
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                  <CustomText
                    fontSize={14}
                    text={
                      props.selectedRole?.rolename
                        ? capitalizeWords(props.selectedRole?.rolename)
                        : ''
                    }
                    fontType={'semiBold'}
                    color={AppColors.lightBlueText}
                  />
                  <Icon
                    name="arrow-drop-down"
                    size={normalizeFont(20)}
                    color={AppColors.lightBlueText}
                    style={{marginLeft: normalizeWidth(10)}}
                  />
                </TouchableOpacity>

                {props.isSHow && (
                  <View
                    style={{
                      width: normalizeWidth(150),
                      backgroundColor: AppColors.innerCardBg,
                      paddingHorizontal: 10,
                      borderRadius: normalizeFont(10),
                      marginTop: normalizeHeight(240),
                      position: 'absolute',
                      right: 0,
                      zIndex: 99999,
                    }}>
                    {props.roles.map(item => {
                      const isSelected =
                        props.selectedRole &&
                        props.selectedRole.roleid === item.roleid;

                      return (
                        <TouchableOpacity
                          key={item.roleid}
                          onPress={() => {
                            props.onSelectRole(item);
                          }}
                          style={{
                            paddingVertical: 10,
                          }}>
                          <CustomText
                            fontSize={18}
                            text={capitalizeWords(item.rolename)}
                            fontType="regular"
                            color={
                              isSelected
                                ? AppColors.lightBlueText
                                : AppColors.white
                            }
                          />
                          {isSelected && (
                            <View
                              style={{
                                height: 1,
                                backgroundColor: AppColors.lightBlueText,
                                marginTop: 3,
                              }}
                            />
                          )}
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                )}
              </View>

              <View style={styles.registerInnerContainer}>
                <CustomText
                  fontSize={22}
                  text={'Register Your Account '}
                  fontType={'semiBold'}
                  color={AppColors.black}
                />

                <TextInput
                  style={[
                    styles.textInputStyling,
                    {marginTop: normalizeHeight(21.6)},
                  ]}
                  maxLength={27}
                  value={props.userInfo.name}
                  keyboardType="name-phone-pad"
                  placeholderTextColor={AppColors.placeholder}
                  placeholder="Your Name"
                  onChangeText={text => props.onChange('name', text)}
                />

                <CustomText
                  fontSize={12}
                  text={props.errors.name}
                  fontType={'light'}
                  style={{
                    width: normalizeWidth(292),
                    color: AppColors.danger,
                    marginTop: normalizeHeight(-3),
                  }}
                />

                {isStudent && (
                  <View style={styles.toggleContainer}>
                    <Switch
                      value={props.hasNoEmail}
                      onValueChange={props.onToggleHasNoEmail}
                      trackColor={{false: '#D9D9D9', true: '#A7D3FF'}}
                      thumbColor={
                        props.hasNoEmail ? AppColors.lightBlueText : '#FFFFFF'
                      }
                    />
                    <View style={{marginLeft: normalizeWidth(10), flex: 1}}>
                      <CustomText
                        fontSize={13}
                        text={"I don't have an email"}
                        fontType={'semiBold'}
                        color={AppColors.black}
                      />
                      <CustomText
                        fontSize={11}
                        text={'OTP via Parent Email'}
                        fontType={'regular'}
                        color={AppColors.placeholder}
                      />
                    </View>
                  </View>
                )}

                <TextInput
                  style={styles.textInputStyling}
                  value={props.userInfo.email}
                  placeholderTextColor={AppColors.placeholder}
                  maxLength={255}
                  keyboardType={
                    isStudent && props.hasNoEmail ? 'default' : 'email-address'
                  }
                  autoCapitalize="none"
                  placeholder={
                    isStudent && props.hasNoEmail
                      ? 'Your Username'
                      : 'Your Email'
                  }
                  onChangeText={text => props.onChange('email', text)}
                />

                <CustomText
                  fontSize={12}
                  text={props.errors.email}
                  fontType={'light'}
                  style={{
                    width: normalizeWidth(292),
                    color: AppColors.danger,
                    marginTop: normalizeHeight(-3),
                  }}
                />

        

                <View>
                  <TextInput
                    style={styles.textInputStyling}
                    value={props.userInfo.password}
                    maxLength={27}
                    placeholderTextColor={AppColors.placeholder}
                    secureTextEntry={props.isShowConfrimPassword}
                    placeholder="Password"
                    onChangeText={text => props.onChange('password', text)}
                  />
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={props.onPressToggleConfirmPassword}
                    style={{
                      position: 'absolute',
                      right: normalizeWidth(10),
                      bottom: normalizeHeight(15),
                      paddingTop: normalizeHeight(30),
                    }}>
                    <Feather
                      name={props.isShowConfrimPassword ? 'eye-off' : 'eye'}
                      size={normalizeFont(20)}
                      color={AppColors.borderColor}
                    />
                  </TouchableOpacity>
                </View>

                <CustomText
                  fontSize={12}
                  text={props.errors.password}
                  fontType={'light'}
                  style={{
                    width: normalizeWidth(292),
                    color: AppColors.danger,
                    marginTop: normalizeHeight(-3),
                  }}
                />

                <View>
                  <TextInput
                    style={styles.textInputStyling}
                    maxLength={27}
                    value={props.userInfo.confirmPassword}
                    placeholderTextColor={AppColors.placeholder}
                    secureTextEntry={props.isShowPassword}
                    placeholder="Confirm Password"
                    onChangeText={text =>
                      props.onChange('confirmPassword', text)
                    }
                  />

                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={props.onPressTogglePassword}
                    style={{
                      position: 'absolute',
                      right: normalizeWidth(10),
                      bottom: normalizeHeight(15),
                      paddingTop: normalizeHeight(30),
                    }}>
                    <Feather
                      name={props.isShowPassword ? 'eye-off' : 'eye'}
                      size={normalizeFont(20)}
                      color={AppColors.borderColor}
                    />
                  </TouchableOpacity>
                </View>

                <CustomText
                  fontSize={12}
                  text={props.errors.confirmPassword}
                  fontType={'light'}
                  style={{
                    width: normalizeWidth(292),
                    color: AppColors.danger,
                    marginTop: normalizeHeight(-3),
                  }}
                />

                <View
                  style={{
                    ...styles.textInputStyling,
                    borderRadius: normalizeFont(7),
                  }}>
                  <PhoneInput
                    initialCountry={countryCode.toLowerCase()}
                    ref={phoneInputRef}
                    autoFormat={true}
                    onChangePhoneNumber={(text: string) => {
                      props.onChange('phoneNumber', text);
                    }}
                    onPressFlag={toggleCountryPicker}
                    style={{}}
                    textStyle={{
                      fontSize: normalizeFont(14),
                      color: AppColors.black,
                      fontFamily: Fonts.regular,
                      marginTop: normalizeHeight(6),
                    }}
                    textProps={{
                      placeholder: 'Enter a phone number...',
                      maxLength: 20,
                      keyboardType: 'phone-pad',
                    }}
                  />

                  {countryPickerVisible && (
                    <CountryPicker
                      // @ts-ignore
                      countryCode={countryCode}
                      withFilter
                      withFlagButton={false}
                      withCountryNameButton={false}
                      onSelect={onSelectCountry}
                      onClose={() => setCountryPickerVisible(false)}
                      visible={countryPickerVisible}
                    />
                  )}
                </View>

                <CustomText
                  fontSize={12}
                  text={props.errors.phoneNumber}
                  fontType={'light'}
                  style={{
                    width: normalizeWidth(292),
                    color: AppColors.danger,
                    marginTop: normalizeHeight(-3),
                  }}
                />
        {isStudent && (
                  <>
                    <TextInput
                      style={styles.textInputStyling}
                      value={props.userInfo.parentemail}
                      placeholderTextColor={AppColors.placeholder}
                      maxLength={255}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      placeholder="Parent Email"
                      onChangeText={text => props.onChange('parentemail', text)}
                    />

                    <CustomText
                      fontSize={12}
                      text={props.errors.parentemail}
                      fontType={'light'}
                      style={{
                        width: normalizeWidth(292),
                        color: AppColors.danger,
                        marginTop: normalizeHeight(-3),
                      }}
                    />
                  </>
                )}
                <CustomTouchableOpacity
                  style={{marginTop: normalizeHeight(28.1), borderRadius: 30}}
                  text={'Register'}
                  fontSize={16}
                  textColor={AppColors.white}
                  paddingHorizontal={150}
                  paddingVertical={10}
                  backgroundColor={AppColors.lightBlueText}
                  fontType={'bold'}
                  onPress={props.onPressRegister}
                />

                {props.selectedRole?.rolename?.includes('teacher') && (
                  <TouchableOpacity
                    onPress={() =>
                      Linking.openURL(
                        'https://www.youtube.com/watch?v=LYPwJboN5aI&t',
                      )
                    }
                    activeOpacity={0.7}
                    style={{
                      marginTop: normalizeHeight(15),
                      alignSelf: 'center',
                      flexDirection: 'row',
                    }}>
                    <CustomText
                      text="Confused? "
                      fontSize={normalizeFont(14)}
                      fontType="medium"
                      color={AppColors.placeholderColor}
                    />
                    <CustomText
                      text="Watch How to Register as a Tutor"
                      fontSize={normalizeFont(14)}
                      fontType="bold"
                      color="#276221"
                    />
                  </TouchableOpacity>
                )}

                <View
                  style={{
                    marginTop: normalizeHeight(16),
                    marginBottom: normalizeHeight(10),
                  }}>
                  <RenderLoginMethod onpressGoogle={props.onpressGoogle} />
                </View>
              </View>
            </View>

            <CustomText
              fontSize={14}
              text={'© 2025 Go Study. All Rights Reserved'}
              fontType={'regular'}
              color="grey"
              style={{
                textAlign: 'center',
                marginBottom: normalizeHeight(10),
              }}
            />
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
};

export default Register;

const styles = StyleSheet.create({
  loginText: {
    marginTop: normalizeHeight(10),
    fontFamily: Fonts.medium,
    fontSize: normalizeFont(16),
    color: AppColors.black,
  },
  textInputStyling: {
    width: normalizeWidth(360),
    paddingLeft: normalizeWidth(13),
    paddingVertical: normalizeHeight(8),
    borderColor: AppColors.borderColor,
    borderWidth: 1,
    borderRadius: normalizeFont(7),
    fontSize: normalizeFont(14),
    color: AppColors.black,
    fontFamily: Fonts.regular,
    marginVertical: normalizeHeight(6.51),
  },
  toggleContainer: {
  width: normalizeWidth(360),
  borderColor: AppColors.borderColor,
  borderWidth: 1,
  borderRadius: normalizeFont(7),
  paddingHorizontal: normalizeWidth(12),
  paddingVertical: normalizeHeight(10),
  flexDirection: 'row',
  alignItems: 'center',

  marginTop: normalizeHeight(-4),
  marginBottom: normalizeHeight(14.51),
},
  registerInnerContainer: {
    alignItems: 'center',
    marginTop: normalizeHeight(16),
  },
  registerContainer: {
    marginBottom: 10,
    paddingHorizontal: normalizeWidth(36),
    width: '100%',
  },
  mainContainer: {
    flex: 1,
  },
  innerContainer: {
    width: '100%',
    backgroundColor: AppColors.parentbg,
  },
  studentImage: {
    width: normalizeWidth(175),
    height: normalizeWidth(88.1),
    position: 'absolute',
    bottom: normalizeHeight(-25),
  },
  textInpuViews: {
    marginBottom: normalizeHeight(15),
    borderRadius: borderRadius,
    borderColor: AppColors.borderColor,
    borderWidth: 1,
  },
});