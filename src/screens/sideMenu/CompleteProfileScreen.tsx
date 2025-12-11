import CompleteProfile from '../../components/sideMenu/CompleteProfile';
import {useEffect, useState} from 'react';
import {useUserContext} from '../../context/Context';
import {
  paymentdetailService,
  userProfileService,
} from '../../services/DashBoardServices';
import {
  addParentService,
  addUserprofileService,
  GradeService,
  languageService,
  levelService,
  nationalitiesService,
  subjectsService,
  timeZonesService,
  updateprofileRecordService,
  updateUserImageService,
  updateUserPaymentDetailsService,
} from '../../services/ProfileServices';
import {
  ICertificationType,
  IGrade,
  IGradeUpdate,
  ILanguage,
  ILevel,
  INationnality,
  IPaymentDetail,
  IsubjectProfile,
  ITimeZone,
} from '../../@types/ApiInterfaces/IProfileInterfaces';
import {
  launchCamera,
  launchImageLibrary,
  MediaType,
} from 'react-native-image-picker';
import {timeoutDelay} from '../../constants/Config';
import {requestCameraPermission} from '../../utils/PermissionUtils';
import {showToast} from '../../utils/CommonFunctions';
import {AppMessages} from '../../constants/AppMessages';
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
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import {IWeekDay} from '../../@types/CommonTypes';
import {BackHandler} from 'react-native';
import {CommonActions} from '@react-navigation/native';
import React from 'react';

let isImagePickerDisabled = false;
let degreeIndex = -1;
let certificationIndex = -1;
let subjectIndex = -1;
let nationalitiesapicall = 0;
let languagesapicall = 0;
let levelsapicall = 0;
let timezonesApicall = 0;
let subjectsApicall = 0;
let peronalDetailsParent: IUserProfile | null = null;
let deegreTypelistStatic = [
  {
    id: '1',
    title: "Master's Degree",
  },
  {
    id: '2',
    title: 'Diploma',
  },
  {
    id: '3',
    title: "Bachelor's Degree",
  },
  {
    id: '4',
    title: 'Associate Degree',
  },
  {
    id: '5',
    title: 'Doctoral Degree',
  },
];
let deegreTypelistGlobal: IGradeUpdate[] = [];
const weekdays: IWeekDay[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];
const week = [
  {id: 1, day: 'Monday'},
  {id: 2, day: 'Tuesday'},
  {id: 3, day: 'Wednesday'},
  {id: 4, day: 'Thursday'},
  {id: 5, day: 'Friday'},
  {id: 6, day: 'Saturday'},
  {id: 7, day: 'Sunday'},
];

