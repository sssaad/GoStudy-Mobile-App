import React, {useRef, useState, useEffect, useCallback} from 'react';
import {BackHandler} from 'react-native';
import {
  createAgoraRtcEngine,
  ChannelProfileType,
  ClientRoleType,
  IRtcEngine,
  RtcConnection,
  IRtcEngineEventHandler,
  ErrorCodeType,
} from 'react-native-agora';
import {
  ChatClient,
  ChatMessage,
  ChatOptions,
  ChatPresence,
} from 'react-native-agora-chat';
import {AppScreenProps} from '../../@types/NavigationTypes';
import {useUserContext} from '../../context/Context';
import {agoraAppId, chatAppId} from '../../constants/Config';
import {AppMessages} from '../../constants/AppMessages';
import {showToast} from '../../utils/CommonFunctions';
import VideoCall from '../../components/agora/VideoCall';

export interface IRemoteUser {
  id: number;
  name: string;
  image: string;
  isMuted: boolean;
  isVideoOff: boolean;
  isHandRaised: boolean;
}

let sessionTimeInterval: ReturnType<typeof setInterval>;
let getAttributesInterval: ReturnType<typeof setInterval>;
let handDownTimeInterval: ReturnType<typeof setInterval>;
let isFocused = true;
let userJoined = false;
let handRaised = false;
let disableRaiseBtn = false;
const channelName = 'testingchannel';
const token =
  '007eJxTYNCxCdBiL5i5+9+Z7nP39jF/TLv+vyB7KV/Xt9UuYa9ONtcoMFhamJsmmpsZGVoYWZgkW6ZYpBmlpRolpRkZpCRaGhimzvhqn9EQyMiw2XMzMyMDBIL4fAwlqcUlmXnpyRmJeXmpOQwMAE/AJfQ=';
const chatToken =
  '007eJxTYFj//qUe+7viVTsKEj46fX+w/BPreb9LuhZnq6vebFu2+f4DBQZLC3PTRHMzI0MLIwuTZMsUizSjtFSjpDQjg5RESwPD1ANf7TMaAhkZVF9YMzMysDIwMjAxgPgMDADDZiH7';
let chatroomid = '282736736665601';
//For Chat
//Chat SDK is being used for real time communication. Overview of features being used is as follows:
// Chat room is being used to control the allow list, mute/unmute all functionalities
// For allow list chat room attributes are used
const chatClient = ChatClient.getInstance();
const chatManager = chatClient.chatManager;
//session ending time in minutes and seconds in case time is less than 5 minutes otherwise empty string
let sessionEndingTime = '';

