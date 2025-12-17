import React, {memo, useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  FlatList,
} from 'react-native';
import CustomText from '../common/reuseable/CustomText';
import CurriculumDropdown from '../common/reuseable/CurruculmDropdown';

import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import {AppColors} from '../../constants/AppColors';
import Loader from '../common/reuseable/Loader';
import {Fonts} from '../../constants/AppFonts';
import {activeOpacity, borderRadius} from '../../constants/AppConstants';
import CustomTextInput from '../common/reuseable/CustomTextInput';
import {
  Iavailability,
  ICertification,
  IEducationDetail,
  IGroupedAvailability,
  ITeachingProfileinProfile,
  IUserProfile,
  IUserProfileData,
  IVideoProfile,
} from '../../@types/ApiInterfaces/IDashBoard';
import moment from 'moment';
import ImagePickerPopup from '../common/popups/ImagePickerPopup';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {
  ICertificationType,
  IDegreeType,
  ILanguage,
  ILevel,
  INationnality,
  IPaymentDetail,
  IsubjectProfile,
  ITimeZone,
} from '../../@types/ApiInterfaces/IProfileInterfaces';
import {useIsFocused} from '@react-navigation/native';
import FontAwsome from 'react-native-vector-icons/FontAwesome';
import {IcurrentTimeIndex, IImagepickerCommon} from '../../@types/CommonTypes';
import {CustomDropdown} from '../common/popups/GenderPopup';
import DateTimePicker from '@react-native-community/datetimepicker';
import Feather from 'react-native-vector-icons/Feather';
import {IUser} from '../../@types/ApiInterfaces/IAuthentication';
import YoutubePlayer from 'react-native-youtube-iframe';
import Video from 'react-native-video';
import * as Progress from 'react-native-progress';
import LinearGradient from 'react-native-linear-gradient';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import FeatherIcon from 'react-native-vector-icons/Feather';
import SimpleHeader from '../common/SimpleHeader';
import {ProfileSubjectPopUp} from '../common/popups/ProfileSubjectPopUp';
import PhoneInput from 'react-native-phone-input';
import CountryPicker, {Country} from 'react-native-country-picker-modal';
import {KeyboardAvoidingView} from 'react-native-keyboard-controller';
import {SafeAreaView} from 'react-native-safe-area-context';

interface IProps
  extends IPersonalDetails,
    IEducationDetails,
    ITeachingProfile,
    ICertificationDetails,
    IIVideoProfile,
    IAvailability {
  loading: boolean;
  buttonText: string;
  languages: ILanguage[];
  nationalities: INationnality[];
  deegreTypelist: IDegreeType[];
  subjects: IsubjectProfile[];
  filteredTeacherSubjects: IsubjectProfile[];
  userInfo: IUser | null;
  progress: number;
  certificationtypelist: ICertificationType[];
  selectedDegreeType: IDegreeType;
  selectedCertificationType: ICertificationType;
  isShowDegreeDropDown: boolean;
  isShowCertificationDropDown: boolean;
  isShowTeacherDropDown: boolean;
  levels: ILevel[];
  screenShownumber: number;
  isShowDropDown: string;
  isShowTimeZonePopUp: boolean;
  timeZonelist: ITimeZone[];
  isShowGroupSlotsPopUp: boolean;
  WeekDaysList: {id: number; day: string}[];
  paymentDetails: IPaymentDetail | null;
  onchangePaymentDetails: (text: string, key: keyof IPaymentDetail) => void;
  onpressSave: () => void;
  onhideDegreeDropDown: () => void;
  onhideCertificationDropDown: () => void;
  onhideSubjectDropDown: () => void;
  onPressHidetimeZonepopup: () => void;
  onhideSingleWeekDayPopUp: () => void;
  onhideGroupWeekDayPopUp: () => void;
  onSelectSubject: (id: string) => void;
  onSelectGroupWeekDay: (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => void;
  onSelectSingleWeekDay: (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => void;
  onSelectCertificationtype: (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => void;
  onSelectDegreetype: (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => void;
  onSelectSubjectTProfile: (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => void;
  handleSelectTimeDropDown: (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => void;
  onPressBack: () => void;
}

interface IPersonalDetails extends IImagepickerCommon {
  peronalDetails: IUserProfile | null;
  userProfile: IUserProfileData | null;
  showCalender: boolean;
  userInfo: IUser | null;
  isImagePickerPopupVisible: boolean;
  onpressDropDown: (key: string) => void;
  onPressDate: () => void;
  onChangeDate: (event: any, selectedDate: Date) => void;
  handleSelectDropDownItem: (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => void;
  onhideDropDown: () => void;
  onchangeText: (text: string, key: keyof IUserProfile) => void;
  openGalleryForPasspoertId: () => void;
  openGalleryForDrviningLicense: () => void;
}
interface IEducationDetails extends IRenderEducationalDetails {
  selectedTmeZone: ITimeZone | null;
  educationalDetails: IEducationDetail[];
  onAddanother: () => void;
  openGalleryForEducation: (index: number) => void;
  onPressShowtimeZonepopup: () => void;
}
interface IRenderEducationalDetails {
  userInfo: IUser | null;
  showStartDateCalender: boolean;
  showendDateCalender: boolean;
  startDateIndex: number;
  endDtaeIndex: number;
  onChangeEducation: (
    text: string,
    index: number,
    key: keyof IEducationDetail,
  ) => void;
  onshowDegreeDetailDropDown: (index: number) => void;
  onPresDegreestartDate: (index: number) => void;
  onPresDegreeEndDate: (index: number) => void;
  onChangeDegreeStartDate: (event: any, selectedDate: Date) => void;
  onChangeDegreeEndDate: (event: any, selectedDate: Date) => void;
  openGalleryForEducation: (index: number) => void;
}

interface ICertificationDetails extends IRenderCertificationDetails {
  certificationlist: ICertification[];
  onAddanotherCertification: () => void;
}

interface IRenderCertificationDetails {
  showStartDateCertificationCalender: boolean;
  showendDateCertificationCalender: boolean;
  startDateCertificationIndex: number;
  endDateCertificationIndex: number;

  onChangeCertification: (
    text: string,
    index: number,
    key: keyof ICertification,
  ) => void;
  onshowcertificationDropDown: (index: number) => void;
  onPresCertificationtartDate: (index: number) => void;
  onPresCertificationEndDate: (index: number) => void;
  onChangecertificationStartDate: (event: any, selectedDate: Date) => void;
  onChangeCertificationEndDate: (event: any, selectedDate: Date) => void;
}

interface ITeachingProfile extends IRenderTeachingProfile {
  subjects: IsubjectProfile[];
  teachingProfilelist: ITeachingProfileinProfile[];
}

interface IRenderTeachingProfile {
  selectedSubject: IsubjectProfile;
  subjects: IsubjectProfile[];
  onshowSubjectDropDown: (index: number) => void;
  onchangeTeacherProfileInputs: (
    text: string,
    index: number,
    key: keyof ITeachingProfileinProfile,
  ) => void;
  onRemoveSubject: (id: string, index: number) => void;
}
interface IIVideoProfile extends IRenderVideoProfile {}

interface IRenderVideoProfile {
  videoInfoList: IVideoProfile[];
  openGallery: (index: number, key: 'thumbnail' | 'video') => void;
  onpressDeleteThumbnail: (index: number) => void;
  onchangeVideoProfileInputs: (
    text: string,
    index: number,
    key: keyof IVideoProfile,
  ) => void;
}

interface IAvailability
  extends IAvailabilityCommon,
    IRenderavailabiltySingleCommon,
    IRenderavailabiltyGroupCommon {
  availabiityList: IGroupedAvailability[];
  onPressShowtimeZonepopup: () => void;
}

interface IAvailabilityCommon {
  selectedTmeZone: ITimeZone | null;
}
interface IRenderavailabiltySingle extends IRenderavailabiltySingleCommon {
  item: IGroupedAvailability;
  index: number;
}
interface IRenderavailabiltySingleCommon {
  isShowStarttimeSingle: boolean;
  isShowEndtimeSingle: boolean;
  starttimecurrentindexSingle: IcurrentTimeIndex;
  endtimecurrentindexSingle: IcurrentTimeIndex;
  isShowSingleSlotsPopUp: boolean;

  singleSelectedWeekDay: {id: number; day: string};
  onPressSHowSlotsSingle: () => void;
  onPressStartTimeSingle: (index: number, subIndex: number) => void;
  onSelectStartTimeSingle: (
    day: string,
    subIndex: number,
    event: any,
    time: any,
  ) => void;
  onPressEndTimeSingle: (index: number, subIndex: number) => void;
  onSelectEndTimeSingle: (
    day: string,
    subIndex: number,
    event: any,
    time: any,
  ) => void;
  onPressAddAnotherSingle: (day: string, item: Iavailability) => void;
  onPressAddSlotSingle: () => void;
  onDeleteSingleSlot: (
    day: string,
    subIndex: number,
    item: Iavailability,
  ) => void;
}

interface IRenderavailabiltyGroup extends IRenderavailabiltyGroupCommon {
  item: IGroupedAvailability;
  index: number;
}
interface IRenderavailabiltyGroupCommon {
  isShowStarttimeGroup: boolean;
  isShowEndtimeGroup: boolean;
  starttimecurrentindexGroup: number;
  endtimecurrentindexGroup: number;
  onPressSHowSlotsGroup: () => void;
  onPressAddSlotGroup: () => void;
  groupSelectedWeekDay: {id: number; day: string};
  onPressStartTimeGroup: (index: number) => void;
  onSelectStartTimeGroup: (
    day: string,
    subIndex: number,
    event: any,
    time: any,
  ) => void;
  onPressEndTimeGroup: (index: number) => void;
  onSelectEndTimeGroup: (
    day: string,
    subIndex: number,
    event: any,
    time: any,
  ) => void;
  onPressAddAnotherGroup: (day: string, item: Iavailability) => void;
  onDeleteGroupSlot: (
    day: string,
    subIndex: number,
    item: Iavailability,
  ) => void;
}
const PersonalDetailsSection = memo((props: IPersonalDetails) => {
  return (
    <View
      style={{
        ...styles.innerContainer,
        width: props.userInfo?.roleid === 2 ? '95%' : widthPercentageToDP(90),
      }}>
      <View style={styles.detailsView}>
        <Image
          source={
            props.userInfo?.roleid === 3
              ? require('../../assets/images/subscription/StudentProfileOne.png') // Student
              : props.userInfo?.roleid === 2
              ? require('../../assets/images/subscription/TeacherStepOne.png') // Teacher
              : require('../../assets/images/subscription/ParentProfileOne.png') // Parent
          }
          style={{
            width: normalizeWidth(420),
            height: normalizeWidth(120),
          }}
          resizeMode="contain"
        />
        <View style={styles.userImageShadowView}>
          <TouchableOpacity
            style={{...styles.userImageView}}
            activeOpacity={activeOpacity}
            onPress={props.onImagePickerOpen}>
            {/* <FeatherIcon
              name="camera"
              size={normalizeFont(20)}
              color={AppColors.backgorundColor}
              style={{
                position: 'absolute',
                right: normalizeWidth(10),
                bottom: normalizeHeight(20),
                zIndex: 9999,
              }}
            /> */}
            <View
              style={{
                width: normalizeWidth(40),
                height: normalizeWidth(40),
                backgroundColor: AppColors.backgorundColor,
                borderRadius: 100,
                position: 'absolute',
                right: normalizeWidth(0),
                bottom: normalizeHeight(10),
                zIndex: 9999,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Image
                source={require('../../assets/images/popupicons/cameraIcon.png')}
                style={{
                  width: normalizeWidth(20),
                  height: normalizeWidth(20),
                }}
                resizeMode="contain"
              />
            </View>
            <Image
              resizeMode="cover"
              style={styles.userImage}
              source={
                props.peronalDetails?.imagepath
                  ? {uri: props.peronalDetails?.imagepath}
                  : require('../../assets/images/bottomTab/userprofile.png')
              }
            />
          </TouchableOpacity>
        </View>

        {/* <View style={{paddingVertical:10, marginTop:10}}>
  <Text style={{fontSize:22, fontWeight:"bold", color:AppColors.green}}>
    Tutor with good photos get more students.
  </Text>
   <Text style={{fontSize:18,marginTop:10}}>
    Pick out a well-lit, professional photo and show us your best smile.
  </Text>
</View> */}

        {props.userInfo?.roleid === 2 && (
          <View style={{paddingVertical: 10, marginTop: 10}}>
            <Text
              style={{
                fontSize: 22,
                fontWeight: 'bold',
                color: AppColors.green,
              }}>
              Tutor with good photos get more students.
            </Text>
            <Text style={{fontSize: 18, marginTop: 10}}>
              Pick out a well-lit, professional photo and show us your best
              smile.
            </Text>
          </View>
        )}

        <View style={styles.userInformationView}>
          <CustomText
            text="Personal Information"
            fontSize={normalizeFont(18)}
            color={AppColors.blueText}
            fontType="medium"
            style={{
              marginBottom: normalizeHeight(28),
              marginTop: normalizeHeight(28),
            }}
          />

          <View style={styles.valuesView}>
            <View
              style={{
                flex: 1,
              }}>
              <CustomText
                fontSize={15}
                fontType="medium"
                text={'First Name'}
                color={AppColors.mainHeading}
                style={{
                  marginBottom: normalizeHeight(7),
                  marginLeft: normalizeWidth(10),
                }}
              />
              <View style={styles.textInpuViews}>
                <CustomTextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor:
                        //  props.inputError?.name
                        //   ? AppColors.errorRed
                        //   :
                        AppColors.borderColor,
                    },
                  ]}
                  maxLength={25}
                  placeholder="First name"
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.peronalDetails?.firstname}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangeText(text, 'firstname');
                  }}
                />
              </View>
              {/* last name  */}
              <CustomText
                fontSize={15}
                fontType="medium"
                text={'Last Name'}
                color={AppColors.mainHeading}
                style={{
                  marginBottom: normalizeHeight(7),
                  marginLeft: normalizeWidth(10),
                }}
              />
              <View style={styles.textInpuViews}>
                <CustomTextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor:
                        //  props.inputError?.name
                        //   ? AppColors.errorRed
                        //   :
                        AppColors.borderColor,
                    },
                  ]}
                  maxLength={25}
                  placeholder="Last name"
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.peronalDetails?.lastname}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangeText(text, 'lastname');
                  }}
                />
              </View>
              {/* email */}
              <CustomText
                fontSize={15}
                fontType="medium"
                text={'Email'}
                color={AppColors.mainHeading}
                style={{
                  marginBottom: normalizeHeight(7),
                  marginLeft: normalizeWidth(10),
                }}
              />

              <View style={styles.textInpuViews}>
                <CustomTextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor:
                        //  props.inputError?.name
                        //   ? AppColors.errorRed
                        //   :
                        AppColors.borderColor,
                    },
                  ]}
                  maxLength={25}
                  placeholder="Email"
                  placeholderTextColor={AppColors.placeholderColor}
                  editable={false}
                  value={
                    props.peronalDetails?.email
                      ? props.peronalDetails?.email
                      : props.userInfo?.email
                  }
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangeText(text, 'email');
                  }}
                />
              </View>
              {/* phone number  */}
              {/* <View style={styles.textInpuViews}>
                <CustomTextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor:
                        //  props.inputError?.name
                        //   ? AppColors.errorRed
                        //   :
                        AppColors.borderColor,
                    },
                  ]}
                  maxLength={25}
                  placeholder="Phone Number"
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.peronalDetails?.phonenumber}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangeText(text, 'phonenumber');
                  }}
                />
              </View> */}
              {/* passport id  */}

              {/* <View style={styles.textInpuViews}>
                <CustomTextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor:
                        //  props.inputError?.name
                        //   ? AppColors.errorRed
                        //   :
                        AppColors.borderColor,
                    },
                  ]}
                  maxLength={25}
                  placeholder="Passport Id"
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.peronalDetails?.passportid}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangeText(text, 'passportid');
                  }}
                />
              </View> */}
              {/* driving license  */}
              {/* <View style={styles.textInpuViews}>
                <CustomTextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor:
                        //  props.inputError?.name
                        //   ? AppColors.errorRed
                        //   :
                        AppColors.borderColor,
                    },
                  ]}
                  maxLength={25}
                  placeholder="Driving License"
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.peronalDetails?.drivinglicense}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangeText(text, 'drivinglicense');
                  }}
                />
              </View> */}

              {/* country --------- */}
              {/* <View style={styles.textInpuViews}>
                <TouchableOpacity
                  style={styles.dropDownView}
                  activeOpacity={activeOpacity}
                  onPress={() => {
                    props.onpressDropDown('country');
                  }}>
                  <CustomText
                    fontSize={14}
                    fontType="regular"
                    text={
                      props.peronalDetails?.country
                        ? props.peronalDetails?.country
                        : 'Pakistan'
                    }
                    color={AppColors.black}
                  />
                  <Icon
                    name="arrow-drop-down"
                    size={normalizeFont(25)}
                    color={AppColors.black}
                  />
                </TouchableOpacity>
              </View> */}
              {/* ---nationalit ---- */}
              {/* <View style={styles.textInpuViews}>
                <TouchableOpacity
                  style={styles.dropDownView}
                  activeOpacity={activeOpacity}
                  onPress={() => {
                    props.onpressDropDown('nationality');
                  }}>
                  <CustomText
                    fontSize={14}
                    fontType="regular"
                    text={
                      props.peronalDetails?.nationality
                        ? props.peronalDetails?.nationality
                        : 'Nationality'
                    }
                    color={AppColors.black}
                  />
                  <Icon
                    name="arrow-drop-down"
                    size={normalizeFont(25)}
                    color={AppColors.black}
                  />
                </TouchableOpacity>
              </View> */}
              {/* dob */}
              {/* <View style={styles.textInpuViews}>
                <TouchableOpacity
                  style={styles.dropDownView}
                  activeOpacity={activeOpacity}
                  onPress={props.onPressDate}>
                  <CustomText
                    fontSize={14}
                    fontType="regular"
                    text={
                      props.peronalDetails?.dob
                        ? props.peronalDetails?.dob
                        : 'Date of Birth'
                    }
                    color={AppColors.black}
                  />
                  <FontAwsome
                    name="calendar"
                    size={normalizeFont(15)}
                    color={AppColors.black}
                  />
                </TouchableOpacity>
              </View> */}
              {/* {props.showCalender && (
                <DateTimePicker
                  aria-disabled
                  // value={new Date('2025-06-12')}
                  value={moment(props.peronalDetails?.dob).toDate()}
                  mode="date"
                  display="default"
                  onChange={(event, selectedDate) => {
                    props.onChangeDate(event, selectedDate!);
                  }}
                />
              )} */}
              {/* gender */}
              {/* <View style={styles.textInpuViews}>
                <TouchableOpacity
                  style={styles.dropDownView}
                  activeOpacity={activeOpacity}
                  onPress={() => {
                    props.onpressDropDown('gender');
                  }}>
                  <CustomText
                    fontSize={14}
                    fontType="regular"
                    text={
                      props.peronalDetails?.gender
                        ? props.peronalDetails?.gender
                        : 'Gender'
                    }
                    color={AppColors.black}
                  />
                  <Icon
                    name="arrow-drop-down"
                    size={normalizeFont(25)}
                    color={AppColors.black}
                  />
                </TouchableOpacity>
              </View> */}

              {/* language */}
              {/* <View style={styles.textInpuViews}>
                <TouchableOpacity
                  style={styles.dropDownView}
                  activeOpacity={activeOpacity}
                  onPress={() => {
                    props.onpressDropDown('language');
                  }}>
                  <CustomText
                    fontSize={14}
                    fontType="regular"
                    text={
                      props.peronalDetails?.language
                        ? props.peronalDetails?.language
                        : 'Language'
                    }
                    color={AppColors.black}
                  />
                  <Icon
                    name="arrow-drop-down"
                    size={normalizeFont(25)}
                    color={AppColors.black}
                  />
                </TouchableOpacity>
              </View> */}
              {/* level */}
              {/* <View style={styles.textInpuViews}>
                <TouchableOpacity
                  style={styles.dropDownView}
                  activeOpacity={activeOpacity}
                  onPress={() => {
                    props.onpressDropDown('level');
                  }}>
                  <CustomText
                    fontSize={14}
                    fontType="regular"
                    text={
                      props.peronalDetails?.level
                        ? props.peronalDetails?.level
                        : 'Level'
                    }
                    color={AppColors.black}
                  />
                  <Icon
                    name="arrow-drop-down"
                    size={normalizeFont(25)}
                    color={AppColors.black}
                  />
                </TouchableOpacity>
              </View> */}
              <View
                style={{
                  width: '100%',
                  marginBottom: normalizeHeight(70),
                  marginTop: normalizeHeight(10),
                }}></View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
});

