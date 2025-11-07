import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import CustomText from '../common/reuseable/CustomText';
import {
  imageAspectHeight,
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import {Fonts} from '../../constants/AppFonts';
import CustomTouchableOpacity from '../common/reuseable/CustomTouchable';
import {AppColors} from '../../constants/AppColors';
import {ILoader} from '../../@types/CommonTypes';
import Loader from '../common/reuseable/Loader';
import {Dispatch, SetStateAction} from 'react';
import {KeyboardAvoidingView} from 'react-native-keyboard-controller';
import React from 'react';
import {ProfilePopUp} from '../common/popups/ProfilePopUp';
import { SafeAreaView } from 'react-native-safe-area-context';

interface IProps extends ILoader, IOtpSection {
  userInfo: IUserInfo;
  errors: IUserInfo;
  timer: number;
  isFromRegister: boolean | undefined;
  isShowPopUp: boolean;
  isotpScreen: boolean;
  onChange: (key: string, value: string) => void;
  onPressRecovery: () => void;
  onHidePopUp: () => void;
  onPressGotoProfile: () => void;
}

interface IUserInfo {
  email: string;
}
interface IOtpSection {
  otp: string[];
  otpRefs: React.RefObject<TextInput | null>[];
  onChangeOtp: (value: string, index: number) => void;
  handleBackspace: (index: number) => void;
  onPressVerify: () => void;
}

const OtpSection = (props: IOtpSection) => {
  return (
    <View style={{width: '100%'}}>
      <View style={styles.otpConntainer}>
        {props.otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={props.otpRefs[index]}
            value={digit}
            onChangeText={value => props.onChangeOtp(value, index)}
            onKeyPress={({nativeEvent}) => {
              if (nativeEvent.key === 'Backspace') {
                props.handleBackspace(index);
              }
            }}
            keyboardType="number-pad"
            maxLength={1}
            style={[
              styles.input,
              digit ? styles.filledInput : styles.emptyInput,
            ]}
            returnKeyType="done"
          />
        ))}
      </View>
      <CustomTouchableOpacity
        style={{
          marginTop: normalizeHeight(40),
          width: '100%',
        }}
        text={'Send Recovery Link'}
        fontSize={16}
        textColor={AppColors.white}
        paddingHorizontal={12}
        paddingVertical={11}
        backgroundColor={AppColors.lightBlueText}
        fontType={'bold'}
        onPress={props.onPressVerify}
      />
    </View>
  );
};
const ForgetPassword = (props: IProps) => {
  return (
     <SafeAreaView
               edges={["top"]}
                style={{flex:1}}>
                   <View style={styles.mainContainer}>
      <Loader loading={props.loading} />

      <ProfilePopUp
        description="Complete your profile to use all features."
        isVisible={props.isShowPopUp}
        onhidePopUp={props.onHidePopUp}
        title=""
        onPressGotoProfile={props.onPressGotoProfile}
      />
      <KeyboardAvoidingView behavior="height">
        <ScrollView
          style={styles.innerContainer}
          showsVerticalScrollIndicator={false}>
          {props.isFromRegister ? (
            <CustomText
              fontSize={16}
              text={
                'A verification code has been sent to your email address. Kindly enter the code to proceed with verification. '
              }
              fontType={'medium'}
              color={AppColors.black}
              style={{
                textAlign: 'center',
                width: '70%',
                alignSelf: 'center',
                marginTop: normalizeHeight(200),
              }}
            />
          ) : (
            <ImageBackground
              source={require('../../assets/images/subscription/password.png')}
              resizeMode="stretch"
              style={{
                height: imageAspectHeight(402, 407),
                paddingVertical: normalizeHeight(46),
                alignItems: 'center',
                width: '100%',
              }}></ImageBackground>
          )}

          <View style={styles.registerContainer}>
            <Image
              // source={require('../../assets/images/subscription/learnImage.png')}
              source={require('../../assets/images/subscription/learnImageLogin.png')}
              style={{
                alignSelf: 'center',
                width: normalizeWidth(177),
                height: normalizeWidth(106),
                marginTop: normalizeHeight(18),
              }}
              resizeMode="contain"
            />
            <View style={styles.registerInnerContainer}>
              <CustomText
                fontSize={20}
                text={'Forgot Password '}
                fontType={'semiBold'}
                color={AppColors.black}
              />
              {!props.isotpScreen ? (
                <>
                  <TextInput
                    style={styles.textInputStyling}
                    value={props.userInfo.email}
                    placeholderTextColor={AppColors.black}
                    keyboardType="email-address"
                    placeholder="Your Email"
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

                  <CustomTouchableOpacity
                    style={{
                      marginTop: normalizeHeight(28.1),
                      width: normalizeWidth(292),
                    }}
                    text={'Send Recovery Link'}
                    fontSize={16}
                    textColor={AppColors.white}
                    paddingHorizontal={12}
                    paddingVertical={11}
                    backgroundColor={AppColors.lightBlueText}
                    fontType={'bold'}
                    onPress={props.onPressRecovery}
                  />
                </>
              ) : (
                <OtpSection
                  otp={props.otp}
                  otpRefs={props.otpRefs}
                  onChangeOtp={props.onChangeOtp}
                  handleBackspace={props.handleBackspace}
                  onPressVerify={props.onPressVerify}
                />
              )}
            </View>
          </View>
          {/* Copyright */}
          {/* <CustomText
          fontSize={14}
          text={'© 2024 Learn Your Language. All Rights Reserved'}
          fontType={'regular'}
          color="grey"
          style={{
            textAlign: 'center',
            marginBottom: normalizeHeight(10),
          }}
        /> */}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
                </SafeAreaView>
   
  );
};
export default ForgetPassword;

const styles = StyleSheet.create({
  loginText: {
    marginTop: normalizeHeight(10),
    fontFamily: Fonts.medium,
    fontSize: normalizeFont(16),
    color: AppColors.black,
  },
  textInputStyling: {
    width: normalizeWidth(292),
    paddingRight: normalizeWidth(12),
    paddingVertical: normalizeHeight(12),
    borderColor: AppColors.borderColor,
    borderWidth: 1,
    borderRadius: 5,
    fontSize: normalizeFont(14),
    color: AppColors.black,
    fontFamily: Fonts.regular,
    marginVertical: normalizeHeight(12.51),
    backgroundColor: AppColors.white,
    paddingHorizontal:normalizeWidth(10)
    // paddingLeft: normalizeWidth(15),
  },
  registerInnerContainer: {
    alignItems: 'center',
    marginTop: normalizeHeight(16),
    // marginBottom: normalizeHeight(10),
  },
  registerContainer: {
    marginTop: normalizeHeight(35),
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
  input: {
    width: normalizeWidth(60),
    height: normalizeWidth(60),
    borderWidth: 0.8,
    borderRadius: 10,
    textAlign: 'center',
    fontSize: normalizeFont(16),
    color: AppColors.black,
  },
  filledInput: {
    borderColor: AppColors.lightBlueText,
  },
  emptyInput: {
    borderColor: AppColors.borderColor,
  },
  otpConntainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: normalizeHeight(30),
  },
});