const CompleteProfileScreen = ({
  navigation,
  route,
}: MainStackScreenProps<'CompleteProfile'>) => {
  const {isFromLogin} = route.params;
  const [buttonText, setButtonText] = useState('Save and Next');
  const {userProfile, userInfo, updateUserProfile} = useUserContext();
  const [peronalDetails, setPersonalDetails] = useState<IUserProfile | null>(
    null,
  );
  const [languages, setLanguages] = useState<ILanguage[]>([]);
  const [nationalities, setNationalities] = useState<INationnality[]>([]);
  const [levels, setLevels] = useState<ILevel[]>([]);
  const [isImagePickerPopupVisible, setIsImagePickerPopupVisible] =
    useState<boolean>(false);
  const [isShowDropDown, setIsShowDropDown] = useState('');
  const [loading, setLoading] = useState(false);
  const [screenShownumber, setScreenShowNumber] = useState(1);
  const [showCalender, setShowCalender] = useState(false);
  const [startDateIndex, setStartDateIndex] = useState(-1);
  const [endDtaeIndex, setEndDtaeIndex] = useState(-1);
  const [paymentDetails, setPaymentDetails] = useState<IPaymentDetail | null>(
    null,
  );

  // education section
  const [educationalDetails, setEducationalDetails] = useState<
    IEducationDetail[]
  >([]);
  const [selectedDegreeType, setDegreeType] = useState({
    id: '-1',
    title: '',
  });
  const [isShowDegreeDropDown, setShowDegreeDropDown] = useState(false);
  const [showStartDateCalender, setShowStartDateCalender] = useState(false);
  const [showendDateCalender, setshowEndDateCalender] = useState(false);

  // certification Details -------------
  const [isShowCertificationDropDown, setShowCertificationDropDown] =
    useState(false);
  const [certificationlist, setcertificationlist] = useState<ICertification[]>(
    [],
  );
  const [selectedCertificationType, setselectedCertificationType] = useState({
    id: '-1',
    title: '',
  });
  const [certificationtypelist, setcertificationTypeList] = useState<
    ICertificationType[]
  >([
    {
      id: '1',
      title: 'cert',
    },
  ]);
  const [
    showStartDateCertificationCalender,
    setShowStartDateCertificationCalender,
  ] = useState(false);
  const [
    showendDateCertificationCalender,
    setshowEndDateCertificationCalender,
  ] = useState(false);
  const [startDateCertificationIndex, setStartCertificationDateIndex] =
    useState(-1);
  const [endDateCertificationIndex, setEndDateCertificationIndex] =
    useState(-1);

  // teacher profile
  const [teachingProfilelist, setTeachingProfileList] = useState<
    ITeachingProfileinProfile[]
  >([]);
  const [subjects, setSubjects] = useState<IsubjectProfile[]>([]);
  const [selectedSubject, setSelectedsubject] = useState<IsubjectProfile>({
    id: '1',
    subjectname: '',
  });
  const [isShowTeacherDropDown, setiIsShowTeacherDropDown] = useState(false);

  // video profile

  const [videoInfoList, setVideoInfoList] = useState<IVideoProfile[]>([]);

  //  availability
  const [availabiityList, setAvailabiityList] = useState<
    IGroupedAvailability[]
  >([]);
  const [timeZonelist, setTimeZonelist] = useState<ITimeZone[]>([]);
  const [selectedTmeZone, setSelectedtimeZone] = useState<ITimeZone | null>(
    null,
  );
  const [isShowTimeZonePopUp, setIsShowTimeZonePopUp] = useState(false);
  // ----
  const [isShowStarttimeSingle, setIShowStartTimeSingle] = useState(false);
  const [isShowEndtimeSingle, setIShowEndTimeSingle] = useState(false);
  const [starttimecurrentindexSingle, setStarttimecurrentindexSingle] =
    useState({
      index: -1,
      subIndex: -1,
    });
  const [endtimecurrentindexSingle, setEndtimecurrentindexSingle] = useState({
    index: -1,
    subIndex: -1,
  });
  // -------------
  const [isShowStarttimeGroup, setIShowStartTimeGroup] = useState(false);
  const [isShowEndtimeGroup, setIShowEndTimeGroup] = useState(false);
  const [starttimecurrentindexGroup, setStarttimecurrentindexGroup] =
    useState(-1);
  const [endtimecurrentindexGroup, setEndtimecurrentindexGroup] = useState(-1);
  const [isShowSingleSlotsPopUp, setIsShowSingleSlotsPopUp] = useState(false);
  const [isShowGroupSlotsPopUp, setIsShowGroupSlotsPopUp] = useState(false);
  const [WeekDaysList, setWeekDaysList] = useState(week);

  const [singleSelectedWeekDay, setSingleSelectedWeekDay] = useState(week[0]);
  const [groupSelectedWeekDay, setGroupSelectedWeekDay] = useState(week[0]);
  const [progress, setProgresss] = useState(15);
  const [filteredTeacherSubjects, setfilteredteachersubjects] = useState<
    IsubjectProfile[]
  >([]);
  const [deegreTypelist, setDeegreTypelist] = useState<IGradeUpdate[]>([]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, [isFromLogin]);
  const backAction = () => {
    if (isFromLogin) {
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{name: 'Login'}],
        }),
      );

      return true;
    }

    return false;
  };

  useEffect(() => {
    handleInitialization();
    return () => {
      deegreTypelistGlobal = [];
      degreeIndex = -1;
      certificationIndex = -1;
      subjectIndex = -1;
      nationalitiesapicall = 0;
      languagesapicall = 0;
      levelsapicall = 0;
      timezonesApicall = 0;
      subjectsApicall = 0;
    };
  }, []);
  const handleInitialization = async () => {
    try {
      setLoading(true);
      if (userInfo?.roleid === 4) {
        setButtonText('Save');
      }
      await getUserProfile();
      let promise: Promise<any>[] = [];
      // promise.push(getLanguages());
      promise.push(getNationalities());
      promise.push(getPaymentDetails());
      promise.push(getTimeZones());
      if (userInfo?.roleid === 3) {
        promise.push(getGrades());
      } else {
        deegreTypelistGlobal = deegreTypelistStatic;
        setDeegreTypelist(deegreTypelistStatic);
      }

      // promise.push(getLevels());
      Promise.all(promise).finally(() => {
        setPersonalDetails(peronalDetailsParent);
        setLoading(false);
      });
    } catch (error) {}
  };

  const getPaymentDetails = async () => {
    try {
      let data = {
        tablename: 'teacherpaymentinformation',
        conditions: [{userid: userInfo?.id}],
      };
      const response = await paymentdetailService(data);
      console.log('Response of user  profile ', response);
      if (response.statusCode == 200) {
        setPaymentDetails(response.data[0]);
      }
    } catch (error) {
      console.log('Erorr arises on getting payment profile');
    }
  };
  const getGrades = async () => {
    try {
      const response = await GradeService({});
      console.log('Response of Grades ', response);
      if (response.statusCode == 200) {
        const result = response.data.map(it => {
          let data = {
            id: String(it.id),
            title: `${it.Year}`,
          };
          return data;
        });

        deegreTypelistGlobal = result;
        console.log('check updated result ::::::::', result);
        setDeegreTypelist(result);
      }
    } catch (error) {
      console.log('Erorr arises on getting payment profile');
    }
  };
  const getSubjects = async () => {
    try {
      let data = {tablename: 'subjects'};
      const response = await subjectsService(data);
      console.log('reposne of subjects ::::', response);
      if (response.statusCode === 200) {
        setSubjects(response.data);
        if (!isFromLogin && userProfile?.teachingprofile) {
          // const updatedProfiles = userProfile.teachingprofile?.map(profile => {
          //   const matchedSubject = response.data.find(
          //     sub => sub.id === profile.subjectid,
          //   );
          //   return {
          //     ...profile,
          //     subjectName: matchedSubject?.subjectname || '',
          //   };
          // });

          // Create array of selected subjects
          // const selectedSubjects = response.data.filter(subject =>
          //   userProfile.teachingprofile.some(
          //     profile => profile.subjectid === subject.id,
          //   ),
          // );

          // setTeachingProfileList(updatedProfiles);
          // setSelectedSubjects(selectedSubjects);
          setTeachingProfileList(userProfile.teachingprofile);
        }
      }
    } catch (error) {
      if (subjectsApicall === 3) {
        subjectsApicall = 0;
        getSubjects();
      } else {
        showToast(AppMessages.wentWrong);
      }
      console.log('Error arises on getting subjects ');
    }
  };

  const handleUserInfo = () => {
    try {
      setPersonalDetails(userProfile?.profile[0]!);
    } catch (error) {}
  };
  const getUserProfile = async () => {
    try {
      let data = {
        teacherid: userInfo?.id!,
      };
      const response = await userProfileService(data);
      console.log('Response of user  profile ', response);
      if (response.statusCode == 200) {
        updateUserProfile(response.data);
        peronalDetailsParent = response.data.profile[0];
      }
    } catch (error) {
      console.log('Erorr arises on getting user profile');
    }
  };
  const getLanguages = async () => {
    try {
      let data = {
        tablename: 'languages',
      };
      const response = await languageService(data);
      // console.log('Reoosne of  languages::', response);
      if (response.statusCode === 200) {
        if (!isFromLogin && userProfile?.profile[0]?.languageid) {
          const find = response.data.find(
            item => item.id === userProfile?.profile[0].languageid.toString(),
          );
          if (find) {
            let update: IUserProfile = {
              ...peronalDetailsParent!,
              language: find.language,
            };
            peronalDetailsParent = update;
          }
        }
        setLanguages(response.data);
      }
    } catch (error) {
      if (languagesapicall === 3) {
        languagesapicall = 0;
        getLanguages();
      } else {
        showToast(AppMessages.wentWrong);
      }

      console.log('Error arises on getting languages');
    }
  };
  const getNationalities = async () => {
    try {
      let data = {
        tablename: 'nationalities',
      };
      const response = await nationalitiesService(data);
      // console.log('Reoosne of  nationnalities::', response);
      if (response.statusCode === 200) {
        console.log('+++', userProfile?.profile[0]?.nationalityid);
        if (!isFromLogin && userProfile?.profile[0]?.nationalityid) {
          const find = response.data.find(
            item =>
              item.id === userProfile?.profile[0].nationalityid?.toString(),
          );
          if (find) {
            let update: IUserProfile = {
              ...peronalDetailsParent!,
              nationality: find.nationality,
            };
            peronalDetailsParent = update;
          }
        }

        setNationalities(response.data);
      }
    } catch (error) {
      if (nationalitiesapicall === 3) {
        nationalitiesapicall = 0;
        getNationalities();
      } else {
        showToast(AppMessages.wentWrong);
      }
      console.log('Erorr arises on  gettiing nationalities');
    }
  };
  const getLevels = async () => {
    try {
      let data = {
        tablename: 'levels',
      };
      const response = await levelService(data);
      // console.log('Reoosne of  levels::', response);
      if (response.statusCode === 200) {
        if (!isFromLogin && userProfile?.profile[0]?.levelid) {
          console.log('in is from login ', userProfile?.profile);
          const find = response.data.find(
            item => item.id === userProfile?.profile[0].levelid.toString(),
          );
          if (find) {
            let update: IUserProfile = {
              ...peronalDetailsParent!,
              level: find.level,
            };
            peronalDetailsParent = update;
          }
        }
        setLevels(response.data);
      }
    } catch (error) {
      if (levelsapicall === 3) {
        levelsapicall = 0;
        getLevels();
      } else {
        showToast(AppMessages.wentWrong);
      }

      console.log('Erorr arises on  gettiing Levels', error);
    }
  };

  const onImagePickerOpen = () => {
    setIsImagePickerPopupVisible(true);
  };
  const onImagePickerPopupClose = () => {
    setIsImagePickerPopupVisible(false);
  };
  const onChangeImagePressed = async (flag: number) => {
    try {
      if (isImagePickerDisabled) {
        return;
      }
      isImagePickerDisabled = true;
      let options: {
        maxWidth: number;
        maxHeight: number;
        includeBase64: boolean;
        mediaType: MediaType;
      } = {
        maxWidth: 300,
        maxHeight: 300,
        includeBase64: true,
        mediaType: 'photo',
      };
      setIsImagePickerPopupVisible(false);
      if (flag === 1) {
        setTimeout(() => {
          launchImageLibrary(options, res => {
            if (res.didCancel) {
              isImagePickerDisabled = false;
              console.log('User cancelled image picker');
            } else if (res.errorCode) {
              isImagePickerDisabled = false;
              console.warn('err');
            } else {
              isImagePickerDisabled = false;
              console.log('response', res);
              if (res.assets) {
                if (res.assets[0].base64) {
                  const filename = res.assets[0].fileName;
                  const filetype = res.assets[0].type;
                  const imageUri =
                    'data:image/png;base64,' + res.assets[0].base64;
                  setTimeout(() => {
                    // const update: IUserProfileData = {...userProfile!};
                    // const updateItem = {
                    //   ...update.profile[0],
                    //   imagepath: imageUri,
                    // };
                    // update.profile[0] = updateItem;
                    // updateUserProfile(update);
                    updateProfileImage(filename!, filetype!, imageUri);
                  }, timeoutDelay);
                }
              }
            }
          });
        }, timeoutDelay);
      } else {
        const cameraPermissionGranted = await requestCameraPermission();
        if (cameraPermissionGranted) {
          setTimeout(() => {
            launchCamera(options, res => {
              if (res.didCancel) {
                isImagePickerDisabled = false;
              } else if (res.errorCode) {
                isImagePickerDisabled = false;
              } else {
                isImagePickerDisabled = false;
                if (res.assets) {
                  if (res.assets[0].base64) {
                    let filename = res.assets[0].fileName;
                    const filetype = res.assets[0].type;
                    let imageUri =
                      'data:image/png;base64,' + res.assets[0].base64;
                    setTimeout(() => {
                      // const update: IUserProfileData = {...userProfile!};

                      // const updateItem = {
                      //   ...update.profile[0],
                      //   imagepath: imageUri,
                      // };
                      // update.profile[0] = updateItem;
                      // updateUserProfile(update);
                      updateProfileImage(filename!, filetype!, imageUri);
                    }, timeoutDelay);
                  }
                }
              }
            });
          }, timeoutDelay);
        } else {
          showToast(AppMessages.noCameraPermission);
          return;
        }
      }
    } catch (err) {
      console.warn('err:', err);
    } finally {
      isImagePickerDisabled = false;
      setIsImagePickerPopupVisible(false);
    }
  };

  const updateProfileImage = async (
    filename: string,
    fileType: string,
    imageUri: string,
  ) => {
    const data = {
      uri: imageUri,
      type: fileType,
      name: 'uploadfile',
      filename: filename,
    };
    try {
      setLoading(true);
      const response = await updateUserImageService(data);
      // console.log('image response', response);
      // console.log('file pathn :::', response.data.file_path);
      if (response.statusCode === 200) {
        const update: IUserProfileData = {...userProfile!};

        const updateItem = {
          ...update.profile[0],
          imagepath: response.data.file_path + '?t=' + Date.now(),
        };
        update.profile[0] = updateItem;

        setPersonalDetails(prev => ({
          ...prev!,
          imagepath: response.data?.file_path + '?t=' + Date.now(),
        }));
        updateUserProfile(update);

        showToast(AppMessages.imageUpdateSuccess);
      } else {
        showToast(AppMessages.imageUpdateFail);
      }
    } catch (error) {
      console.log('Error in update image', error);
    } finally {
      setLoading(false);
    }
  };

  const onpressDropDown = (key: string) => {
    setIsShowDropDown(key);
  };
  const initialPersonalDetails: IUserProfile = {
    id: Number(userInfo?.id),
    userid: Number(userInfo?.id),
    firstname: '',
    lastname: '',
    email: '',
    phonenumber: '',
    country: '',
    city: '',
    dob: '',
    gender: '',
    recoveryemail: '',
    recoveryphonenumber: '',
    imagepath: '',
    levelid: 0,
    languageid: 0,
    nationalityid: 0,
    createdby: 0,
    createddate: '',
    modifiedby: 0,
    modifieddate: '',
    deleted: 0,
    fees: null,
    subjectid: null,
    subjectname: null,
    intro: null,
    teachexp: null,
    motivedesc: null,
    headline: null,
    description: null,
    thumbnails: null,
    videolink: null,
    videopath: null,
    certified_flag: null,
    average_rating: null,
    total_review: 0,
    total_booking: 0,
    lasttwodaybooking: 0,
    availability: null,
    language: '',
    nationality: '',
    level: '',
    drivinglicense: '',
    passportid: '',
    area: '',
    postcode: '',
    street: '',
    parentemail: '',
    timezoneid: '',
    currency: '',
  };

  const handleSelectDropDownItem = (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => {
    // if (!peronalDetails) return;
    console.log('check item ::::', item);
    const currentDetails = peronalDetails ?? initialPersonalDetails;
    const updatedDetails = {
      ...currentDetails,
      ...(field === 'gender'
        ? {[field]: item[field]}
        : {
            [`${field}id`]: item.id,
            [field]: item[field],
          }),
    };

    setPersonalDetails(updatedDetails);

    setIsShowDropDown('');
  };

  const onhideDropDown = () => {
    setIsShowDropDown('');
  };
  const onPressDate = () => {
    setShowCalender(true);
  };
  const onChangeDate = (event: any, selectedDate: Date) => {
    setShowCalender(prev => !prev);
    if (event.type !== 'set' || !selectedDate) {
      return;
    }

    const newDateStr = moment(selectedDate).format('YYYY-MM-DD');
    const existingDateStr = moment(peronalDetails?.dob).format('YYYY-MM-DD');

    if (newDateStr === existingDateStr) {
      console.log('Date is the same, no change');
    } else {
      console.log('Date has changed:', newDateStr);

      // Update context or state here
      setPersonalDetails(prev => ({
        ...prev!,
        dob: newDateStr,
      }));
    }
  };
  const onchangeText = (text: string, key: keyof IUserProfile) => {
    if (userInfo?.roleid === 2) {
      return;
      // setLoading(true);
    } else {
      setPersonalDetails(prev => {
        const currentDetails = prev ?? initialPersonalDetails;
        return {
          ...currentDetails,
          [key]: text,
        };
      });
    }
  };

  // educational section
  const onChangeEducation = (
    text: string,
    index: number,
    key: keyof IEducationDetail,
  ) => {
    setEducationalDetails(prev => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        [key]: text,
      };
      return updated;
    });
  };

  const onshowDegreeDetailDropDown = (index: number) => {
    degreeIndex = index;

    let find;

    if (userInfo?.roleid === 3) {
      find = deegreTypelistGlobal.find(
        item => item.title === educationalDetails[index].degree,
      );
    } else {
      find = deegreTypelistGlobal.find(
        item => item.title === educationalDetails[index].degreetype,
      );
    }

    if (find) {
      setDegreeType(find);
    } else {
      setDegreeType({
        id: '',
        title: '',
      });
    }

    setShowDegreeDropDown(true);
  };
  const onhideDegreeDropDown = () => {
    setShowDegreeDropDown(false);
  };
  const onSelectDegreetype = (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country', // not used for now
    item: any,
  ) => {
    if (degreeIndex == null) return; // guard clause

    setEducationalDetails(prev => {
      const updated = [...prev];

      if (!updated[degreeIndex]) {
        console.warn('Invalid degreeIndex:', degreeIndex);
        return prev;
      }

      if (userInfo?.roleid === 3) {
        updated[degreeIndex] = {
          ...updated[degreeIndex],
          degree: item.title,
        };
      } else {
        updated[degreeIndex] = {
          ...updated[degreeIndex],
          degreetype: item.title,
        };
      }

      return updated;
    });
    setShowDegreeDropDown(false);
  };

  const onPresDegreestartDate = (index: number) => {
    setStartDateIndex(index);
    setShowStartDateCalender(true);
  };
  const onChangeDegreeStartDate = (event: any, selectedDate: Date) => {
    setShowStartDateCalender(false);
    if (event.type !== 'set' || !selectedDate) {
      return;
    }
    const formattedNewDate = moment(selectedDate).format('YYYY-MM-DD');
    const existingDateStr = moment(
      educationalDetails[startDateIndex].startdate,
    ).format('YYYY-MM-DD');

    if (formattedNewDate === existingDateStr) {
      return;
    } else {
      setEducationalDetails(prev => {
        const updated = [...prev];
        updated[startDateIndex] = {
          ...updated[startDateIndex],
          startdate: formattedNewDate,
        };
        return updated;
      });
    }
  };

  const onPresDegreeEndDate = (index: number) => {
    setEndDtaeIndex(index);
    setshowEndDateCalender(true);
  };
  const onChangeDegreeEndDate = (event: any, selectedDate: Date) => {
    setshowEndDateCalender(false);
    if (event.type !== 'set' || !selectedDate) {
      return;
    }
    const formattedNewDate = moment(selectedDate).format('YYYY-MM-DD');
    const existingDateStr = moment(
      educationalDetails[endDtaeIndex].enddate,
    ).format('YYYY-MM-DD');
    if (formattedNewDate === existingDateStr) {
      return;
    } else {
      setEducationalDetails(prev => {
        const updated = [...prev];
        updated[endDtaeIndex] = {
          ...updated[endDtaeIndex],
          enddate: formattedNewDate,
        };
        return updated;
      });
    }
  };

  const updateRecord = async (isFromTeacher?: boolean) => {
    try {
      setLoading(true);
      const result = {...peronalDetails!};
      result.nationality = peronalDetails?.nationalityid?.toString();
      result.language = peronalDetails?.languageid?.toString();
      result.level = peronalDetails?.levelid?.toString();
      result.phonenumber = peronalDetails?.phonenumber
        ? peronalDetails?.phonenumber
        : '';
      result.timezoneid = userInfo?.roleid === 3 ? selectedTmeZone?.id! : '';
      let data = {};
      if (userInfo?.roleid === 3) {
        data = {
          educationdetails: educationalDetails,
          userdetail: [result],
        };
      } else if (userInfo?.roleid === 4) {
        data = {
          peronalDetails: [result],
        };
      } else {
        const flatAvailability = availabiityList.flatMap(group => group.slots);
        // console.log('Check flattend ::', flatAvailability);

        // Now use:
        data = {
          educationdetails: educationalDetails,
          userdetail: [result],
          certifications: certificationlist,
          teacheravailability: flatAvailability,
          teachingprofile: teachingProfilelist,
          video: videoInfoList,
        };
      }

      console.log('checking data while sedning :::: update ercord', data);
      const resposne = await updateprofileRecordService(data);
      console.log('respsone of updating record :::', resposne);
      if (resposne.statusCode === 200) {
        const update: IUserProfileData = {
          ...userProfile!,
          profile: [peronalDetails!],
          educationdeails: educationalDetails,
        };
        showToast(AppMessages.profileUpdateSuccess);
        if (!isFromTeacher) {
          navigation.setParams({
            isFromLogin: false,
          }),
            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [
                  {
                    name: 'bottomTabs',
                    params: {screen: 'Dashboard'},
                  },
                ],
              }),
            );
        }
        updateUserProfile(update);
        return true;
      } else {
        showToast(AppMessages.wentWrong);
        return false;
      }
    } catch (error) {
      showToast(AppMessages.wentWrong);
      console.log('Error arises on updating record', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const AddUSerRecord = async (isFromTeacher?: boolean) => {
    try {
      console.log('Add user record func is called');
      setLoading(true);
      const result = {...peronalDetails!};

      const updateUserdetail = {
        userid: userInfo?.id,
        phonenumber: peronalDetails?.phonenumber,
        nationality: peronalDetails?.nationalityid.toString(),
        level: peronalDetails?.levelid.toString(),
        lastname: peronalDetails?.lastname,
        language: peronalDetails?.languageid.toString(),
        imagepath: '',
        gender: peronalDetails?.gender,
        firstname: peronalDetails?.firstname,
        email: peronalDetails?.email ? peronalDetails?.email : userInfo?.email,
        dob: peronalDetails?.dob,
        country: peronalDetails?.country,
        timezoneid: userInfo?.roleid === 3 ? selectedTmeZone?.id : '',
      };
      const educationalDetailsArray: any = [];
      educationalDetails.forEach(item => {
        const educactionObject = {
          degree: item.degree,
          degreetype: item.degreetype,
          docpath: item.docpath ?? '',
          enddate: item.enddate,
          Specialisation: item.Specialisation,
          startdate: item.startdate,
          university: item.university,
          userid: userInfo?.id,
        };
        educationalDetailsArray.push(educactionObject);
      });
      let data = {};
      if (userInfo?.roleid === 3) {
        data = {
          educationdetails: educationalDetailsArray,
          userdetail: [updateUserdetail],
        };
      } else if (userInfo?.roleid === 4) {
        data = {
          peronalDetails: [updateUserdetail],
        };
      } else {
        let videoUpdatearray: any = [];
        videoInfoList.forEach(item => {
          const updateVideoobject = {
            videopath: item.videopath,
            videolink: item.videolink,
            thumbnails: item.thumbnails,
            teacherid: userInfo?.id,
            description: item.description,
          };
          videoUpdatearray.push(updateVideoobject);
        });
        let updatTeacherProfileArray: any = [];
        teachingProfilelist.forEach(item => {
          const updateteachingObject = {
            headline: item.headline,
            intro: item.intro,
            motivedesc: item.motivedesc,
            subjectid: item.subjectid,
            teacherid: userInfo?.id,
            teachexp: item.teachexp,
          };
          updatTeacherProfileArray.push(updateteachingObject);
        });

        const flatAvailability = availabiityList.flatMap(group => group.slots);
        let teacheravailabilityArray: any = [];
        flatAvailability.forEach(item => {
          const updateTeacherObject = {
            createdby: userInfo?.id,
            day: item.day,
            isGroup: item.isGroup,
            is_active: false,
            noofParticipants: item.noofParticipants,
            timefrom: item.timefrom,
            timeto: item.timeto,
            timezoneid: '9',
            userid: userInfo?.id,
          };
          teacheravailabilityArray.push(updateTeacherObject);
        });
        let certificationArray: any = [];
        certificationlist.forEach(item => {
          const updateCertObj = {
            description: item.description,
            docpath: item.docpath,
            enddate: item.enddate,
            issuedby: item.issuedby,
            startdate: item.startdate,
            subject: item.subject,
            teacherid: userInfo?.id,
            type: item.type,
          };
          certificationArray.push(updateCertObj);
        });
        // console.log('Check flattend ::', flatAvailability);

        // Now use:
        data = {
          educationdetails: educationalDetailsArray,
          userdetail: [updateUserdetail],
          certifications: certificationArray,
          teacheravailability: teacheravailabilityArray,
          teachingprofile: updatTeacherProfileArray,
          video: videoUpdatearray,
        };
      }
      console.log('data :::', data);

      console.log('checking data while adding recoed  ::::', data);
      const resposne = await addUserprofileService(data);
      console.log('respsone of updating record :::', resposne);
      if (resposne.statusCode === 200) {
        if (userInfo?.roleid === 2) {
          const flatAvailability = availabiityList.flatMap(
            group => group.slots,
          );
          const object = {
            educationdeails: educationalDetails,
            profile: [result],
            certifications: certificationlist,
            teacheravailability: flatAvailability,
            teachingprofile: teachingProfilelist,
            video: videoInfoList,
          };

          updateUserProfile(object);
        } else if (userInfo?.roleid === 4) {
          const object = {
            educationdeails: [],
            profile: [result],
            certifications: [],
            teacheravailability: [],
            teachingprofile: [],
            video: [],
          };

          updateUserProfile(object);
        } else if (userInfo?.roleid === 3) {
          const object = {
            educationdeails: educationalDetails,
            profile: [result],
            certifications: [],
            teacheravailability: [],
            teachingprofile: [],
            video: [],
          };

          updateUserProfile(object);
        }
        showToast(AppMessages.profileUpdateSuccess);
        // navigation.replace('bottomTabs', {screen: 'Dashboard'});
        if (!isFromTeacher) {
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [
                {
                  name: 'bottomTabs',
                  params: {screen: 'Dashboard'},
                },
              ],
            }),
          );
        }
        return true;
      } else {
        showToast(AppMessages.wentWrong);
        return false;
      }
    } catch (error) {
      showToast(AppMessages.wentWrong);
      console.log('Error arises on updating record');
      return false;
    } finally {
      setLoading(false);
    }
  };
  const AddParentRecord = async () => {
    try {
      setLoading(true);

      const updateUserdetail = {
        userid: userInfo?.id,
        phonenumber: peronalDetails?.phonenumber,
        nationality: peronalDetails?.nationalityid.toString(),
        level: peronalDetails?.levelid.toString(),
        lastname: peronalDetails?.lastname,
        language: peronalDetails?.languageid.toString(),
        imagepath: '',
        gender: peronalDetails?.gender,
        firstname: peronalDetails?.firstname,
        email: peronalDetails?.email ? peronalDetails?.email : userInfo?.email,
        dob: peronalDetails?.dob,
        country: peronalDetails?.country ?? 'Pakistan',
        tablename: 'userdetail',
      };

      const resposne = await addParentService(updateUserdetail);
      console.log('respsone of updating record :::', resposne);
      if (resposne.statusCode === 200) {
        showToast(AppMessages.profileUpdateSuccess);
        navigation.setParams({isFromLogin: false});
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [
              {
                name: 'bottomTabs',
                params: {screen: 'Dashboard'},
              },
            ],
          }),
        );
      } else {
        showToast(AppMessages.wentWrong);
      }
    } catch (error) {
      showToast(AppMessages.wentWrong);
      console.log('Error arises on updating record');
    } finally {
      setLoading(false);
    }
  };
  const onAddanother = () => {
    try {
      const initialEducationDetail: IEducationDetail = {
        id: userInfo?.id.toString() ?? '',
        userid: userInfo?.id.toString() ?? '',
        university: '',
        degree: '',
        degreetype: '',
        Specialisation: '',
        startdate: '',
        enddate: '',
        docpath: '',
        createdby: '',
        createddate: '',
        modifiedby: '',
        modifieddate: '',
        deleted: 'false',
      };
      setEducationalDetails(prev => [...prev, initialEducationDetail]);
    } catch (error) {}
  };

  // certificationd details------------

  const onChangeCertification = (
    text: string,
    index: number,
    key: keyof ICertification,
  ) => {
    setcertificationlist(prev => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        [key]: text,
      };
      return updated;
    });
  };
  const onshowcertificationDropDown = (index: number) => {
    certificationIndex = index;
    const find = certificationtypelist.find(
      item => item.title === certificationlist[index].type,
    );
    if (find) {
      setselectedCertificationType(find);
    }

    setShowCertificationDropDown(true);
  };
  const onhideCertificationDropDown = () => {
    setiIsShowTeacherDropDown(false);
    setShowCertificationDropDown(false);
  };
  const onSelectCertificationtype = (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country', // not used for now
    item: any,
  ) => {
    if (certificationIndex == null) return;

    setcertificationlist(prev => {
      const updated = [...prev];

      if (!updated[certificationIndex]) {
        console.warn('Invalid degreeIndex:', degreeIndex);
        return prev;
      }

      updated[certificationIndex] = {
        ...updated[certificationIndex],
        type: item.title,
      };

      return updated;
    });
    setShowCertificationDropDown(false);
  };

  const onPresCertificationtartDate = (index: number) => {
    setStartCertificationDateIndex(index);
    setShowStartDateCertificationCalender(true);
  };
  const onChangecertificationStartDate = (event: any, selectedDate: Date) => {
    setShowStartDateCertificationCalender(false);
    if (event.type !== 'set' || !selectedDate) {
      return;
    }
    const formattedNewDate = moment(selectedDate).format('YYYY-MM-DD');
    const existingDateStr = moment(
      certificationlist[startDateCertificationIndex].startdate,
    ).format('YYYY-MM-DD');

    if (formattedNewDate === existingDateStr) {
      return;
    } else {
      setcertificationlist(prev => {
        const updated = [...prev];
        updated[startDateCertificationIndex] = {
          ...updated[startDateCertificationIndex],
          startdate: formattedNewDate,
        };
        return updated;
      });
    }
  };

  const onPresCertificationEndDate = (index: number) => {
    setEndDateCertificationIndex(index);
    setshowEndDateCertificationCalender(true);
  };
  const onChangeCertificationEndDate = (event: any, selectedDate: Date) => {
    setshowEndDateCertificationCalender(false);
    if (event.type !== 'set' || !selectedDate) {
      return;
    }
    const formattedNewDate = moment(selectedDate).format('YYYY-MM-DD');
    const existingDateStr = moment(
      certificationlist[endDateCertificationIndex].enddate,
    ).format('YYYY-MM-DD');
    if (formattedNewDate === existingDateStr) {
      return;
    } else {
      setcertificationlist(prev => {
        const updated = [...prev];
        updated[endDateCertificationIndex] = {
          ...updated[endDateCertificationIndex],
          enddate: formattedNewDate,
        };
        return updated;
      });
    }
  };
  const onAddanotherCertification = () => {
    try {
      const initialCertificationDetail: ICertification = {
        id: userInfo?.id.toString() as string,
        teacherid: userInfo?.id.toString() ?? '',
        subject: '',
        type: '',
        description: '',
        issuedby: '',
        startdate: '',
        enddate: '',
        docpath: '',
        createdby: '',
        createddate: '',
        modifiedby: '',
        modifieddate: '',
        deleted: '',
      };
      setcertificationlist(prev => [...prev, initialCertificationDetail]);
    } catch (error) {}
  };

  const onchangeTeacherProfileInputs = (
    text: string,
    index: number,
    key: keyof ITeachingProfileinProfile,
  ) => {
    try {
      setTeachingProfileList(prev => {
        let update = [...prev];
        update[index] = {
          ...update[index],
          [key]: text,
        };
        return update;
      });
    } catch (error) {}
  };

  const onSelectSubjectTProfile = (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country', // not used for now
    item: any,
  ) => {
    if (subjectIndex == null) return;
    console.log('Checing item:::', item);
    setTeachingProfileList(prev => {
      const updated = [...prev];

      if (!updated[subjectIndex]) {
        console.warn('Invalid degreeIndex:', degreeIndex);
        return prev;
      }

      updated[subjectIndex] = {
        ...updated[subjectIndex],
        subjectid: item.id,
        subjectName: item.subjectname,
      };

      return updated;
    });
    setiIsShowTeacherDropDown(false);
  };

  const onhideSubjectDropDown = () => {
    setiIsShowTeacherDropDown(false);
  };

  const onchangeVideoProfileInputs = (
    text: string,
    index: number,
    key: keyof IVideoProfile,
  ) => {
    try {
      setVideoInfoList(prev => {
        let update = [...prev];
        update[index] = {
          ...update[index],
          [key]: text,
        };
        return update;
      });
    } catch (error) {}
  };

  const openGallery = (index: number, key: 'thumbnail' | 'video') => {
    try {
      let options: {
        maxWidth: number;
        maxHeight: number;
        includeBase64: boolean;
        mediaType: MediaType;
      };
      if (key === 'thumbnail') {
        options = {
          maxWidth: 300,
          maxHeight: 300,
          includeBase64: true,
          mediaType: 'photo',
        };
      } else {
        options = {
          maxWidth: 300,
          maxHeight: 300,
          includeBase64: true,
          mediaType: 'video',
        };
      }

      launchImageLibrary(options, res => {
        if (res.didCancel) {
          console.log('User cancelled image picker');
        } else if (res.errorCode) {
          console.warn('err');
        } else {
          console.log('response of image picker ', res);
          if (res.assets) {
            if (res.assets[0]) {
              // let imageUri = 'data:image/png;base64,' + res.assets[0].base64;
              const fileName = res.assets[0].fileName;
              const fileType = res.assets[0].type;
              let imageUri =
                key === 'thumbnail'
                  ? 'data:image/png;base64,' + res.assets[0].base64
                  : res.assets[0].uri;
              setTimeout(() => {
                updateVideoProfileVideoThumbnails(
                  fileName!,
                  fileType!,
                  imageUri!,
                  index,
                  key,
                );
              }, timeoutDelay);
            }
          }
        }
      });
    } catch (error) {
      console.log('Eror arises while opening gallerry');
    }
  };

  const updateVideoProfileVideoThumbnails = async (
    fileName: string,
    fileType: string,
    imageUri: string,
    index: number,
    key: 'thumbnail' | 'video',
  ) => {
    let data = {};

    if (key === 'thumbnail') {
      data = {
        uri: imageUri,
        type: fileType,
        name: 'uploadfile',
        filename: fileName,
      };
    } else {
      data = {
        uri: imageUri,
        type: fileType,
        name: 'uploadfile',
        filename: fileName,
      };
    }
    // console.log('Dat ::::', data);
    try {
      setLoading(true);
      const response = await updateUserImageService(data);
      // console.log('video profiling upload  response', response);
      // console.log('file pathn :::', response.data.file_path);
      if (response.statusCode === 200) {
        const update: IUserProfileData = {...userProfile!};

        const updateItem = {
          ...update.video[index],
          ...(key === 'video'
            ? {
                videopath:
                  response.data.file_path + '?t=' + Date.now().toString(),
              }
            : {
                thumbnails: response.data.file_path,
              }),
        };

        update.video[0] = updateItem;
        updateUserProfile(update);
        setVideoInfoList(prev => {
          const updated = [...prev];
          updated[index] = {
            ...updated[index],
            ...(key === 'video'
              ? {
                  videopath: response.data.file_path + '?t=' + Date.now(),
                }
              : {
                  thumbnails: response.data.file_path,
                }),
          };
          return updated;
        });
      } else {
        showToast(AppMessages.uploadFail);
      }
    } catch (error) {
      showToast(AppMessages.uploadFail);
      console.log('Error in update image', error);
    } finally {
      setLoading(false);
    }
  };
  const onpressDeleteThumbnail = (index: number) => {
    try {
      setVideoInfoList(prev => {
        let update = [...prev];

        update[index] = {
          ...update[index],
          thumbnails: '',
        };

        return update;
      });
    } catch (error) {
      console.log('Error arises on deleting thumbnail');
    }
  };

  const getTimeZones = async () => {
    try {
      let data = {
        tablename: 'timezones',
      };
      const response = await timeZonesService(data);
      console.log('Reoosne of  timezones ::', response);
      if (response.statusCode === 200) {
        setTimeZonelist(response.data);

        if (!isFromLogin) {
          if (userInfo?.roleid === 3) {
            const find = response.data.find(
              item => item.id === String(userProfile?.profile[0].timezoneid),
            );
            console.log('FIn result ::::', find);
            if (find) {
              setSelectedtimeZone(find);
            }
          } else if (userInfo?.roleid === 2) {
            const find = response.data.find(
              item =>
                item.id === userProfile?.teacheravailability[0].timezoneid,
            );
            console.log('FIn result ::::', find);
            if (find) {
              setSelectedtimeZone(find);
            }
          }
        }
      }
    } catch (error) {
      if (timezonesApicall === 3) {
        timezonesApicall = 0;
        getTimeZones();
      } else {
        showToast(AppMessages.wentWrong);
      }
      console.log('Error arises on getting time zones');
    }
  };
  const onPressShowtimeZonepopup = () => {
    setIsShowTimeZonePopUp(true);
  };
  const onPressHidetimeZonepopup = () => {
    setIsShowTimeZonePopUp(false);
  };

  const handleSelectTimeDropDown = (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => {
    setSelectedtimeZone(item);
    setIsShowTimeZonePopUp(false);
  };

  const onPressStartTimeSingle = (index: number, subIndex: number) => {
    setStarttimecurrentindexSingle({
      index: index,
      subIndex: subIndex,
    });
    setIShowStartTimeSingle(true);
  };
  const onSelectStartTimeSingle = (
    day: string,
    subIndex: number,
    event: any,
    time: any,
  ) => {
    setIShowStartTimeSingle(false);
    setStarttimecurrentindexSingle({
      index: -1,
      subIndex: -1,
    });
    if (event.type !== 'set' || !time) {
      return;
    }
    const formattedTime = moment(time).format('HH:mm:ss');
    const temp = [...availabiityList];
    const findIndex = temp.findIndex(findItem => findItem.day === day);
    if (findIndex !== -1) {
      temp[findIndex].slots[subIndex].timefrom = formattedTime;
      setAvailabiityList(temp);
    }
  };
  const onPressEndTimeSingle = (index: number, subIndex: number) => {
    setEndtimecurrentindexSingle({
      index: index,
      subIndex: subIndex,
    });
    setIShowEndTimeSingle(true);
  };

  const onSelectEndTimeSingle = (
    day: string,
    subIndex: number,
    event: any,
    time: any,
  ) => {
    setIShowEndTimeSingle(false);
    setEndtimecurrentindexSingle({
      index: -1,
      subIndex: -1,
    });
    if (event.type !== 'set' || !time) {
      return;
    }
    const formattedTime = moment(time).format('HH:mm:ss');
    const temp = [...availabiityList];
    const findIndex = temp.findIndex(findItem => findItem.day === day);
    if (findIndex !== -1) {
      temp[findIndex].slots[subIndex].timeto = formattedTime;
      setAvailabiityList(temp);
    }
  };

  // group
  const onPressStartTimeGroup = (index: number) => {
    setStarttimecurrentindexGroup(index);
    setIShowStartTimeGroup(true);
  };
  const onSelectStartTimeGroup = (
    day: string,
    subIndex: number,
    event: any,
    time: any,
  ) => {
    setIShowStartTimeGroup(false);
    setStarttimecurrentindexGroup(-1);
    if (event.type !== 'set' || !time) {
      return;
    }
    const formattedTime = moment(time).format('HH:mm:ss');
    const temp = [...availabiityList];
    const findIndex = temp.findIndex(findItem => findItem.day === day);
    if (findIndex !== -1) {
      temp[findIndex].slots[subIndex].timefrom = formattedTime;
      setAvailabiityList(temp);
    }
  };
  const onPressEndTimeGroup = (index: number) => {
    setIShowEndTimeGroup(true);
    setEndtimecurrentindexGroup(index);
  };

  const onSelectEndTimeGroup = (
    day: string,
    subIndex: number,
    event: any,
    time: any,
  ) => {
    setIShowEndTimeGroup(false);
    setEndtimecurrentindexGroup(-1);
    if (event.type !== 'set' || !time) {
      return;
    }
    const formattedTime = moment(time).format('HH:mm:ss');
    const temp = [...availabiityList];
    const findIndex = temp.findIndex(findItem => findItem.day === day);
    if (findIndex !== -1) {
      temp[findIndex].slots[subIndex].timeto = formattedTime;
      setAvailabiityList(temp);
    }
  };
  const onPressAddAnotherSingle = (day: string, item: Iavailability) => {
    try {
      const finIndex = availabiityList.findIndex(
        finItem => finItem.day === item.day,
      );
      if (finIndex !== -1) {
        const temp = [...availabiityList];

        let data = {
          createdby: temp[finIndex]?.slots[0]?.createdby,
          createddate: '',
          day: day,
          deleted: '',
          id: item.id,
          isGroup: item.isGroup,
          modifiedby: '',
          modifieddate: '',
          noofParticipants: item.noofParticipants,
          timefrom: moment().format('hh:mm A'),
          timeto: moment().format('hh:mm A'),
          timezoneid: item.timezoneid,
          userid: item.userid,
        };
        temp[finIndex].slots.push(data);
        setAvailabiityList(temp);
      }
    } catch (error) {
      console.log('Erro arises on adding slot single ');
    }
  };
  const onPressAddAnotherGroup = (day: string, item: Iavailability) => {
    try {
      console.log('Avail', availabiityList);
      const finIndex = availabiityList.findIndex(
        finItem => finItem.day === item.day,
      );
      console.log('Finde index:::', finIndex);
      if (finIndex !== -1) {
        const temp = [...availabiityList];

        let data = {
          createdby: temp[finIndex]?.slots[0]?.createdby,
          createddate: '',
          day: day,
          deleted: '',
          id: item.id,
          isGroup: item.isGroup,
          modifiedby: '',
          modifieddate: '',
          noofParticipants: item.noofParticipants,
          timefrom: moment().format('hh:mm A'),
          timeto: moment().format('hh:mm A'),
          timezoneid: item.timezoneid,
          userid: item.userid,
        };
        temp[finIndex].slots.push(data);
        setAvailabiityList(temp);
      }
    } catch (error) {}
  };
  const onDeleteSingleSlot = (
    day: string,
    subIndex: number,
    item: Iavailability,
  ) => {
    try {
      const temp = [...availabiityList];
      const find = temp.findIndex(findItem => findItem.day === day);

      if (find !== -1) {
        const slots = [...temp[find].slots];
        slots.splice(subIndex, 1);

        if (slots.length === 0) {
          temp.splice(find, 1);
        } else {
          temp[find].slots = slots;
        }
        console.log('del temp:::', temp);
        setAvailabiityList(temp);
      }
    } catch (error) {
      console.log('Error while deleting single slot:', error);
    }
  };

  const onDeleteGroupSlot = (
    day: string,
    subIndex: number,
    item: Iavailability,
  ) => {
    try {
      const temp = [...availabiityList];
      const find = temp.findIndex(findItem => findItem.day === day);

      if (find !== -1) {
        const slots = [...temp[find].slots];

        slots.splice(subIndex, 1);

        if (slots.length === 0) {
          temp.splice(find, 1);
        } else {
          temp[find].slots = slots;
        }

        console.log('Chekc after update del ::', temp);

        setAvailabiityList(temp);
      }
    } catch (error) {
      console.log('Error occurred while deleting group slot:', error);
    }
  };

  const onPressSHowSlotsSingle = () => {
    setIsShowSingleSlotsPopUp(true);
  };
  const onSelectSingleWeekDay = (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => {
    console.log('Ietm::', item);
    setSingleSelectedWeekDay(item);
    setIsShowSingleSlotsPopUp(false);
  };
  const onPressSHowSlotsGroup = () => {
    setIsShowGroupSlotsPopUp(true);
  };
  const onSelectGroupWeekDay = (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => {
    setGroupSelectedWeekDay(item);
    setIsShowGroupSlotsPopUp(false);
  };
  const onhideGroupWeekDayPopUp = () => {
    setIsShowGroupSlotsPopUp(false);
  };
  const onhideSingleWeekDayPopUp = () => {
    setIsShowSingleSlotsPopUp(false);
  };
  const onPressAddSlotSingle = () => {
    try {
      const finIndex = availabiityList.findIndex(
        finItem => finItem.day === singleSelectedWeekDay.day,
      );
      if (finIndex !== -1) {
        const temp = [...availabiityList];

        let data = {
          createdby: temp[finIndex]?.slots[0]?.createdby,
          createddate: '',
          day: singleSelectedWeekDay.day,
          deleted: '',
          id: '',
          isGroup: '0',
          modifiedby: '',
          modifieddate: '',
          noofParticipants: '2',
          timefrom: moment().format('hh:mm A'),
          timeto: moment().format('hh:mm A'),
          timezoneid: temp[finIndex].slots[0].timezoneid,
          userid: temp[finIndex].slots[0].userid,
        };
        temp[finIndex].slots.push(data);
        setAvailabiityList(temp);
      } else {
        let newSlot = {
          createdby: '',
          createddate: '',
          day: singleSelectedWeekDay.day,
          deleted: '',
          id: '',
          isGroup: '0',
          modifiedby: '',
          modifieddate: '',
          noofParticipants: '2',
          timefrom: moment().format('hh:mm A'),
          timeto: moment().format('hh:mm A'),
          timezoneid: selectedTmeZone?.id ?? '',
          userid: '',
        };

        const newGroup: IGroupedAvailability = {
          day: singleSelectedWeekDay.day,
          slots: [newSlot],
        };

        setAvailabiityList(prev => [...prev, newGroup]);
      }
    } catch (error) {
      console.log('Erro arises on adding slot single ');
    }
  };
  const onPressAddSlotGroup = () => {
    try {
      console.log('availabilty list ', availabiityList);
      const finIndex = availabiityList.findIndex(
        finItem => finItem.day === groupSelectedWeekDay.day,
      );
      console.log('check find ::', finIndex);
      if (finIndex !== -1) {
        const temp = [...availabiityList];
        console.log('in find ');
        let data = {
          createdby: temp[finIndex]?.slots[0]?.createdby,
          createddate: '',
          day: groupSelectedWeekDay.day,
          deleted: '',
          id: '',
          isGroup: '1',
          modifiedby: '',
          modifieddate: '',
          noofParticipants: '8',
          timefrom: moment().format('hh:mm A'),
          timeto: moment().format('hh:mm A'),
          timezoneid: temp[finIndex]?.slots[0]?.timezoneid
            ? temp[finIndex].slots[0].timezoneid
            : selectedTmeZone?.id
            ? selectedTmeZone?.id
            : '',
          userid: temp[finIndex].slots[0].userid,
        };
        temp[finIndex].slots.push(data);
        setAvailabiityList(temp);
      } else {
        let newSlot = {
          createdby: '',
          createddate: '',
          day: groupSelectedWeekDay.day,
          deleted: '',
          id: '',
          isGroup: '1',
          modifiedby: '',
          modifieddate: '',
          noofParticipants: '8',
          timefrom: moment().format('hh:mm A'),
          timeto: moment().format('hh:mm A'),
          timezoneid: selectedTmeZone?.id ? selectedTmeZone?.id : '',
          userid: '',
        };
        const newGroup: IGroupedAvailability = {
          day: groupSelectedWeekDay.day,
          slots: [newSlot],
        };

        setAvailabiityList(prev => [...prev, newGroup]);
      }
    } catch (error) {
      console.log('Erro arises on adding slot single ', error);
    }
  };
  const onpressSave = async () => {
    if (screenShownumber === 1) {
      if (
        peronalDetails?.firstname &&
        peronalDetails.lastname
        //  &&
        // peronalDetails.dob &&
        // peronalDetails.gender
      ) {
        setScreenShowNumber(2);
        if (userInfo?.roleid === 4) {
          setProgresss(100);
        } else {
          setProgresss(30);
        }
      } else {
        showToast('Please fill in all required fields before continuing.');
      }
    } else if (screenShownumber === 2) {
      if (peronalDetails?.dob && peronalDetails?.gender) {
        if (
          userInfo?.roleid === 2 &&
          !peronalDetails.passportid &&
          !peronalDetails.drivinglicense
        ) {
          showToast('Passport id or Driving license is madatory.');
          return;
        }
        if (userInfo?.roleid === 4) {
          setProgresss(100);
          if (isFromLogin) {
            // AddUSerRecord();

            AddParentRecord();
          } else {
            updateRecord();
          }
        } else {
          const initialEducationDetail: IEducationDetail = {
            id: userInfo?.id.toString() ?? '',
            userid: userInfo?.id.toString() ?? '',
            university: '',
            degree: '',
            degreetype: '',
            Specialisation: '',
            startdate: '',
            enddate: '',
            docpath: '',
            createdby: '',
            createddate: '',
            modifiedby: '',
            modifieddate: '',
            deleted: 'false',
          };

          setEducationalDetails(
            userProfile?.educationdeails &&
              userProfile.educationdeails.length > 0
              ? userProfile.educationdeails
              : [initialEducationDetail],
          );

          // setEducationalDetails(userProfile?.educationdeails!);
          if (
            userInfo?.roleid === 2 &&
            userProfile?.certifications.length === 0
          ) {
            onAddanotherCertification();
          } else {
            setcertificationlist(userProfile?.certifications!);
          }

          setScreenShowNumber(screenShownumber + 1);
          setProgresss(40);
        }
      } else {
        showToast('Please fill in all required fields before continuing.');
      }
    } else if (screenShownumber === 3) {
      if (userInfo?.roleid === 3) {
        setProgresss(100);
        setButtonText('Save');
      }
      const check = educationalDetails.every(item => {
        if (
          (item.degree && item.degreetype,
          item.Specialisation && item.university)
        ) {
          return true;
        } else {
          return false;
        }
      });
      if (!check) {
        showToast('Please fill in all required fields before continuing.');
      } else {
        if (userInfo?.roleid !== 2) {
          if (isFromLogin) {
            console.log('Add user record called ::::');
            AddUSerRecord();
          } else {
            console.log('Update record called ');
            updateRecord();
          }
        } else {
          getSubjects();
          const initialTeachingProfile: ITeachingProfileinProfile = {
            id: userInfo?.id.toString(),
            teacherid: userInfo?.id.toString(),
            subjectid: '',
            intro: '',
            teachexp: '',
            motivedesc: '',
            headline: '',
            createdby: '',
            createddate: '',
            modifiedby: '',
            modifieddate: '',
            deleted: 'false',
            certified_flag: '0',
            subjectName: '',
          };

          setTeachingProfileList(
            userProfile?.teachingprofile &&
              userProfile.teachingprofile.length > 0
              ? userProfile.teachingprofile
              : [initialTeachingProfile],
          );
          // setTeachingProfileList(userProfile?.teachingprofile ?? []);
          setProgresss(50);
          setScreenShowNumber(screenShownumber + 1);
        }
      }
    } else if (screenShownumber === 4) {
      const check = teachingProfilelist.every(item => {
        if (
          item.intro &&
          item.subjectid &&
          item.teachexp &&
          item.motivedesc &&
          item.headline
        ) {
          return true;
        } else {
          return false;
        }
      });
      if (!check) {
        showToast('Please fill in all required fields before continuing.');
      } else {
        setProgresss(60);
        setScreenShowNumber(screenShownumber + 1);
        const initialVideoProfile: IVideoProfile = {
          id: userInfo?.id.toString() ?? '',
          teacherid: userInfo?.id.toString() ?? '',
          videopath: '',
          videolink: '',
          thumbnails: '',
          description: '',
          createdby: '',
          createddate: '',
          modifiedby: '',
          modifieddate: '',
          deleted: 'false',
        };
        setVideoInfoList(
          userProfile?.video && userProfile.video.length > 0
            ? userProfile.video
            : [initialVideoProfile],
        );

        // setVideoInfoList(userProfile?.video!);
      }
    } else if (screenShownumber === 5) {
      setButtonText('Save');
      setProgresss(100);
      setScreenShowNumber(screenShownumber + 1);
      const temp = [...userProfile?.teacheravailability!];

      const groupedResult = weekdays
        .map(day => {
          const slots = temp.filter(item => item.day === day);
          return {day, slots};
        })
        .filter(group => group.slots.length > 0);
      setAvailabiityList(groupedResult);
      // getTimeZones();
    } else if (screenShownumber === 7) {
      if (
        paymentDetails?.accounttitle &&
        paymentDetails?.bankaccountno &&
        paymentDetails?.bankname &&
        paymentDetails?.iban &&
        paymentDetails?.sortcode &&
        paymentDetails?.swiftcode
      ) {
        handleUpdatePaymentetails();
      } else {
        showToast('Please fill in all required fields before continuing.');
      }
    } else {
      if (isFromLogin) {
        const result = await AddUSerRecord(true);
        if (result) {
          setScreenShowNumber(screenShownumber + 1);
        }
      } else {
        const result = await updateRecord(true);
        if (result) {
          setScreenShowNumber(screenShownumber + 1);
        }
      }
    }
  };
  const handleUpdatePaymentetails = async () => {
    try {
      setLoading(true);
      let data = {
        tablename: 'teacherpaymentinformation',
        conditions: [{id: '2', userid: userInfo?.id}],
        updatedata: [
          {
            bankname: paymentDetails?.bankname,
            bankaccountno: paymentDetails?.bankaccountno,
            iban: paymentDetails?.iban,
            sortcode: paymentDetails?.sortcode,
            swiftcode: paymentDetails?.swiftcode,
            accounttitle: paymentDetails?.accounttitle,
          },
        ],
      };
      const response = await updateUserPaymentDetailsService(data);
      if (response.statusCode === 200) {
        showToast(AppMessages.paymentUpdateSuccess);

        navigation.setParams({
          isFromLogin: false,
        }),
          setTimeout(() => {
            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [
                  {
                    name: 'bottomTabs',
                    params: {screen: 'Dashboard'},
                  },
                ],
              }),
            );
          }, timeoutDelay);
      } else {
        showToast(AppMessages.wentWrong);
      }
    } catch (error) {
      console.log('Error arises on updating payment details');
      showToast(AppMessages.wentWrong);
    } finally {
      setLoading(false);
    }
  };
  const onPressBack = () => {
    navigation.goBack();
  };

  const openGalleryForEducation = (index: number) => {
    try {
      let options: {
        maxWidth: number;
        maxHeight: number;
        includeBase64: boolean;
        mediaType: MediaType;
      };

      options = {
        maxWidth: 300,
        maxHeight: 300,
        includeBase64: true,
        mediaType: 'photo',
      };

      launchImageLibrary(options, res => {
        if (res.didCancel) {
          console.log('User cancelled image picker');
        } else if (res.errorCode) {
          console.warn('err');
        } else {
          // console.log('response of image picker ', res);
          if (res.assets) {
            if (res.assets[0]) {
              // let imageUri = 'data:image/png;base64,' + res.assets[0].base64;
              const fileName = res.assets[0].fileName;
              const fileType = res.assets[0].type;
              let imageUri = 'data:image/png;base64,' + res.assets[0].base64;

              setTimeout(() => {
                updateEducationThumbnails(
                  fileName!,
                  fileType!,
                  imageUri!,
                  index,
                );
              }, timeoutDelay);
            }
          }
        }
      });
    } catch (error) {
      console.log('Eror arises while opening gallerry');
    }
  };

  const updateEducationThumbnails = async (
    fileName: string,
    fileType: string,
    imageUri: string,
    index: number,
  ) => {
    let data = {};

    data = {
      uri: imageUri,
      type: fileType,
      name: 'uploadfile',
      filename: fileName,
    };

    // console.log('Data educTION  ::::', data);
    try {
      setLoading(true);

      const response = await updateUserImageService(data);
      // console.log('eductaion  thumbnail  upload  response', response);
      console.log(
        'file path of upload education details :::::::',
        response.data.file_path,
      );
      if (response.statusCode === 200) {
        const update: IUserProfileData = {...userProfile!};

        const updateItem = {
          ...update.educationdeails[index],

          docpath: response.data.file_path + '?t=' + Date.now().toString(),
        };

        update.educationdeails[index] = updateItem;
        updateUserProfile(update);
        setEducationalDetails(prev => {
          const updated = [...prev];
          updated[index] = {
            ...updated[index],
            docpath: response.data.file_path + '?t=' + Date.now().toString(),
          };
          return updated;
        });
      } else {
        showToast(AppMessages.uploadFail);
      }
    } catch (error) {
      showToast(AppMessages.uploadFail);
      console.log('Error in update image', error);
    } finally {
      setLoading(false);
    }
  };
  const onRemoveSubject = (id: string, index: number) => {
    const update = [...teachingProfilelist];
    const getsubjectids = update[index].subjectid.split(',');
    const filterid = getsubjectids.filter(findid => findid !== id);

    update[index] = {
      ...update[index],
      subjectid: filterid.join(','),
    };
    setTeachingProfileList(update);
  };

  const onshowSubjectDropDown = (index: number) => {
    subjectIndex = index;

    const subjectIds = teachingProfilelist[index].subjectid
      ? teachingProfilelist[index].subjectid.split(',').map(id => id.trim())
      : [];

    const filteredSubjects = subjects.filter(
      subId => !subjectIds.includes(subId.id),
    );
    setfilteredteachersubjects(filteredSubjects);

    setiIsShowTeacherDropDown(true);
  };

  const onSelectSubject = (id: string) => {
    const index = subjectIndex;

    // 1. Remove selected subject from filtered list
    const filteredSubjects = filteredTeacherSubjects.filter(
      sub => sub.id !== id,
    );
    setfilteredteachersubjects(filteredSubjects);

    // 2. Clone the profile list
    const update = [...teachingProfilelist];

    // 3. Extract existing subject IDs (handling empty string safely)
    const existingSubjectIds = update[index].subjectid
      ? update[index].subjectid.split(',').map(s => s.trim())
      : [];

    // 4. Avoid duplicates
    if (!existingSubjectIds.includes(id)) {
      existingSubjectIds.push(id);
    }

    // 5. Update profile
    update[index] = {
      ...update[index],
      subjectid: existingSubjectIds.join(','),
    };

    setTeachingProfileList(update);
  };

  const openGalleryForPasspoertId = () => {
    try {
      let options: {
        maxWidth: number;
        maxHeight: number;
        includeBase64: boolean;
        mediaType: MediaType;
      };

      options = {
        maxWidth: 300,
        maxHeight: 300,
        includeBase64: true,
        mediaType: 'photo',
      };

      launchImageLibrary(options, res => {
        if (res.didCancel) {
          console.log('User cancelled image picker');
        } else if (res.errorCode) {
          console.warn('err');
        } else {
          // console.log('response of image picker ', res);
          if (res.assets) {
            if (res.assets[0]) {
              // let imageUri = 'data:image/png;base64,' + res.assets[0].base64;
              const fileName = res.assets[0].fileName;
              const fileType = res.assets[0].type;
              let imageUri = 'data:image/png;base64,' + res.assets[0].base64;

              setTimeout(() => {
                updatePassportid(fileName!, fileType!, imageUri!);
              }, timeoutDelay);
            }
          }
        }
      });
    } catch (error) {
      console.log('Eror arises while opening gallerry');
    }
  };

  const updatePassportid = async (
    fileName: string,
    fileType: string,
    imageUri: string,
  ) => {
    let data = {};

    data = {
      uri: imageUri,
      type: fileType,
      name: 'uploadfile',
      filename: fileName,
    };

    // console.log('Data educTION  ::::', data);
    try {
      setLoading(true);

      const response = await updateUserImageService(data);
      // console.log('eductaion  thumbnail  upload  response', response);
      console.log(
        'file path of upload education details :::::::',
        response.data.file_path,
      );
      if (response.statusCode === 200) {
        const update: IUserProfileData = {...userProfile!};

        const updateItem = {
          ...update.profile[0],
          imagepath: response.data.file_path + '?t=' + Date.now(),
        };
        update.profile[0] = updateItem;

        setPersonalDetails(prev => ({
          ...prev!,
          passportid: response.data?.file_path + '?t=' + Date.now(),
        }));
        updateUserProfile(update);
      } else {
        showToast(AppMessages.uploadFail);
      }
    } catch (error) {
      showToast(AppMessages.uploadFail);
      console.log('Error in update image', error);
    } finally {
      setLoading(false);
    }
  };

  const openGalleryForDrviningLicense = () => {
    try {
      let options: {
        maxWidth: number;
        maxHeight: number;
        includeBase64: boolean;
        mediaType: MediaType;
      };

      options = {
        maxWidth: 300,
        maxHeight: 300,
        includeBase64: true,
        mediaType: 'photo',
      };

      launchImageLibrary(options, res => {
        if (res.didCancel) {
          console.log('User cancelled image picker');
        } else if (res.errorCode) {
          console.warn('err');
        } else {
          // console.log('response of image picker ', res);
          if (res.assets) {
            if (res.assets[0]) {
              // let imageUri = 'data:image/png;base64,' + res.assets[0].base64;
              const fileName = res.assets[0].fileName;
              const fileType = res.assets[0].type;
              let imageUri = 'data:image/png;base64,' + res.assets[0].base64;

              setTimeout(() => {
                updateDrivingLicense(fileName!, fileType!, imageUri!);
              }, timeoutDelay);
            }
          }
        }
      });
    } catch (error) {
      console.log('Eror arises while opening gallerry');
    }
  };

  const updateDrivingLicense = async (
    fileName: string,
    fileType: string,
    imageUri: string,
  ) => {
    let data = {};

    data = {
      uri: imageUri,
      type: fileType,
      name: 'uploadfile',
      filename: fileName,
    };

    // console.log('Data educTION  ::::', data);
    try {
      setLoading(true);

      const response = await updateUserImageService(data);
      // console.log('eductaion  thumbnail  upload  response', response);
      console.log(
        'file path of upload education details :::::::',
        response.data.file_path,
      );
      if (response.statusCode === 200) {
        const update: IUserProfileData = {...userProfile!};

        const updateItem = {
          ...update.profile[0],
          imagepath: response.data.file_path + '?t=' + Date.now(),
        };
        update.profile[0] = updateItem;

        setPersonalDetails(prev => ({
          ...prev!,
          passportid: response.data?.file_path + '?t=' + Date.now(),
        }));
        updateUserProfile(update);
      } else {
        showToast(AppMessages.uploadFail);
      }
    } catch (error) {
      showToast(AppMessages.uploadFail);
      console.log('Error in update image', error);
    } finally {
      setLoading(false);
    }
  };

  const onchangePaymentDetails = (text: string, key: keyof IPaymentDetail) => {
    // if (userInfo?.roleid === 2) {
    //   setLoading(true);
    // } else {
    setPaymentDetails(prev => {
      if (!prev) {
        return prev; // or return null if your state allows it
      }

      return {
        ...prev,
        [key]: text,
      };
    });
    // }
  };

  return (
    <CompleteProfile
      loading={loading}
      buttonText={buttonText}
      userInfo={userInfo}
      userProfile={userProfile}
      peronalDetails={peronalDetails}
      languages={languages}
      showCalender={showCalender}
      nationalities={nationalities}
      levels={levels}
      subjects={subjects}
      progress={progress}
      screenShownumber={screenShownumber}
      isShowDropDown={isShowDropDown}
      // education details
      educationalDetails={educationalDetails}
      deegreTypelist={deegreTypelist}
      selectedDegreeType={selectedDegreeType}
      isShowDegreeDropDown={isShowDegreeDropDown}
      showStartDateCalender={showStartDateCalender}
      showendDateCalender={showendDateCalender}
      startDateIndex={startDateIndex}
      endDtaeIndex={endDtaeIndex}
      //----------------Certification --------
      certificationlist={certificationlist}
      showStartDateCertificationCalender={showStartDateCertificationCalender}
      showendDateCertificationCalender={showendDateCertificationCalender}
      endDateCertificationIndex={endDateCertificationIndex}
      startDateCertificationIndex={startDateCertificationIndex}
      isShowCertificationDropDown={isShowCertificationDropDown}
      certificationtypelist={certificationtypelist}
      selectedCertificationType={selectedCertificationType}
      // Teaching profile
      filteredTeacherSubjects={filteredTeacherSubjects}
      teachingProfilelist={teachingProfilelist}
      selectedSubject={selectedSubject}
      isShowTeacherDropDown={isShowTeacherDropDown}
      // video profile
      videoInfoList={videoInfoList}
      //   -------------------------
      isImagePickerPopupVisible={isImagePickerPopupVisible}
      onChangeImagePressed={onChangeImagePressed}
      onImagePickerOpen={onImagePickerOpen}
      onImagePickerPopupClose={onImagePickerPopupClose}
      onpressDropDown={onpressDropDown}
      handleSelectDropDownItem={handleSelectDropDownItem}
      onhideDropDown={onhideDropDown}
      onpressSave={onpressSave}
      onPressDate={onPressDate}
      onChangeDate={onChangeDate}
      onchangeText={onchangeText}
      isShowSingleSlotsPopUp={isShowSingleSlotsPopUp}
      WeekDaysList={WeekDaysList}
      singleSelectedWeekDay={singleSelectedWeekDay}
      //  availabiity
      availabiityList={availabiityList}
      isShowTimeZonePopUp={isShowTimeZonePopUp}
      timeZonelist={timeZonelist}
      selectedTmeZone={selectedTmeZone}
      isShowStarttimeSingle={isShowStarttimeSingle}
      isShowEndtimeSingle={isShowEndtimeSingle}
      onPressShowtimeZonepopup={onPressShowtimeZonepopup}
      onPressHidetimeZonepopup={onPressHidetimeZonepopup}
      handleSelectTimeDropDown={handleSelectTimeDropDown}
      onPressStartTimeSingle={onPressStartTimeSingle}
      onSelectStartTimeSingle={onSelectStartTimeSingle}
      onPressEndTimeSingle={onPressEndTimeSingle}
      onSelectEndTimeSingle={onSelectEndTimeSingle}
      endtimecurrentindexSingle={endtimecurrentindexSingle}
      starttimecurrentindexSingle={starttimecurrentindexSingle}
      onPressStartTimeGroup={onPressStartTimeGroup}
      onSelectStartTimeGroup={onSelectStartTimeGroup}
      onPressEndTimeGroup={onPressEndTimeGroup}
      onSelectEndTimeGroup={onSelectEndTimeGroup}
      isShowStarttimeGroup={isShowStarttimeGroup}
      isShowEndtimeGroup={isShowEndtimeGroup}
      starttimecurrentindexGroup={starttimecurrentindexGroup}
      endtimecurrentindexGroup={endtimecurrentindexGroup}
      onPressAddAnotherSingle={onPressAddAnotherSingle}
      onPressAddAnotherGroup={onPressAddAnotherGroup}
      onDeleteSingleSlot={onDeleteSingleSlot}
      onDeleteGroupSlot={onDeleteGroupSlot}
      onhideSingleWeekDayPopUp={onhideSingleWeekDayPopUp}
      onPressSHowSlotsSingle={onPressSHowSlotsSingle}
      onSelectSingleWeekDay={onSelectSingleWeekDay}
      onPressAddSlotSingle={onPressAddSlotSingle}
      isShowGroupSlotsPopUp={isShowGroupSlotsPopUp}
      groupSelectedWeekDay={groupSelectedWeekDay}
      onPressSHowSlotsGroup={onPressSHowSlotsGroup}
      onSelectGroupWeekDay={onSelectGroupWeekDay}
      onhideGroupWeekDayPopUp={onhideGroupWeekDayPopUp}
      onPressAddSlotGroup={onPressAddSlotGroup}
      // education details

      onChangeEducation={onChangeEducation}
      onshowDegreeDetailDropDown={onshowDegreeDetailDropDown}
      onhideDegreeDropDown={onhideDegreeDropDown}
      onSelectDegreetype={onSelectDegreetype}
      onPresDegreestartDate={onPresDegreestartDate}
      onPresDegreeEndDate={onPresDegreeEndDate}
      onChangeDegreeStartDate={onChangeDegreeStartDate}
      onChangeDegreeEndDate={onChangeDegreeEndDate}
      onAddanother={onAddanother}
      // certification details
      onAddanotherCertification={onAddanotherCertification}
      onChangeCertification={onChangeCertification}
      onshowcertificationDropDown={onshowcertificationDropDown}
      onPresCertificationtartDate={onPresCertificationtartDate}
      onPresCertificationEndDate={onPresCertificationEndDate}
      onChangecertificationStartDate={onChangecertificationStartDate}
      onChangeCertificationEndDate={onChangeCertificationEndDate}
      onhideCertificationDropDown={onhideCertificationDropDown}
      onSelectCertificationtype={onSelectCertificationtype}
      // teaching profile

      onchangeTeacherProfileInputs={onchangeTeacherProfileInputs}
      onSelectSubjectTProfile={onSelectSubjectTProfile}
      onshowSubjectDropDown={onshowSubjectDropDown}
      onhideSubjectDropDown={onhideSubjectDropDown}
      onchangeVideoProfileInputs={onchangeVideoProfileInputs}
      openGallery={openGallery}
      onpressDeleteThumbnail={onpressDeleteThumbnail}
      onPressBack={onPressBack}
      openGalleryForEducation={openGalleryForEducation}
      onRemoveSubject={onRemoveSubject}
      onSelectSubject={onSelectSubject}
      openGalleryForPasspoertId={openGalleryForPasspoertId}
      openGalleryForDrviningLicense={openGalleryForDrviningLicense}
      paymentDetails={paymentDetails}
      onchangePaymentDetails={onchangePaymentDetails}
    />
  );
};
export default CompleteProfileScreen;