const SubPersonalDetailsSection = memo((props: IPersonalDetails) => {
  const [countryCode, setCountryCode] = useState<string>('PK'); // ISO2 code (cca2)
  const [countryPickerVisible, setCountryPickerVisible] =
    useState<boolean>(false);

  const phoneInputRef = useRef<PhoneInput | null>(null);
  useEffect(() => {
    if (phoneInputRef.current) {
      phoneInputRef.current.selectCountry(
        props.peronalDetails?.phonenumber
          ? props.peronalDetails?.phonenumber
          : countryCode.toLowerCase() + props.peronalDetails?.phonenumber,
      );
    }
  }, [countryCode, props.peronalDetails?.phonenumber]);

  const onSelectCountry = (country: Country): void => {
    setCountryCode(country.cca2);
    // setSelectedCountry(country);
    setCountryPickerVisible(false);

    if (phoneInputRef.current) {
      phoneInputRef.current.selectCountry(country.cca2.toLowerCase());
    }
  };

  const toggleCountryPicker = (): void => {
    setCountryPickerVisible(!countryPickerVisible);
  };

  return (
    <View
      style={{
        ...styles.innerContainer,
        width: props.userInfo?.roleid === 2 ? '95%' : widthPercentageToDP(90),
      }}>
      <View style={styles.detailsView}>
        <Image
          source={
            props.userInfo?.roleid === 3
              ? require('../../assets/images/subscription/StudentProfileOne.png') // Student
              : props.userInfo?.roleid === 2
              ? require('../../assets/images/subscription/TeacherStepOne.png') // Teacher
              : require('../../assets/images/subscription/ParentProfileOne.png') // Parent
          }
          style={{
            width: normalizeWidth(420),
            height: normalizeWidth(120),
          }}
          resizeMode="contain"
        />
        <View style={styles.userInformationView}>
          <CustomText
            text="Personal Information"
            fontSize={normalizeFont(18)}
            color={AppColors.blueText}
            fontType="medium"
            style={{
              marginBottom: normalizeHeight(28),
            }}
          />

          <View style={styles.valuesView}>
            <View
              style={{
                flex: 1,
              }}>
              {/* phone number  */}
              <CustomText
                fontSize={15}
                fontType="medium"
                text={'Phone Number'}
                color={AppColors.mainHeading}
                style={{
                  marginBottom: normalizeHeight(7),
                  marginLeft: normalizeWidth(10),
                }}
              />
              <View style={styles.textInpuViews}>
                <PhoneInput
                  initialCountry={countryCode.toLowerCase()}
                  initialValue={props.peronalDetails?.phonenumber}
                  ref={phoneInputRef}
                  onChangePhoneNumber={(text: string) => {
                    props.onchangeText(text, 'phonenumber');
                  }}
                  onPressFlag={toggleCountryPicker}
                  style={{
                    borderWidth: 1,
                    borderColor: '#E6E6E6',
                    paddingLeft: normalizeWidth(13),
                    paddingRight: normalizeWidth(13),
                    paddingVertical: normalizeHeight(15),
                  }}
                  textStyle={{
                    fontSize: normalizeFont(14),
                    color: AppColors.black,
                    fontFamily: Fonts.regular,
                  }}
                  textProps={{
                    placeholder: 'Enter a phone number...',
                    maxLength: 20, // ✅ limit input length
                    keyboardType: 'phone-pad',
                  }}
                />

                {countryPickerVisible && (
                  <CountryPicker
                    //@ts-ignore
                    countryCode={countryCode}
                    withFilter
                    withFlagButton={false}
                    withCountryNameButton={false}
                    onSelect={onSelectCountry}
                    onClose={() => setCountryPickerVisible(false)}
                    visible={countryPickerVisible}
                  />
                )}

                {/* <CustomTextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor:
                        //  props.inputError?.name
                        //   ? AppColors.errorRed
                        //   :
                        AppColors.borderColor,
                    },
                  ]}
                  maxLength={25}
                  placeholder="Phone Number"
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.peronalDetails?.phonenumber}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangeText(text, 'phonenumber');
                  }}
                /> */}
              </View>
              {/* passport id  */}

              {
                props.userInfo?.roleid === 2 ? (
                  <>
                    <CustomText
                      fontSize={15}
                      fontType="medium"
                      text={'Passport Id'}
                      color={AppColors.mainHeading}
                      style={{
                        marginBottom: normalizeHeight(7),
                        marginLeft: normalizeWidth(10),
                      }}
                    />
                    <View
                      style={{
                        width: '100%',
                        flexDirection: 'row',
                      }}>
                      {/* fix */}
                      <View
                        style={{
                          ...styles.textInpuViews,
                          width: '75%',
                          // width: '80%,',
                          // borderWidth: 0.5,
                        }}>
                        <CustomTextInput
                          style={[
                            styles.textInput,
                            {
                              // borderColor:
                              //  props.inputError?.name
                              //   ? AppColors.errorRed
                              //   :
                              // AppColors.borderColor,
                            },
                          ]}
                          maxLength={25}
                          placeholder="Passport Id"
                          editable={false}
                          placeholderTextColor={AppColors.placeholderColor}
                          value={props.peronalDetails?.passportid}
                          fontFamily="medium"
                          onChangeText={text => {
                            props.onchangeText(text, 'passportid');
                          }}
                        />
                      </View>
                      <TouchableOpacity
                        activeOpacity={activeOpacity}
                        style={{
                          width: normalizeWidth(85),
                          height: normalizeHeight(50),
                          backgroundColor: AppColors.lightBlueText,
                          borderRadius: normalizeWidth(5),
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginTop: normalizeHeight(8),
                          marginLeft: normalizeWidth(10),
                        }}
                        onPress={() => {
                          props.openGalleryForPasspoertId();
                        }}>
                        <CustomText
                          text="Browse"
                          fontSize={normalizeFont(13)}
                          color={AppColors.white}
                          fontType="medium"
                        />
                      </TouchableOpacity>
                    </View>
                  </>
                ) : null
                // <>
                //   {props.userInfo?.roleid === 3 ? null : (
                //     <>
                //       <CustomText
                //         fontSize={15}
                //         fontType="medium"
                //         text={'Passport Id'}
                //         color={AppColors.mainHeading}
                //         style={{
                //           marginBottom: normalizeHeight(7),
                //           marginLeft: normalizeWidth(10),
                //         }}
                //       />
                //       <View style={styles.textInpuViews}>
                //         <CustomTextInput
                //           style={[
                //             styles.textInput,
                //             {
                //               borderColor:
                //                 //  props.inputError?.name
                //                 //   ? AppColors.errorRed
                //                 //   :
                //                 AppColors.borderColor,
                //             },
                //           ]}
                //           maxLength={25}
                //           placeholder="Passport Id"
                //           placeholderTextColor={AppColors.placeholderColor}
                //           value={props.peronalDetails?.passportid}
                //           fontFamily="medium"
                //           onChangeText={text => {
                //             props.onchangeText(text, 'passportid');
                //           }}
                //         />
                //       </View>
                //     </>
                //   )}
                // </>
              }
              {/* driving license  */}

              {
                props.userInfo?.roleid === 2 ? (
                  <>
                    <CustomText
                      fontSize={15}
                      fontType="medium"
                      text={'Driving License'}
                      color={AppColors.mainHeading}
                      style={{
                        marginBottom: normalizeHeight(7),
                        marginLeft: normalizeWidth(10),
                      }}
                    />
                    <View
                      style={{
                        width: '100%',
                        flexDirection: 'row',
                      }}>
                      {/* fix */}
                      <View
                        style={{
                          ...styles.textInpuViews,
                          width: '75%',
                          // width: '80%,',
                          // borderWidth: 0.5,
                        }}>
                        <CustomTextInput
                          style={[
                            styles.textInput,
                            {
                              borderColor:
                                //  props.inputError?.name
                                //   ? AppColors.errorRed
                                //   :
                                AppColors.borderColor,
                            },
                          ]}
                          maxLength={25}
                          editable={false}
                          placeholder="Driving License"
                          placeholderTextColor={AppColors.placeholderColor}
                          value={props.peronalDetails?.drivinglicense}
                          fontFamily="medium"
                          onChangeText={text => {
                            props.onchangeText(text, 'drivinglicense');
                          }}
                        />
                      </View>

                      <TouchableOpacity
                        activeOpacity={activeOpacity}
                        style={{
                          width: normalizeWidth(85),
                          height: normalizeHeight(50),
                          backgroundColor: AppColors.lightBlueText,
                          borderRadius: normalizeWidth(5),
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginTop: normalizeHeight(8),
                          marginLeft: normalizeWidth(10),
                        }}
                        onPress={() => {
                          props.openGalleryForDrviningLicense();
                        }}>
                        <CustomText
                          text="Browse"
                          fontSize={normalizeFont(13)}
                          color={AppColors.white}
                          fontType="medium"
                        />
                      </TouchableOpacity>
                    </View>
                  </>
                ) : null
                // <>
                //   {props.userInfo?.roleid === 3 ? null : (
                //     <>
                //       <CustomText
                //         fontSize={15}
                //         fontType="medium"
                //         text={'Driving License'}
                //         color={AppColors.mainHeading}
                //         style={{
                //           marginBottom: normalizeHeight(7),
                //           marginLeft: normalizeWidth(10),
                //         }}
                //       />
                //       <View style={styles.textInpuViews}>
                //         <CustomTextInput
                //           style={[
                //             styles.textInput,
                //             {
                //               borderColor:
                //                 //  props.inputError?.name
                //                 //   ? AppColors.errorRed
                //                 //   :
                //                 AppColors.borderColor,
                //             },
                //           ]}
                //           maxLength={25}
                //           placeholder="Driving License"
                //           placeholderTextColor={AppColors.placeholderColor}
                //           value={props.peronalDetails?.drivinglicense}
                //           fontFamily="medium"
                //           onChangeText={text => {
                //             props.onchangeText(text, 'drivinglicense');
                //           }}
                //         />
                //       </View>
                //     </>
                //   )}
                // </>
              }

              {/* country --------- */}
              {/* <View style={styles.textInpuViews}>
                <TouchableOpacity
                  style={styles.dropDownView}
                  activeOpacity={activeOpacity}
                  onPress={() => {
                    props.onpressDropDown('country');
                  }}>
                  <CustomText
                    fontSize={14}
                    fontType="regular"
                    text={
                      props.peronalDetails?.country
                        ? props.peronalDetails?.country
                        : 'Pakistan'
                    }
                    color={AppColors.black}
                  />
                  <Icon
                    name="arrow-drop-down"
                    size={normalizeFont(25)}
                    color={AppColors.black}
                  />
                </TouchableOpacity>
              </View> */}
              {/* ---nationalit ---- */}
              <CustomText
                fontSize={15}
                fontType="medium"
                text={'Nationality'}
                color={AppColors.mainHeading}
                style={{
                  marginBottom: normalizeHeight(7),
                  marginLeft: normalizeWidth(10),
                }}
              />
              <View style={styles.textInpuViews}>
                <TouchableOpacity
                  style={styles.dropDownView}
                  activeOpacity={activeOpacity}
                  onPress={() => {
                    props.onpressDropDown('nationality');
                  }}>
                  <CustomText
                    fontSize={14}
                    fontType="regular"
                    text={
                      props.peronalDetails?.nationality
                        ? props.peronalDetails?.nationality
                        : 'Nationality'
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
              {/* dob */}
              <CustomText
                fontSize={15}
                fontType="medium"
                text={'Date Of Birth'}
                color={AppColors.mainHeading}
                style={{
                  marginBottom: normalizeHeight(7),
                  marginLeft: normalizeWidth(10),
                }}
              />
              <View style={styles.textInpuViews}>
                <TouchableOpacity
                  style={styles.dropDownView}
                  activeOpacity={activeOpacity}
                  onPress={props.onPressDate}>
                  <CustomText
                    fontSize={14}
                    fontType="regular"
                    text={
                      props.peronalDetails?.dob
                        ? props.peronalDetails?.dob
                        : 'Date of Birth'
                    }
                    color={AppColors.black}
                  />
                  <FontAwsome
                    name="calendar"
                    size={normalizeFont(15)}
                    color={AppColors.black}
                  />
                </TouchableOpacity>
              </View>
              {props.showCalender && (
                <DateTimePicker
                  aria-disabled
                  // value={new Date('2025-06-12')}
                  value={moment(props.peronalDetails?.dob).toDate()}
                  mode="date"
                  display="default"
                  onChange={(event, selectedDate) => {
                    props.onChangeDate(event, selectedDate!);
                  }}
                />
              )}
              {/* gender */}
              <CustomText
                fontSize={15}
                fontType="medium"
                text={'Gender'}
                color={AppColors.mainHeading}
                style={{
                  marginBottom: normalizeHeight(7),
                  marginLeft: normalizeWidth(10),
                }}
              />
              <View style={styles.textInpuViews}>
                <TouchableOpacity
                  style={styles.dropDownView}
                  activeOpacity={activeOpacity}
                  onPress={() => {
                    props.onpressDropDown('gender');
                  }}>
                  <CustomText
                    fontSize={14}
                    fontType="regular"
                    text={
                      props.peronalDetails?.gender
                        ? props.peronalDetails?.gender
                        : 'Gender'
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

              {props.userInfo?.roleid === 3 && (
                <>
                  <CustomText
                    fontSize={15}
                    fontType="medium"
                    text={'Parent Email'}
                    color={AppColors.mainHeading}
                    style={{
                      marginBottom: normalizeHeight(7),
                      marginLeft: normalizeWidth(10),
                    }}
                  />
                  <View style={styles.textInpuViews}>
                    <CustomTextInput
                      style={[
                        styles.textInput,
                        {
                          borderColor:
                            //  props.inputError?.name
                            //   ? AppColors.errorRed
                            //   :
                            AppColors.borderColor,
                        },
                      ]}
                      maxLength={25}
                      placeholder="Parent Email"
                      placeholderTextColor={AppColors.placeholderColor}
                      value={props.peronalDetails?.parentemail}
                      fontFamily="medium"
                      onChangeText={text => {
                        props.onchangeText(text, 'parentemail');
                      }}
                    />
                  </View>
                </>
              )}

              {/* language */}
              {/* <View style={styles.textInpuViews}>
                <TouchableOpacity
                  style={styles.dropDownView}
                  activeOpacity={activeOpacity}
                  onPress={() => {
                    props.onpressDropDown('language');
                  }}>
                  <CustomText
                    fontSize={14}
                    fontType="regular"
                    text={
                      props.peronalDetails?.language
                        ? props.peronalDetails?.language
                        : 'Language'
                    }
                    color={AppColors.black}
                  />
                  <Icon
                    name="arrow-drop-down"
                    size={normalizeFont(25)}
                    color={AppColors.black}
                  />
                </TouchableOpacity>
              </View> */}
              {/* level */}
              {/* <View style={styles.textInpuViews}>
                <TouchableOpacity
                  style={styles.dropDownView}
                  activeOpacity={activeOpacity}
                  onPress={() => {
                    props.onpressDropDown('level');
                  }}>
                  <CustomText
                    fontSize={14}
                    fontType="regular"
                    text={
                      props.peronalDetails?.level
                        ? props.peronalDetails?.level
                        : 'Level'
                    }
                    color={AppColors.black}
                  />
                  <Icon
                    name="arrow-drop-down"
                    size={normalizeFont(25)}
                    color={AppColors.black}
                  />
                </TouchableOpacity>
              </View> */}
              <CustomText
                fontSize={18}
                fontType="medium"
                text={'Address'}
                color={AppColors.mainHeading}
                style={{
                  marginBottom: normalizeHeight(7),
                  marginLeft: normalizeWidth(10),
                }}
              />

              <CustomText
                fontSize={15}
                fontType="medium"
                text={'Street'}
                color={AppColors.mainHeading}
                style={{
                  marginBottom: normalizeHeight(7),
                  marginLeft: normalizeWidth(10),
                }}
              />
              <View style={styles.textInpuViews}>
                <CustomTextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor:
                        //  props.inputError?.name
                        //   ? AppColors.errorRed
                        //   :
                        AppColors.borderColor,
                    },
                  ]}
                  maxLength={25}
                  placeholder="Street Address"
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.peronalDetails?.street}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangeText(text, 'street');
                  }}
                />
              </View>
              {/* area */}
              <CustomText
                fontSize={15}
                fontType="medium"
                text={'Area'}
                color={AppColors.mainHeading}
                style={{
                  marginBottom: normalizeHeight(7),
                  marginLeft: normalizeWidth(10),
                }}
              />
              <View style={styles.textInpuViews}>
                <CustomTextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor:
                        //  props.inputError?.name
                        //   ? AppColors.errorRed
                        //   :
                        AppColors.borderColor,
                    },
                  ]}
                  maxLength={25}
                  placeholder="Area"
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.peronalDetails?.area}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangeText(text, 'area');
                  }}
                />
              </View>
              {/* postcode  */}
              <CustomText
                fontSize={15}
                fontType="medium"
                text={'Postcode'}
                color={AppColors.mainHeading}
                style={{
                  marginBottom: normalizeHeight(7),
                  marginLeft: normalizeWidth(10),
                }}
              />
              <View style={styles.textInpuViews}>
                <CustomTextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor:
                        //  props.inputError?.name
                        //   ? AppColors.errorRed
                        //   :
                        AppColors.borderColor,
                    },
                  ]}
                  maxLength={25}
                  placeholder="Phone Number"
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.peronalDetails?.postcode}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangeText(text, 'postcode');
                  }}
                />
              </View>

              <CustomText
                fontSize={15}
                fontType="medium"
                text={'City'}
                color={AppColors.mainHeading}
                style={{
                  marginBottom: normalizeHeight(7),
                  marginLeft: normalizeWidth(10),
                }}
              />
              <View style={styles.textInpuViews}>
                <CustomTextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor:
                        //  props.inputError?.name
                        //   ? AppColors.errorRed
                        //   :
                        AppColors.borderColor,
                    },
                  ]}
                  maxLength={25}
                  placeholder="City"
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.peronalDetails?.city}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangeText(text, 'city');
                  }}
                />
              </View>
              <View
                style={{
                  width: '100%',
                  marginBottom: normalizeHeight(70),
                  marginTop: normalizeHeight(10),
                }}></View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
});
const RenderEducationDEtails = memo(
  ({
    item,
    index,
    ...props
  }: {item: IEducationDetail; index: number} & IRenderEducationalDetails) => {
    return (
      <>
        {/* university */}
        <CustomText
          fontSize={15}
          fontType="medium"
          text={
            props.userInfo?.roleid === 3
              ? 'Which school are you studying at?'
              : 'University'
          }
          color={AppColors.mainHeading}
          style={{
            marginBottom: normalizeHeight(7),
            marginLeft: normalizeWidth(10),
          }}
        />
        <View style={styles.textInpuViews}>
          <CustomTextInput
            style={[
              styles.textInput,
              {
                borderColor:
                  //  props.inputError?.name
                  //   ? AppColors.errorRed
                  //   :
                  AppColors.borderColor,
              },
            ]}
            maxLength={25}
            placeholder={
              props.userInfo?.roleid === 3 ? 'School Name' : 'University'
            }
            placeholderTextColor={AppColors.placeholderColor}
            value={item.university}
            fontFamily="medium"
            onChangeText={text => {
              props.onChangeEducation(text, index, 'university');
            }}
          />
        </View>
        {/* degree type */}
        {/* degree type */}

        <>
          <CustomText
            fontSize={15}
            fontType="medium"
            text={
              props.userInfo?.roleid === 3
                ? 'Which year group or grade are you in ?'
                : 'Select Degree'
            }
            color={AppColors.mainHeading}
            style={{
              marginBottom: normalizeHeight(7),
              marginLeft: normalizeWidth(10),
            }}
          />

          <View style={styles.textInpuViews}>
            <TouchableOpacity
              style={styles.dropDownView}
              activeOpacity={activeOpacity}
              onPress={() => {
                props.onshowDegreeDetailDropDown(index);
              }}>
              <CustomText
                fontSize={14}
                fontType="regular"
                text={
                  props.userInfo?.roleid === 3
                    ? item.degree
                      ? `Year ${item.degree}`
                      : 'Select Year'
                    : item.degreetype
                    ? item.degreetype
                    : 'Select Degree'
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
        </>

        {/* Degreee */}
        {props.userInfo?.roleid !== 3 && (
          <>
            <CustomText
              fontSize={15}
              fontType="medium"
              text={'Degree'}
              color={AppColors.mainHeading}
              style={{
                marginBottom: normalizeHeight(7),
                marginLeft: normalizeWidth(10),
              }}
            />
            <View style={styles.textInpuViews}>
              <CustomTextInput
                style={[
                  styles.textInput,
                  {
                    borderColor:
                      //  props.inputError?.name
                      //   ? AppColors.errorRed
                      //   :
                      AppColors.borderColor,
                  },
                ]}
                maxLength={25}
                placeholder={
                  props.userInfo?.roleid === 3
                    ? 'Class Name'
                    : item.degree
                    ? item.degree
                    : 'Degree'
                }
                placeholderTextColor={AppColors.placeholderColor}
                value={item.degree}
                fontFamily="medium"
                onChangeText={text => {
                  props.onChangeEducation(text, index, 'degree');
                }}
              />
            </View>
          </>
        )}
        {/* Specialisation */}
        <CustomText
          fontSize={15}
          fontType="medium"
          text={
            props.userInfo?.roleid === 3
              ? 'Which curriculum are you studying'
              : 'Specialisation'
          }
          color={AppColors.mainHeading}
          style={{
            marginBottom: normalizeHeight(7),
            marginLeft: normalizeWidth(10),
          }}
        />
        <CurriculumDropdown
          value={item.Specialisation}
          onSelect={selectedValue =>
            props.onChangeEducation(selectedValue, index, 'Specialisation')
          }
        />
        <CustomText
          fontSize={15}
          fontType="medium"
          text={'Teaching Qualification Certificate'}
          color={AppColors.mainHeading}
          style={{
            marginBottom: normalizeHeight(7),
            marginLeft: normalizeWidth(10),
            marginTop: normalizeHeight(15),
          }}
        />
        {/* start date  */}
        {/* <View style={styles.textInpuViews}>
          <TouchableOpacity
            style={styles.dropDownView}
            activeOpacity={activeOpacity}
            onPress={() => {
              props.onPresDegreestartDate(index);
            }}>
            <CustomText
              fontSize={14}
              fontType="regular"
              text={item.startdate ? item.startdate : 'YYYY/MM/DD'}
              color={AppColors.black}
            />
            <FontAwsome
              name="calendar"
              size={normalizeFont(15)}
              color={AppColors.black}
            />
          </TouchableOpacity>
        </View> */}
        {/* {props.showStartDateCalender && props.startDateIndex === index && (
          <DateTimePicker
            aria-disabled
            // value={new Date('2025-06-12')}
            value={moment(item.startdate).toDate()}
            mode="date"
            display="default"
            onChange={(event, selectedDate) => {
              props.onChangeDegreeStartDate(event, selectedDate!);
            }}
          />
        )} */}

        {/*end date */}
        {/* <View style={styles.textInpuViews}>
          <TouchableOpacity
            style={styles.dropDownView}
            activeOpacity={activeOpacity}
            onPress={() => {
              props.onPresDegreeEndDate(index);
            }}>
            <CustomText
              fontSize={14}
              fontType="regular"
              text={item.enddate ? item.enddate : 'YYYY/MM/DD'}
              color={AppColors.black}
            />
            <FontAwsome
              name="calendar"
              size={normalizeFont(15)}
              color={AppColors.black}
            />
          </TouchableOpacity>
        </View>
        {props.showendDateCalender && props.endDtaeIndex === index && (
          <DateTimePicker
            aria-disabled
            // value={new Date('2025-06-12')}
            value={moment(item.enddate).toDate()}
            mode="date"
            display="default"
            onChange={(event, selectedDate) => {
              props.onChangeDegreeEndDate(event, selectedDate!);
            }}
          />
        )} */}
        {/* brwose func */}
        {props.userInfo?.roleid === 2 && (
          <View
            style={{
              ...styles.textInpuViews,
              backgroundColor: AppColors.parentbg,
              borderWidth: 0,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Text
              style={[
                styles.textInput,
                {
                  borderColor: AppColors.borderColor,
                  marginTop: normalizeHeight(10),
                  width: '60%',
                  fontSize: normalizeFont(11),
                  // backgroundColor: 'red',
                },
              ]}>
              {item.docpath ? item.docpath : 'Upload Documnet (max size 20MB)'}
            </Text>
            <TouchableOpacity
              activeOpacity={activeOpacity}
              style={{
                width: normalizeWidth(85),
                height: normalizeHeight(50),
                backgroundColor: AppColors.lightBlueText,
                borderRadius: normalizeWidth(5),
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: normalizeHeight(8),
                marginLeft: normalizeWidth(10),
              }}
              onPress={() => {
                props.openGalleryForEducation(index);
              }}>
              <CustomText
                text="Browse"
                fontSize={normalizeFont(13)}
                color={AppColors.white}
                fontType="medium"
              />
            </TouchableOpacity>
          </View>
        )}
        <View
          style={{
            width: '100%',
            height: 1.5,
            backgroundColor: AppColors.borderColor,
            marginVertical: normalizeHeight(30),
          }}></View>
      </>
    );
  },
);
const EducationalDetails = memo((props: IEducationDetails) => {
  return (
    <View style={styles.innerContainer}>
      <Image
        source={require('../../assets/images/subscription/StudentProfileTwo.png')}
        style={{
          width: normalizeWidth(420),
          height: normalizeWidth(120),
        }}
        resizeMode="contain"
      />
      <View style={styles.userInformationView}>
        {props.userInfo?.roleid === 3 && (
          <>
            <CustomText
              text="Is this your current time zone?"
              fontSize={normalizeFont(16)}
              color={AppColors.mainHeading}
              fontType="medium"
              style={{width: '100%', marginBottom: normalizeHeight(20)}}
            />
            <CustomText
              text={
                props.selectedTmeZone?.timezone
                  ? props.selectedTmeZone?.timezone
                  : 'Select TimeZone'
              }
              fontSize={normalizeFont(18)}
              color={AppColors.black}
              fontType="medium"
              style={{
                width: '100%',
                backgroundColor: AppColors.borderColor,
                textAlign: 'center',
                paddingVertical: normalizeHeight(10),
                marginBottom: normalizeHeight(20),
              }}
            />
            <View style={styles.textInpuViews}>
              <TouchableOpacity
                style={styles.dropDownView}
                activeOpacity={activeOpacity}
                onPress={() => {
                  props.onPressShowtimeZonepopup();
                }}>
                <CustomText
                  fontSize={14}
                  fontType="regular"
                  text={
                    props.selectedTmeZone?.timezone
                      ? props.selectedTmeZone?.timezone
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
          </>
        )}
        <View style={styles.educationheader}>
          <CustomText
            text="Educational  Details"
            fontSize={normalizeFont(18)}
            color={AppColors.mainHeading}
            fontType="medium"
          />
          <TouchableOpacity
            activeOpacity={activeOpacity}
            onPress={props.onAddanother}
            style={styles.addanotherbtn}>
            <Feather
              name="plus"
              size={normalizeFont(10)}
              color={AppColors.white}
            />
            <CustomText
              text={'Add another'}
              fontSize={11}
              fontType="regular"
              color={AppColors.white}
              style={{
                marginLeft: normalizeWidth(3),
              }}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.valuesView}>
          <FlatList
            data={props.educationalDetails}
            renderItem={({item, index}) => {
              return (
                <RenderEducationDEtails
                  userInfo={props.userInfo}
                  item={item}
                  index={index}
                  endDtaeIndex={props.endDtaeIndex}
                  startDateIndex={props.startDateIndex}
                  showStartDateCalender={props.showStartDateCalender}
                  showendDateCalender={props.showendDateCalender}
                  onChangeEducation={props.onChangeEducation}
                  onshowDegreeDetailDropDown={props.onshowDegreeDetailDropDown}
                  onPresDegreeEndDate={props.onPresDegreeEndDate}
                  onPresDegreestartDate={props.onPresDegreestartDate}
                  onChangeDegreeEndDate={props.onChangeDegreeEndDate}
                  onChangeDegreeStartDate={props.onChangeDegreeStartDate}
                  openGalleryForEducation={props.openGalleryForEducation}
                />
              );
            }}
          />
        </View>
      </View>
    </View>
  );
});
const RenderCertificationDEtails = memo(
  ({
    item,
    index,
    ...props
  }: {item: ICertification; index: number} & IRenderCertificationDetails) => {
    return (
      <>
        {/* university */}
        <View style={styles.textInpuViews}>
          <CustomTextInput
            style={[
              styles.textInput,
              {
                borderColor:
                  //  props.inputError?.name
                  //   ? AppColors.errorRed
                  //   :
                  AppColors.borderColor,
              },
            ]}
            maxLength={25}
            placeholder="Certification"
            placeholderTextColor={AppColors.placeholderColor}
            value={item.subject}
            fontFamily="medium"
            onChangeText={text => {
              props.onChangeCertification(text, index, 'subject');
            }}
          />
        </View>
        {/* degree type */}
        <View style={styles.textInpuViews}>
          <TouchableOpacity
            style={styles.dropDownView}
            activeOpacity={activeOpacity}
            onPress={() => {
              props.onshowcertificationDropDown(index);
            }}>
            <CustomText
              fontSize={14}
              fontType="regular"
              text={item.type ? item.type : 'Select Type'}
              color={AppColors.black}
            />
            <Icon
              name="arrow-drop-down"
              size={normalizeFont(25)}
              color={AppColors.black}
            />
          </TouchableOpacity>
        </View>
        {/* Degreee */}
        <View style={styles.textInpuViews}>
          <CustomTextInput
            style={[
              styles.textInput,
              {
                borderColor:
                  //  props.inputError?.name
                  //   ? AppColors.errorRed
                  //   :
                  AppColors.borderColor,
              },
            ]}
            maxLength={25}
            placeholder="Degree"
            placeholderTextColor={AppColors.placeholderColor}
            value={item.description ?? 'Description'}
            fontFamily="medium"
            onChangeText={text => {
              props.onChangeCertification(text, index, 'description');
            }}
          />
        </View>
        {/* Specialisation */}
        <View style={styles.textInpuViews}>
          <CustomTextInput
            style={[
              styles.textInput,
              {
                borderColor:
                  //  props.inputError?.name
                  //   ? AppColors.errorRed
                  //   :
                  AppColors.borderColor,
              },
            ]}
            maxLength={25}
            placeholder="Specialisation"
            placeholderTextColor={AppColors.placeholderColor}
            value={item.issuedby ?? 'Issued By'}
            fontFamily="medium"
            onChangeText={text => {
              props.onChangeCertification(text, index, 'issuedby');
            }}
          />
        </View>
        {/* start date  */}
        <View style={styles.textInpuViews}>
          <TouchableOpacity
            style={styles.dropDownView}
            activeOpacity={activeOpacity}
            onPress={() => {
              props.onPresCertificationtartDate(index);
            }}>
            <CustomText
              fontSize={14}
              fontType="regular"
              text={item.startdate ? item.startdate : 'YYYY/MM/DD'}
              color={AppColors.black}
            />
            <FontAwsome
              name="calendar"
              size={normalizeFont(15)}
              color={AppColors.black}
            />
          </TouchableOpacity>
        </View>
        {props.showStartDateCertificationCalender &&
          props.startDateCertificationIndex === index && (
            <DateTimePicker
              aria-disabled
              value={moment(item.startdate).toDate()}
              mode="date"
              display="default"
              onChange={(event, selectedDate) => {
                props.onChangecertificationStartDate(event, selectedDate!);
              }}
            />
          )}

        {/*end date */}
        <View style={styles.textInpuViews}>
          <TouchableOpacity
            style={styles.dropDownView}
            activeOpacity={activeOpacity}
            onPress={() => {
              props.onPresCertificationEndDate(index);
            }}>
            <CustomText
              fontSize={14}
              fontType="regular"
              text={item.enddate ? item.enddate : 'YYYY/MM/DD'}
              color={AppColors.black}
            />
            <FontAwsome
              name="calendar"
              size={normalizeFont(15)}
              color={AppColors.black}
            />
          </TouchableOpacity>
        </View>
        {props.showendDateCertificationCalender &&
          props.endDateCertificationIndex === index && (
            <DateTimePicker
              aria-disabled
              value={moment(item.enddate).toDate()}
              mode="date"
              display="default"
              onChange={(event, selectedDate) => {
                props.onChangeCertificationEndDate(event, selectedDate!);
              }}
            />
          )}
        <View
          style={{
            width: '100%',
            height: 1.5,
            backgroundColor: AppColors.borderColor,
            marginVertical: normalizeHeight(30),
          }}></View>
      </>
    );
  },
);
const CerificationsDetails = memo((props: ICertificationDetails) => {
  return (
    <View style={styles.innerContainer}>
      <View style={styles.userInformationView}>
        <View style={styles.educationheader}>
          <CustomText
            text="Certifications"
            fontSize={normalizeFont(18)}
            color={AppColors.mainHeading}
            fontType="medium"
          />
          <TouchableOpacity
            activeOpacity={activeOpacity}
            onPress={props.onAddanotherCertification}
            style={styles.addanotherbtn}>
            <Feather
              name="plus"
              size={normalizeFont(10)}
              color={AppColors.white}
            />
            <CustomText
              text={'Add another'}
              fontSize={11}
              fontType="regular"
              color={AppColors.white}
              style={{
                marginLeft: normalizeWidth(3),
              }}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.valuesView}>
          <FlatList
            data={props.certificationlist}
            renderItem={({item, index}) => {
              return (
                <RenderCertificationDEtails
                  item={item}
                  index={index}
                  showStartDateCertificationCalender={
                    props.showStartDateCertificationCalender
                  }
                  showendDateCertificationCalender={
                    props.showendDateCertificationCalender
                  }
                  endDateCertificationIndex={props.endDateCertificationIndex}
                  startDateCertificationIndex={
                    props.startDateCertificationIndex
                  }
                  onChangeCertification={props.onChangeCertification}
                  onshowcertificationDropDown={
                    props.onshowcertificationDropDown
                  }
                  onPresCertificationtartDate={
                    props.onPresCertificationtartDate
                  }
                  onPresCertificationEndDate={props.onPresCertificationEndDate}
                  onChangecertificationStartDate={
                    props.onChangecertificationStartDate
                  }
                  onChangeCertificationEndDate={
                    props.onChangeCertificationEndDate
                  }
                />
              );
            }}
          />
        </View>
      </View>
    </View>
  );
});

const RenderTeachingProfile = memo(
  ({
    item,
    index,
    ...props
  }: {
    item: ITeachingProfileinProfile;
    index: number;
  } & IRenderTeachingProfile) => {
    const getSubjectName = (id: string) => {
      const result = props.subjects.find(finditem => finditem.id === id);
      return result?.subjectname ?? '';
    };
    return (
      <>
        <View
          style={{
            ...styles.textInpuViews,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          {item.subjectid &&
            item.subjectid.split(',').length > 0 &&
            props.subjects.length > 0 && (
              <View
                style={{
                  width: '80%',
                  flexDirection: 'row',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                }}>
                {item.subjectid.split(',').map(subitem => {
                  return (
                    <TouchableOpacity
                      onPress={() => {
                        props.onRemoveSubject(subitem, index);
                      }}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        backgroundColor: AppColors.borderColor,
                        paddingHorizontal: normalizeWidth(10),
                        marginLeft: normalizeWidth(15),
                        marginTop: normalizeHeight(5),
                      }}
                      activeOpacity={1}>
                      <CustomText
                        fontSize={14}
                        fontType="regular"
                        text={getSubjectName(subitem)}
                        color={AppColors.black}
                      />
                      <Feather
                        name="x"
                        size={normalizeFont(15)}
                        color={AppColors.black}
                        style={{
                          marginLeft: normalizeWidth(5),
                        }}
                      />
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}

          {(!item.subjectid || props.subjects.length === 0) && (
            <CustomText
              fontSize={14}
              fontType="regular"
              text={'Select Type'}
              color={AppColors.black}
              style={{
                paddingLeft: normalizeWidth(15),
              }}
            />
          )}
          {/* {item.subjectid && item.subjectid.split(',').length > 0 && ( */}
          <TouchableOpacity
            style={styles.dropDownView}
            activeOpacity={activeOpacity}
            onPress={() => {
              props.onshowSubjectDropDown(index);
            }}>
            <Icon
              name="arrow-drop-down"
              size={normalizeFont(25)}
              color={AppColors.black}
            />
          </TouchableOpacity>
          {/* )} */}
        </View>
        {/* introduce yourself */}

        <View
          style={{
            ...styles.textInpuViews,
            backgroundColor: AppColors.parentbg,
            borderWidth: 0,
          }}>
          <CustomText
            text="Introduce Yourself"
            fontSize={normalizeFont(16)}
            color={AppColors.black}
            fontType="medium"
            style={{width: '100%', marginBottom: normalizeHeight(8)}}
          />
          <CustomText
            text="Introduction"
            fontSize={normalizeFont(14)}
            color={AppColors.placeholderColor}
            fontType="medium"
            style={{width: '100%', marginBottom: normalizeHeight(1)}}
          />
          <CustomTextInput
            style={[
              styles.textInput,
              {
                borderColor:
                  //  props.inputError?.name
                  //   ? AppColors.errorRed
                  //   :
                  AppColors.borderColor,
              },
            ]}
            maxLength={400}
            placeholder="Lets Get to Know You"
            placeholderTextColor={AppColors.placeholderColor}
            value={item.intro}
            fontFamily="medium"
            onChangeText={text => {
              props.onchangeTeacherProfileInputs(text, index, 'intro');
            }}
          />
          <CustomText
            fontSize={12}
            fontType="regular"
            text={'Max 400 words'}
            color={AppColors.lightBlueText}
            style={{
              marginBottom: normalizeHeight(7),
              marginLeft: normalizeWidth(10),
              textAlign: 'right',
              marginTop: normalizeHeight(5),
              marginRight: normalizeWidth(10),
            }}
          />
        </View>
        {/* teaching exp */}
        <View
          style={{
            ...styles.textInpuViews,
            backgroundColor: AppColors.parentbg,
            borderWidth: 0,
          }}>
          <CustomText
            text="Teaching Experience"
            fontSize={normalizeFont(16)}
            color={AppColors.black}
            fontType="medium"
            style={{width: '100%', marginBottom: normalizeHeight(8)}}
          />
          <CustomText
            text="Teaching Experience"
            fontSize={normalizeFont(12)}
            color={AppColors.placeholderColor}
            fontType="medium"
            style={{width: '100%', marginBottom: normalizeHeight(1)}}
          />
          <CustomTextInput
            style={[
              styles.textInput,
              {
                borderColor:
                  //  props.inputError?.name
                  //   ? AppColors.errorRed
                  //   :
                  AppColors.borderColor,
              },
            ]}
            maxLength={400}
            placeholder="Tell us Little About Your Teaching and Tutoring Experience"
            placeholderTextColor={AppColors.placeholderColor}
            value={item.teachexp}
            fontFamily="medium"
            onChangeText={text => {
              props.onchangeTeacherProfileInputs(text, index, 'teachexp');
            }}
          />
          <CustomText
            fontSize={12}
            fontType="regular"
            text={'Max 400 words'}
            color={AppColors.lightBlueText}
            style={{
              marginBottom: normalizeHeight(7),
              marginLeft: normalizeWidth(10),
              textAlign: 'right',
              marginTop: normalizeHeight(5),
              marginRight: normalizeWidth(10),
            }}
          />
        </View>
        {/* motivate  */}
        <View
          style={{
            ...styles.textInpuViews,
            backgroundColor: AppColors.parentbg,
            borderWidth: 0,
          }}>
          <CustomText
            text="Motivate Potential Students"
            fontSize={normalizeFont(16)}
            color={AppColors.black}
            fontType="medium"
            style={{width: '100%', marginBottom: normalizeHeight(8)}}
          />
          <CustomText
            text="Motivation Description"
            fontSize={normalizeFont(12)}
            color={AppColors.placeholderColor}
            fontType="medium"
            style={{width: '100%', marginBottom: normalizeHeight(1)}}
          />
          <CustomTextInput
            style={[
              styles.textInput,
              {
                borderColor:
                  //  props.inputError?.name
                  //   ? AppColors.errorRed
                  //   :
                  AppColors.borderColor,
              },
            ]}
            maxLength={400}
            placeholder="How do You Motivate Your Students ?"
            placeholderTextColor={AppColors.placeholderColor}
            value={item.motivedesc}
            fontFamily="medium"
            onChangeText={text => {
              props.onchangeTeacherProfileInputs(text, index, 'motivedesc');
            }}
          />
          <CustomText
            fontSize={12}
            fontType="regular"
            text={'Max 400 words'}
            color={AppColors.lightBlueText}
            style={{
              marginBottom: normalizeHeight(7),
              marginLeft: normalizeWidth(10),
              textAlign: 'right',
              marginTop: normalizeHeight(5),
              marginRight: normalizeWidth(10),
            }}
          />
        </View>
        {/* catchy headline  */}
        <View
          style={{
            ...styles.textInpuViews,
            backgroundColor: AppColors.parentbg,
            borderWidth: 0,
          }}>
          <CustomText
            text="Write a Catchy Headline"
            fontSize={normalizeFont(16)}
            color={AppColors.black}
            fontType="medium"
            style={{width: '100%', marginBottom: normalizeHeight(8)}}
          />
          <CustomText
            text="Headline"
            fontSize={normalizeFont(12)}
            color={AppColors.placeholderColor}
            fontType="medium"
            style={{width: '100%', marginBottom: normalizeHeight(1)}}
          />
          <CustomTextInput
            style={[
              styles.textInput,
              {
                borderColor:
                  //  props.inputError?.name
                  //   ? AppColors.errorRed
                  //   :
                  AppColors.borderColor,
              },
            ]}
            maxLength={400}
            placeholder="Write Something Fun and Interesting About Yourself"
            placeholderTextColor={AppColors.placeholderColor}
            value={item.headline}
            fontFamily="medium"
            onChangeText={text => {
              props.onchangeTeacherProfileInputs(text, index, 'headline');
            }}
          />
          <CustomText
            fontSize={12}
            fontType="regular"
            text={'Max 400 words'}
            color={AppColors.lightBlueText}
            style={{
              marginBottom: normalizeHeight(7),
              marginLeft: normalizeWidth(10),
              textAlign: 'right',
              marginTop: normalizeHeight(5),
              marginRight: normalizeWidth(10),
            }}
          />
          <View
            style={{
              width: '100%',
              height: 1.5,
              backgroundColor: AppColors.borderColor,
              marginTop: normalizeHeight(25),
              marginBottom: normalizeHeight(15),
            }}></View>
        </View>
      </>
    );
  },
);

const TeachingProfile = memo((props: ITeachingProfile) => {
  return (
    <View
      style={{
        ...styles.innerContainer,
        width: normalizeWidth(440),
        paddingHorizontal: normalizeWidth(15),
      }}>
      <View style={{...styles.userInformationView}}>
        <Image
          source={require('../../assets/images/subscription/TeacherStep3.png')}
          style={{
            width: normalizeWidth(420),
            height: normalizeWidth(120),
          }}
          resizeMode="contain"
        />
        <View
          style={{
            // width: normalizeWidth(300),
            marginBottom: normalizeHeight(28),
          }}>
          <CustomText
            text="Teaching Profile"
            fontSize={normalizeFont(18)}
            color={AppColors.blueText}
            fontType="medium"
            style={{width: '100%'}}
          />
        </View>
        <View style={styles.valuesView}>
          <FlatList
            data={props.teachingProfilelist}
            renderItem={({item, index}) => {
              return (
                <RenderTeachingProfile
                  item={item}
                  index={index}
                  subjects={props.subjects}
                  selectedSubject={props.selectedSubject}
                  onchangeTeacherProfileInputs={
                    props.onchangeTeacherProfileInputs
                  }
                  onshowSubjectDropDown={props.onshowSubjectDropDown}
                  onRemoveSubject={props.onRemoveSubject}
                />
              );
            }}
          />
        </View>
      </View>
    </View>
  );
});

const RenderVideoProfile = memo(
  ({
    item,
    index,
    ...props
  }: {
    item: IVideoProfile;
    index: number;
  } & IRenderVideoProfile) => {
    const isFocused = useIsFocused();
    return (
      <>
        <CustomText
          text="Please add a horizontal video intro of upto 2 mins."
          fontSize={normalizeFont(16)}
          color={AppColors.black}
          fontType="medium"
          style={{width: '100%'}}
        />
        <CustomText
          text="Introduce yourself to your students in English language as your course offers."
          fontSize={normalizeFont(14)}
          color={AppColors.black}
          fontType="medium"
          style={{
            width: '80%',
            marginTop: normalizeHeight(10),
            marginBottom: normalizeHeight(20),
          }}
        />
        {/* upload button */}
        <TouchableOpacity
          style={{
            width: normalizeWidth(120),
            paddingVertical: normalizeHeight(7),
            backgroundColor: AppColors.lightBlueText,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: normalizeWidth(5),
            marginBottom: normalizeHeight(25),
          }}
          activeOpacity={activeOpacity}
          onPress={() => {
            props.openGallery(index, 'video');
          }}>
          <CustomText
            fontSize={14}
            fontType="regular"
            text={'Upload Video'}
            color={AppColors.white}
          />
        </TouchableOpacity>

        {/* video player  */}
        <View
          style={{
            width: '100%',
            height: normalizeHeight(260),
            backgroundColor: AppColors.transparentBg,
            borderRadius: normalizeWidth(8),
            marginBottom: normalizeHeight(40),
          }}>
          {item.videopath.includes('youtube') ? (
            <YoutubePlayer
              height={normalizeHeight(260)}
              play={false}
              videoId={extractYouTubeId(item.videopath)}
              // onChangeState={onStateChange}
            />
          ) : (
            <Video
              source={{
                uri: item.videopath,
              }}
              style={{width: '100%', height: normalizeHeight(260)}}
              controls
              resizeMode="cover"
              paused={!isFocused}
            />
          )}
        </View>

        {/* video link */}
        <View
          style={{
            ...styles.textInpuViews,
            backgroundColor: AppColors.parentbg,
            borderWidth: 0,
          }}>
          <CustomText
            text="Or paste a link to your video"
            fontSize={normalizeFont(16)}
            color={AppColors.black}
            fontType="medium"
            style={{width: '100%', marginBottom: normalizeHeight(8)}}
          />
          <CustomText
            text="Video Link"
            fontSize={normalizeFont(14)}
            color={AppColors.placeholderColor}
            fontType="medium"
            style={{width: '100%', marginBottom: normalizeHeight(1)}}
          />
          <CustomTextInput
            style={[
              styles.textInput,
              {
                borderColor:
                  //  props.inputError?.name
                  //   ? AppColors.errorRed
                  //   :
                  AppColors.borderColor,
              },
            ]}
            maxLength={25}
            placeholder="https:\/\/youtube.com\/watch?v=k3rRr"
            placeholderTextColor={AppColors.placeholderColor}
            value={item.videolink}
            fontFamily="medium"
            onChangeText={text => {
              props.onchangeVideoProfileInputs(text, index, 'videolink');
            }}
          />
        </View>
        {/* thumbnail */}
        <View
          style={{
            ...styles.textInpuViews,
            backgroundColor: AppColors.parentbg,
            borderWidth: 0,
          }}>
          <CustomText
            text="Upload a thumbnail (optional)"
            fontSize={normalizeFont(16)}
            color={AppColors.black}
            fontType="medium"
            style={{width: '100%', marginBottom: normalizeHeight(8)}}
          />
          <CustomText
            text="Thumbnail"
            fontSize={normalizeFont(14)}
            color={AppColors.placeholderColor}
            fontType="medium"
            style={{width: '100%', marginBottom: normalizeHeight(1)}}
          />
          <View
            style={{
              ...styles.textInpuViews,
              backgroundColor: AppColors.parentbg,
              borderWidth: 0,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Text
              style={[
                styles.textInput,
                {
                  borderColor: AppColors.borderColor,
                  marginTop: normalizeHeight(10),
                  width: '100%',
                  fontSize: normalizeFont(11),
                  // backgroundColor: 'red',
                },
              ]}>
              {item.thumbnails
                ? item.thumbnails
                : 'Upload Documnet (max size 20MB)'}
            </Text>
          </View>
          <View
            style={{
              width: '100%',
              flexDirection: 'row',
              alignItems: 'center',
              marginLeft: normalizeWidth(10),
              marginTop: normalizeHeight(10),
            }}>
            <TouchableOpacity
              activeOpacity={activeOpacity}
              style={{
                width: normalizeWidth(85),
                height: normalizeHeight(45),
                backgroundColor: AppColors.lightBlueText,
                borderRadius: normalizeWidth(5),
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: normalizeWidth(12),
              }}
              onPress={() => {
                props.openGallery(index, 'thumbnail');
              }}>
              <CustomText
                text="Browse"
                fontSize={normalizeFont(13)}
                color={AppColors.white}
                fontType="medium"
              />
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={activeOpacity}
              style={{
                borderWidth: 0.6,
                borderColor: '#fff',
                paddingHorizontal: 5,
                paddingVertical: normalizeHeight(5),
              }}
              onPress={() => {
                props.onpressDeleteThumbnail(index);
              }}>
              <FontAwsome
                name="trash"
                size={normalizeFont(24)}
                color={AppColors.black}
              />
            </TouchableOpacity>
          </View>
        </View>
        {/* short descrip   */}
        <View
          style={{
            ...styles.textInpuViews,
            backgroundColor: AppColors.parentbg,
            borderWidth: 0,
          }}>
          <CustomText
            text="Write a short description (optional)"
            fontSize={normalizeFont(16)}
            color={AppColors.black}
            fontType="medium"
            style={{width: '100%', marginBottom: normalizeHeight(8)}}
          />
          <CustomText
            text="Description"
            fontSize={normalizeFont(14)}
            color={AppColors.placeholderColor}
            fontType="medium"
            style={{width: '100%', marginBottom: normalizeHeight(1)}}
          />
          <CustomTextInput
            style={[
              styles.textInput,
              {
                borderColor:
                  //  props.inputError?.name
                  //   ? AppColors.errorRed
                  //   :
                  AppColors.borderColor,
              },
            ]}
            maxLength={25}
            placeholder="Please write here"
            placeholderTextColor={AppColors.placeholderColor}
            value={item.description}
            fontFamily="medium"
            onChangeText={text => {
              props.onchangeVideoProfileInputs(text, index, 'description');
            }}
          />
        </View>
      </>
    );
  },
);
const VideoProfile = memo((props: IIVideoProfile) => {
  return (
    <View
      style={{
        ...styles.innerContainer,
        width: normalizeWidth(440),
        paddingHorizontal: normalizeWidth(15),
      }}>
      <View style={{...styles.userInformationView}}>
        <Image
          source={require('../../assets/images/subscription/TeacherStep4.png')}
          style={{
            width: normalizeWidth(420),
            height: normalizeWidth(120),
          }}
          resizeMode="contain"
        />
        <View
          style={{
            // width: normalizeWidth(300),
            marginBottom: normalizeHeight(28),
          }}>
          <CustomText
            text="Video Introduction"
            fontSize={normalizeFont(18)}
            color={AppColors.blueText}
            fontType="medium"
            style={{width: '100%'}}
          />
        </View>
        <View style={styles.valuesView}>
          <FlatList
            data={props.videoInfoList}
            contentContainerStyle={{
              paddingBottom: normalizeHeight(100),
            }}
            renderItem={({item, index}) => {
              return (
                <RenderVideoProfile
                  item={item}
                  index={index}
                  videoInfoList={props.videoInfoList}
                  onchangeVideoProfileInputs={props.onchangeVideoProfileInputs}
                  openGallery={props.openGallery}
                  onpressDeleteThumbnail={props.onpressDeleteThumbnail}
                />
              );
            }}
          />
        </View>
      </View>
    </View>
  );
});
const extractYouTubeId = (url: string): string | null => {
  const match = url.match(/(?:youtube\.com\/.*[?&]v=|youtu\.be\/)([^&\n?#]+)/);
  return match ? match[1] : null;
};
const RenderAvailabiltySingle = memo((props: IRenderavailabiltySingle) => {
  return (
    <>
      {props.item.slots.map((subItem, subIndex) => {
        return (
          <>
            {subItem.isGroup === '0' && (
              <View style={{width: '100%', marginTop: normalizeHeight(30)}}>
                <View
                  style={{
                    width: '100%',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    // backgroundColor: 'pink',
                  }}>
                  <View>
                    <CustomText
                      text={subItem.day}
                      fontSize={normalizeFont(18)}
                      color={AppColors.black}
                      fontType="medium"
                      style={{width: '100%'}}
                    />
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginRight: normalizeWidth(8),
                    }}>
                    <TouchableOpacity
                      activeOpacity={activeOpacity}
                      style={{
                        width: normalizeWidth(100),
                        height: normalizeHeight(35),
                        marginLeft: normalizeWidth(10),
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderRadius: normalizeFont(5),
                        borderWidth: 0.6,
                        borderColor: AppColors.lightBlueText,
                        backgroundColor: AppColors.lightBlueText,
                      }}
                      onPress={() => {
                        props.onPressAddAnotherSingle(subItem.day, subItem);
                      }}>
                      <CustomText
                        fontSize={14}
                        fontType="regular"
                        text={'Add Another'}
                        color={AppColors.white}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity
                      activeOpacity={activeOpacity}
                      style={{
                        width: normalizeWidth(70),
                        height: normalizeHeight(35),
                        marginLeft: normalizeWidth(10),
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderRadius: normalizeFont(5),
                        borderWidth: 0.6,
                        borderColor: AppColors.borderColor,
                      }}
                      onPress={() => {
                        props.onDeleteSingleSlot(
                          subItem.day,
                          subIndex,
                          subItem,
                        );
                      }}>
                      <CustomText
                        fontSize={14}
                        fontType="regular"
                        text={'Delete'}
                        color={AppColors.black}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
                <View
                  style={{
                    width: '100%',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: normalizeHeight(25),
                  }}>
                  <TouchableOpacity
                    activeOpacity={activeOpacity}
                    onPress={() => {
                      props.onPressStartTimeSingle(props.index, subIndex);
                    }}
                    style={{
                      width: '45%',
                      borderColor: AppColors.borderColor,
                      borderWidth: 0.6,
                      alignItems: 'center',
                      paddingVertical: normalizeHeight(13),
                      justifyContent: 'space-between',
                      borderRadius: normalizeFont(6),
                      margin: 1,
                      flexDirection: 'row',
                      paddingHorizontal: normalizeWidth(10),
                    }}>
                    <CustomText
                      text={moment(subItem.timefrom, 'HH:mm').format('hh:mm A')}
                      fontSize={normalizeFont(18)}
                      color={AppColors.black}
                      fontType="medium"
                    />

                    <Feather
                      name="clock"
                      size={normalizeFont(16)}
                      color={AppColors.black}
                    />
                  </TouchableOpacity>
                  {props.isShowStarttimeSingle &&
                    props.index === props.starttimecurrentindexSingle.index &&
                    subIndex === props.starttimecurrentindexSingle.subIndex && (
                      <DateTimePicker
                        testID="timePicker"
                        value={
                          subItem.timefrom
                            ? moment(subItem.timefrom, 'HH:mm').toDate()
                            : new Date()
                        }
                        mode="time"
                        is24Hour={false}
                        display="default"
                        onChange={(event, selectedDate) => {
                          props.onSelectStartTimeSingle(
                            subItem.day,
                            subIndex,
                            event,
                            selectedDate,
                          );
                        }}
                      />
                    )}
                  <TouchableOpacity
                    activeOpacity={activeOpacity}
                    onPress={() => {
                      props.onPressEndTimeSingle(props.index, subIndex);
                    }}
                    style={{
                      width: '45%',
                      borderColor: AppColors.borderColor,
                      borderWidth: 0.6,
                      alignItems: 'center',
                      paddingVertical: normalizeHeight(13),
                      justifyContent: 'space-between',
                      borderRadius: normalizeFont(6),
                      margin: 1,
                      flexDirection: 'row',
                      paddingHorizontal: normalizeWidth(10),
                    }}>
                    <CustomText
                      text={moment(subItem.timeto, 'HH:mm').format('hh:mm A')}
                      fontSize={normalizeFont(18)}
                      color={AppColors.black}
                      fontType="medium"
                    />

                    <Feather
                      name="clock"
                      size={normalizeFont(16)}
                      color={AppColors.black}
                    />
                  </TouchableOpacity>
                  {props.isShowEndtimeSingle &&
                    props.endtimecurrentindexSingle.index === props.index &&
                    props.endtimecurrentindexSingle.subIndex === subIndex && (
                      <DateTimePicker
                        testID="timePicker"
                        value={
                          subItem.timeto
                            ? moment(subItem.timeto, 'HH:mm').toDate()
                            : new Date()
                        }
                        mode="time"
                        is24Hour={false}
                        display="default"
                        onChange={(event, selectedDate) => {
                          props.onSelectEndTimeSingle(
                            subItem.day,
                            subIndex,
                            event,
                            selectedDate,
                          );
                        }}
                      />
                    )}
                </View>
              </View>
            )}
          </>
        );
      })}
    </>
  );
});
const RenderAvailabiltyGroup = memo((props: IRenderavailabiltyGroup) => {
  return (
    <>
      {props.item.slots.map((subItem, subIndex) => {
        return (
          <>
            {subItem.isGroup === '1' && (
              <View style={{width: '100%', marginTop: normalizeHeight(30)}}>
                <View
                  style={{
                    width: '100%',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    // backgroundColor: 'pink',
                  }}>
                  <View>
                    <CustomText
                      text={subItem.day}
                      fontSize={normalizeFont(18)}
                      color={AppColors.mainHeading}
                      fontType="medium"
                      style={{width: '100%'}}
                    />
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginRight: normalizeWidth(8),
                    }}>
                    <TouchableOpacity
                      activeOpacity={activeOpacity}
                      style={{
                        width: normalizeWidth(100),
                        height: normalizeHeight(35),
                        marginLeft: normalizeWidth(10),
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderRadius: normalizeFont(5),
                        borderWidth: 0.6,
                        borderColor: AppColors.lightBlueText,
                        backgroundColor: AppColors.lightBlueText,
                      }}
                      onPress={() => {
                        props.onPressAddAnotherGroup(subItem.day, subItem);
                      }}>
                      <CustomText
                        fontSize={14}
                        fontType="regular"
                        text={'Add Another'}
                        color={AppColors.white}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity
                      activeOpacity={activeOpacity}
                      style={{
                        width: normalizeWidth(70),
                        height: normalizeHeight(35),
                        marginLeft: normalizeWidth(10),
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderRadius: normalizeFont(5),
                        borderWidth: 0.6,
                        borderColor: AppColors.borderColor,
                      }}
                      onPress={() => {
                        props.onDeleteGroupSlot(subItem.day, subIndex, subItem);
                      }}>
                      <CustomText
                        fontSize={14}
                        fontType="regular"
                        text={'Delete'}
                        color={AppColors.black}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
                <View
                  style={{
                    width: '100%',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: normalizeHeight(25),
                  }}>
                  <TouchableOpacity
                    activeOpacity={activeOpacity}
                    onPress={() => {
                      props.onPressStartTimeGroup(subIndex);
                    }}
                    style={{
                      width: '45%',
                      borderColor: AppColors.borderColor,
                      borderWidth: 0.6,
                      alignItems: 'center',
                      paddingVertical: normalizeHeight(13),
                      justifyContent: 'space-between',
                      borderRadius: normalizeFont(6),
                      margin: 1,
                      flexDirection: 'row',
                      paddingHorizontal: normalizeWidth(10),
                    }}>
                    <CustomText
                      text={moment(subItem.timefrom, 'HH:mm').format('hh:mm A')}
                      fontSize={normalizeFont(18)}
                      color={AppColors.black}
                      fontType="medium"
                    />

                    <Feather
                      name="clock"
                      size={normalizeFont(16)}
                      color={AppColors.black}
                    />
                  </TouchableOpacity>
                  {props.isShowStarttimeGroup &&
                    subIndex === props.starttimecurrentindexGroup && (
                      <DateTimePicker
                        testID="timePicker"
                        value={
                          subItem.timefrom
                            ? moment(subItem.timefrom, 'HH:mm').toDate()
                            : new Date()
                        }
                        mode="time"
                        is24Hour={false}
                        display="default"
                        onChange={(event, selectedDate) => {
                          props.onSelectStartTimeGroup(
                            subItem.day,
                            subIndex,
                            event,
                            selectedDate,
                          );
                        }}
                      />
                    )}
                  <TouchableOpacity
                    activeOpacity={activeOpacity}
                    onPress={() => {
                      props.onPressEndTimeGroup(subIndex);
                    }}
                    style={{
                      width: '45%',
                      borderColor: AppColors.borderColor,
                      borderWidth: 0.6,
                      alignItems: 'center',
                      paddingVertical: normalizeHeight(13),
                      justifyContent: 'space-between',
                      borderRadius: normalizeFont(6),
                      margin: 1,
                      flexDirection: 'row',
                      paddingHorizontal: normalizeWidth(10),
                    }}>
                    <CustomText
                      text={moment(subItem.timeto, 'HH:mm').format('hh:mm A')}
                      fontSize={normalizeFont(18)}
                      color={AppColors.black}
                      fontType="medium"
                    />

                    <Feather
                      name="clock"
                      size={normalizeFont(16)}
                      color={AppColors.black}
                    />
                  </TouchableOpacity>
                  {props.isShowEndtimeGroup &&
                    props.endtimecurrentindexGroup === subIndex && (
                      <DateTimePicker
                        testID="timePicker"
                        value={
                          subItem.timeto
                            ? moment(subItem.timeto, 'HH:mm').toDate()
                            : new Date()
                        }
                        mode="time"
                        is24Hour={false}
                        display="default"
                        onChange={(event, selectedDate) => {
                          props.onSelectEndTimeGroup(
                            subItem.day,
                            subIndex,
                            event,
                            selectedDate,
                          );
                        }}
                      />
                    )}
                </View>
              </View>
            )}
          </>
        );
      })}
    </>
  );
});

const Availabilitysection = memo((props: IAvailability) => {
  return (
    <View
      style={{
        ...styles.innerContainer,
        width: normalizeWidth(440),
        paddingHorizontal: normalizeWidth(15),
      }}>
      <Image
        source={require('../../assets/images/subscription/TeacherStep5.png')}
        style={{
          width: normalizeWidth(420),
          height: normalizeWidth(120),
        }}
        resizeMode="contain"
      />
      <CustomText
        text="Availability"
        fontSize={normalizeFont(18)}
        color={AppColors.blueText}
        fontType="medium"
        style={{width: '100%'}}
      />

      <CustomText
        text="Is this your current time zone?"
        fontSize={normalizeFont(16)}
        color={AppColors.mainHeading}
        fontType="medium"
        style={{width: '100%', marginBottom: normalizeHeight(20)}}
      />
      <CustomText
        text={
          props.selectedTmeZone?.timezone
            ? props.selectedTmeZone?.timezone
            : 'Select TimeZone'
        }
        fontSize={normalizeFont(18)}
        color={AppColors.black}
        fontType="medium"
        style={{
          width: '100%',
          backgroundColor: AppColors.borderColor,
          textAlign: 'center',
          paddingVertical: normalizeHeight(10),
          marginBottom: normalizeHeight(20),
        }}
      />
      <View style={styles.textInpuViews}>
        <TouchableOpacity
          style={styles.dropDownView}
          activeOpacity={activeOpacity}
          onPress={() => {
            props.onPressShowtimeZonepopup();
          }}>
          <CustomText
            fontSize={14}
            fontType="regular"
            text={
              props.selectedTmeZone?.timezone
                ? props.selectedTmeZone?.timezone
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
          width: '100%',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: normalizeHeight(35),
        }}>
        <CustomText
          text="Set Your Availability"
          fontSize={normalizeFont(18)}
          color={AppColors.mainHeading}
          fontType="medium"
          style={{
            marginBottom: normalizeHeight(20),
          }}
        />
      </View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: normalizeHeight(15),
          marginBottom: normalizeHeight(25),
        }}>
        <TouchableOpacity
          activeOpacity={activeOpacity}
          style={{
            width: normalizeWidth(150),
            height: normalizeHeight(35),
            marginLeft: normalizeWidth(10),
            alignItems: 'center',
            borderRadius: normalizeFont(5),
            borderWidth: 0.6,
            borderColor: AppColors.borderColor,
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingHorizontal: normalizeWidth(10),
          }}
          onPress={props.onPressSHowSlotsSingle}>
          <CustomText
            fontSize={14}
            fontType="regular"
            text={props.singleSelectedWeekDay.day}
            color={AppColors.black}
            style={{}}
          />
          <Feather
            name="chevron-down"
            size={normalizeFont(20)}
            color={AppColors.black}
          />
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={activeOpacity}
          style={{
            width: normalizeWidth(100),
            height: normalizeHeight(35),
            marginLeft: normalizeWidth(10),
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: normalizeFont(5),
            borderWidth: 0.6,
            borderColor: AppColors.borderColor,
            backgroundColor: AppColors.blueText,
          }}
          onPress={props.onPressAddSlotSingle}>
          <CustomText
            fontSize={14}
            fontType="regular"
            text={'Add Slot'}
            color={AppColors.white}
          />
        </TouchableOpacity>
      </View>

      <FlatList
        data={props.availabiityList}
        renderItem={({item, index}) => {
          return (
            <RenderAvailabiltySingle
              item={item}
              index={index}
              starttimecurrentindexSingle={props.starttimecurrentindexSingle}
              endtimecurrentindexSingle={props.endtimecurrentindexSingle}
              isShowEndtimeSingle={props.isShowEndtimeSingle}
              isShowStarttimeSingle={props.isShowStarttimeSingle}
              onPressEndTimeSingle={props.onPressEndTimeSingle}
              onPressStartTimeSingle={props.onPressStartTimeSingle}
              onSelectEndTimeSingle={props.onSelectEndTimeSingle}
              onSelectStartTimeSingle={props.onSelectStartTimeSingle}
              onDeleteSingleSlot={props.onDeleteSingleSlot}
              onPressAddAnotherSingle={props.onPressAddAnotherSingle}
              isShowSingleSlotsPopUp={props.isShowSingleSlotsPopUp}
              singleSelectedWeekDay={props.singleSelectedWeekDay}
              onPressSHowSlotsSingle={props.onPressSHowSlotsSingle}
              onPressAddSlotSingle={props.onPressAddSlotSingle}
            />
          );
        }}
        contentContainerStyle={{
          paddingBottom: normalizeHeight(50),
        }}
      />
      <CustomText
        text="Set Your Group Session Availability"
        fontSize={normalizeFont(18)}
        color={AppColors.mainHeading}
        fontType="medium"
        style={{width: '100%'}}
      />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: normalizeHeight(15),
          marginBottom: normalizeHeight(10),
        }}>
        <TouchableOpacity
          activeOpacity={activeOpacity}
          style={{
            width: normalizeWidth(150),
            height: normalizeHeight(35),
            marginLeft: normalizeWidth(10),
            alignItems: 'center',
            borderRadius: normalizeFont(5),
            borderWidth: 0.6,
            borderColor: AppColors.borderColor,
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingHorizontal: normalizeWidth(10),
          }}
          onPress={props.onPressSHowSlotsGroup}>
          <CustomText
            fontSize={14}
            fontType="regular"
            text={props.groupSelectedWeekDay.day}
            color={AppColors.black}
            style={{}}
          />
          <Feather
            name="chevron-down"
            size={normalizeFont(20)}
            color={AppColors.black}
          />
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={activeOpacity}
          style={{
            width: normalizeWidth(100),
            height: normalizeHeight(35),
            marginLeft: normalizeWidth(10),
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: normalizeFont(8),
            borderWidth: 0.6,
            borderColor: AppColors.borderColor,
          }}
          onPress={props.onPressAddSlotGroup}>
          <CustomText
            fontSize={14}
            fontType="regular"
            text={'Add Slot'}
            color={AppColors.black}
          />
        </TouchableOpacity>
      </View>
      <FlatList
        data={props.availabiityList}
        renderItem={({item, index}) => {
          return (
            <RenderAvailabiltyGroup
              item={item}
              index={index}
              onPressEndTimeGroup={props.onPressEndTimeGroup}
              onPressStartTimeGroup={props.onPressStartTimeGroup}
              onSelectEndTimeGroup={props.onSelectEndTimeGroup}
              onSelectStartTimeGroup={props.onSelectStartTimeGroup}
              endtimecurrentindexGroup={props.endtimecurrentindexGroup}
              isShowEndtimeGroup={props.isShowEndtimeGroup}
              isShowStarttimeGroup={props.isShowStarttimeGroup}
              starttimecurrentindexGroup={props.starttimecurrentindexGroup}
              onDeleteGroupSlot={props.onDeleteGroupSlot}
              onPressAddAnotherGroup={props.onPressAddAnotherGroup}
              groupSelectedWeekDay={props.groupSelectedWeekDay}
              onPressAddSlotGroup={props.onPressAddSlotGroup}
              onPressSHowSlotsGroup={props.onPressSHowSlotsGroup}
            />
          );
        }}
        contentContainerStyle={{
          paddingBottom: normalizeHeight(100),
        }}
      />
    </View>
  );
});
interface IPaymentDetsila {
  paymentDetails: IPaymentDetail;
  onchangePaymentDetails: (text: string, key: keyof IPaymentDetail) => void;
}
const PaymentSectionRender = memo((props: IPaymentDetsila) => {
  const [selectedCurrency, setSelectedCurrency] = useState('AED');
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [hourlyRate, setHourlyRate] = useState('');

  const currencies = ['AED', 'USD', 'GBP', 'EUR'];

  const toggleDropdown = () => {
    setDropdownVisible(!dropdownVisible);
  };

  const selectCurrency = (item: string) => {
    setSelectedCurrency(item);
    setDropdownVisible(false);
  };
  return (
    <View style={styles.innerContainer}>
      <Image
        source={require('../../assets/images/subscription/TeacherStep6.png')}
        style={{
          width: normalizeWidth(400),
          height: normalizeWidth(120),
          marginTop: normalizeHeight(-18),
        }}
        resizeMode="contain"
      />
      <View style={styles.detailsView}>
        <View style={styles.userInformationView}>
          <View>
            {/* <View 
          style={{ alignItems: 'center', justifyContent: 'center' }}>
  <Image
    source={require('../../assets/images/subscription/pricing.png')}
    style={{
      width: normalizeWidth(180),
      height: normalizeHeight(180),
      resizeMode: 'contain',
    }}
  />
</View> */}

            <CustomText
              text="Let's Talk About Money!"
              fontSize={normalizeFont(18)}
              color={AppColors.black}
              fontType="bold"
              style={{
                marginBottom: normalizeHeight(10),
              }}
            />

            <CustomText
              text="We want to earn money with you, not from you."
              fontSize={normalizeFont(16)}
              color={AppColors.black}
              fontType="bold"
              style={{
                marginBottom: normalizeHeight(10),
              }}
            />
            <CustomText
              text="You tell us how much you want to earn for your time and expertise."
              fontSize={normalizeFont(14)}
              color={AppColors.black}
              fontType="medium"
              style={{
                marginBottom: normalizeHeight(0),
              }}
            />
            <CustomText
              text="We charge the student a fee, so the price they see on our website is higher than your hourly rate."
              fontSize={normalizeFont(14)}
              color={AppColors.black}
              fontType="medium"
              style={{
                marginBottom: normalizeHeight(10),
              }}
            />
            <View style={{marginBottom: normalizeHeight(25)}}>
              {/* Currency Dropdown */}
              <View style={{}}>
                <CustomText
                  fontSize={15}
                  fontType="medium"
                  text={'Select Currency'}
                  color={AppColors.mainHeading}
                  style={{
                    marginBottom: normalizeHeight(7),
                    marginLeft: normalizeWidth(10),
                  }}
                />

                {/* Custom Dropdown */}
                <TouchableOpacity
                  activeOpacity={activeOpacity}
                  onPress={toggleDropdown}
                  style={styles.dropdownButton}>
                  <CustomText
                    fontSize={14}
                    fontType="regular"
                    text={selectedCurrency}
                    color={AppColors.black}
                  />
                </TouchableOpacity>

                {dropdownVisible && (
                  <View style={styles.dropdownList}>
                    <FlatList
                      data={currencies}
                      keyExtractor={item => item}
                      renderItem={({item}) => (
                        <TouchableOpacity
                          activeOpacity={activeOpacity}
                          style={styles.dropdownItem}
                          onPress={() => selectCurrency(item)}>
                          <CustomText
                            fontSize={14}
                            fontType="regular"
                            text={item}
                            color={AppColors.black}
                          />
                        </TouchableOpacity>
                      )}
                    />
                  </View>
                )}
              </View>

              {/* Hourly Rate Input */}
              <View style={{}}>
                <CustomText
                  fontSize={15}
                  fontType="medium"
                  text={'Expected Minimum Session Per Hour Rate'}
                  color={AppColors.mainHeading}
                  style={{
                    marginBottom: normalizeHeight(7),
                    marginLeft: normalizeWidth(10),
                  }}
                />
                <CustomTextInput
                  style={[
                    styles.textInput,
                    {borderColor: AppColors.borderColor},
                  ]}
                  keyboardType="numeric"
                  placeholder="Minimum Hourly Rate"
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.paymentDetails.hourlyrate}
                  fontFamily="medium"
                  onChangeText={text =>
                    props.onchangePaymentDetails(text, 'hourlyrate')
                  }
                />
              </View>
            </View>
          </View>
          <CustomText
            text="Payment Details"
            fontSize={normalizeFont(18)}
            color={AppColors.blueText}
            fontType="medium"
            style={{
              marginBottom: normalizeHeight(28),
            }}
          />

          <View style={styles.valuesView}>
            <View
              style={{
                flex: 1,
              }}>
              <CustomText
                fontSize={15}
                fontType="medium"
                text={'Account Title'}
                color={AppColors.mainHeading}
                style={{
                  marginBottom: normalizeHeight(7),
                  marginLeft: normalizeWidth(10),
                }}
              />
              <View style={styles.textInpuViews}>
                <CustomTextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor:
                        //  props.inputError?.name
                        //   ? AppColors.errorRed
                        //   :
                        AppColors.borderColor,
                    },
                  ]}
                  maxLength={25}
                  placeholder="Enter Account Title"
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.paymentDetails.accounttitle}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangePaymentDetails(text, 'accounttitle');
                  }}
                />
              </View>
              {/* last name  */}
              <CustomText
                fontSize={15}
                fontType="medium"
                text={'Bank Name'}
                color={AppColors.mainHeading}
                style={{
                  marginBottom: normalizeHeight(7),
                  marginLeft: normalizeWidth(10),
                }}
              />
              <View style={styles.textInpuViews}>
                <CustomTextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor:
                        //  props.inputError?.name
                        //   ? AppColors.errorRed
                        //   :
                        AppColors.borderColor,
                    },
                  ]}
                  maxLength={25}
                  placeholder="Enter Bank Name"
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.paymentDetails.bankname}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangePaymentDetails(text, 'bankname');
                  }}
                />
              </View>
              {/* email */}
              <CustomText
                fontSize={15}
                fontType="medium"
                text={'Bank Account Number'}
                color={AppColors.mainHeading}
                style={{
                  marginBottom: normalizeHeight(7),
                  marginLeft: normalizeWidth(10),
                }}
              />

              <View style={styles.textInpuViews}>
                <CustomTextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor:
                        //  props.inputError?.name
                        //   ? AppColors.errorRed
                        //   :
                        AppColors.borderColor,
                    },
                  ]}
                  maxLength={25}
                  placeholder="Enter Bank Account Number"
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.paymentDetails.bankaccountno}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangePaymentDetails(text, 'bankaccountno');
                  }}
                />
              </View>
              {/* IBAN  */}
              <CustomText
                fontSize={15}
                fontType="medium"
                text={'IBAN'}
                color={AppColors.mainHeading}
                style={{
                  marginBottom: normalizeHeight(7),
                  marginLeft: normalizeWidth(10),
                }}
              />
              <View style={styles.textInpuViews}>
                <CustomTextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor:
                        //  props.inputError?.name
                        //   ? AppColors.errorRed
                        //   :
                        AppColors.borderColor,
                    },
                  ]}
                  maxLength={25}
                  placeholder="Enter IBAN"
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.paymentDetails.iban}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangePaymentDetails(text, 'iban');
                  }}
                />
              </View>

              {/* Sort code  */}

              <CustomText
                fontSize={15}
                fontType="medium"
                text={'Sort Code'}
                color={AppColors.mainHeading}
                style={{
                  marginBottom: normalizeHeight(7),
                  marginLeft: normalizeWidth(10),
                }}
              />
              <View style={styles.textInpuViews}>
                <CustomTextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor:
                        //  props.inputError?.name
                        //   ? AppColors.errorRed
                        //   :
                        AppColors.borderColor,
                    },
                  ]}
                  maxLength={25}
                  placeholder="Enter Sort code"
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.paymentDetails.sortcode}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangePaymentDetails(text, 'sortcode');
                  }}
                />
              </View>

              {/* Swift code  */}
              <CustomText
                fontSize={15}
                fontType="medium"
                text={'Swift Code'}
                color={AppColors.mainHeading}
                style={{
                  marginBottom: normalizeHeight(7),
                  marginLeft: normalizeWidth(10),
                }}
              />
              <View style={styles.textInpuViews}>
                <CustomTextInput
                  style={[
                    styles.textInput,
                    {
                      borderColor:
                        //  props.inputError?.name
                        //   ? AppColors.errorRed
                        //   :
                        AppColors.borderColor,
                    },
                  ]}
                  maxLength={25}
                  placeholder="Enter Swift Code"
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.paymentDetails.sortcode}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangePaymentDetails(text, 'sortcode');
                  }}
                />
              </View>

              <View
                style={{
                  width: '100%',
                  marginBottom: normalizeHeight(70),
                  marginTop: normalizeHeight(10),
                }}></View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
});

