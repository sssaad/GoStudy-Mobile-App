import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  Image,
  FlatList,
  Dimensions,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Platform,
  Animated,
} from 'react-native';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import {AppColors} from '../../constants/AppColors';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import CustomText from '../../components/common/reuseable/CustomText';
import LinearGradient from 'react-native-linear-gradient';

const {width, height} = Dimensions.get('window');

const OnboardingScreen = ({navigation}: MainStackScreenProps<'Onboarding'>) => {
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Animated value for active dot timer
  const progress = useRef(new Animated.Value(0)).current;

  const onboardingSlides = [
    {
      id: '1',
      image: require('../../assets/images/onboarding/splash1.webp'),
      title: '',
    },
    {
      id: '2',
      image: require('../../assets/images/onboarding/splash2.webp'),
      // title: 'One click to learn \n grow, and exreplo',
    },
    {
      id: '3',
      image: require('../../assets/images/onboarding/splash3.webp'),
      title: 'Live Online Sessions \n & Progress Tracking',
    },
    {
      id: '4',
      image: require('../../assets/images/onboarding/splash4.webp'),
      title: 'Brilliant tutors who \n bring subjects to life.',
    },
  ];

  // Auto slide every 5 seconds + animate progress bar on active dot
  useEffect(() => {
    progress.setValue(0);
    Animated.timing(progress, {
      toValue: 1,
      duration: 5000,
      useNativeDriver: false, // width cannot use native driver
    }).start();

    const interval = setInterval(() => {
      setCurrentIndex(prevIndex => {
        const nextIndex =
          prevIndex + 1 >= onboardingSlides.length ? 0 : prevIndex + 1;
        flatListRef.current?.scrollToIndex({index: nextIndex, animated: true});
        return nextIndex;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleLogin = () => {
    navigation.replace('Walkthrough', {
      navigationstate: 'Login',
      subjectname: '',
    });
  };
  const handleRegister = () => {
    navigation.replace('Categories');
    // navigation.replace('Walkthrough', {
    //   navigationstate: 'BookTeacher',
    // });
    // navigation.replace('BookTeacher');
  };

  const renderItem = ({item}: any) => (
    <View style={styles.slide}>
      <Image source={item.image} style={styles.image} resizeMode="stretch" />
      {item.title ? (
        <View style={styles.titleContainer}>
          <CustomText
            fontSize={32}
            text={item.title}
            fontType={'bold'}
            color={AppColors.white}
            style={styles.title}
          />
        </View>
      ) : null}
    </View>
  );

  const renderDots = () => (
    <View style={styles.dotsContainer}>
      {onboardingSlides.map((_, index) => {
        const isActive = index === currentIndex;

        // Animate width from 0 to full dot width for active dot timer
        const widthAnim = progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0, normalizeWidth(80)],
        });

        return (
          <View
            key={index}
            style={[
              styles.dot,
              {backgroundColor: isActive ? '#fff' : 'rgba(255,255,255,0.4)'},
            ]}>
            {isActive && (
              <Animated.View
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  backgroundColor: '#5D73FF', // timer fill color (blue)
                  width: widthAnim,
                  borderRadius: 5,
                }}
              />
            )}
          </View>
        );
      })}
    </View>
  );

  return (
    <View style={{flex: 1}}>
      {/* <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      /> */}

      <View style={styles.container}>
        {renderDots()}

        <FlatList
          ref={flatListRef}
          data={onboardingSlides}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={e => {
            const index = Math.round(e.nativeEvent.contentOffset.x / width);
            setCurrentIndex(index);
          }}
          scrollEventThrottle={16}
        />

        <View style={styles.footer}>
          <TouchableOpacity onPress={handleLogin} style={styles.button}>
            <LinearGradient
              // colors={['rgba(0, 255, 183, 0.8)', 'rgba(93, 115, 255, 0.6)']}
              colors={['rgba(6, 46, 82, 1)', 'rgba(35, 153, 243, 1)']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={{
                height: normalizeHeight(60),
                width: '100%',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: normalizeFont(10),
                flexDirection: 'row',
              }}>
              <Image
                source={require('../../assets/images/onboarding/buttonIcon.webp')}
                style={{
                  width: normalizeWidth(30),
                  height: normalizeHeight(30),
                  marginRight: normalizeWidth(10),
                }}
                resizeMode="contain"
              />

              <CustomText
                fontSize={18}
                text={"Let's Get Started"}
                fontType={'bold'}
                color={AppColors.white}
                style={styles.title}
              />
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleRegister}
            style={{
              ...styles.button,
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: normalizeHeight(20),
              backgroundColor: 'transparent',
              borderColor: AppColors.borderColor,
              borderWidth: 0.6,
            }}>
            <CustomText
              fontSize={20}
              text={'Find a Tutor'}
              fontType={'bold'}
              color={AppColors.white}
              style={styles.title}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#000',
  },
  slide: {
    width,
    height,
  },
  image: {
    width,
    height,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  footer: {
    position: 'absolute',
    bottom: normalizeHeight(60),
    width: '100%',
    alignItems: 'center',
  },
  button: {
    width: '90%',
    height: normalizeHeight(60),
    borderRadius: normalizeFont(10),
    alignSelf: 'center',
  },
  dotsContainer: {
    position: 'absolute',
    top: Platform.OS === 'android' ? normalizeHeight(60) : normalizeHeight(70),
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    zIndex: 10,
  },
  dot: {
    width: normalizeWidth(80),
    height: normalizeHeight(7),
    borderRadius: 5,
    marginHorizontal: normalizeWidth(5),
  },
  titleContainer: {
    position: 'absolute',
    top: normalizeHeight(100),
    left: normalizeWidth(20),
    right: normalizeWidth(20),
    alignItems: 'center',
  },
  title: {
    alignItems: 'center',
    textAlign: 'center',
    marginTop: normalizeHeight(7),
  },
});
