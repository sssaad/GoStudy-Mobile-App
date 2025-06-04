import React, {memo} from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Text,
  Image,
  Pressable,
  ImageBackground,
} from 'react-native';
import {
  RenderModeType,
  RtcSurfaceView,
  RtcTextureView,
} from 'react-native-agora';
import {AppMessages} from '../../constants/AppMessages';
import CustomText from '../common/reuseable/CustomText';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import {AppColors} from '../../constants/AppColors';
import Loader from '../common/reuseable/Loader';
import {Fonts} from '../../constants/AppFonts';
import {widthPercentageToDP} from 'react-native-responsive-screen';
// import { IRemoteUser } from "../screen/AgoraCallScreen";
export type Nullable<T> = T | null;

interface IProps extends IHostProps, ILocalUserViewProps, IControlsProps {
  isTeacher: boolean;
  isMuted: boolean;
  refresh: boolean;
  isJoined: boolean;
  showPopup: boolean;
  errorMessage: string;
  successPopup: boolean;
  sessionEndingTime: string;
  isControlsVisible: boolean;
  showRemoteUsersPopup: boolean;
  // selectedTabId: number;
  onLeave: () => void;
  onAlertPopupCancel: () => void;
  onTogglePrimaryView: () => void;
  onCloseSuccessPopup: () => void;
  onAlertPopupConfirm: () => void;
  onParticipantsPressed: () => void;
  onSessionPlayerPressed: () => void;
  onCloseRemoteUsersPopup: () => void;
  onTabPressed: (tabId: number) => void;
}

interface IHostProps {
  remoteUid: number;
  isRemoteVideoOff: boolean;
  isRemoteAudioOff: boolean;
  // expertData?: IAgoraExpertData;
  togglePrimaryView: boolean;
}

interface ILocalUserViewProps {
  isVideoEnabled: boolean;
  profilePic: Nullable<string>;
  username: Nullable<string>;
  togglePrimaryView: boolean;
}

interface IControlsProps {
  remoteUid: number;
  isMuted: boolean;
  isVideoEnabled: boolean;
  enableControls: boolean;
  isTeacher: boolean;
  handRaised: boolean;
  disableHandRaiseTime: number;
  onAnimationComplete: () => void;
  onRaiseHand: () => void;
  onHideShowVideo: () => void;
  onMuteUnmute: () => void;
  onLeave: () => void;
}

interface ITeacherLeftProps {
  remoteUid: number;
  errorMessage: string;
}

const HostView = memo((props: IHostProps) => {
  return (
    <View style={{flex: 1}}>
      {props.remoteUid <= 0 || props.isRemoteVideoOff ? (
        <View style={styles.innerContainer}>
          <ImageBackground
            resizeMode="stretch"
            style={styles.tchrJoiningView}
            source={require('../../assets/images/agora/tchrBg.webp')}>
            {!props.togglePrimaryView && props.remoteUid <= 0 ? (
              <>
                <Image
                  resizeMode="contain"
                  style={styles.timerImage}
                  source={require('../../assets/images/agora/timeIcon.webp')}
                />
                <CustomText
                  text={
                    props.remoteUid === 0
                      ? AppMessages.waitingForTeacher
                      : 'Expert is Joining Soon!'
                  }
                  fontSize={normalizeFont(20)}
                  color={AppColors.white}
                  fontType="regular"
                  style={styles.primaryDesc}
                />
                {props.remoteUid !== 0 && (
                  <CustomText
                    text={
                      'Expert is running a bit late. Please stay on the screen, the session will begin shortly.'
                    }
                    fontSize={20}
                    color={AppColors.white}
                    fontType="regular"
                    style={{
                      textAlign: 'center',
                    }}
                  />
                )}
              </>
            ) : (
              <Image
                source={
                  // props.expertData?.image
                  //   ? {uri: props.expertData?.image}
                  // :
                  require('../../assets/images/agora/avatar.webp')
                }
                style={{
                  height: props.togglePrimaryView
                    ? normalizeWidth(120)
                    : normalizeWidth(170),
                  width: props.togglePrimaryView
                    ? normalizeWidth(120)
                    : normalizeWidth(170),
                  borderRadius: 100,
                }}
              />
            )}
          </ImageBackground>
        </View>
      ) : (
        <RtcSurfaceView
          id="host"
          canvas={{
            uid: props.remoteUid,
            renderMode: RenderModeType.RenderModeFit,
          }}
          style={styles.videoView}
          zOrderMediaOverlay={props.togglePrimaryView}
        />
      )}
    </View>
  );
});

