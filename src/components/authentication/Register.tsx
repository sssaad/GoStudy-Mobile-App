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

interface IProps extends ILoader {
  roles: IRole[];
  userInfo: IUserInfo;
  errors: IUserInfo;
  selectedRole: IRole | null;
  onSelectRole: (role: IRole) => void;
  onChange: (key: string, value: string) => void;
  onPressRegister: () => void;
  onpressGoogle: () => void;
  onPressLogin: () => void;
}

interface IUserInfo {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
}

const Register = (props: IProps) => {
  return (
    <View style={styles.mainContainer}>
      <Loader loading={props.loading} />
      <ScrollView
        style={styles.innerContainer}
        showsVerticalScrollIndicator={false}>
        <ImageBackground
          source={require('../../assets/images/subscription/bg_Image.png')}
          resizeMode="stretch"
          style={{
            height: imageAspectHeight(402, 407),
            paddingTop: normalizeHeight(46),
            alignItems: 'center',
            width: '100%',
          }}>
          <Image
            source={
              props.selectedRole?.rolename.includes('student')
                ? require('../../assets/images/subscription/Banner.webp')
                : props.selectedRole?.rolename.includes('teacher')
                ? require('../../assets/images/subscription/teacherImg.webp')
                : require('../../assets/images/subscription/parent.webp')
            }
            style={{
              width: normalizeWidth(
                props.selectedRole?.rolename.includes('student') ? 354.53 : 332,
              ),
              height: imageAspectHeight(
                props.selectedRole?.rolename.includes('student') ? 354.53 : 332,
                298,
              ),
            }}
          />

          <FlatList
            data={props.roles}
            horizontal
            contentContainerStyle={{
              minWidth: normalizeWidth(330),
              justifyContent: 'space-around',
              marginTop: normalizeHeight(10),
            }}
            renderItem={({item}) => {
              return (
                <TouchableOpacity
                  activeOpacity={activeOpacity}
                  onPress={() => {
                    props.onSelectRole(item);
                  }}>
                  <CustomText
                    fontSize={20}
                    text={item.rolename}
                    fontType={
                      props.selectedRole &&
                      props.selectedRole.roleid === item.roleid
                        ? 'bold'
                        : 'regular'
                    }
                    color={
                      props.selectedRole &&
                      props.selectedRole.roleid === item.roleid
                        ? AppColors.lightBlueText
                        : AppColors.white
                    }
                  />
                  {props.selectedRole &&
                    props.selectedRole.roleid === item.roleid && (
                      <Text
                        style={{
                          height: 1,
                          backgroundColor: AppColors.lightBlueText,
                          marginTop: normalizeHeight(2),
                        }}></Text>
                    )}
                </TouchableOpacity>
              );
            }}
          />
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
          <View style={styles.registerInnerContainer}>
            <CustomText
              fontSize={20}
              text={'Register Your Account '}
              fontType={'semiBold'}
              color={AppColors.lightBlueText}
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

            <TextInput
              style={styles.textInputStyling}
              value={props.userInfo.email}
              placeholderTextColor={AppColors.placeholder}
              maxLength={255}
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
            <TextInput
              style={styles.textInputStyling}
              value={props.userInfo.password}
              maxLength={27}
              placeholderTextColor={AppColors.placeholder}
              secureTextEntry={true}
              placeholder="Password"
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
              maxLength={27}
              value={props.userInfo.confirmPassword}
              placeholderTextColor={AppColors.placeholder}
              secureTextEntry={true}
              placeholder="Confirm Password"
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
            <TextInput
              style={styles.textInputStyling}
              keyboardType="phone-pad"
              maxLength={11}
              value={props.userInfo.phoneNumber}
              placeholderTextColor={AppColors.placeholder}
              placeholder="Phone Number"
              onChangeText={text => props.onChange('phoneNumber', text)}
            />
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
            <CustomTouchableOpacity
              style={{marginTop: normalizeHeight(28.1), borderRadius: 30}}
              text={'Register'}
              fontSize={16}
              textColor={AppColors.white}
              paddingHorizontal={120}
              paddingVertical={11}
              backgroundColor={AppColors.lightBlueText}
              fontType={'bold'}
              onPress={props.onPressRegister}
            />
            {/* <Text style={styles.loginText}>
              Already have an account?{' '}
              <Text
                style={[styles.loginText, {color: AppColors.primaryColor}]}
                onPress={props.onPressLogin}>
                Login Now!{' '}
              </Text>
            </Text> */}
            <View
              style={{
                marginTop: normalizeHeight(16),
                marginBottom: normalizeHeight(10),
              }}>
              <RenderLoginMethod onpressGoogle={props.onpressGoogle} />
            </View>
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
    </View>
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
    width: normalizeWidth(292),
    paddingLeft: normalizeWidth(13),
    paddingVertical: normalizeHeight(12),
    borderColor: AppColors.borderColor,
    borderWidth: 1,
    borderRadius: 30,
    fontSize: normalizeFont(14),
    color: AppColors.white,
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
    backgroundColor: AppColors.parentbg,
  },
  studentImage: {
    width: normalizeWidth(175),
    height: normalizeWidth(88.1),
    position: 'absolute',
    bottom: normalizeHeight(-25),
  },
});
