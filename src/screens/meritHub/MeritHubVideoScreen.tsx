import {useCallback, useEffect, useState} from 'react';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import MeritHubVideo from '../../components/meritHub/MeritHubVideo';
import {useUserContext} from '../../context/Context';
import {showToast} from '../../utils/CommonFunctions';
import {AppMessages} from '../../constants/AppMessages';
import {ReviewService} from '../../services/bookingTeacherServices';
import {BackHandler} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';

let checkShowpopUp = false;
const MeritHubVideoScreen = ({
  navigation,
  route,
}: MainStackScreenProps<'MeritHubVideo'>) => {
  const {userInfo, updateRefresh, refresh} = useUserContext();
  const {item} = route?.params;
  const [videoUrl, setVideoUrl] = useState('');
  const [isShowPopUp, setIsShowPopUp] = useState(false);
  const [rating, setRating] = useState(0);
  const [reviewInput, setReviewinput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isShowInfo, setIsShowInfo] = useState(false);
  useEffect(() => {
    setVideoUrl(item.session_link);
    return () => {
      checkShowpopUp = false;
    };
  }, []);

  useFocusEffect(
    useCallback(() => {
      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onPressBack,
      );

      return () => subscription.remove();
    }, [isShowInfo, isShowPopUp, navigation]),
  );

  const onPressBack = useCallback(() => {
    console.log('check show popup :::', checkShowpopUp, isShowInfo);
    if (checkShowpopUp) {
      // ...
    } else if (!checkShowpopUp) {
      setIsShowInfo(true);
    } else if (!isShowInfo) {
      setIsShowInfo(true);
    }
    return true;
  }, [isShowInfo, checkShowpopUp]);
  const onPressEndsession = () => {
    setIsShowInfo(true);
  };
  const onhideInfo = () => {
    setIsShowInfo(false);
    setIsShowPopUp(true);
    checkShowpopUp = true;
  };
  const onhidePopup = () => {
    // setIsShowPopUp(false);
  };
  const onSelectRating = (starIndex: number) => {
    setRating(starIndex);
  };
  const onChangeReviewText = (text: string) => {
    setReviewinput(text);
  };
  const onPressSaveReview = async () => {
    try {
      if (rating === 0) {
        showToast('Rating  is required');
        return;
      }
      setIsShowPopUp(false);
      setLoading(true);
      let data = {
        tablename: 'rating_review',
        conditions: [{id: '15'}],
        updatedata: [{rating: rating, review: reviewInput}],
      };
      const resposne = await ReviewService(data);
      // console.log('Reposne ::::', resposne);
      updateRefresh(!refresh);
      navigation.replace('bottomTabs', {screen: 'Dashboard'});
    } catch (error) {
      showToast(AppMessages.wentWrong);
    } finally {
      setLoading(false);
    }
  };
  const onPressStayOncall = () => {
    setIsShowInfo(false);
  };

  return (
    <MeritHubVideo
      rating={rating}
      loading={loading}
      videoUrl={videoUrl}
      reviewInput={reviewInput}
      userInfo={userInfo}
      item={item}
      isShowPopUp={isShowPopUp}
      onPressBack={onPressBack}
      onPressEndsession={onPressEndsession}
      onhidePopup={onhidePopup}
      onSelectRating={onSelectRating}
      onPressSaveReview={onPressSaveReview}
      onChangeReviewText={onChangeReviewText}
      onhideInfo={onhideInfo}
      isShowInfo={isShowInfo}
      onPressStayOncall={onPressStayOncall}
    />
  );
};
export default MeritHubVideoScreen;
