import React from 'react';
import {View, TouchableOpacity, StyleSheet, Image} from 'react-native';
import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../utils/CommonFunctions';
import {Fonts} from '../constants/AppFonts';
import CustomText from '../components/common/reuseable/CustomText';
import {AppColors} from '../constants/AppColors';
import Feather from 'react-native-vector-icons/Feather';
import LinearGradient from 'react-native-linear-gradient';

function BottomTabBar({state, descriptors, navigation}: BottomTabBarProps) {
  return (
    <View style={styles.mainTabPanel}>
      <LinearGradient
        // colors={['#062E52', '#062E52', '#2399F3', '#2399F3']}
        colors={['#2399F3', '#062E52']}
        locations={[0, 0.6, 0.5, 1]}
        start={{x: 0, y: 0}} // left
        end={{x: 1, y: 0}}
        style={styles.panelBg}>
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

          const label = ['Home', 'Schedule', 'Assignments', 'My Profile'][
            index
          ];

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
              style={{
                borderRadius: 10,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              {isFocused ? (
                <View style={{alignItems: 'center', marginBottom: 13}}>
                  <View
                    style={{
                      alignItems: 'center',
                      backgroundColor: AppColors.lightBlueText,
                      width: normalizeWidth(72),
                      height: normalizeWidth(72),
                      justifyContent: 'center',
                      borderRadius: normalizeWidth(72),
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
                    style={{marginTop: normalizeHeight(14)}}
                    text={label}
                    fontType="bold"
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
    // paddingBottom: normalizeHeight(3),
    width: '100%',
  },
  panelBg: {
    width: '100%',
    height: normalizeHeight(85),
    paddingVertical: normalizeHeight(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: normalizeWidth(32),
    backgroundColor: '#2A9FFF',
  },
  tabTextActive: {
    fontSize: normalizeFont(12),
    includeFontPadding: false,
    color: '#fff',
    marginLeft: normalizeWidth(6),
    fontFamily: Fonts.medium,
  },
  tabMainView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: normalizeWidth(12),
    borderRadius: 100,
    height: normalizeWidth(37.59),
  },
});
