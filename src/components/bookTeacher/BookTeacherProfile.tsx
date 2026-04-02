import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  IBookTeacherAvailability,
  IBookTeacherProfile,
  ITeacherRating,
} from '../../@types/ApiInterfaces/IDashBoard';
import {ITimeZone} from '../../@types/ApiInterfaces/IProfileInterfaces';
import Loader from '../common/reuseable/Loader';
import YoutubePlayer from 'react-native-youtube-iframe';
import Video from 'react-native-video';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import {AppColors} from '../../constants/AppColors';
import CustomText from '../common/reuseable/CustomText';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {activeOpacity, borderRadius} from '../../constants/AppConstants';
import FontAwsome from 'react-native-vector-icons/FontAwesome';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {CustomDropdown} from '../common/popups/GenderPopup';
import moment from 'moment';
import {IsimpleHeader, ISlots} from '../../@types/CommonTypes';
import {AlertPopUp} from '../common/popups/Alert';
import {TalkPopup} from '../common/popups/TalkPopUp';
import {ITeachersProfile} from '../../@types/ApiInterfaces/IBookTeachers';
import SimpleHeader from '../common/SimpleHeader';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';

interface IProps
  extends IRating,
    ICert,
    ISingleSchedule,
    isGroupSchedule,
    IsimpleHeader {
  loading: boolean;
  isShowBookingPopUp: boolean;
  isTickFlag: number | null;
  isShowTalkPopup: boolean;
  isSHowSingleSchedulePopUp: boolean;
  isSHowGroupSchedulePopUp: boolean;
  selectedTeacher: ITeachersProfile;
  handleSelectDropDownItem: (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => void;
  handleSelectGroupDropDownItem: (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => void;
  onPressHideSingleTimePopUp: () => void;
  onPressHideGroupTimePopUp: () => void;
  onpressBookNow: () => void;
  onPressTalk: () => void;
  onPressFreeTrial: () => void;
  hidebookingPopUp: () => void;
  onPressOkTalkPopUp: () => void;
}
interface ICert {
  teacherProfile: IBookTeacherProfile | null;
   
}
interface IEducationProps extends ICert {
  selectedSubject: any;
  setSelectedSubject: (item: any) => void;
  showDropdown: boolean;
  setShowDropdown: (value: boolean) => void;
}
interface IRating {
  teacherRating: ITeacherRating[];
}
interface IRatingRender {
  item: ITeacherRating;
}
interface ISingleSchedule extends IRenderavailabiltyCommon {
  slots: IBookTeacherAvailability[];
  visibleDaysSingle: moment.Moment[];
  timeZones: ITimeZone[];
  selectedTimeZone: ITimeZone | null;
  teacherProfile: IBookTeacherProfile | null;
  onPressShowSingleTimePopUp: () => void;
  handleNextDateSingle: () => void;
  handleBackDateSingle: () => void;
}
interface IRenderavailabilty extends IRenderavailabiltyCommon {
  item: moment.Moment;
  month: string;
}
interface IRenderavailabiltyCommon {
  selectedSlotSingle: IBookTeacherAvailability | null;
  getSlotsForDay: (dayName: string) => IBookTeacherAvailability[];
  onSelectSlotSingle: (
    item: IBookTeacherAvailability,
    date: string,
    day: string,
    month: string,
  ) => void;
}
interface IVideoProps {
  teacherProfile: IBookTeacherProfile | null;
}

interface isGroupSchedule extends IRenderavailabiltyGroupCommon {
  slots: IBookTeacherAvailability[];
  visibleDaysGrouped: moment.Moment[];
  timeZones: ITimeZone[];
  selectedGroupTimeZone: ITimeZone | null;
  teacherProfile: IBookTeacherProfile | null;
  onPressShowGroupTimePopUp: () => void;
  handleNextDateGrouped: () => void;
  handleBackDateGrouped: () => void;
}
interface IRenderavailabiltyGroup extends IRenderavailabiltyGroupCommon {
  item: moment.Moment;
  month: string;
}

interface IRenderavailabiltyGroupCommon {
  selectedSlotGroupSlot: IBookTeacherAvailability | null;
  getSlotsForDay: (dayName: string) => IBookTeacherAvailability[];
  onSelectSlotGrouped: (
    item: IBookTeacherAvailability,
    date: string, // e.g. "6"
    day: string, // e.g. "Wednesday"
    month: string,
  ) => void;
}

const CertificationSection = (props: ICert) => {
  return (
    <View style={style.certificationmainView}>
      <View style={style.innerViewCert}>
        <CustomText
          fontSize={18}
          fontType="medium"
          text={`Education`}
          color={AppColors.mainHeading}
        />
        {/* <View style={{}}> */}
        <CustomText
          fontSize={14}
          fontType="medium"
          text={props.teacherProfile?.educationdeails[0]?.degree ?? ''}
          color={AppColors.black}
        />
        <CustomText
          fontSize={14}
          fontType="medium"
          text={props.teacherProfile?.educationdeails[0]?.degreetype ?? ''}
          color={AppColors.black}
        />
        <View style={style.certinnerView}>
          <CustomText
            fontSize={12}
            fontType="regular"
            //           props.teacherProfile?.educationdeails?.[0]?.startdate
            // ? moment(props.teacherProfile.educationdeails[0].startdate).format('YYYY')
            // : ''
            text={props.teacherProfile?.educationdeails[0]?.startdate ?? ''}
            color={AppColors.black}
          />
          <CustomText
            fontSize={12}
            fontType="regular"
            text={'-'}
            color={AppColors.black}
            style={{
              marginVertical: normalizeWidth(5),
            }}
          />

          <CustomText
            fontSize={12}
            fontType="regular"
            text={props.teacherProfile?.educationdeails[0]?.enddate ?? ''}
            color={AppColors.black}
          />
        </View>

        {/* </View> */}
      </View>
      {/* cert section */}
      <View style={style.innerViewCert}>
        <CustomText
          fontSize={18}
          fontType="medium"
          text={`Certification`}
          color={AppColors.mainHeading}
        />

        <CustomText
          fontSize={14}
          fontType="medium"
          text={props.teacherProfile?.certifications[0]?.type ?? ''}
          color={AppColors.black}
          style={{
            marginVertical: normalizeHeight(5),
          }}
        />
        <CustomText
          fontSize={14}
          fontType="medium"
          text={props.teacherProfile?.certifications[0]?.issuedby ?? ''}
          color={AppColors.black}
          style={{
            marginBottom: normalizeHeight(5),
          }}
        />
        <View style={style.certinnerView}>
          <CustomText
            fontSize={12}
            fontType="regular"
            text={props.teacherProfile?.educationdeails[0]?.startdate ?? ''}
            color={AppColors.black}
          />
          <CustomText
            fontSize={12}
            fontType="regular"
            text={'-'}
            color={AppColors.black}
            style={{
              marginVertical: normalizeWidth(5),
            }}
          />

          <CustomText
            fontSize={12}
            fontType="regular"
            text={props.teacherProfile?.educationdeails[0]?.enddate ?? ''}
            color={AppColors.black}
          />
        </View>
      </View>
    </View>
  );
};
const EducationQualificationSection = (props: IEducationProps) => {
  const education = props.teacherProfile?.educationdeails?.[0];
  const subjects = props.teacherProfile?.teachingprofile_subjects || [];

  if (!education && !subjects) return null;

  return (
    <View style={style.eduMainContainer}>
      
      {/* 🔵 SUBJECTS CARD */}
      {subjects && subjects.length > 0 && (
        <View style={style.eduCard}>

  {/* HEADER */}
  <View style={style.subjectHeaderRow}>
    <CustomText
      fontSize={18}
      fontType="medium"
      text="Subjects"
      color={AppColors.mainHeading}
    />

    <TouchableOpacity
      style={style.subjectDropdown}
      onPress={() => props.setShowDropdown(!props.showDropdown)}
    >
      <CustomText
        fontSize={12}
        fontType="regular"
        text={
          props.selectedSubject?.subjectname || 'Select Subject'
        }
        color={
          props.selectedSubject
            ? AppColors.black
            : AppColors.borderColor
        }
      />
      <Icon
        name="keyboard-arrow-down"
        size={normalizeFont(18)}
        color={AppColors.borderColor}
      />
    </TouchableOpacity>
  </View>

  {/* DROPDOWN */}
  {props.showDropdown && (
    <View style={style.dropdownList}>
      {subjects.map((item: any, index: number) => (
        <TouchableOpacity
          key={index}
          style={style.dropdownItem}
          onPress={() => {
            props.setSelectedSubject(item);
            props.setShowDropdown(false);
          }}>
          <CustomText
            fontSize={13}
            fontType="regular"
            text={item.subjectname}
            color={AppColors.black}
          />
        </TouchableOpacity>
      ))}
    </View>
  )}

  {/* SUBJECT TAGS */}
  <View style={style.subjectContainer}>
    {subjects.map((item: any, index: number) => (
      <View key={index} style={style.subjectTag}>
        <CustomText
          fontSize={12}
          fontType="medium"
          text={item.subjectname}
          color={AppColors.lightBlueText}
        />
      </View>
    ))}
  </View>

</View>
      )}

      {/* 🔵 EDUCATION CARD */}
      {education && (
        <View style={style.eduCard}>
          <CustomText
            fontSize={18}
            fontType="medium"
            text="Educational Qualifications"
            color={AppColors.mainHeading}
          />

          <View style={style.eduInnerCard}>
            <CustomText
              fontSize={15}
              fontType="medium"
              text={education.degree}
              color={AppColors.black}
            />
            <CustomText
              fontSize={13}
              fontType="regular"
              text={education.degreetype}
              color={AppColors.borderColor}
              style={{marginTop: normalizeHeight(4)}}
            />
          </View>
        </View>
      )}
    </View>
  );
};
const RenderRating = (props: IRatingRender) => {
  return (
    <View style={style.renderRatingView}>
      <Image
        source={{uri: props.item.imagepath}}
        style={{
          width: normalizeWidth(40),
          height: normalizeWidth(40),
          borderRadius: 100,
        }}
        resizeMode="contain"
      />
      <CustomText
        fontSize={18}
        fontType="medium"
        text={props.item.studentname}
        color={AppColors.black}
        style={{
          marginVertical: normalizeHeight(15),
        }}
      />
      <View style={{flexDirection: 'row'}}>
        {[...Array(5)].map((_, index) => (
          <FontAwesome
            key={index}
            name="star"
            size={normalizeFont(20)}
            color={
              index < props.item.rating
                ? AppColors.lightBlueText
                : AppColors.borderColor
            }
            style={{marginRight: normalizeWidth(7)}}
          />
        ))}
      </View>
      <CustomText
        fontSize={12}
        fontType="regular"
        text={props.item.review}
        color={AppColors.black}
        style={{
          marginVertical: normalizeHeight(20),
          textAlign: 'center',
        }}
      />
    </View>
  );
};
const RatingSection = (props: IRating) => {
  return (
    <View style={style.ratingMainView}>
      <CustomText
        fontSize={18}
        fontType="medium"
        text={`What my students say`}
        color={AppColors.mainHeading}
        style={{
          marginVertical: normalizeHeight(20),
        }}
      />
      <FlatList
        horizontal
        data={props.teacherRating}
        renderItem={({item}) => {
          return <RenderRating item={item} />;
        }}
      />
    </View>
  );
};

const RenderAvailabilty = (props: IRenderavailabilty) => {
  const dayName = props.item.format('dddd');
  const dateNum = props.item.format('D');
  const slots = props.getSlotsForDay(dayName);
  const isSlots = slots.some(checkItem => checkItem.isGroup === '0');
  return (
    <View
      style={{
        marginRight: normalizeWidth(10),
        alignItems: 'center',
      }}>
      <CustomText
        fontSize={16}
        fontType="medium"
        text={dayName}
        color={AppColors.mainHeading}
      />
      <CustomText
        fontSize={13}
        fontType="regular"
        text={dateNum}
        color={AppColors.black}
        style={{
          borderColor: AppColors.borderColor,
          borderWidth: 0.6,
          paddingHorizontal: normalizeWidth(15),
          paddingVertical: normalizeHeight(3),
          borderRadius: normalizeFont(5),
          textAlign: 'center',
          marginBottom: normalizeHeight(7),
          marginTop: normalizeHeight(15),
          paddingTop: normalizeHeight(6),
        }}
      />
      {isSlots ? (
        <>
          {slots.map(subitem => (
            <>
              {subitem.isGroup === '0' && (
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    backgroundColor:
                      props.selectedSlotSingle?.id === subitem.id
                        ? AppColors.borderColor
                        : 'transparent',
                    marginTop: normalizeHeight(10),
                    paddingHorizontal: normalizeWidth(13),
                    paddingVertical: normalizeHeight(6),
                    borderRadius: normalizeFont(3),
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  onPress={() => {
                    props.onSelectSlotSingle(
                      subitem,
                      dateNum,
                      dayName,
                      props.month,
                    );
                  }}>
                  <CustomText
                    fontSize={12}
                    fontType="regular"
                    text={moment(subitem.timefrom, 'HH:mm:ss').format('HH:mm')}
                    color={AppColors.black}
                  />
                  <CustomText
                    fontSize={12}
                    fontType="regular"
                    text={`-`}
                    color={AppColors.black}
                  />
                  <CustomText
                    fontSize={12}
                    fontType="regular"
                    text={moment(subitem.timeto, 'HH:mm:ss').format('HH:mm')}
                    color={AppColors.black}
                  />
                </TouchableOpacity>
              )}
            </>
          ))}
        </>
      ) : (
        <CustomText
          fontSize={10}
          fontType="light"
          text={`No Availabilty`}
          color={AppColors.black}
        />
      )}
    </View>
  );
};

const ScheduleSingle = (props: ISingleSchedule) => {
  return (
    <View
      style={{
        marginLeft: normalizeWidth(15),
        marginVertical: normalizeHeight(20),
      }}>
      <CustomText
        fontSize={18}
        fontType="medium"
        text={`Schedule`}
        color={AppColors.mainHeading}
      />
      <CustomText
        fontSize={14}
        fontType="medium"
        text={`Set Your Time Zone`}
        color={AppColors.black}
        style={{
          marginTop: normalizeHeight(5),
          marginBottom: normalizeHeight(10),
        }}
      />
      <View style={style.textInpuViews}>
        <TouchableOpacity
          style={style.dropDownView}
          activeOpacity={activeOpacity}
          onPress={() => {
            props.onPressShowSingleTimePopUp();
          }}>
          <CustomText
            fontSize={14}
            fontType="regular"
            text={
              props.selectedTimeZone?.timezone
                ? props.selectedTimeZone?.timezone
                : 'Select TimeZone'
            }
            color={AppColors.black}
          />
          <Icon
            name="arrow-drop-down"
            size={normalizeFont(25)}
            color={AppColors.black}
          />
        </TouchableOpacity>
      </View>
      <View
        style={{
          flexDirection: 'row',
          marginVertical: normalizeHeight(15),
        }}>
        <TouchableOpacity
          activeOpacity={activeOpacity}
          onPress={props.handleBackDateSingle}
          style={{
            width: normalizeWidth(30),
            height: normalizeWidth(30),
            backgroundColor: AppColors.lightBlueText,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 100,
            marginRight: normalizeWidth(10),
          }}>
          <CustomText
            fontSize={16}
            fontType="medium"
            text={`<`}
            color={AppColors.white}
            style={{
              marginTop: normalizeHeight(5),
            }}
          />
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={activeOpacity}
          onPress={props.handleNextDateSingle}
          style={{
            width: normalizeWidth(30),
            height: normalizeWidth(30),
            backgroundColor: AppColors.lightBlueText,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 100,
            marginRight: normalizeWidth(15),
          }}>
          <CustomText
            fontSize={16}
            fontType="medium"
            text={`>`}
            color={AppColors.white}
            style={{
              marginTop: normalizeHeight(5),
            }}
          />
        </TouchableOpacity>

        <CustomText
          fontSize={14}
          fontType="medium"
          text={`${props.visibleDaysSingle[0].format(
            'MMM D',
          )} -${props.visibleDaysSingle[6].format('MMM D, YYYY')}`}
          color={AppColors.black}
          style={{
            marginTop: normalizeHeight(5),
          }}
        />
      </View>
      <FlatList
        contentContainerStyle={{
          // backgroundColor: 'pink',
          marginTop: normalizeHeight(20),
        }}
        horizontal
        data={props.visibleDaysSingle}
        renderItem={({item, index}) => {
          return (
            <RenderAvailabilty
              item={item}
              selectedSlotSingle={props.selectedSlotSingle}
              getSlotsForDay={props.getSlotsForDay}
              onSelectSlotSingle={props.onSelectSlotSingle}
              month={props.visibleDaysSingle[0].format('MMM,YYYY')}
            />
          );
        }}
      />
    </View>
  );
};
const RenderAvailabiltyGroup = (props: IRenderavailabiltyGroup) => {
  const dayName = props.item.format('dddd');
  const dateNum = props.item.format('D');
  const slots = props.getSlotsForDay(dayName);

  const isSlots = slots.some(checkItem => checkItem.isGroup === '1');

  return (
    <View
      style={{
        marginRight: normalizeWidth(10),
        alignItems: 'center',
      }}>
      <CustomText
        fontSize={16}
        fontType="medium"
        text={dayName}
        color={AppColors.mainHeading}
      />
      <CustomText
        fontSize={13}
        fontType="regular"
        text={dateNum}
        color={AppColors.black}
        style={{
          borderColor: AppColors.borderColor,
          borderWidth: 0.6,
          paddingHorizontal: normalizeWidth(15),
          paddingVertical: normalizeHeight(3),
          borderRadius: normalizeFont(5),
          textAlign: 'center',
          marginBottom: normalizeHeight(7),
          marginTop: normalizeHeight(15),
          paddingTop: normalizeHeight(6),
        }}
      />
      {isSlots ? (
        <>
          {slots.map(subitem => (
            <>
              {subitem.isGroup === '1' && (
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    backgroundColor:
                      props.selectedSlotGroupSlot?.id === subitem.id
                        ? AppColors.borderColor
                        : 'transparent',
                    marginTop: normalizeHeight(10),
                    paddingHorizontal: normalizeWidth(13),
                    paddingVertical: normalizeHeight(6),
                    borderRadius: normalizeFont(3),
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  onPress={() => {
                    props.onSelectSlotGrouped(
                      subitem,
                      dateNum,
                      dayName,
                      props.month,
                    );
                  }}>
                  <CustomText
                    fontSize={12}
                    fontType="regular"
                    text={moment(subitem.timefrom, 'HH:mm:ss').format('HH:mm')}
                    color={AppColors.black}
                  />
                  <CustomText
                    fontSize={12}
                    fontType="regular"
                    text={`-`}
                    color={AppColors.black}
                  />
                  <CustomText
                    fontSize={12}
                    fontType="regular"
                    text={moment(subitem.timeto, 'HH:mm:ss').format('HH:mm')}
                    color={AppColors.black}
                  />
                </TouchableOpacity>
              )}
            </>
          ))}
        </>
      ) : (
        <CustomText
          fontSize={9}
          fontType="light"
          text={`No Availabilty`}
          color={AppColors.black}
          style={{
            marginTop: normalizeHeight(17),

            marginBottom: normalizeHeight(50),
          }}
        />
      )}
    </View>
  );
};

const ScheduleGroup = (props: isGroupSchedule) => {
  return (
    <View
      style={{
        marginLeft: normalizeWidth(15),
        marginVertical: normalizeHeight(20),
      }}>
      <CustomText
        fontSize={18}
        fontType="medium"
        text={`Schedule Group Session`}
        color={AppColors.mainHeading}
      />
      <CustomText
        fontSize={14}
        fontType="medium"
        text={`Set Your Time Zone`}
        color={AppColors.black}
        style={{
          marginTop: normalizeHeight(5),
          marginBottom: normalizeHeight(10),
        }}
      />
      <View style={style.textInpuViews}>
        <TouchableOpacity
          style={style.dropDownView}
          activeOpacity={activeOpacity}
          onPress={() => {
            props.onPressShowGroupTimePopUp();
          }}>
          <CustomText
            fontSize={14}
            fontType="regular"
            text={
              props.selectedGroupTimeZone?.timezone
                ? props.selectedGroupTimeZone?.timezone
                : 'Select TimeZone'
            }
            color={AppColors.black}
          />
          <Icon
            name="arrow-drop-down"
            size={normalizeFont(25)}
            color={AppColors.black}
          />
        </TouchableOpacity>
      </View>
      <View
        style={{
          flexDirection: 'row',
          marginVertical: normalizeHeight(15),
        }}>
        <TouchableOpacity
          activeOpacity={activeOpacity}
          onPress={props.handleBackDateGrouped}
          style={{
            width: normalizeWidth(30),
            height: normalizeWidth(30),
            backgroundColor: AppColors.lightBlueText,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 100,
            marginRight: normalizeWidth(10),
          }}>
          <CustomText
            fontSize={16}
            fontType="medium"
            text={`<`}
            color={AppColors.white}
            style={{
              marginTop: normalizeHeight(5),
            }}
          />
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={activeOpacity}
          onPress={props.handleNextDateGrouped}
          style={{
            width: normalizeWidth(30),
            height: normalizeWidth(30),
            backgroundColor: AppColors.lightBlueText,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 100,
            marginRight: normalizeWidth(15),
          }}>
          <CustomText
            fontSize={16}
            fontType="medium"
            text={`>`}
            color={AppColors.white}
            style={{
              marginTop: normalizeHeight(5),
            }}
          />
        </TouchableOpacity>

        <CustomText
          fontSize={14}
          fontType="medium"
          text={`${props.visibleDaysGrouped[0].format(
            'MMM D',
          )} -${props.visibleDaysGrouped[6].format('MMM D, YYYY')}`}
          color={AppColors.black}
          style={{
            marginTop: normalizeHeight(5),
          }}
        />
      </View>
      <FlatList
        contentContainerStyle={{
          // backgroundColor: 'pink',
          marginTop: normalizeHeight(20),
        }}
        horizontal
        data={props.visibleDaysGrouped}
        renderItem={({item, index}) => {
          return (
            <RenderAvailabiltyGroup
              item={item}
              selectedSlotGroupSlot={props.selectedSlotGroupSlot}
              getSlotsForDay={props.getSlotsForDay}
              onSelectSlotGrouped={props.onSelectSlotGrouped}
              month={props.visibleDaysGrouped[0].format('MMM,YYYY')}
            />
          );
        }}
      />
    </View>
  );
};

const VideoSection = (props: IVideoProps) => {
  const extractYouTubeId = (url: string): string | null => {
    const match = url.match(
      /(?:youtube\.com\/.*[?&]v=|youtu\.be\/)([^&\n?#]+)/,
    );

    return match ? match[1] : null;
  };
  return (
    <View style={style.videoPlayerView}>
      {props.teacherProfile?.video[0]?.videolink?.includes('youtube') ? (
        <YoutubePlayer
          height={normalizeHeight(300)}
          play={false}
          videoId={extractYouTubeId(props.teacherProfile?.video[0]?.videolink)}
        />
      ) : (
        <Video
          source={{
            uri: props.teacherProfile?.video[0]?.videolink,
          }}
          style={{width: '100%', height: normalizeHeight(300)}}
          controls
          resizeMode="cover"
          // paused={!isFocused}
        />
      )}
    </View>
  );
};


const BookTeacherProfile = (props: IProps) => {
  const [selectedSubject, setSelectedSubject] = React.useState<any>(null);
const [showDropdown, setShowDropdown] = React.useState(false);
  return (
    <SafeAreaView
      edges={['top']}
      style={{
        flex: 1,
        backgroundColor: AppColors.white,
      }}>
      <View style={style.parentView}>
        <Loader loading={props.loading} isnotTransparent />
        <SimpleHeader
          title={'Teacher Profile'}
          onPressBack={props.onPressBack}
        />

        <AlertPopUp
          isVisible={props.isShowBookingPopUp}
          onhidePopUp={props.hidebookingPopUp}
          title={'Successfully Booked!'}
          description={`You've booked a slot with David Thomas of ${
            props.selectedSlotSingle
              ? props.selectedSlotSingle?.timeto
              : props.selectedSlotGroupSlot?.timeto
          }-${props.selectedSlotSingle?.timefrom} on 
          ${
            props.selectedSlotSingle
              ? props.selectedSlotSingle?.timeto
              : props.selectedSlotGroupSlot?.timeto
          }-${props.selectedSlotSingle?.timefrom}.`}
        />
        <TalkPopup
          isVisible={props.isShowTalkPopup}
          onhidePopUp={props.onPressOkTalkPopUp}
          title={
            props.selectedTeacher.firstname +
            ' ' +
            props.selectedTeacher.lastname
          }
          image={props.selectedTeacher.imagepath}
          description={
            props.selectedTeacher.intro ? props.selectedTeacher.intro : ''
          }
        />
        <CustomDropdown<ITimeZone>
          isVisible={props.isSHowSingleSchedulePopUp}
          data={props.timeZones}
          labelKey="timezone"
          selectedItem={props.selectedTimeZone}
          onSelect={props.handleSelectDropDownItem}
          placeholder=""
          onhideDropDown={props.onPressHideSingleTimePopUp}
        />
        <CustomDropdown<ITimeZone>
          isVisible={props.isSHowGroupSchedulePopUp}
          data={props.timeZones}
          labelKey="timezone"
          selectedItem={props.selectedGroupTimeZone}
          onSelect={props.handleSelectGroupDropDownItem}
          placeholder=""
          onhideDropDown={props.onPressHideGroupTimePopUp}
        />
        <ScrollView
          contentContainerStyle={{
            paddingBottom: normalizeHeight(100),
          }}>
          <VideoSection teacherProfile={props.teacherProfile} />
          <View style={style.infoParentView}>
            <View style={style.namemainView}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  maxWidth: '50%',
                  // backgroundColor: 'red',
                }}>
                <CustomText
                  fontSize={18}
                  fontType="medium"
                  text={`${props.teacherProfile?.profile[0].firstname}  ${props.teacherProfile?.profile[0].lastname}`}
                  color={AppColors.black}
                />
                {props.isTickFlag === 1 && (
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
                fontType="regular"
                text={`${props.teacherProfile?.profile[0].headline}`}
                color={AppColors.white}
                style={{
                  maxWidth: '50%',
                  backgroundColor: AppColors.lightBlueText,
                  paddingVertical: normalizeHeight(7),
                  paddingHorizontal: normalizeWidth(10),
                  borderRadius: normalizeFont(4),
                  textAlign: 'center',
                }}
              />
            </View>
            <View style={style.descriptionView}>
              <CustomText
                fontSize={18}
                fontType="medium"
                text={`About me`}
                color={AppColors.mainHeading}
              />
              <CustomText
                fontSize={13}
                fontType="regular"
                text={`${props.teacherProfile?.profile[0].intro}`}
                color={AppColors.black}
                style={{marginTop: normalizeHeight(6)}}
              />
            </View>
           <EducationQualificationSection
  teacherProfile={props.teacherProfile}
  selectedSubject={selectedSubject}
  setSelectedSubject={setSelectedSubject}
  showDropdown={showDropdown}
  setShowDropdown={setShowDropdown}
/>
            <ScheduleSingle
              slots={props.slots}
              selectedTimeZone={props.selectedTimeZone}
              timeZones={props.timeZones}
              selectedSlotSingle={props.selectedSlotSingle}
              visibleDaysSingle={props.visibleDaysSingle}
              teacherProfile={props.teacherProfile}
              onPressShowSingleTimePopUp={props.onPressShowSingleTimePopUp}
              handleBackDateSingle={props.handleBackDateSingle}
              handleNextDateSingle={props.handleNextDateSingle}
              getSlotsForDay={props.getSlotsForDay}
              onSelectSlotSingle={props.onSelectSlotSingle}
            />
            <ScheduleGroup
              slots={props.slots}
              selectedGroupTimeZone={props.selectedGroupTimeZone}
              timeZones={props.timeZones}
              selectedSlotGroupSlot={props.selectedSlotGroupSlot}
              visibleDaysGrouped={props.visibleDaysGrouped}
              teacherProfile={props.teacherProfile}
              onPressShowGroupTimePopUp={props.onPressShowGroupTimePopUp}
              handleBackDateGrouped={props.handleBackDateGrouped}
              handleNextDateGrouped={props.handleNextDateGrouped}
              getSlotsForDay={props.getSlotsForDay}
              onSelectSlotGrouped={props.onSelectSlotGrouped}
            />
            {props.teacherProfile?.certifications &&
              props.teacherProfile?.certifications?.length > 0 && (
                <CertificationSection teacherProfile={props.teacherProfile} />
              )}
            {props.teacherRating && props.teacherRating?.length > 0 && (
              <RatingSection teacherRating={props.teacherRating} />
            )}
          </View>
        </ScrollView>
        <View
          style={{
            width: '100%',
            flexDirection: 'row',
            justifyContent: 'space-evenly',
            alignItems: 'center',
            position: 'absolute',
            bottom: normalizeHeight(25),
          }}>
          <TouchableOpacity
            activeOpacity={activeOpacity}
            onPress={props.onPressTalk}
            style={{
              backgroundColor: AppColors.parentbg,
              borderColor: AppColors.borderColor,
              borderWidth: 0.6,
              paddingHorizontal: normalizeWidth(20),
              paddingVertical: normalizeHeight(13),
              borderRadius: normalizeFont(10),
            }}>
            <CustomText
              fontSize={14}
              fontType="medium"
              text={`Lets Talk`}
              color={AppColors.lightBlueText}
            />
          </TouchableOpacity>
          {/* <TouchableOpacity
            onPress={props.onPressFreeTrial}
            activeOpacity={activeOpacity}
            style={{
              backgroundColor: AppColors.lightBlueText,
              paddingHorizontal: normalizeWidth(20),
              paddingVertical: normalizeHeight(12),
              borderRadius: normalizeFont(10),
            }}>
            <CustomText
              fontSize={15}
              fontType="medium"
              text={`Free Trial`}
              color={AppColors.white}
            />
          </TouchableOpacity> */}
          <TouchableOpacity
            onPress={props.onpressBookNow}
            activeOpacity={activeOpacity}
            style={{
              backgroundColor: AppColors.lightBlueText,
              paddingHorizontal: normalizeWidth(20),
              paddingVertical: normalizeHeight(12),
              borderRadius: normalizeFont(10),
            }}>
            <CustomText
              fontSize={15}
              fontType="medium"
              text={`Book Now`}
              color={AppColors.white}
            />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default BookTeacherProfile;
const style = StyleSheet.create({
  parentView: {
    flex: 1,
    backgroundColor: AppColors.parentbg,
  },
  videoPlayerView: {
    width: '100%',
    height: normalizeHeight(300),
    // backgroundColor: AppColors.transparentBg,
    borderRadius: normalizeWidth(8),
    marginBottom: normalizeHeight(40),
  },
  infoParentView: {
    width: '100%',
  },
  namemainView: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: normalizeWidth(15),
  },

  descriptionView: {
    marginTop: normalizeHeight(15),
    paddingHorizontal: normalizeWidth(15),
  },
  certificationmainView: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: normalizeHeight(15),
    paddingHorizontal: normalizeWidth(15),
  },
  innerViewCert: {
    alignItems: 'flex-start',
  },
  certinnerView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingMainView: {
    width: '100%',
    paddingLeft: normalizeWidth(15),
    marginBottom: normalizeHeight(70),
  },
  renderRatingView: {
    width: normalizeWidth(350),
    minHeight: normalizeHeight(280),
    // backgroundColor: AppColors.backgorundColor,
    marginRight: normalizeWidth(15),
    borderRadius: normalizeFont(6),
    alignItems: 'center',
    paddingHorizontal: normalizeWidth(15),
    paddingVertical: normalizeHeight(20),
    borderColor: AppColors.borderColor,
    borderWidth: 1,
  },
  textInpuViews: {
    marginBottom: normalizeHeight(15),
    // backgroundColor: AppColors.innerCardBg,
    borderRadius: borderRadius,
    marginRight: normalizeWidth(15),
    borderWidth: 1,
    borderColor: AppColors.borderColor,
  },

  dropDownView: {
    borderColor: '#E6E6E6',
    borderWidth: 1,
    paddingLeft: normalizeWidth(13),
    paddingRight: normalizeWidth(13),
    paddingVertical: normalizeHeight(15),
    borderRadius: borderRadius,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eduMainContainer: {
  paddingHorizontal: normalizeWidth(15),
  marginTop: normalizeHeight(20),
},

eduCard: {
  width: '100%',
  borderWidth: 1,
  borderColor: AppColors.borderColor,
  borderRadius: normalizeFont(10),
  padding: normalizeWidth(14),
  backgroundColor: AppColors.white,
  marginBottom: normalizeHeight(15),

  // 🔥 PREMIUM FEEL
  shadowColor: '#000',
  shadowOpacity: 0.05,
  shadowRadius: 8,
  elevation: 3,
},

eduInnerCard: {
  marginTop: normalizeHeight(10),
  borderWidth: 1,
  borderColor: AppColors.lightBlueText,
  borderRadius: normalizeFont(8),
  padding: normalizeWidth(12),
  backgroundColor: '#eef7ff',
},

subjectContainer: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  marginTop: normalizeHeight(10),
},

subjectTag: {
  borderWidth: 1,
  borderColor: AppColors.lightBlueText,
  borderRadius: 20,
  paddingHorizontal: normalizeWidth(12),
  paddingVertical: normalizeHeight(6),
  marginRight: normalizeWidth(8),
  marginBottom: normalizeHeight(8),
  backgroundColor: '#eef7ff',
},
subjectHeaderRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: normalizeHeight(8),
},

subjectDropdown: {
  flexDirection: 'row',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: AppColors.lightBlueText,
  borderRadius: normalizeFont(6),
  paddingHorizontal: normalizeWidth(10),
  paddingVertical: normalizeHeight(6),
  backgroundColor: '#f8fafc',
},

dropdownList: {
  marginTop: normalizeHeight(6),
  borderWidth: 1,
  borderColor: AppColors.borderColor,
  borderRadius: normalizeFont(8),
  backgroundColor: AppColors.white,
},

dropdownItem: {
  paddingVertical: normalizeHeight(10),
  paddingHorizontal: normalizeWidth(10),
  borderBottomWidth: 0.5,
  borderColor: AppColors.borderColor,
},
});