const LocalUserView = memo((props: ILocalUserViewProps) => {
  return (
    <View style={{flex: 1}}>
      {props.isVideoEnabled ? (
        <RtcTextureView
          key="audience"
          canvas={{
            uid: 0,
            renderMode: props.togglePrimaryView
              ? RenderModeType.RenderModeFit
              : RenderModeType.RenderModeHidden,
          }}
          style={styles.videoView}
        />
      ) : props.togglePrimaryView ? (
        <ImageBackground
          resizeMode="stretch"
          style={styles.tchrJoiningView}
          source={require('../../assets/images/agora/tchrBg.webp')}>
          <View style={styles.localViewContainer}>
            {props.profilePic ? (
              <Image
                source={{uri: props.profilePic}}
                style={{
                  height: normalizeWidth(170),
                  width: normalizeWidth(170),
                  borderRadius: normalizeWidth(170),
                }}
              />
            ) : (
              <Text style={styles.desc}>
                {props.username?.trim()?.slice(0, 1)?.toLowerCase()}
              </Text>
            )}
          </View>
        </ImageBackground>
      ) : (
        <View style={styles.innerContainer}>
          {props.profilePic ? (
            <Image
              source={{uri: props.profilePic}}
              style={{
                height: normalizeWidth(120),
                width: normalizeWidth(120),
                borderRadius: normalizeWidth(170),
              }}
            />
          ) : (
            <Text style={styles.desc}>
              {props.username?.trim()?.slice(0, 1)?.toLowerCase()}
            </Text>
          )}
        </View>
      )}
    </View>
  );
});

const VideoControls = memo((props: IControlsProps) => {
  let isRaiseHandDisabled =
    props.enableControls ||
    props.disableHandRaiseTime > 0 ||
    props.remoteUid < 0;
  return (
    <View style={styles.controlsView}>
      <TouchableOpacity
        style={{
          ...styles.actionToucable,
          opacity: !props.enableControls ? 0.6 : 1,
        }}
        disabled={!props.enableControls}
        onPress={props.onMuteUnmute}>
        <Image
          style={styles.actionImage}
          source={
            props.isMuted
              ? require('../../assets/images/agora/sessionVoiceMute.webp')
              : require('../../assets/images/agora/sessionVoiceUnMute.webp')
          }
        />
        <CustomText
          text={'Mute'}
          fontSize={normalizeFont(10)}
          color={AppColors.white}
          fontType="regular"
        />
      </TouchableOpacity>

      {props.isTeacher && (
        <TouchableOpacity
          style={{
            ...styles.actionToucable,
            opacity: isRaiseHandDisabled ? 0.6 : 1,
          }}
          disabled={isRaiseHandDisabled}
          onPress={props.onRaiseHand}>
          {/* <AnimatedCircularProgress
            size={normalizeWidth(46)}
            prefill={0}
            rotation={0}
            width={3}
            fill={props.disableHandRaiseTime}
            tintColor="#ffff"
            onAnimationComplete={props.onAnimationComplete}
            backgroundColor="rgba(255,255,255,0.16)">
            {fill => (
              <Image
                style={{...styles.actionImage}}
                source={
                  props.handRaised
                    ? require('../../../assets/images/agora/hardRaised.webp')
                    : require('../../../assets/images/agora/handLower.webp')
                }
              />
            )}
          </AnimatedCircularProgress> */}

          <CustomText
            text={props.handRaised ? 'Hand Raised' : 'Raise Hand'}
            fontSize={normalizeFont(10)}
            color={AppColors.white}
            fontType="regular"
            // style={{marginTop: normalizeHeight(10)}}
          />
        </TouchableOpacity>
      )}

      {/* <TouchableOpacity
        style={{
          ...styles.actionToucable,
          opacity: !props.enableControls ? 0.6 : 1,
        }}
        disabled={!props.enableControls}
        onPress={props.onHideShowVideo}
      >
        <Image
          style={styles.actionImage}
          source={
            props.isVideoEnabled
              ? require("../../../assets/images/agora/sessionVideoActive.webp")
              : require("../../../assets/images/agora/sessionVideoInActive.webp")
          }
        />
        <CustomText
          text={"Video"}
          fontSize={normalizeFont(10)}
          color={AppColors.white}
          fontType="regular"
        />
      </TouchableOpacity> */}

      <TouchableOpacity style={styles.actionToucable} onPress={props.onLeave}>
        <Image
          style={styles.actionImage}
          source={require('../../assets/images/agora/sessionVideoEnd.webp')}
        />
        <CustomText
          text={'End'}
          fontSize={normalizeFont(10)}
          color={AppColors.white}
          fontType="regular"
        />
      </TouchableOpacity>
    </View>
  );
});

