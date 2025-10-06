import React from 'react';
import {
  View,
  StyleSheet,
  Touchable,
  TouchableOpacity,
  Text,
  ScrollView,
  TextInput,
} from 'react-native';
import {WebView} from 'react-native-webview';
import {AppColors} from '../../constants/AppColors';
import SimpleHeader from '../common/SimpleHeader';
import {IsimpleHeader} from '../../@types/CommonTypes';
import {IUpcommingSession} from '../../@types/ApiInterfaces/IDashBoard';
import {IUser} from '../../@types/ApiInterfaces/IAuthentication';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import {Fonts} from '../../constants/AppFonts';
import RatingPopUp from '../common/popups/RatingPopUp';
import {activeOpacity, borderRadius} from '../../constants/AppConstants';
import Loader from '../common/reuseable/Loader';
import InfoPopUp from '../common/popups/InfoPopUp';
import {TeacherFormDropdown} from '../common/popups/TeacherFormDropdown';
import Icon from 'react-native-vector-icons/MaterialIcons';
import CustomText from '../common/reuseable/CustomText';
import CustomTextInput from '../common/reuseable/CustomTextInput';
import FontAwsome from 'react-native-vector-icons/FontAwesome';
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
interface Iprops extends IsimpleHeader {
  isShowCalender: boolean;
  videoUrl: string;
  isShowPopUp: boolean;
  rating: number;
  isshowTeacherModal: boolean;
  reviewInput: string;
  loading: boolean;
  userInfo: null | IUser;
  item: IUpcommingSession;
  isShowInfo: boolean;
  list: {id: number; title: string}[];
  assgiment: {
    title: string;
    description: string;
    duedate: string;
    assignmentpath: string;
  };
  teacherFormList: {
    punctuality: string;
    engagement: string;
    behaviour: string;
    understanding: string;
    final_class_grade: string;
    teacher_feedback: string;
  };
  setTeacherFormList: React.Dispatch<
    React.SetStateAction<{
      punctuality: string;
      engagement: string;
      behaviour: string;
      understanding: string;
      final_class_grade: string;
      teacher_feedback: string;
    }>
  >;
  isShowPopupInner:
    | ''
    | 'punctuality'
    | 'engagement'
    | 'behaviour'
    | 'understanding'
    | 'final_class_grade'
    | 'teacher_feedback';
  onPressEndsession: () => void;
  onhidePopup: () => void;
  onSelectRating: (starIndex: number) => void;
  onChangeReviewText: (text: string) => void;
  onPressSaveReview: () => void;
  onhideInfo: () => void;
  onPressStayOncall: () => void;
  onClosePopup: () => void;
  onChange: (
    text: string,
    field: 'title' | 'description' | 'duedate' | 'assignmentpath',
  ) => void;
  onHideTeacherModal: () => void;
  onPressShowInnerModal: (
    state:
      | ''
      | 'punctuality'
      | 'engagement'
      | 'behaviour'
      | 'understanding'
      | 'final_class_grade'
      | 'teacher_feedback',
  ) => void;
  onPressShowCalender: () => void;
  onHideCalender: (event: any, selectedDate: Date) => void;
  onBrowse: () => void;
  onPressSubmit: () => void;
}