const CompleteProfile = (props: IProps) => {
  return (
    <SafeAreaView edges={['top']} style={{flex: 1}}>
      <View style={styles.container}>
        <Loader loading={props.loading} isnotTransparent />
        <SimpleHeader title={'Profile'} onPressBack={props.onPressBack} />
        <ImagePickerPopup
          isImagePickerPopupVisible={props.isImagePickerPopupVisible}
          onChangeImagePressed={props.onChangeImagePressed}
          onImagePickerPopupClose={props.onImagePickerPopupClose}
        />
        <CustomDropdown<INationnality>
          isVisible={props.isShowDropDown === 'nationality'}
          data={props.nationalities}
          labelKey="nationality"
          selectedItem={{
            id: props.peronalDetails?.nationalityid?.toString() ?? '',
            nationality: props.peronalDetails?.nationality ?? '',
          }}
          onSelect={props.handleSelectDropDownItem}
          placeholder=""
          onhideDropDown={props.onhideDropDown}
        />
        <CustomDropdown<ILanguage>
          isVisible={props.isShowDropDown === 'language'}
          data={props.languages}
          labelKey="language"
          selectedItem={{
            id: props.peronalDetails?.languageid?.toString() ?? '',
            language: props.peronalDetails?.language ?? '',
          }}
          onSelect={props.handleSelectDropDownItem}
          placeholder=""
          onhideDropDown={props.onhideDropDown}
        />
        <CustomDropdown<ILevel>
          isVisible={props.isShowDropDown === 'level'}
          data={props.levels}
          labelKey="level"
          selectedItem={{
            id: props.peronalDetails?.levelid?.toString() ?? '',
            level: props.peronalDetails?.level ?? '',
          }}
          onSelect={props.handleSelectDropDownItem}
          placeholder=""
          onhideDropDown={props.onhideDropDown}
        />

        <CustomDropdown<{id: string; gender: string}>
          isVisible={props.isShowDropDown === 'gender'}
          data={[
            {id: '1', gender: 'Male'},
            {id: '2', gender: 'Female'},
          ]}
          labelKey="gender"
          selectedItem={{
            id: props.peronalDetails?.gender === 'Male' ? '1' : '2',
            gender: props.peronalDetails?.gender ?? '',
          }}
          onSelect={props.handleSelectDropDownItem}
          placeholder=""
          onhideDropDown={props.onhideDropDown}
        />
        <CustomDropdown<IDegreeType>
          isVisible={props.isShowDegreeDropDown}
          data={props.deegreTypelist}
          addYear={props.userInfo?.roleid === 3}
          labelKey="title"
          selectedItem={props.selectedDegreeType}
          onSelect={props.onSelectDegreetype}
          placeholder=""
          onhideDropDown={props.onhideDegreeDropDown}
        />
        <CustomDropdown<ICertificationType>
          isVisible={props.isShowCertificationDropDown}
          data={props.certificationtypelist}
          labelKey="title"
          selectedItem={props.selectedCertificationType}
          onSelect={props.onSelectCertificationtype}
          placeholder=""
          onhideDropDown={props.onhideCertificationDropDown}
        />
        <ProfileSubjectPopUp<IsubjectProfile>
          isVisible={props.isShowTeacherDropDown}
          data={props.filteredTeacherSubjects}
          labelKey="subjectname"
          selectedItem={props.selectedSubject}
          onSelectSubject={props.onSelectSubject}
          placeholder=""
          onhideDropDown={props.onhideCertificationDropDown}
        />
        <CustomDropdown<{id: number; day: string}>
          isVisible={props.isShowSingleSlotsPopUp}
          data={props.WeekDaysList}
          labelKey="day"
          selectedItem={props.singleSelectedWeekDay}
          onSelect={props.onSelectSingleWeekDay}
          placeholder=""
          onhideDropDown={props.onhideSingleWeekDayPopUp}
        />

        <CustomDropdown<{id: number; day: string}>
          isVisible={props.isShowGroupSlotsPopUp}
          data={props.WeekDaysList}
          labelKey="day"
          selectedItem={props.groupSelectedWeekDay}
          onSelect={props.onSelectGroupWeekDay}
          placeholder=""
          onhideDropDown={props.onhideGroupWeekDayPopUp}
        />
        <CustomDropdown<ITimeZone>
          isVisible={props.isShowTimeZonePopUp}
          data={props.timeZonelist}
          labelKey="timezone"
          selectedItem={props.selectedTmeZone}
          onSelect={props.handleSelectTimeDropDown}
          placeholder=""
          onhideDropDown={props.onPressHidetimeZonepopup}
        />

        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingBottom: normalizeHeight(10),
          }}>
          {props.screenShownumber === 1 ? (
            <PersonalDetailsSection
              peronalDetails={props.peronalDetails}
              showCalender={props.showCalender}
              userInfo={props.userInfo}
              isImagePickerPopupVisible={props.isImagePickerPopupVisible}
              onChangeImagePressed={props.onChangeImagePressed}
              onImagePickerOpen={props.onImagePickerOpen}
              onImagePickerPopupClose={props.onImagePickerPopupClose}
              userProfile={props.userProfile}
              onpressDropDown={props.onpressDropDown}
              handleSelectDropDownItem={props.handleSelectDropDownItem}
              onhideDropDown={props.onhideDropDown}
              onPressDate={props.onPressDate}
              onChangeDate={props.onChangeDate}
              onchangeText={props.onchangeText}
              openGalleryForPasspoertId={props.openGalleryForPasspoertId}
              openGalleryForDrviningLicense={
                props.openGalleryForDrviningLicense
              }
            />
          ) : props.screenShownumber === 2 ? (
            <SubPersonalDetailsSection
              peronalDetails={props.peronalDetails}
              showCalender={props.showCalender}
              userInfo={props.userInfo}
              isImagePickerPopupVisible={props.isImagePickerPopupVisible}
              onChangeImagePressed={props.onChangeImagePressed}
              onImagePickerOpen={props.onImagePickerOpen}
              onImagePickerPopupClose={props.onImagePickerPopupClose}
              userProfile={props.userProfile}
              onpressDropDown={props.onpressDropDown}
              handleSelectDropDownItem={props.handleSelectDropDownItem}
              onhideDropDown={props.onhideDropDown}
              onPressDate={props.onPressDate}
              onChangeDate={props.onChangeDate}
              onchangeText={props.onchangeText}
              openGalleryForPasspoertId={props.openGalleryForPasspoertId}
              openGalleryForDrviningLicense={
                props.openGalleryForDrviningLicense
              }
            />
          ) : (
            <>
              {props.screenShownumber === 3 && (
                <EducationalDetails
                  userInfo={props.userInfo}
                  educationalDetails={props.educationalDetails}
                  onPressShowtimeZonepopup={props.onPressShowtimeZonepopup}
                  showStartDateCalender={props.showStartDateCalender}
                  showendDateCalender={props.showendDateCalender}
                  selectedTmeZone={props.selectedTmeZone}
                  endDtaeIndex={props.endDtaeIndex}
                  startDateIndex={props.startDateIndex}
                  onChangeEducation={props.onChangeEducation}
                  onshowDegreeDetailDropDown={props.onshowDegreeDetailDropDown}
                  onPresDegreeEndDate={props.onPresDegreeEndDate}
                  onPresDegreestartDate={props.onPresDegreestartDate}
                  onChangeDegreeEndDate={props.onChangeDegreeEndDate}
                  onChangeDegreeStartDate={props.onChangeDegreeStartDate}
                  onAddanother={props.onAddanother}
                  openGalleryForEducation={props.openGalleryForEducation}
                />
              )}
              {props.userInfo?.roleid === 2 && props.screenShownumber === 2 ? (
                <></>
              ) : // <CerificationsDetails
              //   certificationlist={props.certificationlist}
              //   showStartDateCertificationCalender={
              //     props.showStartDateCertificationCalender
              //   }
              //   showendDateCertificationCalender={
              //     props.showendDateCertificationCalender
              //   }
              //   endDateCertificationIndex={props.endDateCertificationIndex}
              //   startDateCertificationIndex={props.startDateCertificationIndex}
              //   onAddanotherCertification={props.onAddanotherCertification}
              //   onChangeCertification={props.onChangeCertification}
              //   onshowcertificationDropDown={props.onshowcertificationDropDown}
              //   onPresCertificationtartDate={props.onPresCertificationtartDate}
              //   onPresCertificationEndDate={props.onPresCertificationEndDate}
              //   onChangecertificationStartDate={
              //     props.onChangecertificationStartDate
              //   }
              //   onChangeCertificationEndDate={props.onChangeCertificationEndDate}
              // />
              props.userInfo?.roleid === 2 && props.screenShownumber === 4 ? (
                <TeachingProfile
                  teachingProfilelist={props.teachingProfilelist}
                  subjects={props.subjects}
                  selectedSubject={props.selectedSubject}
                  onchangeTeacherProfileInputs={
                    props.onchangeTeacherProfileInputs
                  }
                  onshowSubjectDropDown={props.onshowSubjectDropDown}
                  onRemoveSubject={props.onRemoveSubject}
                />
              ) : props.userInfo?.roleid === 2 &&
                props.screenShownumber === 5 ? (
                <VideoProfile
                  videoInfoList={props.videoInfoList}
                  onchangeVideoProfileInputs={props.onchangeVideoProfileInputs}
                  openGallery={props.openGallery}
                  onpressDeleteThumbnail={props.onpressDeleteThumbnail}
                />
              ) : props.userInfo?.roleid === 2 &&
                props.screenShownumber === 6 ? (
                <Availabilitysection
                  availabiityList={props.availabiityList}
                  selectedTmeZone={props.selectedTmeZone}
                  isShowEndtimeSingle={props.isShowEndtimeSingle}
                  isShowStarttimeSingle={props.isShowStarttimeSingle}
                  endtimecurrentindexSingle={props.endtimecurrentindexSingle}
                  starttimecurrentindexSingle={
                    props.starttimecurrentindexSingle
                  }
                  endtimecurrentindexGroup={props.endtimecurrentindexGroup}
                  isShowEndtimeGroup={props.isShowEndtimeGroup}
                  isShowStarttimeGroup={props.isShowStarttimeGroup}
                  starttimecurrentindexGroup={props.starttimecurrentindexGroup}
                  onPressShowtimeZonepopup={props.onPressShowtimeZonepopup}
                  onPressEndTimeSingle={props.onPressEndTimeSingle}
                  onPressStartTimeSingle={props.onPressStartTimeSingle}
                  onSelectEndTimeSingle={props.onSelectEndTimeSingle}
                  onSelectStartTimeSingle={props.onSelectStartTimeSingle}
                  onPressEndTimeGroup={props.onPressEndTimeGroup}
                  onPressStartTimeGroup={props.onPressStartTimeGroup}
                  onSelectEndTimeGroup={props.onSelectEndTimeGroup}
                  onSelectStartTimeGroup={props.onSelectStartTimeGroup}
                  onDeleteGroupSlot={props.onDeleteGroupSlot}
                  onDeleteSingleSlot={props.onDeleteSingleSlot}
                  onPressAddAnotherGroup={props.onPressAddAnotherGroup}
                  onPressAddAnotherSingle={props.onPressAddAnotherSingle}
                  isShowSingleSlotsPopUp={props.isShowSingleSlotsPopUp}
                  singleSelectedWeekDay={props.singleSelectedWeekDay}
                  onPressSHowSlotsSingle={props.onPressSHowSlotsSingle}
                  onPressAddSlotSingle={props.onPressAddSlotSingle}
                  groupSelectedWeekDay={props.groupSelectedWeekDay}
                  onPressAddSlotGroup={props.onPressAddSlotGroup}
                  onPressSHowSlotsGroup={props.onPressSHowSlotsGroup}
                />
              ) : props.userInfo?.roleid === 2 &&
                props.screenShownumber === 7 ? (
                // <PaymentSectionRender/>
                <View
                  style={{
                    ...styles.innerContainer,
                    width: normalizeWidth(440),
                    paddingHorizontal: normalizeWidth(15),
                  }}>
                  {props.paymentDetails ? (
                    <PaymentSectionRender
                      paymentDetails={props.paymentDetails}
                      onchangePaymentDetails={props.onchangePaymentDetails}
                    />
                  ) : null}
                </View>
              ) : null}
            </>
          )}
          <View
            style={{
              width: '100%',
              position: 'absolute',
              bottom: normalizeHeight(0),
              backgroundColor: AppColors.white,
              paddingBottom: normalizeHeight(15),
            }}>
            <View
              style={{
                width: '100%',
                alignItems: 'center',
              }}>
              <Progress.Bar
                progress={props.progress / 100}
                width={heightPercentageToDP(100)}
                unfilledColor="#2399F3"
                color="#062E52"
                height={normalizeHeight(5)}
                borderWidth={0}
              />
            </View>
            <View
              style={{
                width: '100%',
                backgroundColor: AppColors.parentbg,
                paddingTop: normalizeHeight(10),
                alignItems: 'center',
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <LinearGradient
                colors={[AppColors.blueText, AppColors.blueText]}
                locations={[0, 0.5, 0.5, 1]}
                start={{x: 0, y: 0}} // left
                end={{x: 1, y: 0}}
                style={{
                  // width: '90%',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: AppColors.lightBlueText,
                  borderRadius: 100,
                  marginRight: normalizeWidth(25),
                  marginLeft: normalizeWidth(15),
                }}>
                <TouchableOpacity
                  onPress={props.onPressBack}
                  activeOpacity={activeOpacity}
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingVertical: normalizeHeight(12),
                    borderRadius: 100,
                    paddingHorizontal: normalizeWidth(30),
                  }}>
                  <CustomText
                    fontSize={15}
                    fontType="medium"
                    text={
                      props.userInfo?.roleid === 2 &&
                      props.screenShownumber === 7
                        ? 'Cancel'
                        : 'Back'
                    }
                    color={AppColors.white}
                  />
                </TouchableOpacity>
              </LinearGradient>
              <LinearGradient
                colors={[AppColors.blueText, AppColors.blueText]}
                locations={[0, 0.5, 0.5, 1]}
                start={{x: 0, y: 0}} // left
                end={{x: 1, y: 0}}
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 100,
                  marginRight: normalizeWidth(15),
                }}>
                <TouchableOpacity
                  onPress={props.onpressSave}
                  activeOpacity={activeOpacity}
                  style={{
                    // width: '90%',
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingVertical: normalizeHeight(12),
                    borderRadius: 100,
                    paddingHorizontal: normalizeWidth(30),
                  }}>
                  <CustomText
                    fontSize={15}
                    fontType="medium"
                    text={
                      props.userInfo?.roleid === 2 &&
                      props.screenShownumber === 7
                        ? 'Submit'
                        : props.buttonText
                    }
                    color={AppColors.white}
                  />
                </TouchableOpacity>
              </LinearGradient>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default CompleteProfile;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: AppColors.parentbg,
  },
  innerContainer: {
    flex: 1,
    width: '95%',
    alignSelf: 'center',
    paddingVertical: normalizeHeight(16),
    // paddingHorizontal: normalizeWidth(16),
    backgroundColor: AppColors.parentbg,
    borderRadius: 20,
    marginTop: normalizeHeight(2),
    marginBottom: normalizeHeight(9.6),
  },
  detailsView: {
    flex: 1,
    backgroundColor: AppColors.parentbg,
    // paddingBottom: 65,
  },
  userImageShadowView: {
    alignItems: 'center',
  },
  userImageView: {},
  userImage: {
    height: normalizeWidth(145.35),
    width: normalizeWidth(145.35),
    borderRadius: normalizeWidth(145.35),
  },
  userInformationView: {
    flex: 1,
    marginTop: normalizeHeight(4),
  },
  valuesView: {
    flex: 1,
  },
  textInpuViews: {
    marginBottom: normalizeHeight(15),
    // backgroundColor: AppColors.innerCardBg,
    borderRadius: borderRadius,
    borderColor: AppColors.borderColor,
    borderWidth: 1,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E6E6E6',
    paddingLeft: normalizeWidth(13),
    paddingRight: normalizeWidth(13),
    fontSize: normalizeFont(14),
    color: AppColors.black,
    fontFamily: Fonts.regular,
    // backgroundColor: AppColors.innerCardBg,
    borderRadius: borderRadius,
  },
  updateButton: {
    alignSelf: 'center',
    position: 'absolute',
    bottom: 15,
  },
  genderMainView: {
    borderWidth: 1,
    borderRadius: 8,
    borderColor: AppColors.borderColor,
    marginBottom: 8,
  },
  genderView: {
    borderWidth: 1,
    borderRadius: 6,
    borderColor: AppColors.borderColor,
    paddingHorizontal: 10,
    height: 45,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconView: {},
  genderSelectionView: {
    paddingVertical: normalizeHeight(13),
    paddingLeft: normalizeWidth(12),
  },
  genderValueView: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  icon: {
    marginRight: normalizeWidth(13),
  },
  titleView: {
    marginBottom: normalizeHeight(12),
  },
  dropDownView: {
    // borderColor: '#E6E6E6',
    // borderWidth: 1,
    paddingLeft: normalizeWidth(13),
    paddingRight: normalizeWidth(13),
    paddingVertical: normalizeHeight(15),
    borderRadius: borderRadius,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  educationheader: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: normalizeHeight(28),
  },
  addanotherbtn: {
    backgroundColor: AppColors.lightBlueText,
    paddingVertical: normalizeHeight(8),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: normalizeWidth(8),
    borderRadius: normalizeWidth(5),
    justifyContent: 'center',
  },
  dropdownButton: {
    marginHorizontal: normalizeWidth(0),
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingVertical: normalizeHeight(10),
    paddingHorizontal: normalizeWidth(12),
  },
  dropdownList: {
    marginHorizontal: normalizeWidth(0),
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    backgroundColor: '#fff',
    marginTop: 4,
    elevation: 3,
    maxHeight: normalizeHeight(250),
  },
  dropdownItem: {
    paddingVertical: normalizeHeight(8),
    paddingHorizontal: normalizeWidth(12),
  },
  input: {
    marginHorizontal: normalizeWidth(20),
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingVertical: normalizeHeight(10),
    paddingHorizontal: normalizeWidth(12),
    fontSize: 14,
    color: '#000',
  },
});
