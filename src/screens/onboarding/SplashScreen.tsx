import React, {useEffect, useRef} from 'react';
import {Animated, View} from 'react-native';
import {normalizeHeight, normalizeWidth} from '../../utils/CommonFunctions';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import {AppColors} from '../../constants/AppColors';

const SplashScreen = ({navigation}: MainStackScreenProps<'Splash'>) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, scaleAnim]);
  useEffect(() => {
    setTimeout(() => {
      navigation.replace('Walkthrough');
    }, 2000);
  }, []);

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: AppColors.parentbg,
      }}>
      <Animated.Image
        source={require('../../assets/images/subscription/learnImage.png')}
        style={{
          width: normalizeWidth(200),
          height: normalizeHeight(100),
          opacity: fadeAnim,
          transform: [{scale: scaleAnim}],
        }}
        resizeMode="contain"
      />
    </View>
  );
};

export default SplashScreen;