const MeritHubVideo = (props: Iprops) => {
  return (
    <View style={styles.container}>
      <TeacherFormDropdown
        isVisible={props.isShowPopupInner === 'punctuality'}
        field="punctuality"
        data={props.list}
        selectedValue={props.teacherFormList.punctuality}
        onSelect={(field, value) => {
          props.setTeacherFormList(prev => ({...prev, [field]: value}));
          props.onClosePopup();
        }}
        onHide={props.onhidePopup}
      />
      <TeacherFormDropdown
        isVisible={props.isShowPopupInner === 'engagement'}
        field="engagement"
        data={props.list}
        selectedValue={props.teacherFormList.engagement}
        onSelect={(field, value) => {
          props.setTeacherFormList(prev => ({...prev, [field]: value}));
          props.onClosePopup();
        }}
        onHide={props.onhidePopup}
      />
      <TeacherFormDropdown
        isVisible={props.isShowPopupInner === 'behaviour'}
        field="behaviour"
        data={props.list}
        selectedValue={props.teacherFormList.behaviour}
        onSelect={(field, value) => {
          props.setTeacherFormList(prev => ({...prev, [field]: value}));
          props.onClosePopup();
        }}
        onHide={props.onhidePopup}
      />
      <TeacherFormDropdown
        isVisible={props.isShowPopupInner === 'understanding'}
        field="understanding"
        data={props.list}
        selectedValue={props.teacherFormList.understanding}
        onSelect={(field, value) => {
          props.setTeacherFormList(prev => ({...prev, [field]: value}));
          props.onClosePopup();
        }}
        onHide={props.onhidePopup}
      />

      <TeacherFormDropdown
        isVisible={props.isShowPopupInner === 'final_class_grade'}
        field="final_class_grade"
        data={props.list}
        selectedValue={props.teacherFormList.final_class_grade}
        onSelect={(field, value) => {
          console.log('check field ::::::::', field);
          console.log('cal :::', value);

          props.setTeacherFormList(prev => ({...prev, [field]: value}));
          props.onClosePopup();
        }}
        onHide={props.onhidePopup}
      />

      <SimpleHeader
        title={`${props.item.subjectname} with ${
          props.userInfo?.roleid === 3
            ? props.item.teachername
            : props.item.studentname
        } `}
        onPressBack={props.onPressBack}
      />
      <Loader loading={props.loading} />

      <RatingPopUp
        rating={props.rating}
        reviewInput={props.reviewInput}
        isShowPopUp={props.isShowPopUp}
        onhidePopup={props.onhidePopup}
        onSelectRating={props.onSelectRating}
        onChangeReviewText={props.onChangeReviewText}
        onPressSaveReview={props.onPressSaveReview}
      />

      <InfoPopUp
        isShowInfo={props.isShowInfo}
        onPressStayOncall={props.onPressStayOncall}
        onhideInfo={props.onhideInfo}
      />

      <WebView
        source={{uri: props.videoUrl}}
        style={styles.webview}
        onError={error => {
          console.log('eeror ', error);
        }}
      />

      {props.isshowTeacherModal && (
        <TouchableOpacity
          activeOpacity={1}
          // onPress={props.onHideTeacherModal}
          style={[
            StyleSheet.absoluteFillObject,
            {
              backgroundColor: AppColors.transparentBg,
              justifyContent: 'center',
            },
          ]}>
          <TouchableOpacity
            style={{
              width: '90%',
              alignSelf: 'center',
              backgroundColor: AppColors.white,
              height: normalizeHeight(800),
              borderRadius: normalizeFont(10),
              paddingVertical: normalizeHeight(25),
              paddingHorizontal: normalizeWidth(10),
              // alignItems: 'center',
              // justifyContent: 'center',
            }}
            activeOpacity={1}>
            <ScrollView>
              {/* top  */}
              <View
                style={{
                  width: '100%',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                }}>
                  <TouchableOpacity
                  onPress={props.onHideTeacherModal}
                  style={{
                    padding: normalizeHeight(10),
                    position: 'absolute',
                    right: normalizeWidth(1),
                    marginBottom:normalizeHeight(55)
                  }}>
                  <Icon name="close" size={24} color="#000" />
                </TouchableOpacity>
                <CustomText
                  fontSize={18}
                  text={'Performance Review'}
                  fontType={"bold"}
                  style={{marginLeft: normalizeWidth(16),marginTop:normalizeHeight(30),marginBottom:normalizeHeight(18)}}
                  color={AppColors.black}
                />

                
              </View>
              {/* ----------  Punctuality*/}
              <View>
                <CustomText
                  fontSize={15}
                  fontType={"bold"}
                  text={'Punctuality'}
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
                      props.onPressShowInnerModal('punctuality');
                    }}>
                    <CustomText
                      fontSize={14}
                      fontType="regular"
                      text={
                        props.teacherFormList.punctuality
                          ? props.teacherFormList.punctuality
                          : 'Select Punctuality'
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
              </View>
              {/* engagement */}
              <View>
                <CustomText
                  fontSize={15}
                  fontType={"bold"}
                  text={'Engagement'}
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
                      props.onPressShowInnerModal('engagement');
                    }}>
                    <CustomText
                      fontSize={14}
                      fontType="regular"
                      text={
                        props.teacherFormList.engagement
                          ? props.teacherFormList.engagement
                          : 'Select Engagement'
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
              </View>
              {/* behavior */}
              <View>
                <CustomText
                  fontSize={15}
                  fontType="bold"
                  text={'Behaviour'}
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
                      props.onPressShowInnerModal('behaviour');
                    }}>
                    <CustomText
                      fontSize={14}
                      fontType="regular"
                      text={
                        props.teacherFormList.behaviour
                          ? props.teacherFormList.behaviour
                          : 'Select Behaviour'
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
              </View>
              {/* understanding */}
              <View>
                <CustomText
                  fontSize={15}
                   fontType="bold"
                  text={'Understanding'}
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
                      props.onPressShowInnerModal('understanding');
                    }}>
                    <CustomText
                      fontSize={14}
                      fontType="regular"
                      text={
                        props.teacherFormList.understanding
                          ? props.teacherFormList.understanding
                          : 'Select Understanding'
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
              </View>
              {/* final class grade  */}
              <View>
                <CustomText
                  fontSize={15}
                   fontType="bold"
                  text={'Final_Class_Grade'}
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
                      props.onPressShowInnerModal('final_class_grade');
                    }}>
                    <CustomText
                      fontSize={14}
                      fontType="regular"
                      text={
                        props.teacherFormList.final_class_grade
                          ? props.teacherFormList.final_class_grade
                          : 'Select Final_Class_Grade'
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
              </View>

              {/* feedback  */}
              <TextInput
                placeholder="Enter address..."
                
                  placeholderTextColor={AppColors.placeholderColor}
                multiline
                numberOfLines={4}
                style={styles.textArea}
                value={props.teacherFormList.teacher_feedback}
                onChangeText={text =>
                  props.setTeacherFormList(prev => ({
                    ...prev,
                    teacher_feedback: text,
                  }))
                }
              />

              {/* Assignment  */}

              <CustomText
                fontSize={18}
                text={'Assignment'}
                fontType={"bold"}
                style={{
                  textAlign: 'center',
                  marginVertical: normalizeHeight(20),
                }}
                color={AppColors.black}
              />

              {/* Title  */}
              <CustomText
                fontSize={15}
                fontType={"bold"}
                text={'Title'}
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
                  placeholder="Title"
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.assgiment?.title}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onChange(text, 'title');
                  }}
                />
              </View>
              {/* desceription */}
              <CustomText
                fontSize={15}
                fontType={"bold"}
                text={'Description'}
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
                  placeholder="Description"
                  placeholderTextColor={AppColors.placeholderColor}
                  value={props.assgiment?.description}
                  fontFamily="medium"
                  onChangeText={text => {
                    props.onChange(text, 'description');
                  }}
                />
              </View>

              {/* due date   */}

              <View style={styles.textInpuViews}>
                <TouchableOpacity
                  style={styles.dropDownView}
                  activeOpacity={activeOpacity}
                  onPress={props.onPressShowCalender}>
                  <CustomText
                    fontSize={14}
                    fontType={"bold"}
                    text={
                      props.assgiment?.duedate
                        ? props.assgiment?.duedate
                        : 'Select Due Date'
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
              {props.isShowCalender && (
                <DateTimePicker
                  aria-disabled
                  // value={new Date('2025-06-12')}
                  minimumDate={new Date()}
                  value={moment(props.assgiment?.duedate).toDate()}
                  mode="date"
                  display="default"
                  onChange={(event, selectedDate) => {
                    props.onHideCalender(event, selectedDate!);
                  }}
                />
              )}

              <TouchableOpacity
                activeOpacity={activeOpacity}
                style={{
                  width: normalizeWidth(100),
                  height: normalizeHeight(40),
                  backgroundColor: AppColors.lightBlueText,
                  borderRadius: normalizeFont(6),
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginLeft: normalizeWidth(10),
                }}
                onPress={props.onBrowse}>
                {/* onBrowse */}
                <CustomText
                  fontSize={14}
                  fontType={"bold"}
                  text={'Upload File'}
                  color={AppColors.white}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={props.onPressSubmit}
                activeOpacity={activeOpacity}
                style={{
                  width: normalizeWidth(100),
                  height: normalizeHeight(40),
                  backgroundColor: AppColors.lightBlueText,
                  borderRadius: normalizeFont(6),
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginLeft: normalizeWidth(10),
                  alignSelf: 'center',
                  marginTop: normalizeHeight(20),
                }}>
                {/* onBrowse */}
                <CustomText
                  fontSize={16}
                  fontType={"bold"}
                  text={'Submit'}
                  color={AppColors.white}
                />
              </TouchableOpacity>
            </ScrollView>
          </TouchableOpacity>
        </TouchableOpacity>
      )}

      {!props.isshowTeacherModal && (
        <TouchableOpacity
          activeOpacity={activeOpacity}
          onPress={props.onPressEndsession}
          style={{
            paddingHorizontal: normalizeWidth(30),
            paddingVertical: normalizeHeight(15),
            backgroundColor: AppColors.danger,
            alignItems: 'center',
            justifyContent: 'center',
            position: 'absolute',
            bottom: normalizeHeight(30),
            alignSelf: 'center',
            borderRadius: normalizeFont(5),
          }}>
          <Text
            style={{
              fontSize: 14,
              fontFamily: Fonts.medium,
              color: AppColors.white,
            }}>
            End Session
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
  },
  webview: {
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
    // backgroundColor:AppColors.white
  },
  textArea: {
    height: 100,
    borderColor: AppColors.borderColor,
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    textAlignVertical: 'top',
    fontSize: 14,
    color: '#000',
    marginVertical:normalizeHeight(20)
  },
});

export default MeritHubVideo;
