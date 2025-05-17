import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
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
import {Colors} from 'react-native/Libraries/NewAppScreen';
import {AppColors} from '../../constants/AppColors';

import {memo} from 'react';
import RenderLoginMethod from '../resuableComponents/RenderLoginMethod';

const LoginCard = memo(() => {
  return <RenderLoginMethod />;
});

const Authentication = () => {
  return (
    <View style={styles.mainContainer}>
      <ScrollView
        style={styles.innerContainer}
        showsVerticalScrollIndicator={false}>
        <ImageBackground
          source={require('../../assets/images/subscription/bgImage.webp')}
          resizeMode="stretch"
          style={{
            height: imageAspectHeight(402, 407),
            paddingVertical: normalizeHeight(46),
            alignItems: 'center',
            width: '100%',
          }}>
          <Image
            source={require('../../assets/images/subscription/Banner.webp')}
            style={{
              width: normalizeWidth(332),
              height: imageAspectHeight(302, 298),
            }}
          />
          <Image
            source={require('../../assets/images/subscription/studentFocused.webp')}
            style={styles.studentImage}
          />
        </ImageBackground>

        <View style={styles.registerContainer}>
          <Image
            source={require('../../assets/images/subscription/learnImage.webp')}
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
            />

            <TextInput
              style={[
                styles.textInputStyling,
                {marginTop: normalizeHeight(21.6)},
              ]}
              placeholderTextColor={'grey'}
              placeholder="Your Name"
            />

            <TextInput
              style={styles.textInputStyling}
              placeholderTextColor={'grey'}
              placeholder="Your Email"
            />
            <TextInput
              style={styles.textInputStyling}
              placeholderTextColor={'grey'}
              placeholder="Password"
            />
            <TextInput
              style={styles.textInputStyling}
              placeholderTextColor={'grey'}
              placeholder="Confirm Password"
            />
            <TextInput
              style={styles.textInputStyling}
              placeholderTextColor={'grey'}
              placeholder="Phone Number"
            />
            <CustomTouchableOpacity
              style={{marginTop: normalizeHeight(28.1)}}
              text={'Register'}
              fontSize={16}
              textColor={AppColors.white}
              paddingHorizontal={120}
              paddingVertical={11}
              backgroundColor={AppColors.primaryColor}
              fontType={'bold'}
            />
            <Text style={styles.loginText}>
              Already have an account?{' '}
              <Text style={[styles.loginText, {color: AppColors.primaryColor}]}>
                Login Now!{' '}
              </Text>
            </Text>
            <View style={{marginTop: normalizeHeight(16)}}>
              <LoginCard />
            </View>
          </View>
        </View>
        {/* Copyright */}
        <CustomText
          fontSize={14}
          text={'© 2024 Learn Your Language. All Rights Reserved'}
          fontType={'regular'}
          color="grey"
          style={{
            textAlign: 'center',
            marginBottom: normalizeHeight(10),
          }}
        />
      </ScrollView>
    </View>
  );
};
export default Authentication;

const styles = StyleSheet.create({
  loginText: {
    marginTop: normalizeHeight(10),
    fontFamily: Fonts.medium,
    fontSize: normalizeFont(16),
    color: 'black',
  },
  textInputStyling: {
    width: normalizeWidth(292),
    paddingRight: normalizeWidth(12),
    paddingVertical: normalizeHeight(12),
    borderColor: 'lightgrey',
    borderWidth: 1,
    borderRadius: 5,
    fontSize: normalizeFont(14),
    color: 'black',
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
    backgroundColor: 'red',
    flex: 1,
  },
  innerContainer: {
    backgroundColor: 'white',
  },
  studentImage: {
    width: normalizeWidth(175),
    height: normalizeWidth(88.1),
    position: 'absolute',
    bottom: normalizeHeight(-25),
  },
});
