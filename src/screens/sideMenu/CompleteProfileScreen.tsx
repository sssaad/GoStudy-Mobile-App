import CompleteProfile from '../../components/sideMenu/CompleteProfile';
import {useEffect, useState} from 'react';
import {useUserContext} from '../../context/Context';
import {userProfileService} from '../../services/DashBoardServices';
import {
  languageService,
  levelService,
  nationalitiesService,
  subjectsService,
  timeZonesService,
  updateprofileRecordService,
  updateUserImageService,
} from '../../services/ProfileServices';
import {
  ICertificationType,
  ILanguage,
  ILevel,
  INationnality,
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
  ICertification,
  IEducationDetail,
  ITeachingProfileinProfile,
  IUserProfile,
  IUserProfileData,
  IVideoProfile,
} from '../../@types/ApiInterfaces/IDashBoard';
import moment from 'moment';
import {update} from '@react-native-firebase/database';
import {MainStackScreenProps} from '../../@types/NavigationTypes';

let isImagePickerDisabled = false;
let degreeIndex = -1;
let certificationIndex = -1;
let subjectIndex = -1;
let nationalitiesapicall = 0;
let languagesapicall = 0;
let levelsapicall = 0;
let timezonesApicall = 0;
let subjectsApicall = 0;
const deegreTypelist = [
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

const CompleteProfileScreen = ({
  navigation,
}: MainStackScreenProps<'CompleteProfile'>) => {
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
  const [availabilityList, setAvailabilityList] = useState<ITimeZone[]>([]);

  useEffect(() => {
    handleInitialization();
    return () => {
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
  const handleInitialization = () => {
    try {
      setLoading(true);
      let promise: Promise<any>[] = [];
      if (!userProfile) {
        promise.push(getUserProfile());
      } else {
        handleUserInfo();
      }
      promise.push(getLanguages());
      promise.push(getNationalities());
      promise.push(getLevels());
      Promise.all(promise).finally(() => {
        setLoading(false);
      });
    } catch (error) {}
  };
  const getSubjects = async () => {
    try {
      let data = {tablename: 'subjects'};
      const response = await subjectsService(data);
      // console.log('reposne of subjects ::::', response);
      if (response.statusCode === 200) {
        setSubjects(response.data);
        const find = response.data.find(
          item => item.id === userProfile?.teachingprofile[0].subjectid,
        );
        if (find) {
          setTeachingProfileList(prev => {
            let update = [...prev];
            update[0] = {
              ...update[0],
              subjectName: find.subjectname,
            };
            return update;
          });
          setSelectedsubject(find);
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
      // console.log('Response of user  profile ', response);
      if (response.statusCode == 200) {
        updateUserProfile(response.data);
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
        const find = response.data.find(
          item => item.id === userProfile?.profile[0].languageid.toString(),
        );
        if (find) {
          setPersonalDetails(prev => {
            if (!prev) return prev;

            return {
              ...prev,
              language: find.language,
            };
          });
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
        const find = response.data.find(
          item => item.id === userProfile?.profile[0].nationalityid?.toString(),
        );
        // console.log('check find ::::', find);
        if (find) {
          setPersonalDetails(prev => {
            if (!prev) return prev;

            return {
              ...prev,
              nationality: find.nationality,
            };
          });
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
        const find = response.data.find(
          item => item.id === userProfile?.profile[0].levelid.toString(),
        );
        if (find) {
          setPersonalDetails(prev => {
            if (!prev) return prev;

            return {
              ...prev,
              level: find.level,
            };
          });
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

      console.log('Erorr arises on  gettiing Levels');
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

  const handleSelectDropDownItem = (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => {
    if (!peronalDetails) return;
    console.log('check item ::::', item);
    const updatedDetails = {
      ...peronalDetails,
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
    setPersonalDetails(prev => ({
      ...prev!,
      [key]: text,
    }));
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
    const find = deegreTypelist.find(
      item => item.title === educationalDetails[index].degreetype,
    );
    if (find) {
      setDegreeType(find);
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

      updated[degreeIndex] = {
        ...updated[degreeIndex],
        degreetype: item.title,
      };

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

  const updateRecord = async () => {
    try {
      setLoading(true);
      const result = {...peronalDetails!};
      result.nationality = peronalDetails?.nationalityid.toString();
      result.language = peronalDetails?.languageid.toString();
      result.level = peronalDetails?.levelid.toString();
      let data = {};
      if (userInfo?.roleid === 3) {
        data = {
          educationdetails: educationalDetails,
          userdetail: [result],
        };
      } else {
        data = {
          educationdetails: educationalDetails,
          userdetail: [result],
          certifications: certificationlist,
          teacheravailability: userProfile?.teacheravailability,
          teachingprofile: teachingProfilelist,
          video: videoInfoList,
        };
      }

      console.log('checking data while sedning ::::', peronalDetails);
      const resposne = await updateprofileRecordService(data);
      console.log('respsone of updating record :::', resposne);
      if (resposne.statusCode === 200) {
        const update: IUserProfileData = {
          ...userProfile!,
          profile: [peronalDetails!],
          educationdeails: educationalDetails,
        };
        showToast(AppMessages.profileUpdateSuccess);
        navigation.navigate('bottomTabs', {screen: 'Dashboard'});
        updateUserProfile(update);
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
        id: educationalDetails?.length.toString(),
        userid: userInfo?.id.toString() as string,
        university: '',
        degree: '',
        degreetype: '',
        specialization: '',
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
        teacherid: '',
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
  const onshowSubjectDropDown = (index: number) => {
    subjectIndex = index;
    const find = subjects.find(
      item => item.id === teachingProfilelist[index].subjectid,
    );
    if (find) {
      setSelectedsubject(find);
    }

    setiIsShowTeacherDropDown(true);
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
      console.log('+++++', key);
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

  const onpressSave = () => {
    if (screenShownumber === 1) {
      if (
        peronalDetails?.firstname &&
        peronalDetails.lastname &&
        peronalDetails.email &&
        peronalDetails.country &&
        peronalDetails.nationality &&
        peronalDetails.dob &&
        peronalDetails.gender &&
        peronalDetails.language &&
        peronalDetails.level
      ) {
        setEducationalDetails(userProfile?.educationdeails!);
        if (
          userInfo?.roleid === 2 &&
          userProfile?.certifications.length === 0
        ) {
          onAddanotherCertification();
        } else {
          setcertificationlist(userProfile?.certifications!);
        }

        setScreenShowNumber(screenShownumber + 1);
      } else {
        showToast('Please fill in all required fields before continuing.');
      }
    } else if (screenShownumber === 2) {
      const check = educationalDetails.every(item => {
        if (
          (item.degree && item.degreetype,
          item.enddate &&
            item.startdate &&
            item.specialization &&
            item.university)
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
          updateRecord();
        } else {
          const check = certificationlist.every(item => {
            if (
              item.subject &&
              item.description &&
              item.issuedby &&
              item.startdate &&
              item.enddate &&
              item.type
            ) {
              return true;
            } else {
              return false;
            }
          });
          if (!check) {
            showToast('Please fill in all required fields before continuing.');
          } else {
            getSubjects();
            setTeachingProfileList(userProfile?.teachingprofile ?? []);
            setScreenShowNumber(3);
          }
        }
      }
    } else if (screenShownumber === 3) {
      const check = teachingProfilelist.every(item => {
        if (
          item.intro &&
          item.subjectName &&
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
        setScreenShowNumber(4);
        setVideoInfoList(userProfile?.video!);
      }
    } else if (screenShownumber === 4) {
      updateRecord();
    } else {
      updateRecord();
    }
  };
  const getTimeZones = async () => {
    try {
      let data = {
        tablename: 'timezones',
      };
      const response = await timeZonesService(data);
      // console.log('Reoosne of  levels::', response);
      if (response.statusCode === 200) {
        setAvailabilityList(response.data);
        const find = response.data.find(
          item => item.id === userProfile?.teacheravailability[0].timezone,
        );
        if (find) {
          // setPersonalDetails(prev => {
          //   if (!prev) return prev;
          //   return {
          //     ...prev,
          //     level: find.level,
          //   };
          // });
        }
        // setLevels(response.data);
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

  return (
    <CompleteProfile
      loading={loading}
      userInfo={userInfo}
      userProfile={userProfile}
      peronalDetails={peronalDetails}
      languages={languages}
      showCalender={showCalender}
      nationalities={nationalities}
      levels={levels}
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
      teachingProfilelist={teachingProfilelist}
      subjects={subjects}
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
    />
  );
};
export default CompleteProfileScreen;