const TeacherLeftOrLoading = memo((props: ITeacherLeftProps) => (
  <ImageBackground
    resizeMode="stretch"
    style={styles.tchrJoiningView}
    source={require('../../assets/images/agora/tchrBg.webp')}>
    {props.remoteUid === -2 ? (
      <CustomText
        text={
          props.errorMessage ? props.errorMessage : AppMessages.sessionEnded
        }
        fontSize={normalizeFont(20)}
        color={AppColors.white}
        fontType="regular"
        style={{
          textAlign: 'center',
          marginTop: normalizeHeight(14),
        }}
      />
    ) : (
      <Loader loading={true} />
      // <LottieView
      //   speed={2.5}
      //   source={require('../../../assets/loader/Loader.json')}
      //   autoPlay
      //   style={{
      //     height: widthPercentageToDP(40),
      //     width: widthPercentageToDP(40),
      //   }}
      //   loop
      // />
    )}
  </ImageBackground>
));
const VideoCall = (props: IProps) => {
  const checkIsUserJoined = () => {
    return props.isJoined && props.remoteUid >= -1;
  };
  return (
    <SafeAreaView style={styles.container}>
      {/* <AgoraAlertPopup
        title="Leaving so soon ?"
        messageText={AppMessages.agoraleaveMessage}
        isAlertPopupVisible={props.showPopup}
        cancelText="Exit Anyway"
        confirmText="Stay & Continue"
        onAlertPopupClose={props.onAlertPopupCancel}
        onAlertPopupCancel={props.onAlertPopupConfirm}
        onAlertPopupConfirm={props.onAlertPopupCancel}
      /> */}
      {/* <SuccessPopup
        isSuccessPopupVisible={props.successPopup}
        messageText={AppMessages.agoraSuccess}
        buttonText="Okay"
        onSuccessPopupButtonPress={props.onCloseSuccessPopup}
      /> */}
      {/* <ParticipantsPopup
        showRemoteUsersPopup={props.showRemoteUsersPopup}
        selectedTabId={props.selectedTabId}
        onTabPressed={props.onTabPressed}
        onCloseRemoteUsersPopup={props.onCloseRemoteUsersPopup}
      /> */}
      {checkIsUserJoined() ? (
        <>
          <Pressable
            style={styles.hostView}
            onPress={props.onSessionPlayerPressed}>
            {props.remoteUid >= 0 &&
              props.enableControls &&
              props.isTeacher && (
                <View style={styles.controlsEnabledTextView}>
                  <CustomText
                    text={AppMessages.controlsEnabled}
                    fontSize={normalizeFont(16)}
                    color={AppColors.black}
                    fontType="regular"
                    style={{
                      textAlign: 'center',
                    }}
                  />
                </View>
              )}
            {props.remoteUid > 0 && props.isRemoteAudioOff && (
              <View style={styles.muteView}>
                <Image
                  style={styles.tchrMuteImage}
                  source={require('../../assets/images/agora/tchrMuteIcon.webp')}
                />
                <CustomText
                  text={'Expert is Muted'}
                  fontSize={normalizeFont(16)}
                  color={AppColors.black}
                  fontType="regular"
                />
              </View>
            )}
            {props.togglePrimaryView ? (
              <LocalUserView
                isVideoEnabled={props.isVideoEnabled}
                togglePrimaryView={props.togglePrimaryView}
                username={props.username}
                profilePic={props.profilePic}
              />
            ) : (
              <HostView
                isRemoteVideoOff={props.isRemoteVideoOff}
                isRemoteAudioOff={props.isRemoteAudioOff}
                remoteUid={props.remoteUid}
                // expertData={props.expertData}
                togglePrimaryView={props.togglePrimaryView}
              />
            )}
          </Pressable>
          <Pressable
            style={styles.selfView}
            onPress={props.onTogglePrimaryView}>
            {!props.togglePrimaryView ? (
              <LocalUserView
                isVideoEnabled={props.isVideoEnabled}
                togglePrimaryView={props.togglePrimaryView}
                username={props.username}
                profilePic={props.profilePic}
              />
            ) : (
              <HostView
                isRemoteVideoOff={props.isRemoteVideoOff}
                isRemoteAudioOff={props.isRemoteAudioOff}
                remoteUid={props.remoteUid}
                // expertData={props.expertData}
                togglePrimaryView={props.togglePrimaryView}
              />
            )}
          </Pressable>
          {props.isControlsVisible && (
            <Pressable style={styles.bottomView}>
              <VideoControls
                isMuted={props.isMuted}
                isVideoEnabled={props.isVideoEnabled}
                enableControls={props.enableControls}
                isTeacher={true}
                handRaised={props.handRaised}
                remoteUid={props.remoteUid}
                onRaiseHand={props.onRaiseHand}
                disableHandRaiseTime={props.disableHandRaiseTime}
                onHideShowVideo={props.onHideShowVideo}
                onMuteUnmute={props.onMuteUnmute}
                onLeave={props.onLeave}
                onAnimationComplete={props.onAnimationComplete}
              />
            </Pressable>
          )}
        </>
      ) : (
        <TeacherLeftOrLoading
          errorMessage={props.errorMessage}
          remoteUid={props.remoteUid}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#000',
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerCont: {
    flex: 1,
    paddingVertical: normalizeHeight(28),
    paddingHorizontal: normalizeWidth(32),
  },
  videoView: {
    flex: 1,
    borderRadius: 100,
    overflow: 'hidden',
  },
  hostView: {
    flex: 1,
    backgroundColor: 'black',
  },
  hostText: {
    color: 'white',
    fontSize: 18,
  },
  desc: {
    color: '#DD9924',
    fontFamily: Fonts.regular,
    fontSize: normalizeFont(56),
    lineHeight: normalizeFont(56),
  },
  selfView: {
    position: 'absolute',
    bottom: normalizeHeight(150),
    right: normalizeWidth(22),
    width: normalizeWidth(120),
    height: normalizeWidth(120),
    backgroundColor: '#F9F9F9',
    zIndex: 99,
    borderRadius: 100,
    overflow: 'hidden',
    borderColor: '#333',
    borderWidth: 2,
  },
  selfText: {
    color: 'white',
    fontSize: 14,
  },
  tutorImage: {
    height: normalizeWidth(180),
    width: normalizeWidth(180),
  },
  bottomView: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  controlButton: {
    backgroundColor: '#555',
    padding: 15,
    borderRadius: 50,
  },
  teacherLeftView: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  partnerContainer: {
    width: '100%',
    alignItems: 'center',
    flexDirection: 'row',
  },
  sessionPlayerView: {
    marginVertical: normalizeHeight(30),
    width: '100%',
    borderRadius: 10,
    resizeMode: 'cover',
    justifyContent: 'flex-end',
    height: widthPercentageToDP(90) / 1.77,
    backgroundColor: 'black',
  },
  sessionBgImage: {
    width: '100%',
    borderRadius: 10,
    resizeMode: 'cover',
    justifyContent: 'flex-end',
    height: normalizeHeight(250),
  },
  controlsView: {
    position: 'absolute',
    right: 0,
    left: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    justifyContent: 'space-evenly',
    paddingVertical: normalizeHeight(37),
    paddingHorizontal: normalizeHeight(15),
    backgroundColor: 'rgba(30, 30, 30, 0.7)',
  },
  actionToucable: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionImage: {
    resizeMode: 'contain',
    width: normalizeWidth(46),
    height: normalizeWidth(46),
    borderRadius: normalizeWidth(46),
    marginBottom: normalizeHeight(5),
  },
  handRaiseContainer: {
    width: normalizeWidth(46),
    marginBottom: 3,
    height: normalizeWidth(46),
    borderRadius: normalizeWidth(46),
    backgroundColor: 'rgba(60, 60, 60, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameRatingView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nameView: {
    minWidth: '30%',
    maxWidth: '50%',
  },
  gradeContainer: {
    flexDirection: 'row',
    marginBottom: normalizeHeight(12),
  },
  gradeTag: {
    // backgroundColor: AppColors.appBackground,
    backgroundColor: AppColors.primaryColor,
    paddingHorizontal: normalizeWidth(8),
    paddingVertical: normalizeHeight(4),
    borderRadius: 4,
    marginRight: normalizeWidth(6),
    borderWidth: 1,
    borderColor: AppColors.black,
    minWidth: '20%',
  },
  subjectTag: {
    // backgroundColor: AppColors.appBackground,
    backgroundColor: AppColors.primaryColor,
    paddingHorizontal: normalizeWidth(8),
    paddingVertical: normalizeHeight(4),
    borderRadius: 4,
    borderWidth: 1,
    borderColor: AppColors.black,
    minWidth: '30%',
  },
  instructionMainView: {
    flex: 1,
  },
  instructionView: {
    flex: 1,
    borderRadius: 10,
    backgroundColor: AppColors.white,
    marginTop: normalizeHeight(12),
    paddingTop: normalizeHeight(20),
    paddingBottom: normalizeHeight(16),
    paddingHorizontal: normalizeWidth(16.5),
  },
  renderInstructionContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: normalizeHeight(10),
  },
  flatlistInstructionView: {
    flex: 1,
    // paddingHorizontal: normalizeWidth(16.5),
    marginTop: normalizeHeight(27),
  },
  tchrJoiningView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: normalizeWidth(48),
    width: widthPercentageToDP(100),
  },
  localViewContainer: {
    height: normalizeWidth(170),
    width: normalizeWidth(170),
    backgroundColor: '#F9F9F9',
    borderRadius: normalizeWidth(170),
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerImage: {
    width: normalizeWidth(62),
    height: normalizeWidth(62),
  },
  muteView: {
    zIndex: 1,
    top: 69,
    borderRadius: 5,
    alignSelf: 'center',
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(225, 225, 225, 0.6)',
    paddingHorizontal: normalizeWidth(16),
    paddingVertical: normalizeWidth(10),
  },
  controlsEnabledTextView: {
    zIndex: 1,
    top: 30,
    borderRadius: 5,
    alignSelf: 'center',
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(225, 225, 225, 0.6)',
    paddingHorizontal: normalizeWidth(16),
    paddingVertical: normalizeWidth(10),
  },
  tchrMuteImage: {
    resizeMode: 'contain',
    width: normalizeWidth(12),
    height: normalizeWidth(16),
    marginTop: normalizeWidth(3),
    marginRight: normalizeWidth(7),
  },
  primaryDesc: {
    textAlign: 'center',
    marginTop: normalizeHeight(14),
    // lineHeight: normalizeFont(22),
  },
});

export default VideoCall;
