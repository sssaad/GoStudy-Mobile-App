import {
  FlatList,
  Image,
  Modal,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {ITeachersProfile} from '../../@types/ApiInterfaces/IBookTeachers';
import SimpleHeader from '../common/SimpleHeader';
import {IsimpleHeader} from '../../@types/CommonTypes';
import {memo, useState} from 'react';
import {
  imageAspectHeight,
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
  showToast,
} from '../../utils/CommonFunctions';
import {AppColors} from '../../constants/AppColors';
import CustomText from '../common/reuseable/CustomText';
import Loader from '../common/reuseable/Loader';
import {activeOpacity} from '../../constants/AppConstants';
import YoutubePlayer from 'react-native-youtube-iframe';
import Video from 'react-native-video';
import Icon from 'react-native-vector-icons/MaterialIcons';
import IonIcons from 'react-native-vector-icons/Ionicons';
import {CustomDropdown} from '../common/popups/GenderPopup';
import SuporTutorPop from '../common/popups/SuporTutorPop';
import TimeAvailability from '../common/popups/TimeAvailability';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {IGrade} from '../../@types/ApiInterfaces/IProfileInterfaces';
interface IBookTeachers extends IsimpleHeader, IFilterProps {
  loading: boolean;

  userCurrentPrice: IGrade | undefined;
  isShowvideo: boolean;
  popularitylist: {
    id: number;
    value: string;
  }[];

  isshowsuperTutor: boolean;

  isShowAvailability: boolean;
  weekDays: {key: string; label: string}[];
  isshowPopularity: boolean;
  selectedIndex: number;
  teacherProfilesList: ITeachersProfile[];
  selectedSlots: string[];
  selecteddays: string[];
  onPressBook: (item: ITeachersProfile) => void;
  onPressShowVideo: (index: number) => void;
  onPressHidePopUp: () => void;
  onSelectPopularity: (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => void;

  onHidePopularity: () => void;
  onHideSuperTutor: () => void;
  onSelectSuperTutor: (item: {id: number; value: string}) => void;
  onPressclearSuporTutor: () => void;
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
}
interface IRenderProps {
  item: ITeachersProfile;
  isShowvideo: boolean;
  selectedIndex: number;
  index: number;
  userCurrentPrice: IGrade | undefined;
  onPressBook: (item: ITeachersProfile) => void;
  onPressShowVideo: (index: number) => void;
  onPressHidePopUp: () => void;
}

interface IFilterProps {
  searchValue: string;
  selectedPopularity: {
    id: number;
    value: string;
  };
  selectedSuperTutor: {
    id: number;
    value: string;
  };
  onSearchTeacher: (Text: string) => void;
  onPressPopularity: () => void;
  onPressSuperTutor: () => void;
  onShowtimeAVailability: () => void;
}

const VideoSection = ({
  url,
  isShowvideo,
  onPressHidePopUp,
}: {
  url: string;
  isShowvideo: boolean;
  onPressHidePopUp: () => void;
}) => {
  const extractYouTubeId = (url: string): string | null => {
    const match = url.match(
      /(?:youtube\.com\/.*[?&]v=|youtu\.be\/)([^&\n?#]+)/,
    );

    return match ? match[1] : null;
  };
  return (
    <Modal
      visible={isShowvideo}
      animationType="slide"
      transparent={true}
      onRequestClose={onPressHidePopUp}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={onPressHidePopUp}
        style={{
          flex: 1,
          backgroundColor: AppColors.transparentBg,
          justifyContent: 'center',
        }}>
        <TouchableOpacity activeOpacity={1}>
          <View
            style={{
              width: '95%',
              alignSelf: 'center',
            }}>
            {!url ? (
              // @ts-ignore
              <>{showToast('There is no url for this video')}</>
            ) : url.includes('youtube') ? (
              <YoutubePlayer
                height={normalizeHeight(300)}
                play={false}
                videoId={extractYouTubeId(url)}
                // onChangeState={onStateChange}
              />
            ) : (
              <Video
                source={{
                  uri: url,
                }}
                style={{width: '100%', height: normalizeHeight(300)}}
                controls
                resizeMode="cover"
                // paused={!isFocused}
              />
            )}
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};
const RenderTeacherProfile = memo((props: IRenderProps) => {
  const greenColor = 'rgba(141, 194, 71, 1)';
  const [expanded, setExpanded] = useState(false);

  const toggleExpanded = () => {
    setExpanded(!expanded);
  };
  return (
    <View
      style={{
        width: normalizeWidth(440),
        minHeight: normalizeHeight(150),
        backgroundColor: 'rgba(23, 34, 59, 1)',
        marginTop: normalizeHeight(25),
        paddingVertical: normalizeHeight(10),
        paddingHorizontal: normalizeWidth(15),
        elevation: 1,
      }}>
      {props.isShowvideo && props.index === props.selectedIndex && (
        <VideoSection
          url={props.item.videolink ? props.item.videolink : ''}
          isShowvideo={props.isShowvideo}
          onPressHidePopUp={props.onPressHidePopUp}
        />
      )}
      <View
        style={{
          width: '100%',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <TouchableOpacity
          onPress={() => {
            props.onPressShowVideo(props.index);
          }}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Image
              source={{uri: props.item.thumbnails ?? ''}}
              resizeMode="stretch"
              style={{
                width: normalizeWidth(140),
                height: imageAspectHeight(140, 100),
                borderRadius: normalizeWidth(10),
              }}
            />
            <Icon
              name="play-circle-filled"
              size={normalizeFont(30)}
              color="#ffffff"
              style={{
                position: 'absolute',
              }}
            />
          </View>
        </TouchableOpacity>
        <View
          style={{
            width: normalizeWidth(268),
            flexDirection: 'row',
            minHeight: normalizeHeight(100),
            justifyContent: 'space-between',
          }}>
          <View
            style={{
              width: normalizeWidth(175),
            }}>
            <View
              style={{
                width: normalizeWidth(170),
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <CustomText
                  fontSize={16}
                  fontType="semiBold"
                  text={`${props.item.firstname} ${props.item.lastname}`}
                  // numberOfLines={1}
                  style={{
                    lineHeight: normalizeFont(18),
                    marginTop: normalizeHeight(6),
                    width: normalizeWidth(
                      props.item.certified_flag === 1 ? 130 : 160,
                    ),
                  }}
                  color={AppColors.white}
                />
                {props.item.certified_flag === 1 && (
                  <Image
                    source={require('../../assets/images/bookteacher/tick.png')}
                    style={{
                      width: normalizeWidth(25),
                      height: normalizeWidth(25),
                      marginLeft: normalizeWidth(7),
                    }}
                  />
                )}
              </View>
              <CustomText
                fontSize={13}
                fontType="medium"
                text={props.item.headline ?? ''}
                style={{
                  width: normalizeWidth(160),
                }}
                color={greenColor}
              />
            </View>
            <View
              style={{
                width: normalizeWidth(170),
                marginTop: normalizeHeight(7),
              }}>
              <View
                style={{
                  width: normalizeWidth(170),
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <CustomText
                  fontSize={16}
                  fontType="semiBold"
                  text={props.item.subjectname ?? ''}
                  style={{
                    lineHeight: normalizeFont(18),
                    width: normalizeWidth(110),
                  }}
                  color={AppColors.white}
                />

                <CustomText
                  fontSize={16}
                  fontType="semiBold"
                  text={`${props.item.total_booking}+`}
                  style={{
                    marginLeft: normalizeWidth(20),
                    lineHeight: normalizeFont(18),
                  }}
                  color={AppColors.white}
                />
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <CustomText
                  fontSize={13}
                  fontType="medium"
                  text={'Language'}
                  style={{
                    width: normalizeWidth(90),
                  }}
                  color={greenColor}
                />

                <CustomText
                  fontSize={13}
                  fontType="medium"
                  text={'Students'}
                  style={{
                    width: normalizeWidth(90),
                    marginLeft: normalizeWidth(20),
                  }}
                  color={greenColor}
                />
              </View>
            </View>
          </View>

          <View
            style={{
              width: normalizeWidth(100),
            }}>
            {/* icons right side  */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: normalizeHeight(10),
              }}>
              <Image
                source={require('../../assets/images/bookteacher/moneyicon.png')}
                resizeMode="contain"
                style={{
                  width: normalizeWidth(25),
                  height: normalizeHeight(25),
                }}
              />
              <View
                style={{
                  alignItems: 'center',
                }}>
                <CustomText
                  style={{
                    marginHorizontal: normalizeHeight(10),
                  }}
                  fontSize={14}
                  fontType="medium"
                  // text={props.item.fees ? `AED ${props.item.fees}` : ''}

                  text={props.userCurrentPrice?.price_per_hour ?? ''}
                  lineHeight={normalizeFont(14)}
                  numberOfLines={1}
                  color={AppColors.white}
                />
                <CustomText
                  fontSize={12}
                  fontType="medium"
                  text={'Per Hour'}
                  lineHeight={normalizeFont(13)}
                  style={{
                    marginTop: normalizeHeight(5),
                  }}
                  numberOfLines={1}
                  color={greenColor}
                />
              </View>
            </View>

            {/* rating view */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: normalizeHeight(17),
              }}>
              <Image
                source={require('../../assets/images/bookteacher/staricon.png')}
                resizeMode="contain"
                style={{
                  width: normalizeWidth(30),
                  height: normalizeHeight(30),
                }}
              />
              <View
                style={{
                  alignItems: 'center',
                }}>
                <CustomText
                  fontSize={14}
                  fontType="medium"
                  text={props.item.average_rating ?? '0.0'}
                  lineHeight={normalizeFont(14)}
                  numberOfLines={1}
                  color={AppColors.white}
                />
                <CustomText
                  fontSize={11}
                  fontType="medium"
                  text={` Reviews`}
                  lineHeight={normalizeFont(13)}
                  style={{
                    marginTop: normalizeHeight(5),
                    width: normalizeWidth(65),
                  }}
                  numberOfLines={1}
                  color={greenColor}
                />
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* intro section */}
      <View style={{width: '100%'}}>
        <CustomText
          fontSize={18}
          fontType="medium"
          text={'Intro'}
          style={{
            marginTop: normalizeHeight(10),
          }}
          color={AppColors.white}
        />

        <View
          style={{
            width: '100%',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <View style={{width: '70%'}}>
            <CustomText
              fontSize={12}
              fontType="light"
              text={props.item.intro ?? ''}
              lineHeight={normalizeFont(14)}
              color={AppColors.white}
              numberOfLines={expanded ? undefined : 3}
            />

            {/* See More / See Less */}
            {props.item.intro && props.item.intro.length > 0 && (
              <TouchableOpacity onPress={toggleExpanded} activeOpacity={0.7}>
                <CustomText
                  fontSize={12}
                  fontType="medium"
                  text={expanded ? 'Hide Introduction' : 'Preview Introduction'}
                  color={AppColors.lightBlueText}
                  style={{marginTop: normalizeHeight(4)}}
                />
              </TouchableOpacity>
            )}
          </View>

          <View
            style={{
              marginBottom: normalizeHeight(10),
            }}>
            <TouchableOpacity
              style={{
                width: normalizeWidth(90),
                borderRadius: normalizeWidth(7),
                // backgroundColor: AppColors.lightBlueText,
                alignItems: 'center',
                justifyContent: 'center',
                paddingVertical: normalizeHeight(4),
                borderColor: greenColor,
                borderWidth: 0.6,
              }}
              onPress={() => props.onPressBook(props.item)}
              activeOpacity={activeOpacity}>
              <CustomText
                fontSize={12}
                fontType="semiBold"
                text={'Trial Class'}
                color={greenColor}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                width: normalizeWidth(90),
                borderRadius: normalizeWidth(7),
                backgroundColor: AppColors.lightBlueText,
                alignItems: 'center',
                justifyContent: 'center',
                paddingVertical: normalizeHeight(4),
                marginTop: normalizeHeight(15),
              }}
              onPress={() => props.onPressBook(props.item)}
              activeOpacity={activeOpacity}>
              <CustomText
                fontSize={14}
                fontType="semiBold"
                text={'Book Now'}
                color={AppColors.white}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
});
const Filters = memo((props: IFilterProps) => {
  return (
    <View
      style={{
        width: '100%',
        marginTop: normalizeHeight(20),
      }}>
      {/* main headings */}
      <View
        style={{
          width: '100%',
          alignItems: 'center',
        }}>
        <CustomText
          fontSize={16}
          fontType="medium"
          text={'Best Learning'}
          // numberOfLines={1}

          color={AppColors.white}
        />
        <CustomText
          fontSize={19}
          fontType="bold"
          text={'Expert Tutors'}
          // numberOfLines={1}

          color={AppColors.lightBlueText}
        />
      </View>

      {/* search  */}
      <View
        style={{
          width: '95%',
          alignSelf: 'center',
          alignItems: 'center',
          // justifyContent: 'center',
          backgroundColor: 'rgba(23, 34, 59, 0.5)',
          flexDirection: 'row',
          paddingVertical: normalizeHeight(5),
        }}>
        <TextInput
          placeholder="Search Course, Teacher Name"
          placeholderTextColor={AppColors.white}
          value={props.searchValue}
          style={{
            width: '85%',
            paddingLeft: normalizeWidth(15),
            color: AppColors.white,
            // backgroundColor: 'red',
          }}
          onChangeText={props.onSearchTeacher}
        />
        <View
          style={{
            // width: normalizeWidth(30),
            // height: normalizeWidth(30),
            backgroundColor: AppColors.lightBlueText,
            borderRadius: normalizeFont(6),
            paddingVertical: normalizeWidth(7),
            paddingHorizontal: normalizeWidth(10),
          }}>
          <IonIcons name="search" size={24} color={AppColors.white} />
        </View>
      </View>

      {/* filters main view  */}

      <View
        style={{
          width: '90%',
          alignSelf: 'center',
          // flexDirection: 'row',
          // alignItems: 'center',
          // justifyContent: 'space-between',
          // flexWrap: 'wrap',
          marginTop: normalizeHeight(20),
        }}>
        {/* popularity */}
        <TouchableOpacity
          activeOpacity={activeOpacity}
          onPress={props.onPressPopularity}
          style={{
            // width: normalizeWidth(30),
            // height: normalizeWidth(30),
            backgroundColor: AppColors.lightBlueText,
            borderRadius: normalizeFont(6),
            paddingVertical: normalizeWidth(10),
            paddingHorizontal: normalizeWidth(15),
            flexDirection: 'row',
            alignItems: 'center',
            // marginRight: normalizeWidth(15),
            marginTop: normalizeHeight(20),
            justifyContent: 'space-between',
          }}>
          <CustomText
            fontSize={12}
            fontType="medium"
            text={
              props.selectedPopularity.id === -1
                ? 'Sort by :Popularity'
                : `Sort by :${props.selectedPopularity.value}`
            }
            // numberOfLines={1}

            color={AppColors.white}
          />

          <Icon
            name="keyboard-arrow-down"
            size={normalizeFont(20)}
            color={AppColors.white}
            style={{
              marginLeft: normalizeWidth(10),
            }}
          />
        </TouchableOpacity>
        {/* time avaliabilty  */}
        <TouchableOpacity
          activeOpacity={activeOpacity}
          onPress={props.onShowtimeAVailability}
          style={{
            // width: normalizeWidth(30),
            // height: normalizeWidth(30),
            backgroundColor: AppColors.lightBlueText,
            borderRadius: normalizeFont(6),
            paddingVertical: normalizeWidth(10),
            paddingHorizontal: normalizeWidth(15),
            flexDirection: 'row',
            alignItems: 'center',
            // marginRight: normalizeWidth(20),
            marginTop: normalizeHeight(20),
            justifyContent: 'space-between',
          }}>
          <CustomText
            fontSize={12}
            fontType="medium"
            text={'Sort by :Any Time'}
            // numberOfLines={1}

            color={AppColors.white}
          />

          <Icon
            name="keyboard-arrow-down"
            size={normalizeFont(20)}
            color={AppColors.white}
            style={{
              marginLeft: normalizeWidth(10),
            }}
          />
        </TouchableOpacity>
        {/* super tutors */}
        <TouchableOpacity
          activeOpacity={activeOpacity}
          onPress={props.onPressSuperTutor}
          style={{
            // width: normalizeWidth(30),
            // height: normalizeWidth(30),
            backgroundColor: AppColors.lightBlueText,
            borderRadius: normalizeFont(6),
            paddingVertical: normalizeWidth(10),
            paddingHorizontal: normalizeWidth(15),
            flexDirection: 'row',
            alignItems: 'center',
            // marginRight: normalizeWidth(15),
            marginTop: normalizeHeight(20),
            marginBottom: normalizeHeight(20),
            justifyContent: 'space-between',
          }}>
          <CustomText
            fontSize={12}
            fontType="medium"
            text={`View:${
              props.selectedSuperTutor.id === -1
                ? 'Super Tutors'
                : props.selectedSuperTutor.value
            }`}
            // numberOfLines={1}

            color={AppColors.white}
          />

          <Icon
            name="keyboard-arrow-down"
            size={normalizeFont(20)}
            color={AppColors.white}
            style={{
              marginLeft: normalizeWidth(10),
            }}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
});
const BookTeacher = (props: IBookTeachers) => {
  return (
    <SafeAreaView edges={['top']} style={{flex: 1}}>
      <View style={styles.parentView}>
        <Loader loading={props.loading} isnotTransparent />
        <SimpleHeader
          title={'Book a Teacher'}
          onPressBack={props.onPressBack}
          backgroundColor="#0B1A2A"
        />

        <CustomDropdown<{
          id: number;
          value: string;
        }>
          isVisible={props.isshowPopularity}
          data={props.popularitylist}
          labelKey="value"
          selectedItem={props.selectedPopularity}
          onSelect={props.onSelectPopularity}
          placeholder=""
          onhideDropDown={props.onHidePopularity}
        />

        <TimeAvailability
          weekDays={props.weekDays}
          isShowAvailability={props.isShowAvailability}
          onHidetimeAvailability={props.onHidetimeAvailability}
          onSelectDay={props.onSelectDay}
          onSelectSlot={props.onSelectSlot}
          onClearAll={props.onClearAll}
          onapply={props.onapply}
          filters={props.filters}
          selectedSlots={props.selectedSlots}
          selecteddays={props.selecteddays}
        />

        <SuporTutorPop
          isshowsuperTutor={props.isshowsuperTutor}
          onHideSuperTutor={props.onHideSuperTutor}
          onPressclearSuporTutor={props.onPressclearSuporTutor}
          onSelectSuperTutor={props.onSelectSuperTutor}
        />
        <Filters
          searchValue={props.searchValue}
          selectedSuperTutor={props.selectedSuperTutor}
          selectedPopularity={props.selectedPopularity}
          onSearchTeacher={props.onSearchTeacher}
          onPressPopularity={props.onPressPopularity}
          onPressSuperTutor={props.onPressSuperTutor}
          onShowtimeAVailability={props.onShowtimeAVailability}
        />
        <FlatList
          data={props.teacherProfilesList}
          contentContainerStyle={{
            paddingBottom: normalizeHeight(60),
          }}
          renderItem={({item, index}) => {
            return (
              <RenderTeacherProfile
                item={item}
                index={index}
                selectedIndex={props.selectedIndex}
                isShowvideo={props.isShowvideo}
                userCurrentPrice={props.userCurrentPrice}
                onPressBook={props.onPressBook}
                onPressShowVideo={props.onPressShowVideo}
                onPressHidePopUp={props.onPressHidePopUp}
              />
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
};
export default BookTeacher;
const styles = StyleSheet.create({
  parentView: {
    flex: 1,
    backgroundColor: '#0B1A2A',
  },
});
