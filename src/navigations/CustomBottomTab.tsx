import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Image,
  Platform,
} from 'react-native';
import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../utils/CommonFunctions';
import {Fonts} from '../constants/AppFonts';
import CustomText from '../components/common/reuseable/CustomText';
import {AppColors} from '../constants/AppColors';
import LinearGradient from 'react-native-linear-gradient';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

function BottomTabBar({state, descriptors, navigation}: BottomTabBarProps) {
  const {bottom} = useSafeAreaInsets();

  return (
    <View style={styles.mainTabPanel}>
      <LinearGradient
        colors={['#2399F3', '#062E52']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
        style={styles.panelBg}>
        <View
          style={{
            width: '100%',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: normalizeWidth(32),
            paddingBottom:  normalizeHeight(15),
            height: normalizeHeight(90),
            // backgroundColor:"pink",
            paddingTop:normalizeHeight(0)

            
          }}>
          {state.routes.map((route, index) => {
            const {options} = descriptors[route.key];
            const isFocused = state.index === index;

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            const onLongPress = () => {
              navigation.emit({
                type: 'tabLongPress',
                target: route.key,
              });
            };

            const label = ['Home', 'Schedule', 'Assignments', 'My Profile'][index];

            const icon = [
              require('../assets/images/bottomTab/DashBoard.png'),
              require('../assets/images/bottomTab/Scheadule.png'),
              require('../assets/images/bottomTab/Courses.png'),
              require('../assets/images/bottomTab/profile-icon.png'),
            ];

            return (
              <TouchableOpacity
                key={index}
                accessibilityRole="button"
                accessibilityState={isFocused ? {selected: true} : {}}
                accessibilityLabel={options.tabBarAccessibilityLabel}
                onPress={onPress}
                onLongPress={onLongPress}
                activeOpacity={0.8}
                style={{alignItems: 'center'}}>
                {isFocused ? (
                  <View style={{alignItems: 'center'}}>
                    <View
                      style={{
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: AppColors.lightBlueText, // active icon bg
                        width: normalizeWidth(72),
                        height: normalizeWidth(72),
                        borderRadius: normalizeWidth(72),
                        // position: 'absolute',
                        top: normalizeHeight(-35), // 👈 lifts above gradient
                        zIndex: 10,
                      
                      }}>
                      <Image
                        source={icon[index]}
                        resizeMode="contain"
                        style={{
                          width: normalizeWidth(30),
                          height: normalizeWidth(30),
                        }}
                      />
                       
                    </View>
                    <CustomText
                      fontSize={13}
                      style={{marginTop: normalizeHeight(-30)}}
                      text={label}
                      fontType="regular"
                      color={'white'}
                      
                    />
                  </View>
                ) : (
                  <View style={{alignItems: 'center'}}>
                    <Image
                      source={icon[index]}
                      resizeMode="contain"
                      style={{
                        width: normalizeWidth(24),
                        height: normalizeWidth(24),
                      }}
                    />
                    <CustomText
                      fontSize={13}
                      style={{marginTop: normalizeHeight(14)}}
                      text={label}
                      fontType="regular"
                      color={'white'}
                    />
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </LinearGradient>
    </View>
  );
}

export default BottomTabBar;

const styles = StyleSheet.create({
  mainTabPanel: {
    position: 'absolute',
    bottom: 0,
    alignSelf: 'center',
    width: '100%',
    height: normalizeHeight(120),
    backgroundColor: 'transparent',
    overflow: 'visible', // ✅ allow floating icons to show
  },
  panelBg: {
    width: '100%',
    // height: normalizeHeight(85),
    position: 'absolute',
    bottom: 0,
    overflow: 'visible', // ✅ critical for iOS to show pop-up icon
  },
});
