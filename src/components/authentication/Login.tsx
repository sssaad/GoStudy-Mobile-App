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
import {activeOpacity} from '../../constants/AppConstants';
import Loader from '../common/reuseable/Loader';
import {ProfilePopUp} from '../common/popups/ProfilePopUp';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
import FastImage from 'react-native-fast-image';
import React from 'react';
import {KeyboardAvoidingView} from 'react-native-keyboard-controller';
import { SafeAreaView } from 'react-native-safe-area-context';

interface IProps extends ILoader {
  roles: IRole[];
  userInfo: IUserInfo;
  isShowPopUp: boolean;
  isSHow: boolean;
  isShowPassword: boolean;
  errors: IUserInfo;
  selectedRole: IRole | null;
  onSelectRole: (role: IRole) => void;
  onChange: (key: string, value: string) => void;
  onPressLogin: () => void;
  onpressGoogle: () => void;
  onPressForget: () => void;
  onPressRegister: () => void;
  onHidePopUp: () => void;
  onPressGotoProfile: () => void;
  onPressSelectRole: () => void;
  onPressTogglePassword: () => void;
}

interface IUserInfo {
  email: string;
  password: string;
}

const Login = (props: IProps) => {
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
          <ImageBackground
            source={
              props.selectedRole?.rolename.includes('student')
                ? require('../../assets/images/subscription/studentbg.png')
                : props.selectedRole?.rolename.includes('teacher')
                ? require('../../assets/images/subscription/teacherbg.png')
                : require('../../assets/images/subscription/parentbg.png')
            }
            resizeMode="stretch"
            style={{
              height: imageAspectHeight(402, 407),
              paddingTop: normalizeHeight(46),
              alignItems: 'center',
              width: '100%',
              justifyContent: 'flex-end',
              paddingBottom: normalizeHeight(5),
            }}>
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
          </ImageBackground>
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
              {/* <CustomText
              fontSize={14}
              text={
                props.selectedRole?.rolename
                  ? capitalizeWords(props.selectedRole?.rolename)
                  : ''
              }
              fontType={'semiBold'}
              color={AppColors.black}
            /> */}
            <View style={{ flex: 1 }}>
  <CustomText
    fontSize={normalizeFont(17)}
    fontType="bold"
    color={AppColors.black}
    text={
      `${
        props.selectedRole?.rolename
          ? capitalizeWords(props.selectedRole?.rolename)
          : ''
      }`
    }
    style={{ textAlign: 'left' }}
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
                    backgroundColor: AppColors.white,
                    paddingHorizontal: 10,
                    borderRadius: normalizeFont(10),
                    marginTop: normalizeHeight(240),
                    position: 'absolute',
                    right: 0,
                    zIndex: 99999,
                    borderColor: AppColors.borderColor,
                    borderWidth: 0.6,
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
                          // setDropdownVisible(false);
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
                              : AppColors.black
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
              style={{marginBottom: normalizeHeight(15)}}
                fontSize={20}
                text={'Login Your Account '}
                fontType={'semiBold'}
                color={AppColors.black}
              />

              <TextInput
                style={styles.textInputStyling}
                value={props.userInfo.email}
                placeholderTextColor={AppColors.placeholder}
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
              <View>
                <TextInput
                  style={styles.textInputStyling}
                  value={props.userInfo.password}
                  placeholderTextColor={AppColors.placeholder}
                  secureTextEntry={props.isShowPassword}
                  placeholder="Password"
                  onChangeText={text => props.onChange('password', text)}
                />
                <TouchableOpacity
                  activeOpacity={1}
                  onPress={props.onPressTogglePassword}
                  style={{
                    position: 'absolute',
                    right: normalizeWidth(10),
                    bottom: normalizeHeight(15),
                    // top: normalizeHeight(0),
                    // paddingVertical: normalizeHeight(10),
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
                text={props.errors.password}
                fontType={'light'}
                style={{
                  width: normalizeWidth(292),
                  color: AppColors.danger,
                  marginTop: normalizeHeight(-3),
                }}
              />

              <CustomTouchableOpacity
                style={{marginTop: normalizeHeight(28.1), borderRadius: 40}}
                text={'Login'}
                fontSize={16}
                textColor={AppColors.white}
                paddingHorizontal={150}
                paddingVertical={10}
                backgroundColor={AppColors.lightBlueText}
                fontType={'bold'}
                onPress={props.onPressLogin}
              />
              {/* <Text style={styles.loginText}>
              Trouble logging in?{' '}
              <Text
                style={[styles.loginText, {color: AppColors.primaryColor}]}
                onPress={props.onPressForget}>
                Forgot Password!{' '}
              </Text>
            </Text> */}
              <Text style={styles.loginText}>
                <Text
                  style={[styles.loginText, {color: AppColors.lightBlueText}]}
                  onPress={props.onPressForget}>
                  Forgot Password!{' '}
                </Text>
                <Text style={{color: '#000'}}>or</Text>

                <Text
                  style={[styles.loginText, {color: AppColors.lightBlueText}]}
                  onPress={props.onPressRegister}>
                  {' '}
                  Register Now
                </Text>
              </Text>

              <View style={{marginTop: normalizeHeight(16)}}>
                <RenderLoginMethod onpressGoogle={props.onpressGoogle} />
              </View>
            </View>
          </View>
          {/* Copyright */}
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
export default Login;

const styles = StyleSheet.create({
  loginText: {
    marginTop: normalizeHeight(10),
    fontFamily: Fonts.medium,
    fontSize: normalizeFont(14),
    color: AppColors.black,
  },
  textInputStyling: {
    width: normalizeWidth(340),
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
  registerInnerContainer: {
    alignItems: 'center',
    marginTop: normalizeHeight(16),
    
  },
  registerContainer: {
    // marginTop: normalizeHeight(35),
    marginBottom: 10,
    paddingHorizontal: normalizeWidth(36),
    width: '100%',
  },
  mainContainer: {
    flex: 1,
    backgroundColor: AppColors.parentbg,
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
});
