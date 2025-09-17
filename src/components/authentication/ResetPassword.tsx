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

import RenderLoginMethod from '../resuableComponents/RenderLoginMethod';
import {ILoader} from '../../@types/CommonTypes';
import {IRole} from '../../@types/ApiInterfaces/IAuthentication';
import {activeOpacity} from '../../constants/AppConstants';
import Loader from '../common/reuseable/Loader';
import {KeyboardAvoidingView} from 'react-native-keyboard-controller';

interface IProps extends ILoader {
  roles: IRole[];
  userInfo: IUserInfo;
  errors: IUserInfo;
  isResetSuccess: boolean;
  onChange: (key: string, value: string) => void;
  onPressReset: () => void;
  onPressLogin: () => void;
}

interface IUserInfo {
  password: string;
  confirmPassword: string;
}

const ResetPassword = (props: IProps) => {
  return (
    <View style={styles.mainContainer}>
      <Loader loading={props.loading} />
      <KeyboardAvoidingView behavior="height">
        <ScrollView
          style={styles.innerContainer}
          showsVerticalScrollIndicator={false}>
          <ImageBackground
            source={
              props.isResetSuccess
                ? require('../../assets/images/subscription/resetSuccess.png')
                : require('../../assets/images/subscription/password.png')
            }
            resizeMode="stretch"
            style={{
              height: imageAspectHeight(402, 407),
              paddingVertical: normalizeHeight(46),
              alignItems: 'center',
              width: '100%',
            }}>
            {/* <Image
            source={
              props.isResetSuccess
                ? require('../../assets/images/subscription/resetSuccess.png')
                : require('../../assets/images/subscription/password.png')
            }
            style={{
              width: normalizeWidth(332),
              height: imageAspectHeight(332, 298),
            }}
          /> */}
          </ImageBackground>

          <View style={styles.registerContainer}>
            <Image
              source={require('../../assets/images/subscription/learnImage.png')}
              style={{
                alignSelf: 'center',
                width: normalizeWidth(177),
                height: normalizeWidth(106),
                marginTop: normalizeHeight(18),
              }}
              resizeMode="contain"
            />
            {props.isResetSuccess ? (
              <View style={styles.registerInnerContainer}>
                <Image
                  source={require('../../assets/images/subscription/success.webp')}
                  style={{
                    alignSelf: 'center',
                    width: normalizeWidth(180),
                    height: normalizeWidth(180),
                    marginVertical: normalizeHeight(20),
                  }}
                  resizeMode="contain"
                />

                <CustomText
                  fontSize={20}
                  text={'Password Reset Successfully!'}
                  fontType={'semiBold'}
                  style={{
                    width: normalizeWidth(292),
                    color: AppColors.mainHeading,
                    marginTop: normalizeHeight(-3),
                  }}
                />

                <CustomTouchableOpacity
                  style={{
                    marginTop: normalizeHeight(28.1),
                    width: normalizeWidth(292),
                  }}
                  text={'Login to your account now!'}
                  fontSize={16}
                  textColor={AppColors.white}
                  paddingHorizontal={12}
                  paddingVertical={11}
                  backgroundColor={AppColors.primaryColor}
                  fontType={'bold'}
                  onPress={props.onPressLogin}
                />
              </View>
            ) : (
              <View style={styles.registerInnerContainer}>
                <CustomText
                  fontSize={20}
                  text={'Reset Password'}
                  fontType={'semiBold'}
                  color={AppColors.mainHeading}
                />

                <TextInput
                  style={styles.textInputStyling}
                  value={props.userInfo.password}
                  placeholderTextColor={AppColors.placeholder}
                  secureTextEntry={true}
                  placeholder="New Password"
                  onChangeText={text => props.onChange('password', text)}
                />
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
                <TextInput
                  style={styles.textInputStyling}
                  value={props.userInfo.confirmPassword}
                  placeholderTextColor={AppColors.placeholder}
                  secureTextEntry={true}
                  placeholder="Confirm Password "
                  onChangeText={text => props.onChange('confirmPassword', text)}
                />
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

                <CustomTouchableOpacity
                  style={{
                    marginTop: normalizeHeight(28.1),
                    width: normalizeWidth(292),
                    marginBottom: normalizeHeight(10),
                  }}
                  text={'Reset Password'}
                  fontSize={16}
                  textColor={AppColors.white}
                  paddingHorizontal={12}
                  paddingVertical={11}
                  backgroundColor={AppColors.primaryColor}
                  fontType={'bold'}
                  onPress={props.onPressReset}
                />
              </View>
            )}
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
  );
};
export default ResetPassword;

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
  },
  registerInnerContainer: {
    alignItems: 'center',
    marginTop: normalizeHeight(16),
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
    backgroundColor: AppColors.white,
  },
  studentImage: {
    width: normalizeWidth(175),
    height: normalizeWidth(88.1),
    position: 'absolute',
    bottom: normalizeHeight(-25),
  },
});
