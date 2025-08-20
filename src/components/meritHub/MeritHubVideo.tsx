import React from 'react';
import {
  View,
  StyleSheet,
  Touchable,
  TouchableOpacity,
  Text,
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
import {activeOpacity} from '../../constants/AppConstants';
import Loader from '../common/reuseable/Loader';
import InfoPopUp from '../common/popups/InfoPopUp';
interface Iprops extends IsimpleHeader {
  videoUrl: string;
  isShowPopUp: boolean;
  rating: number;
  reviewInput: string;
  loading: boolean;
  userInfo: null | IUser;
  item: IUpcommingSession;
  isShowInfo: boolean;

  onPressEndsession: () => void;
  onhidePopup: () => void;
  onSelectRating: (starIndex: number) => void;
  onChangeReviewText: (text: string) => void;
  onPressSaveReview: () => void;
  onhideInfo: () => void;
  onPressStayOncall: () => void;
}

const MeritHubVideo = (props: Iprops) => {
  return (
    <View style={styles.container}>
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
      {/* {!props.isShowPopUp && ( */}
      <WebView
        source={{uri: props.videoUrl}}
        style={styles.webview}
        onError={error => {
          console.log('eeror ', error);
        }}
      />
      {/* )} */}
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
});

export default MeritHubVideo;
