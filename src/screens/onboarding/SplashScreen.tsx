// import React, {useEffect, useRef} from 'react';
// import {Animated, ImageBackground, View} from 'react-native';
// import {
//   mmkv,
//   normalizeHeight,
//   normalizeWidth,
// } from '../../utils/CommonFunctions';
// import {MainStackScreenProps} from '../../@types/NavigationTypes';
// import {AppColors} from '../../constants/AppColors';
// import FastImage from 'react-native-fast-image';

// const SplashScreen = ({navigation}: MainStackScreenProps<'Splash'>) => {
//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const scaleAnim = useRef(new Animated.Value(0.8)).current;

//   useEffect(() => {
//     Animated.parallel([
//       Animated.timing(fadeAnim, {
//         toValue: 1,
//         duration: 1500,
//         useNativeDriver: true,
//       }),
//       Animated.spring(scaleAnim, {
//         toValue: 1,
//         friction: 4,
//         useNativeDriver: true,
//       }),
//     ]).start();
//   }, [fadeAnim, scaleAnim]);
//   useEffect(() => {
//     setTimeout(() => {
//       // navigation.replace('Walkthrough');
//       const mmkvresult = mmkv.getString('creds');
//       let parseResult;
//       if (mmkvresult) {
//         parseResult = JSON.parse(mmkvresult);
//         navigation.replace('Walkthrough', {
//           navigationstate: 'Login',
//           subjectname: '',
//         });
//       } else {
//         navigation.replace('Onboarding');
//       }
//     }, 2000);
//   }, []);

//   return (
//     <View
//       style={{
//         flex: 1,
//         alignItems: 'center',
//         justifyContent: 'center',
//         backgroundColor: AppColors.white,
//       }}
//       // source={require('../../assets/images/onboarding/splashscreenbg.webp')}
//       // resizeMode="cover"
//     >
//       {/* <FastImage
//         source={require('../../assets/images/gifs/splash.gif')}
//         style={{
//           height: '100%',
//           width: '100%',
//         }}
//         resizeMode="contain"
//       /> */}
//       <Animated.Image
//         source={require('../../assets/images/subscription/learnImage.png')}
//         style={{
//           width: normalizeWidth(200),
//           height: normalizeHeight(100),
//           opacity: fadeAnim,
//           transform: [{scale: scaleAnim}],
//         }}
//         resizeMode="contain"
//       />
//     </View>
//   );
// };

// export default SplashScreen;



import React, { useEffect, useRef } from 'react';
import { Animated, ImageBackground, StyleSheet, Easing, View } from 'react-native';
import { mmkv, normalizeHeight, normalizeWidth } from '../../utils/CommonFunctions';
import { MainStackScreenProps } from '../../@types/NavigationTypes';

const SplashScreen = ({ navigation }: MainStackScreenProps<'Splash'>) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.6)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 1200,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1.1,
          friction: 4,
          tension: 50,
          useNativeDriver: true,
        }),
      ]),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 900,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 900,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start();

    const timeout = setTimeout(() => {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0.3,
          duration: 700,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 0.95,
          duration: 700,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]).start(() => {
        const mmkvresult = mmkv.getString('creds');
        if (mmkvresult) {
          navigation.replace('Walkthrough', {
            navigationstate: 'Login',
            subjectname: '',
          });
        } else {
          navigation.replace('Onboarding');
        }
      });
    }, 1500);

    return () => clearTimeout(timeout);
  }, [fadeAnim, scaleAnim, pulseAnim, navigation]);

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../assets/images/subscription/splashBackGroundImage.png')}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover" // keeps ratio
      >
        {/* Semi-transparent fallback overlay to hide any edges */}
        <View style={styles.overlay} />

        <Animated.Image
          source={require('../../assets/images/subscription/learnImage.png')}
          style={[
            styles.logo,
            {
              opacity: fadeAnim,
              transform: [{ scale: Animated.multiply(scaleAnim, pulseAnim) }],
            },
          ]}
          resizeMode="contain"
        />
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000', // fallback color to fill any gap
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)', // soft overlay hides gaps
  },
  logo: {
    width: normalizeWidth(300),
    height: normalizeHeight(200),
    alignSelf: 'center',
    marginTop: 'auto',
    marginBottom: 'auto',
  },
});

export default SplashScreen;




