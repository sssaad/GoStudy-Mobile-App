import Profile from '../../components/BottomTab/Profile';
import {useEffect, useState} from 'react';
import {useUserContext} from '../../context/Context';
import {userProfileService} from '../../services/DashBoardServices';
import {
  languageService,
  levelService,
  nationalitiesService,
} from '../../services/ProfileServices';
import {
  ILanguage,
  ILevel,
  INationnality,
} from '../../@types/ApiInterfaces/IProfileInterfaces';
import {AppScreenProps} from '../../@types/NavigationTypes';

const ProfileScreen = ({navigation}: AppScreenProps<'MyProfile'>) => {
  const {userProfile, userInfo, updateUserProfile} = useUserContext();
  const [nationality, setNationality] = useState('');
  const [language, setLanguage] = useState('');
  const [level, setLevel] = useState('');

  const [languages, setLanguages] = useState<ILanguage[]>([]);
  const [nationalities, setNationalities] = useState<INationnality[]>([]);
  const [levels, setLevels] = useState<ILevel[]>([]);

  const [loading, setLoading] = useState(false);
  useEffect(() => {
    handleInitialization();
  }, []);
  const handleInitialization = () => {
    try {
      setLoading(true);
      let promise: Promise<any>[] = [];
      if (!userProfile) {
        promise.push(getUserProfile());
      }
      promise.push(getLanguages());
      promise.push(getNationalities());
      promise.push(getLevels());
      Promise.all(promise).finally(() => {
        setLoading(false);
      });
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
          setLanguage(find.language);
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
      // console.log('Reoosne of  nationnalities::', response);
      if (response.statusCode === 200) {
        const filter = response.data.find(
          item => item.id === userProfile?.profile[0].nationalityid?.toString(),
        );
        if (filter) {
          setNationality(filter.nationality);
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
          setLevel(find.level);
        }
        setLevels(response.data);
      }
    } catch (error) {
      console.log('Erorr arises on  gettiing Levels');
    }
  };
  const onPressButton = () => {
    navigation.navigate('CompleteProfile', {
      isFromLogin: false,
    });
  };
const onPressBack = () => {
  
    navigation.goBack();
  };
  const onPressSideMenu = () => {
    navigation.navigate('SideMenu');
  };
  const onPressNotification = () => {
    navigation.navigate('Notification');
  };
  const onPressBookTeacher = () => {
    navigation.navigate('BookTeacher', {subjectname: ''});
  };
  return (
    <Profile
    onPressSideMenu={onPressSideMenu}
    onPressNotification={onPressNotification}
    onPressBookTeacher={onPressBookTeacher}
      userInfo={userInfo}
      loading={loading}
      userProfile={userProfile}
      nationality={nationality}
      language={language}
      level={level}
      onPressButton={onPressButton}
      onPressBack ={onPressBack }
    />
  );
};
export default ProfileScreen;