const AgoraCallScreen = ({navigation, route}: AppScreenProps<'Video'>) => {
  const userContext = useUserContext();
  // const { channelName, studentUid, token, tutorUid, chatToken, chatId } =
  //   subscriberData;

  // let channelName = "Testing";
  // let studentUid = 123;
  // let tutorUid = 101;
  // let sessionData: IOTMData = {
  //   topic: "aa",
  //   tutor: {
  //     title: "aa",
  //   },
  //   subject: {
  //     title: "aa",
  //   },
  // };
  // let sessionId = 1;
  // let isOtm = false;
  // let chatToken = "";
  // let token =
  //   "007eJxTYHj27N06bqklcrJSU34lbVy+99P3uBw+SUO+s5dcuJ5cvJevwGCWYmyQmphskJySkmhiYGlukWZokmxmbJJikJxoYWpm6LlvbXpDICODVtUlFkYGCATx2RlCUotLMvPSGRgAFlsh2w==";

  // IRtcEngine instance
  const agoraEngineRef = useRef<IRtcEngine | null>(null);
  // Whether the local user has joined the channel
  const [isJoined, setIsJoined] = useState(false);

  // -1 if teacher has not joined yetIRemoteUser
  // -2 if teacher has left the meeting and session ended or random error
  // 0 if teacher disconnected due to some reason
  const [remoteUid, setRemoteUid] = useState(-1);
  // Alert popup to ask user whether he/she wants to leave the call or not
  const [showPopup, setShowPopup] = useState(false);
  //local audio enabled or not
  const [isMuted, setIsMuted] = useState(true);
  //local video enabled or not
  const [isVideoEnabled, setIsVideoEnabled] = useState(false);
  //remote video status tracking
  const [isRemoteVideoOff, setIsRemoteVideoOff] = useState(false);
  //remote audio status tracking
  const [isRemoteAudioOff, setIsRemoteAudioOff] = useState(false);
  //Change primary view UI. If false remote video will be displayed as primary else local video will be rendered
  const [togglePrimaryView, setTogglePrimaryView] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  //To control the visibility of video controls
  const [isControlsVisible, setIsControlsVisible] = useState(true);
  //To trigger rerenders
  const [refresh, setRefresh] = useState(true);
  //Enable or disable controls in case of one to many
  const [enableControls, setEnableControls] = useState(true);
  // @Deprecated
  //Was being used to show other users in a session
  const [showRemoteUsersPopup, setShowRemoteUsersPopup] = useState(false);
  // const [selectedTabId, setSelectedTabId] = useState(1);
  //After successfully finishing the session
  const [successPopup, setSuccessPopup] = useState(false);
  //For showing circular progress for 30 seconds when user lowers his/her hand
  const [disableHandRaiseTime, setDisableHandRaiseTime] = useState(0);

  const eventHandler = useRef<IRtcEngineEventHandler | null>(null);

  useEffect(() => {
    //reset variables
    isFocused = true;
    handRaised = false;
    userJoined = false;
    disableRaiseBtn = false;
    // In case of one to many we will initialize chat first then on its success video engine will be setup

    initializeChatSdk();

    return () => {
      clearTimeoutsAndListeners();
    };
  }, []);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      onBackPressed,
    );

    return () => {
      backHandler.remove();
    };
  }, [remoteUid]);

  const clearTimeoutsAndListeners = () => {
    try {
      isFocused = false;
      // Release memory when the App leaving
      clearInterval(sessionTimeInterval);
      clearInterval(getAttributesInterval);
      clearInterval(handDownTimeInterval);
      agoraEngineRef.current?.unregisterEventHandler(eventHandler.current!);
      agoraEngineRef.current?.release();
    } catch (e) {}
  };

  const initializeChatSdk = async () => {
    try {
      const options = new ChatOptions({
        autoLogin: false,
        appKey: chatAppId,
      });

      chatClient.removeAllConnectionListener();
      chatClient.roomManager.removeAllRoomListener();

      await chatClient.init(options);
      console.log('init success');

      chatSdkUserLogin();

      const listener = {
        onConnected: () => {
          // calling from chat room sdk
          // Once successfuly connected. Initialize lsteners
          console.log('onConnected');
        },
      };

      chatClient.addConnectionListener(listener);
    } catch (error: any) {
      console.log(
        'init fail: ' +
          (typeof error === 'object' ? JSON.stringify(error) : error),
      );
      setRemoteUid(-2);
      setErrorMessage(AppMessages.requestFailed);
    }
  };

  const chatSdkUserLogin = async (): Promise<void> => {
    // login user for chat sdk
    try {
      console.log('attempting login', route.params.uniqueId.toString());
      let tempToken =
        route.params.uniqueId === 1
          ? '007eJxTYAi7m39aV9Eipfjhhh0SpQXcCoG7ni+8+3xd8Vz2fK14UT8FBksLc9NEczMjQwsjC5NkyxSLNKO0VKOkNCODlERLA8NUKxuHjIZARoYd1q6sjAysDIxACOKrMBiaJpulmqcZ6JoYGqTqGhoCWZaJZqa6xklGZpZGlslpKebGALvVJNE='
          : '007eJxTYMhjSlxsduna2ovC6654Ob1RXDBj84uLnxdypuwuZMyMnPtDgcHSwtw00dzMyNDCyMIk2TLFIs0oLdUoKc3IICXR0sAwNcrGIaMhkJHh05YgFkYGVgZGIATxVRiMkpPTLIyNDXRNDA1SdQ0N0wx0LZLSjHWN0tLMDdOMEk3Mky0A9l8oew==';
      await chatClient.loginWithToken(
        route.params.uniqueId.toString(),
        tempToken,
      );
      console.log('login operation success.');

      joinChatRoom();
      // subscribeToPresence();
    } catch (error: any) {
      console.warn('err::', error);
      if (
        error?.description?.toLowerCase() === 'the user is already logged in'
      ) {
        joinChatRoom();
      } else {
        console.log(
          'Operation failed: ' + JSON.stringify(error),
          route.params.uniqueId.toString(),
        );
        setRemoteUid(-2);
        setErrorMessage(AppMessages.requestFailed);
      }
    }
  };

  const joinChatRoom = async () => {
    try {
      await chatClient.roomManager.joinChatRoom(chatroomid);

      console.log('join room success.');
      if (route.params.uniqueId === 1) {
        ChatClient.getInstance()
          .presenceManager.subscribe(['2'], 360000)
          .then(result => {
            console.log('success subscribe student presence: ', result);
          })
          .catch(error => {
            console.log('fail subscribe presence : ', error);
          });
      }
      addRoomListener();
    } catch (e) {
      console.warn('join room err', e);
      setRemoteUid(-2);
      setErrorMessage(AppMessages.requestFailed);
    }
  };

  const addRoomListener = async () => {
    // listners for chat room. This listener is used to track the users whose controls are anabled by teacher
    console.log('first check');
    try {
      if (route.params.uniqueId === 2) {
        await chatClient?.presenceManager?.publishPresence('handLowered');
      }

      console.warn('presence published');

      clearInterval(getAttributesInterval);
      getAttributesInterval = setInterval(() => {
        getChatAttributes();
      }, 10 * 1000);

      const roomListener = {
        onAttributesUpdated: (params: {
          roomId: string;
          attributes: Map<string, string>;
          from: string;
        }) => {
          let _attributes = params?.attributes?.get('attributes');
          if (_attributes) {
            console.log(`onAttributesUpdated:`, _attributes);
            //@ts-ignore
            let allowedUsers = JSON.parse(_attributes['allowedUsers']);
            onAllowedListChanged(allowedUsers, true);
          }
        },
      };

      chatClient.roomManager.addRoomListener(roomListener);
      const presenceListener = {
        onPresenceStatusChanged: (list: ChatPresence[]) => {
          list.forEach(presence => {
            const userId = presence.publisher;
            const status = presence.statusDescription;

            console.log(`Student ${userId} presence changed to: ${status}`);

            if (status === 'handRaised') {
              showToast(`Student ${userId} raised hand!`);
            } else if (status === 'handLowered') {
              console.log(`Student ${userId} lowered hand`);
            }
          });
        },
      };

      // Add presence listener
      chatClient.presenceManager.addPresenceListener(presenceListener);

      setupVideoSDKEngine();
    } catch (e) {
      logoutFromChat();
      console.warn('adding lisrener err', e);
      setRemoteUid(-2);
      setErrorMessage(AppMessages.requestFailed);
    }
  };

  const onAllowedListChanged = (
    allowedUsers: string[],
    forceUpdate?: boolean,
  ) => {
    try {
      setEnableControls(prev => {
        try {
          console.warn('allowedUsers', allowedUsers);

          if (
            allowedUsers &&
            allowedUsers.includes(route.params.uniqueId.toString())
          ) {
            if (!prev) {
              setIsControlsVisible(true);
              agoraEngineRef.current?.muteLocalAudioStream(false);
              setIsMuted(false);

              // showToast(AppMessages.controlsEnabledByTeacher);
              if (handRaised) {
                handRaised = false;
                // startDisableRaiseHandInterval();
                // chatClient?.presenceManager?.publishPresence('handLowered');
              }
            }

            return true;
          } else {
            //If user is being removed from allowed list then his audio/video will also be disabled
            //And his hand will also be lowered
            if (prev) {
              setIsControlsVisible(true);
              agoraEngineRef.current?.muteLocalAudioStream(true);
              agoraEngineRef.current?.muteLocalVideoStream(true);
              agoraEngineRef.current?.stopPreview();
              setIsMuted(true);
              setIsVideoEnabled(false);

              if (handRaised) {
                handRaised = false;
                // chatClient?.presenceManager?.publishPresence('handLowered');
              }
              startDisableRaiseHandInterval();
            }

            return false;
          }
        } catch (e) {
          console.warn('err::', e);
          return false;
        }
      });
    } catch (e) {
      console.warn('err', e);
    }
  };

  const getChatAttributes = async () => {
    //Get all chat room attributes
    //These attributes control the allow list of users in a meeting
    try {
      let response = await chatClient.roomManager.fetchChatRoomAttributes(
        chatroomid,
        ['allowedUsers'],
      );

      let allowedUsers = JSON.parse(Object.fromEntries(response).allowedUsers);
      console.log(`success: ${allowedUsers}`);

      onAllowedListChanged(allowedUsers);
    } catch (e) {}
  };

  const onRaiseHand = async () => {
    // Raise Hand For Chat Sdk
    try {
      if (disableRaiseBtn) {
        return;
      }
      disableRaiseBtn = true;
      // await chatClient.presenceManager.publishPresence(
      //   handRaised ? 'handLowered' : 'handRaised',
      // );
      disableRaiseBtn = false;

      handRaised = !handRaised;
      if (!handRaised) {
        startDisableRaiseHandInterval();
      }

      setRefresh(prev => !prev);
    } catch (e) {
      console.warn('err raising hand::', e);
      showToast(AppMessages.requestFailed);
      disableRaiseBtn = false;
    }
  };

  const setupVideoSDKEngine = async () => {
    // initialize the video sdk qnginer and setup event listeners for different actions
    try {
      // Create RtcEngine

      // await requestPermissions();

      agoraEngineRef.current = createAgoraRtcEngine();
      const agoraEngine = agoraEngineRef.current;
      eventHandler.current = {
        onJoinChannelSuccess: () => {
          console.warn('Successfully joined channel: ' + channelName);
          setIsJoined(true);
          clearInterval(sessionTimeInterval);
          sessionTimeInterval = setInterval(() => {
            // checkSessionTime();
          }, 30 * 1000);
          // Stop outgoing video stream from app
          // agoraEngineRef.current?.muteLocalVideoStream(true);
          // agoraEngineRef.current?.stopPreview();

          agoraEngineRef.current?.muteLocalAudioStream(true);
          // agoraEngineRef.current?.setClientRole(
          //   ClientRoleType.ClientRoleAudience,
          // );

          setRefresh(prev => !prev);
        },
        onUserJoined: (_connection: RtcConnection, uid: number) => {
          //Calls when remote user joins the meeting
          console.warn('Remote user ' + uid + ' joined');
          userJoined = true;
          let tutorUid = 1;
          if (uid === tutorUid) {
            setTimeout(() => {
              setRemoteUid(uid);
            }, 500);
          }
        },
        onUserOffline: (_connection: RtcConnection, uid: number) => {
          //Calls when remote user left the meeting
          console.warn('Remote user ' + uid + ' left the channel');
          if (uid === 1) {
            userJoined = false;
            // checkCallStatus();
          }
        },
        onUserMuteVideo(connection, remoteUid, muted) {
          //Occurs when remote user turns off/on his video
          console.log('mutes', muted, remoteUid);
          if (remoteUid === 1) {
            setIsRemoteVideoOff(muted);
            setRemoteUid(remoteUid);
          }
        },
        onUserMuteAudio(connection, remoteUid, muted) {
          //Occurs when remote user turns off/on his audio
          console.log('mute audio', muted, remoteUid);
          if (remoteUid === 1) {
            setIsRemoteAudioOff(muted);
            setRemoteUid(remoteUid);
          }
        },
        onError(err, msg) {
          if (err !== ErrorCodeType.ErrOk) {
            setRemoteUid(-2);
            setErrorMessage(
              err === ErrorCodeType.ErrTokenExpired
                ? AppMessages.sessionEnded
                : err === ErrorCodeType.ErrJoinChannelRejected
                ? AppMessages.joinFromOneDevice
                : AppMessages.requestFailed,
            );
            logoutFromChat();
          }
          console.warn('err', err);
        },
      };

      // Register the event handler
      agoraEngine.registerEventHandler(eventHandler.current);
      // Initialize the engine
      agoraEngine.initialize({
        appId: agoraAppId,
      });
      // Enable local video
      // agoraEngine.enableVideo();
      join();
    } catch (e) {
      setRemoteUid(-2);
      setErrorMessage(AppMessages.requestFailed);
      logoutFromChat();
      console.log(e);
    }
  };

  const onCloseSuccessPopup = () => {
    setSuccessPopup(false);
    navigation.goBack();
  };

  // const checkSessionTime = async () => {
  //   try {
  //     //API is returning number seconds remaining in a session. If response is zero then it means session has been ended
  //     //otherwise if time is less than 5 minutes then we are intimidating the user that session is about to end

  //     //old
  //     // const resp = await otmAgoraSessionEndingService({
  //     //   session_id: sessionId,
  //     // });

  //     const resp = await getAgoraSessionEndingService(sessionId);
  //     if (resp.result <= 0) {
  //       sessionEndingTime = '';
  //       agoraEngineRef.current?.leaveChannel();
  //       setRemoteUid(-2);
  //       setIsJoined(false);
  //       setSuccessPopup(true);
  //     } else if (resp.result < 5 * 60) {
  //       let time = Math.round(resp.result / 60);
  //       let minutes = time > 1 ? time + ' minutes' : time + ' minute';
  //       if (minutes !== sessionEndingTime && time > 0) {
  //         showToast(AppMessages.sessionEnding + minutes);
  //       }
  //       sessionEndingTime = minutes;
  //     } else {
  //       sessionEndingTime = '';
  //     }
  //   } catch (e) {
  //     sessionEndingTime = '';
  //   }
  // };

  // const checkCallStatus = async () => {
  //   try {
  //     //When remote user disconnects then this API is used to check whether session has ended or not
  //     //If response is true then session is ended
  //     if (!isFocused || userJoined) {
  //       return;
  //     }
  //     //API to check whether session has been ended or not. Teacher will close the session. If true session has been ended

  //     //old
  //     // const resp = await otmAgoraSessionEndedService({ session_id: sessionId });

  //     const resp = await getAgoraSessionEndedService(sessionId);
  //     if (resp.result) {
  //       agoraEngineRef.current?.leaveChannel();
  //       setRemoteUid(-2);
  //       setIsJoined(false);
  //       setSuccessPopup(true);
  //     } else {
  //       if (!userJoined) {
  //         setRemoteUid(0);
  //       }
  //     }
  //   } catch (e) {
  //     if (!userJoined) {
  //       setRemoteUid(0);
  //       setTimeout(() => {
  //         checkCallStatus();
  //       }, 5 * 1000);
  //     }
  //   }
  // };

  const join = async () => {
    try {
      if (isJoined) {
        return;
      }
      //Start local video preview
      // agoraEngineRef.current?.startPreview();
      // Join the channel as an audience
      let resp = agoraEngineRef.current?.joinChannel(
        token,
        channelName,
        route.params.uniqueId,
        {
          // Set channel profile to communication
          channelProfile: ChannelProfileType.ChannelProfileCommunication,
          // Set user role to audience
          clientRoleType: ClientRoleType.ClientRoleBroadcaster,
          //For allowing local audio to be publiished in a meeting
          publishMicrophoneTrack: true,
          //For allowing local video to be publiished in a meeting
          publishCameraTrack: false,
          autoSubscribeAudio: true,
          autoSubscribeVideo: true,
          // publishScreenTrack: true,
          // publishScreenCaptureVideo: true,
        },
      );
      if (resp !== 0) {
        setRemoteUid(-2);
        setErrorMessage(
          resp === -17
            ? AppMessages.joinFromOneDevice
            : AppMessages.loginWentWrong,
        );
        logoutFromChat();
      }
      console.warn('resp', resp);
    } catch (e) {
      console.log(e);
      setRemoteUid(-2);
      setErrorMessage(AppMessages.requestFailed);
      logoutFromChat();
    }
  };

  const leaveCall = () => {
    try {
      // leaveChannel method to leave the channel
      agoraEngineRef.current?.leaveChannel();
      agoraEngineRef.current?.release();
      setRemoteUid(-2);
      setIsJoined(false);
      setShowPopup(false);
      logoutFromChat();
      navigation.goBack();
      console.warn('Left the channel');
    } catch (e) {
      console.log(e);
    }
  };

  const logoutFromChat = () => {
    try {
      if (route.params.uniqueId === 1) {
        return;
      }
      if (handRaised) {
        handRaised = false;
        chatClient?.presenceManager?.publishPresence('handLowered');
      }
      // chatClient.roomManager.leaveChatRoom(chatId);
      chatClient.logout();
    } catch (e) {}
  };

  const startDisableRaiseHandInterval = () => {
    try {
      setDisableHandRaiseTime(100);
      clearInterval(handDownTimeInterval);
      handDownTimeInterval = setInterval(() => {
        setDisableHandRaiseTime(prev => {
          let newVal = prev - 1.665;
          if (newVal > 0) {
            return newVal;
          } else {
            clearInterval(handDownTimeInterval);
            return 0;
          }
        });
      }, 500);

      // setTimeout(() => {}, 30 * 1000);
    } catch (e) {}
  };

  const onAnimationComplete = () => {
    console.warn('anim complete');
  };

  // const onScreenShare = () => {
  //   try {
  //     ({
  //       captureVideo: true,
  //     });
  //     agoraEngineRef.current?.startScreenCapture({
  //       captureVideo: true,
  //     });

  //     //@ts-ignore
  //     let resp = agoraEngineRef.current?.joinChannelEx(
  //       token,
  //       {channelId: channelName, localUid: 239},
  //       {
  //         autoSubscribeAudio: false,
  //         autoSubscribeVideo: false,
  //         publishMicrophoneTrack: false,
  //         publishCameraTrack: false,
  //         clientRoleType: ClientRoleType.ClientRoleBroadcaster,
  //         publishScreenCaptureAudio: true,
  //         publishScreenCaptureVideo: true,
  //       },
  //     );

  //     console.warn('resp', resp);
  //   } catch (e) {
  //     console.log(e);
  //   }
  // };

  const onMuteUnmute = useCallback(() => {
    try {
      if (!enableControls) {
        showToast(AppMessages.otmMicOn);
        return;
      }

      agoraEngineRef.current?.muteLocalAudioStream(!isMuted);
      setIsMuted(!isMuted);

      console.warn('mute');
    } catch (e) {
      console.log(e);
      showToast(AppMessages.requestFailed);
    }
  }, [isMuted, enableControls]);

  const onHideShowVideo = useCallback(() => {
    try {
      if (!enableControls) {
        showToast(AppMessages.otmVideoOn);
        return;
      }
      // Hide or show local video and its preview
      setIsVideoEnabled(prev => {
        if (prev) {
          agoraEngineRef.current?.muteLocalVideoStream(true);
          agoraEngineRef.current?.stopPreview();
        } else {
          agoraEngineRef.current?.muteLocalVideoStream(false);
          agoraEngineRef.current?.startPreview();
        }
        return !prev;
      });

      console.warn('remove video');
    } catch (e) {
      console.log(e);
      showToast(AppMessages.requestFailed);
    }
  }, [enableControls]);

  const onBackPressed = () => {
    onLeave();

    return true;
  };

  const onLeave = useCallback(() => {
    // console.log('Remote uuid ::::', remoteUid);
    // if (remoteUid !== -2) {
    //   setShowPopup(true);
    // } else {
    //   leaveCall();
    // }
    leaveCall();
  }, [remoteUid]);

  const onAlertPopupCancel = () => {
    setShowPopup(false);
  };

  const onTogglePrimaryView = () => {
    setTogglePrimaryView(!togglePrimaryView);
  };

  const onSessionPlayerPressed = () => {
    try {
      setIsControlsVisible(prev => !prev);
    } catch (e) {}
  };

  const onParticipantsPressed = () => {
    setShowRemoteUsersPopup(true);
  };

  const onCloseRemoteUsersPopup = () => {
    setShowRemoteUsersPopup(false);
  };

  const onTabPressed = (tabId: number) => {
    // setSelectedTabId(tabId);
  };

  return (
    <VideoCall
      isJoined={isJoined}
      // selectedTabId={selectedTabId}
      showRemoteUsersPopup={showRemoteUsersPopup}
      enableControls={enableControls}
      refresh={refresh}
      profilePic={userContext.userInfo?.imagepath!}
      username={userContext.userInfo?.fullname!}
      isControlsVisible={isControlsVisible}
      errorMessage={errorMessage}
      remoteUid={remoteUid}
      togglePrimaryView={togglePrimaryView}
      // expertData={expertData}
      sessionEndingTime={sessionEndingTime}
      isMuted={isMuted}
      isRemoteVideoOff={isRemoteVideoOff}
      isRemoteAudioOff={isRemoteAudioOff}
      isVideoEnabled={isVideoEnabled}
      onMuteUnmute={onMuteUnmute}
      onHideShowVideo={onHideShowVideo}
      onLeave={onLeave}
      showPopup={showPopup}
      onAlertPopupCancel={onAlertPopupCancel}
      onAlertPopupConfirm={leaveCall}
      handRaised={handRaised}
      onRaiseHand={onRaiseHand}
      successPopup={successPopup}
      onParticipantsPressed={onParticipantsPressed}
      onCloseRemoteUsersPopup={onCloseRemoteUsersPopup}
      onCloseSuccessPopup={onCloseSuccessPopup}
      onTogglePrimaryView={onTogglePrimaryView}
      onSessionPlayerPressed={onSessionPlayerPressed}
      onTabPressed={onTabPressed}
      disableHandRaiseTime={disableHandRaiseTime}
      onAnimationComplete={onAnimationComplete}
      isTeacher={route.params.uniqueId === 1}
    />
  );
};

export default AgoraCallScreen;
