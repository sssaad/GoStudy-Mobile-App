import React, {useEffect, useState} from 'react';
import {
  Modal,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {AppColors} from '../../../constants/AppColors';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../../utils/CommonFunctions';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import CustomText from '../reuseable/CustomText';
import {activeOpacity} from '../../../constants/AppConstants';
interface Iprops {
  isShowAvailability: boolean;
  weekDays: {key: string; label: string}[];

  selectedSlots: string[];
  selecteddays: string[];
  onHidetimeAvailability: () => void;

  onSelectSlot: (item: string) => void;
  onSelectDay: (item: {key: string; label: string}) => void;
  onapply: () => void;
  onClearAll: () => void;
  filters: {
    searchText: string;
    priceSort: 'highest' | 'lowest' | null;
    tutorType: 'super' | 'professional' | null;
    days: String[]; // ['monday', 'tuesday', ...]
    timeSlots: String[]; // ['morning', 'daytime', 'evening']
  };
  //   onPressclearSuporTutor: () => void;
}
const TimeAvailability = (props: Iprops) => {
  return (
    <>
      {/* Dropdown Display Box */}

      {/* Modal Popup */}
      <Modal
        visible={props.isShowAvailability}
        transparent
        animationType="fade"
        onRequestClose={props.onHidetimeAvailability}>
        <TouchableOpacity
          style={styles.overlay}
          onPress={props.onHidetimeAvailability}
          activeOpacity={1}>
          <TouchableOpacity
            activeOpacity={1}
            style={{
              width: '100%',
              alignSelf: 'center',
            }}>
            <View
              style={{
                width: '100%',
                alignSelf: 'center',
                minHeight: normalizeHeight(300),
                backgroundColor: AppColors.white,
                borderRadius: normalizeFont(7),
                paddingHorizontal: normalizeWidth(15),
                paddingVertical: normalizeHeight(30),
              }}>
              <CustomText
                fontSize={18}
                fontType="bold"
                text={'Availability'}
                // numberOfLines={1}

                color={AppColors.mainHeading}
              />

              <CustomText
                fontSize={16}
                fontType="medium"
                text={'Days'}
                // numberOfLines={1}

                color={AppColors.mainHeading}
              />

              <View
                style={{
                  width: '100%',
                  flexDirection: 'row',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  marginTop: normalizeHeight(5),
                }}>
                {props.weekDays.map(item => {
                  return (
                    <TouchableOpacity
                      activeOpacity={activeOpacity}
                      onPress={() => {
                        props.onSelectDay(item);
                      }}
                      style={{
                        paddingHorizontal: normalizeWidth(15),
                        paddingVertical: normalizeHeight(8),
                        borderWidth: 0.8,
                        borderColor: AppColors.borderColor,
                        borderRadius: normalizeFont(5),
                        marginTop: normalizeHeight(10),
                        marginRight: normalizeHeight(15),
                        backgroundColor: props.selecteddays.includes(item.key)
                          ? AppColors.lightBlueText
                          : 'white',
                      }}>
                      <CustomText
                        fontSize={13}
                        fontType="regular"
                        text={item.label}
                        // numberOfLines={1}

                        color={
                          props.selecteddays.includes(item.key)
                            ? AppColors.white
                            : AppColors.black
                        }
                      />
                    </TouchableOpacity>
                  );
                })}
              </View>

              <CustomText
                fontSize={16}
                fontType="medium"
                text={'Time slots'}
                // numberOfLines={1}

                color={AppColors.mainHeading}
                style={{
                  marginTop: normalizeHeight(30),
                }}
              />
              <View
                style={{
                  width: '100%',
                  marginTop: normalizeHeight(10),
                }}>
                <CustomText
                  fontSize={14}
                  fontType="medium"
                  text={'Daytime'}
                  // numberOfLines={1}

                  color={AppColors.mainHeading}
                />
                {/* main view day time  */}
                <View
                  style={{
                    width: '100%',
                    alignItems: 'center',
                    flexDirection: 'row',
                    marginTop: normalizeHeight(10),
                  }}>
                  <TouchableOpacity
                    activeOpacity={activeOpacity}
                    onPress={() => {
                      props.onSelectSlot('9-12');
                    }}
                    style={{
                      paddingHorizontal: normalizeWidth(30),
                      paddingVertical: normalizeHeight(7),
                      borderWidth: 0.8,
                      borderColor: AppColors.borderColor,
                      borderRadius: normalizeFont(7),
                      marginRight: normalizeHeight(20),
                      backgroundColor: props.selectedSlots.includes('9-12')
                        ? AppColors.lightBlueText
                        : 'white',
                    }}>
                    <Icon
                      name="weather-sunny"
                      size={normalizeFont(25)}
                      color={
                        props.selectedSlots.includes('15-18')
                          ? AppColors.white
                          : AppColors.black
                      }
                    />
                    <CustomText
                      fontSize={16}
                      fontType="medium"
                      text={'9-12'}
                      // numberOfLines={1}

                      color={
                        props.selectedSlots.includes('9-12')
                          ? AppColors.white
                          : AppColors.black
                      }
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    activeOpacity={activeOpacity}
                    onPress={() => {
                      props.onSelectSlot('12-15');
                    }}
                    style={{
                      paddingHorizontal: normalizeWidth(30),
                      paddingVertical: normalizeHeight(7),
                      borderWidth: 0.8,
                      borderColor: AppColors.borderColor,
                      borderRadius: normalizeFont(7),
                      marginRight: normalizeHeight(20),
                      backgroundColor: props.selectedSlots.includes('12-15')
                        ? AppColors.lightBlueText
                        : 'white',
                    }}>
                    <Icon
                      name="weather-sunny"
                      size={normalizeFont(25)}
                      color={
                        props.selectedSlots.includes('15-18')
                          ? AppColors.white
                          : AppColors.black
                      }
                    />
                    <CustomText
                      fontSize={16}
                      fontType="medium"
                      text={'12-15'}
                      // numberOfLines={1}

                      color={
                        props.selectedSlots.includes('12-15')
                          ? AppColors.white
                          : AppColors.black
                      }
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    activeOpacity={activeOpacity}
                    onPress={() => {
                      props.onSelectSlot('15-18');
                    }}
                    style={{
                      paddingHorizontal: normalizeWidth(30),
                      paddingVertical: normalizeHeight(7),
                      borderWidth: 0.8,
                      borderColor: AppColors.borderColor,
                      borderRadius: normalizeFont(7),
                      backgroundColor: props.selectedSlots.includes('15-18')
                        ? AppColors.lightBlueText
                        : 'white',
                    }}>
                    <Icon
                      name="weather-sunny"
                      size={normalizeFont(25)}
                      color={
                        props.selectedSlots.includes('15-18')
                          ? AppColors.white
                          : AppColors.black
                      }
                    />
                    <CustomText
                      fontSize={16}
                      fontType="medium"
                      text={'15-18'}
                      // numberOfLines={1}

                      color={
                        props.selectedSlots.includes('15-18')
                          ? AppColors.white
                          : AppColors.black
                      }
                    />
                  </TouchableOpacity>
                </View>
                {/* evening main view  */}
                <CustomText
                  fontSize={14}
                  fontType="medium"
                  text={'EveningNight'}
                  // numberOfLines={1}

                  color={AppColors.mainHeading}
                  style={{
                    marginTop: normalizeHeight(20),
                  }}
                />
                <View
                  style={{
                    width: '100%',
                    alignItems: 'center',
                    flexDirection: 'row',
                    marginTop: normalizeHeight(10),
                  }}>
                  <TouchableOpacity
                    activeOpacity={activeOpacity}
                    onPress={() => {
                      props.onSelectSlot('18-21');
                    }}
                    style={{
                      paddingHorizontal: normalizeWidth(30),
                      paddingVertical: normalizeHeight(7),
                      borderWidth: 0.8,
                      borderColor: AppColors.borderColor,
                      borderRadius: normalizeFont(7),
                      marginRight: normalizeHeight(20),
                      backgroundColor: props.selectedSlots.includes('18-21')
                        ? AppColors.lightBlueText
                        : 'white',
                    }}>
                    <Icon
                      name="weather-night"
                      size={normalizeFont(25)}
                      color={
                        props.selectedSlots.includes('18-21')
                          ? AppColors.white
                          : AppColors.black
                      }
                    />
                    <CustomText
                      fontSize={16}
                      fontType="medium"
                      text={'18-21'}
                      // numberOfLines={1}

                      color={
                        props.selectedSlots.includes('18-21')
                          ? AppColors.white
                          : AppColors.black
                      }
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    activeOpacity={activeOpacity}
                    onPress={() => {
                      props.onSelectSlot('21-24');
                    }}
                    style={{
                      paddingHorizontal: normalizeWidth(30),
                      paddingVertical: normalizeHeight(7),
                      borderWidth: 0.8,
                      borderColor: AppColors.borderColor,
                      borderRadius: normalizeFont(7),
                      marginRight: normalizeHeight(20),
                      backgroundColor: props.selectedSlots.includes('21-24')
                        ? AppColors.lightBlueText
                        : 'white',
                    }}>
                    <Icon
                      name="weather-night"
                      size={normalizeFont(25)}
                      color={
                        props.selectedSlots.includes('21-24')
                          ? AppColors.white
                          : AppColors.black
                      }
                    />
                    <CustomText
                      fontSize={16}
                      fontType="medium"
                      text={'21-24'}
                      // numberOfLines={1}

                      color={
                        props.selectedSlots.includes('21-24')
                          ? AppColors.white
                          : AppColors.black
                      }
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    activeOpacity={activeOpacity}
                    onPress={() => {
                      props.onSelectSlot('0-3');
                    }}
                    style={{
                      paddingHorizontal: normalizeWidth(30),
                      paddingVertical: normalizeHeight(7),
                      borderWidth: 0.8,
                      borderColor: AppColors.borderColor,
                      borderRadius: normalizeFont(7),
                      backgroundColor: props.selectedSlots.includes('0-3')
                        ? AppColors.lightBlueText
                        : 'white',
                    }}>
                    <Icon
                      name="weather-night"
                      size={normalizeFont(25)}
                      color={
                        props.selectedSlots.includes('0-3')
                          ? AppColors.white
                          : AppColors.black
                      }
                    />
                    <CustomText
                      fontSize={16}
                      fontType="medium"
                      text={'0-3'}
                      // numberOfLines={1}

                      color={
                        props.selectedSlots.includes('0-3')
                          ? AppColors.white
                          : AppColors.black
                      }
                    />
                  </TouchableOpacity>
                </View>
                {/* morning main view  */}
                <CustomText
                  fontSize={14}
                  fontType="medium"
                  text={'Morning'}
                  // numberOfLines={1}

                  color={AppColors.mainHeading}
                  style={{
                    marginTop: normalizeHeight(20),
                  }}
                />

                <View
                  style={{
                    width: '100%',
                    alignItems: 'center',
                    flexDirection: 'row',
                    marginTop: normalizeHeight(10),
                  }}>
                  <TouchableOpacity
                    activeOpacity={activeOpacity}
                    onPress={() => {
                      props.onSelectSlot('3-6');
                    }}
                    style={{
                      paddingHorizontal: normalizeWidth(30),
                      paddingVertical: normalizeHeight(7),
                      borderWidth: 0.8,
                      borderColor: AppColors.borderColor,
                      borderRadius: normalizeFont(7),
                      marginRight: normalizeHeight(20),
                      backgroundColor: props.selectedSlots.includes('3-6')
                        ? AppColors.lightBlueText
                        : 'white',
                    }}>
                    <Icon
                      name="weather-sunset-up"
                      size={normalizeFont(25)}
                      color={
                        props.selectedSlots.includes('3-6')
                          ? AppColors.white
                          : AppColors.black
                      }
                    />
                    <CustomText
                      fontSize={16}
                      fontType="medium"
                      text={'3-6'}
                      // numberOfLines={1}

                      color={
                        props.selectedSlots.includes('3-6')
                          ? AppColors.white
                          : AppColors.black
                      }
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    activeOpacity={activeOpacity}
                    onPress={() => {
                      props.onSelectSlot('6-9');
                    }}
                    style={{
                      paddingHorizontal: normalizeWidth(30),
                      paddingVertical: normalizeHeight(7),
                      borderWidth: 0.8,
                      borderColor: AppColors.borderColor,
                      borderRadius: normalizeFont(7),
                      marginRight: normalizeHeight(20),
                      backgroundColor: props.selectedSlots.includes('6-9')
                        ? AppColors.lightBlueText
                        : 'white',
                    }}>
                    <Icon
                      name="weather-sunset-up"
                      size={normalizeFont(25)}
                      color={
                        props.selectedSlots.includes('6-9')
                          ? AppColors.white
                          : AppColors.black
                      }
                    />
                    <CustomText
                      fontSize={16}
                      fontType="medium"
                      text={'6-9'}
                      // numberOfLines={1}

                      color={
                        props.selectedSlots.includes('6-9')
                          ? AppColors.white
                          : AppColors.black
                      }
                    />
                  </TouchableOpacity>
                </View>
              </View>

              <View
                style={{
                  width: '100%',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: normalizeHeight(30),
                  //   paddingHorizontal: normalizeWidth(15),
                }}>
                <TouchableOpacity
                  activeOpacity={activeOpacity}
                  onPress={props.onClearAll}
                  style={{
                    width: normalizeWidth(100),
                    height: normalizeHeight(50),
                    backgroundColor: AppColors.borderColor,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: normalizeFont(4),
                  }}>
                  <CustomText
                    fontSize={14}
                    fontType="medium"
                    text={'Clear All'}
                    // numberOfLines={1}

                    color={AppColors.mainHeading}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={activeOpacity}
                  onPress={props.onapply}
                  style={{
                    width: normalizeWidth(100),
                    height: normalizeHeight(50),
                    backgroundColor: AppColors.lightBlueText,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: normalizeFont(4),
                  }}>
                  <CustomText
                    fontSize={14}
                    fontType="medium"
                    text={'Apply'}
                    // numberOfLines={1}

                    color={AppColors.white}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

export default TimeAvailability;

const styles = StyleSheet.create({
  dropdown: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 6,
    // backgroundColor: AppColors.lightBlueText,
    marginVertical: 10,
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    // backgroundColor: AppColors.backgorundColor,
    borderRadius: 10,
    paddingVertical: 12,
    maxHeight: 300,
    borderWidth: 1,
    borderColor: AppColors.borderColor,
    backgroundColor: AppColors.white,
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  itemText: {
    fontSize: 16,
    color: AppColors.black,
  },
});
