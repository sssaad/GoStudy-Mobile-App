import React, {memo} from 'react';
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
  IEducationDetail,
  IUserProfile,
  IUserProfileData,
} from '../../@types/ApiInterfaces/IDashBoard';
import moment from 'moment';
import ImagePickerPopup from '../common/popups/ImagePickerPopup';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {
  IDegreeType,
  ILanguage,
  ILevel,
  INationnality,
} from '../../@types/ApiInterfaces/IProfileInterfaces';

import FontAwsome from 'react-native-vector-icons/FontAwesome';
import {IImagepickerCommon} from '../../@types/CommonTypes';
import {CustomDropdown} from '../common/popups/GenderPopup';
import DateTimePicker from '@react-native-community/datetimepicker';
import Feather from 'react-native-vector-icons/Feather';
interface IProps extends IPersonalDetails, IEducationDetails {
  loading: boolean;
  languages: ILanguage[];
  nationalities: INationnality[];
  deegreTypelist: IDegreeType[];
  selectedDegreeType: IDegreeType;
  isShowDegreeDropDown: boolean;
  levels: ILevel[];
  screenShownumber: number;
  isShowDropDown: string;
  onpressSave: () => void;
  onhideDegreeDropDown: () => void;
  onSelectDegreetype: (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => void;
}

interface IPersonalDetails extends IImagepickerCommon {
  peronalDetails: IUserProfile | null;
  userProfile: IUserProfileData | null;
  showCalender: boolean;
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
}
interface IEducationDetails extends IRenderEducationalDetails {
  educationalDetails: IEducationDetail[];
  onAddanother: () => void;
}
interface IRenderEducationalDetails {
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
}
const PersonalDetailsSection = memo((props: IPersonalDetails) => {
  return (
    <View style={styles.innerContainer}>
      <View style={styles.detailsView}>
        <View style={styles.userImageShadowView}>
          <TouchableOpacity
            style={{...styles.userImageView}}
            activeOpacity={activeOpacity}
            onPress={props.onImagePickerOpen}>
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

        <View style={styles.userInformationView}>
          <CustomText
            text="Personal Information"
            fontSize={normalizeFont(18)}
            color={AppColors.black}
            fontType="medium"
            style={{
              marginBottom: normalizeHeight(28),
            }}
          />

          <View style={styles.valuesView}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              style={{
                flex: 1,
              }}>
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
                  placeholder=""
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.peronalDetails?.firstname}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangeText(text, 'firstname');
                  }}
                />
              </View>
              {/* last name  */}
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
                  placeholder=""
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.peronalDetails?.lastname}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangeText(text, 'lastname');
                  }}
                />
              </View>
              {/* email */}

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
                  placeholder=""
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.peronalDetails?.email}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onchangeText(text, 'email');
                  }}
                />
              </View>

              {/* country --------- */}
              <View style={styles.textInpuViews}>
                <TouchableOpacity
                  style={styles.dropDownView}
                  activeOpacity={activeOpacity}
                  onPress={() => {
                    props.onpressDropDown('country');
                  }}>
                  <CustomText
                    fontSize={14}
                    fontType="regular"
                    text={props.peronalDetails?.country ?? ''}
                    color={AppColors.black}
                  />
                  <Icon
                    name="arrow-drop-down"
                    size={normalizeFont(25)}
                    color="#333"
                  />
                </TouchableOpacity>
              </View>
              {/* ---nationalit ---- */}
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
                    text={props.peronalDetails?.nationality ?? 'Nationality'}
                    color={AppColors.black}
                  />
                  <Icon
                    name="arrow-drop-down"
                    size={normalizeFont(25)}
                    color="#333"
                  />
                </TouchableOpacity>
              </View>
              {/* dob */}
              <View style={styles.textInpuViews}>
                <TouchableOpacity
                  style={styles.dropDownView}
                  activeOpacity={activeOpacity}
                  onPress={props.onPressDate}>
                  <CustomText
                    fontSize={14}
                    fontType="regular"
                    text={props.peronalDetails?.dob ?? 'Date of Birth'}
                    color={AppColors.black}
                  />
                  <FontAwsome
                    name="calendar"
                    size={normalizeFont(15)}
                    color="#333"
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
                    text={props.peronalDetails?.gender ?? 'Gender'}
                    color={AppColors.black}
                  />
                  <Icon
                    name="arrow-drop-down"
                    size={normalizeFont(25)}
                    color="#333"
                  />
                </TouchableOpacity>
              </View>

              {/* language */}
              <View style={styles.textInpuViews}>
                <TouchableOpacity
                  style={styles.dropDownView}
                  activeOpacity={activeOpacity}
                  onPress={() => {
                    props.onpressDropDown('language');
                  }}>
                  <CustomText
                    fontSize={14}
                    fontType="regular"
                    text={props.peronalDetails?.language ?? 'Language'}
                    color={AppColors.black}
                  />
                  <Icon
                    name="arrow-drop-down"
                    size={normalizeFont(25)}
                    color="#333"
                  />
                </TouchableOpacity>
              </View>
              {/* level */}
              <View style={styles.textInpuViews}>
                <TouchableOpacity
                  style={styles.dropDownView}
                  activeOpacity={activeOpacity}
                  onPress={() => {
                    props.onpressDropDown('level');
                  }}>
                  <CustomText
                    fontSize={14}
                    fontType="regular"
                    text={props.peronalDetails?.level ?? 'Level'}
                    color={AppColors.black}
                  />
                  <Icon
                    name="arrow-drop-down"
                    size={normalizeFont(25)}
                    color="#333"
                  />
                </TouchableOpacity>
              </View>
              <View
                style={{
                  width: '100%',
                  marginBottom: normalizeHeight(70),
                  marginTop: normalizeHeight(10),
                }}></View>
            </ScrollView>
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
            placeholder="University"
            placeholderTextColor={AppColors.placeholderColor}
            value={item.university}
            fontFamily="medium"
            onChangeText={text => {
              props.onChangeEducation(text, index, 'university');
            }}
          />
        </View>
        {/* degree type */}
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
              text={item.degreetype ? item.degreetype : 'Select Degree'}
              color={AppColors.black}
            />
            <Icon
              name="arrow-drop-down"
              size={normalizeFont(25)}
              color="#333"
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
            value={item.degree ?? 'Degree'}
            fontFamily="medium"
            onChangeText={text => {
              props.onChangeEducation(text, index, 'degree');
            }}
          />
        </View>
        {/* specialization */}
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
            placeholder="Specialization"
            placeholderTextColor={AppColors.placeholderColor}
            value={item.specialization ?? 'Specialization'}
            fontFamily="medium"
            onChangeText={text => {
              props.onChangeEducation(text, index, 'specialization');
            }}
          />
        </View>
        {/* start date  */}
        <View style={styles.textInpuViews}>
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
            <FontAwsome name="calendar" size={normalizeFont(15)} color="#333" />
          </TouchableOpacity>
        </View>
        {props.showStartDateCalender && props.startDateIndex === index && (
          <DateTimePicker
            aria-disabled
            // value={new Date('2025-06-12')}
            value={moment(item.startdate).toDate()}
            mode="date"
            display="default"
            onChange={(event, selectedDate) => {
              if (event.type !== 'set' || !selectedDate) {
                return;
              }
              props.onChangeDegreeStartDate(event, selectedDate!);
            }}
          />
        )}

        {/*end date */}
        <View style={styles.textInpuViews}>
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
            <FontAwsome name="calendar" size={normalizeFont(15)} color="#333" />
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
              if (event.type !== 'set' || !selectedDate) {
                return;
              }
              props.onChangeDegreeEndDate(event, selectedDate!);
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
const EducationalDetails = memo((props: IEducationDetails) => {
  return (
    <View style={styles.innerContainer}>
      <View style={styles.userInformationView}>
        <View style={styles.educationheader}>
          <CustomText
            text="Educational  Details"
            fontSize={normalizeFont(18)}
            color={AppColors.black}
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
                />
              );
            }}
          />
        </View>
      </View>
    </View>
  );
});
const CerificationsDetails = memo((props: IEducationDetails) => {
  return (
    <View style={styles.innerContainer}>
      <View style={styles.userInformationView}>
        <View style={styles.educationheader}>
          <CustomText
            text="Educational  Details"
            fontSize={normalizeFont(18)}
            color={AppColors.black}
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
                />
              );
            }}
          />
        </View>
      </View>
    </View>
  );
});
const CompleteProfile = (props: IProps) => {
  return (
    <View style={styles.container}>
      <Loader loading={props.loading} isnotTransparent />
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
          id: props.peronalDetails?.nationalityid.toString() ?? '',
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
          id: props.peronalDetails?.languageid.toString() ?? '',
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
          id: props.peronalDetails?.levelid.toString() ?? '',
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
        labelKey="title"
        selectedItem={props.selectedDegreeType}
        onSelect={props.onSelectDegreetype}
        placeholder=""
        onhideDropDown={props.onhideDegreeDropDown}
      />

      {props.screenShownumber === 1 ? (
        <PersonalDetailsSection
          peronalDetails={props.peronalDetails}
          showCalender={props.showCalender}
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
        />
      ) : (
        <EducationalDetails
          educationalDetails={props.educationalDetails}
          showStartDateCalender={props.showStartDateCalender}
          showendDateCalender={props.showendDateCalender}
          endDtaeIndex={props.endDtaeIndex}
          startDateIndex={props.startDateIndex}
          onChangeEducation={props.onChangeEducation}
          onshowDegreeDetailDropDown={props.onshowDegreeDetailDropDown}
          onPresDegreeEndDate={props.onPresDegreeEndDate}
          onPresDegreestartDate={props.onPresDegreestartDate}
          onChangeDegreeEndDate={props.onChangeDegreeEndDate}
          onChangeDegreeStartDate={props.onChangeDegreeStartDate}
          onAddanother={props.onAddanother}
        />
      )}
      <View
        style={{
          width: '100%',
          position: 'absolute',
          bottom: normalizeHeight(15),
          backgroundColor: AppColors.white,
          paddingTop: normalizeHeight(10),
          alignItems: 'center',
        }}>
        <TouchableOpacity
          onPress={props.onpressSave}
          activeOpacity={activeOpacity}
          style={{
            width: '90%',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: AppColors.darkGreen,
            paddingVertical: normalizeHeight(12),
            borderRadius: 100,
          }}>
          <CustomText
            fontSize={15}
            fontType="medium"
            text={'Save and Next'}
            color={AppColors.white}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CompleteProfile;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: AppColors.white,
  },
  innerContainer: {
    flex: 1,
    width: '95%',
    alignSelf: 'center',
    paddingVertical: normalizeHeight(16),
    // paddingHorizontal: normalizeWidth(16),
    backgroundColor: AppColors.white,
    borderRadius: 20,
    marginTop: normalizeHeight(12),
    marginBottom: normalizeHeight(9.6),
  },
  detailsView: {
    flex: 1,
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
    marginTop: normalizeHeight(24),
  },
  valuesView: {
    flex: 1,
  },
  textInpuViews: {
    marginBottom: normalizeHeight(15),
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E6E6E6',
    paddingLeft: normalizeWidth(13),
    paddingRight: normalizeWidth(13),
    fontSize: normalizeFont(14),
    color: AppColors.black,
    fontFamily: Fonts.regular,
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
  educationheader: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: normalizeHeight(28),
  },
  addanotherbtn: {
    backgroundColor: AppColors.darkGreen,
    paddingVertical: normalizeHeight(8),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: normalizeWidth(8),
    borderRadius: normalizeWidth(5),
    justifyContent: 'center',
  },
});
