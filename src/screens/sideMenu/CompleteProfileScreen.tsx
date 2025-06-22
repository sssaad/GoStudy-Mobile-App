import CompleteProfile from '../../components/sideMenu/CompleteProfile';
import {useEffect, useState} from 'react';
import {useUserContext} from '../../context/Context';
import {userProfileService} from '../../services/DashBoardServices';
import {
  languageService,
  levelService,
  nationalitiesService,
  updateprofileRecordService,
  updateUserImageService,
} from '../../services/ProfileServices';
import {
  ILanguage,
  ILevel,
  INationnality,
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
  IEducationDetail,
  IUserProfile,
  IUserProfileData,
} from '../../@types/ApiInterfaces/IDashBoard';
import moment from 'moment';
import {update} from '@react-native-firebase/database';
import {MainStackScreenProps} from '../../@types/NavigationTypes';

let isImagePickerDisabled = false;
let degreeIndex = -1;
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

  useEffect(() => {
    handleInitialization();
    return () => {
      degreeIndex = -1;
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
      console.log('Reoosne of  languages::', response);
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
      console.log('Error arises on getting languages');
    }
  };
  const getNationalities = async () => {
    try {
      let data = {
        tablename: 'nationalities',
      };
      const response = await nationalitiesService(data);
      console.log('Reoosne of  nationnalities::', response);
      if (response.statusCode === 200) {
        const find = response.data.find(
          item => item.id === userProfile?.profile[0].nationalityid?.toString(),
        );
        console.log('check find ::::', find);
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
      console.log('Erorr arises on  gettiing nationalities');
    }
  };
  const getLevels = async () => {
    try {
      let data = {
        tablename: 'levels',
      };
      const response = await levelService(data);
      console.log('Reoosne of  levels::', response);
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
                    updateProfileImage(imageUri);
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
                      updateProfileImage(imageUri);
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

  const updateProfileImage = async (imageUri: string) => {
    const data = {
      uri: imageUri,
      type: 'image/png',
      name: 'uploadfile',
      filename: 'abc.png',
    };
    try {
      setLoading(true);
      const response = await updateUserImageService(data);
      console.log('image response', response);
      if (response.status === 200) {
        const update: IUserProfileData = {...userProfile!};

        const updateItem = {
          ...update.profile[0],
          imagepath: imageUri,
        };
        update.profile[0] = updateItem;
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
        setScreenShowNumber(screenShownumber + 1);
      } else {
        showToast('Please fill in all required fields before continuing.');
      }
    } else {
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
          showToast('Under Development ');
        }
      }
    }
  };
  const updateRecord = async () => {
    try {
      setLoading(true);
      const result = {...peronalDetails!};
      result.nationality = peronalDetails?.nationalityid.toString();
      result.language = peronalDetails?.languageid.toString();
      result.level = peronalDetails?.levelid.toString();
      let data = {
        educationdetails: educationalDetails,
        userdetail: [result],
      };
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
  return (
    <CompleteProfile
      loading={loading}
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
      //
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
    />
  );
};
export default CompleteProfileScreen;
