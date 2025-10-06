// import React, {use, useEffect, useRef, useState} from 'react';
// import {
//   createAgoraRtcEngine,
//   IRtcEngine,
//   ChannelProfileType,
//   ClientRoleType,
//   IRtcEngineEventHandler,
// } from 'react-native-agora';
// import {requestCameraAndMicPermission} from '../../utils/PermissionUtils';
// import {showToast} from '../../utils/CommonFunctions';
// import {MainStackScreenProps} from '../../@types/NavigationTypes';
// import {agoraAppId} from '../../constants/Config';
// import VideoCall from '../../components/agora/VideoCall';
// import {useUserContext} from '../../context/Context';
// import {IChatMessage, IStudentsRecord} from '../../@types/CommonTypes';
// import database from '@react-native-firebase/database';
// import {AppMessages} from '../../constants/AppMessages';

// let channelName = 'testchannel';
// let screenShareVar = false;
// let usersListRecords: IStudentsRecord[] = [];
// const VideoCallScreen = ({
//   navigation,
//   route,
// }: MainStackScreenProps<'Video'>) => {
//   const {userInfo} = useUserContext();
//   const agoraEngineRef = useRef<IRtcEngine | null>(null);
//   const eventHandler = useRef<IRtcEngineEventHandler | null>(null);
//   const [joined, setJoined] = useState(false);
//   const [isMuted, setIsMuted] = useState(false);
//   const [isVideoOn, setIsVideoOn] = useState(true);
//   const [isScreenSharing, setIsScreenSharing] = useState(false);
//   const [isShowChat, setIsShowChat] = useState(false);
//   const [message, setMessage] = useState('');
//   const [isShowStudentPopup, setIsShowStudentPopup] = useState(false);
//   const [isTeacher, setIsTeacher] = useState(false);
//   const [chatMessages, setChatMessages] = useState<IChatMessage[]>([]);
//   const [usersList, setUsersList] = useState<IStudentsRecord[]>([]);
//   const [screenShareId, setScreenShareId] = useState(19000);

//   useEffect(() => {
//     initialization();

//     return () => {
//       endCall();
//     };
//   }, []);

//   useEffect(() => {
//     if (userInfo?.roleid === 3) {
//       return;
//     }
//     // this will call on teacher side when students are  joined before teacher
//     const ref = database().ref(`/signals/${channelName}`);
//     const listener = ref.on('child_added', snapshot => {
//       const data = snapshot.val();

//       if (data.type === 'join' && data.role === 'student') {
//         console.log(
//           '📩 Student joined before or during teacher session:',
//           data,
//         );

//         manageJoiningList(data);
//         snapshot.ref.remove();
//       }
//     });

//     return () => {
//       ref.off('child_added', listener);
//     };
//   }, []);

//   useEffect(() => {
//     if (userInfo?.roleid !== 3) {
//       return;
//     }
//     // this will called on student  side students after  join teacher
//     const ref = database().ref(`/signals/${channelName}/teacher`);
//     const listener = ref.on('child_added', snapshot => {
//       const data = snapshot.val();
//       if (data.type === 'join' && data.role === 'teacher') {
//         console.log('🎓 Received teacher signal:', data);
//         manageJoiningList(data);
//       }
//     });

//     return () => {
//       ref.off('child_added', listener);
//     };
//   }, []);

//   useEffect(() => {
//     console.log('user ino role :::', userInfo?.roleid);
//     if (userInfo?.roleid !== 3) {
//       return;
//     }
//     console.log('singaling audio video is called ::::::::');
//     const signalRef = database().ref(`/audioVideoControl/${userInfo?.id}`);
//     const listener = signalRef.on('child_added', snapshot => {
//       const data = snapshot.val();
//       console.log('Signal from teacher:', data);

//       if (
//         (data.type === 'video' || data.type === 'audio') &&
//         data.role === 'student'
//       ) {
//         handleControlsFromteacher(data);
//       }

//       snapshot.ref.remove();
//     });

//     return () => {
//       signalRef.off('child_added', listener);
//     };
//   }, []);

//   useEffect(() => {
//     const chatRef = database().ref(`/chats/${channelName}`);

//     const listener = chatRef.on('child_added', snapshot => {
//       const message = snapshot.val();
//       handleNewMessage(message);
//       // console.log('Message comed::::::', message);
//     });

//     return () => {
//       chatRef.off('child_added', listener);
//     };
//   }, []);

//   const handleNewMessage = (message: IChatMessage) => {
//     try {
//       setChatMessages(prevMessages => [message, ...prevMessages]);
//     } catch (error) {
//       console.log('Error arises on handling new message ');
//     }
//   };

//   // if (userInfo?.id === Number(message.userId)) {
//   //   return;
//   // }

//   const handleControlsFromteacher = (data: IStudentsRecord) => {
//     try {
//       console.log('control teacher func is called ');
//       if ((userInfo?.id as number) === Number(data.userId)) {
//         if (data.type === 'audio') {
//           if (!data.audioState) {
//             showToast(AppMessages.teacheronMices);
//           }
//           agoraEngineRef.current?.muteLocalAudioStream(data.audioState);
//           setIsMuted(data.audioState);
//         } else {
//           if (data.videoState) {
//             showToast(AppMessages.teacherturnVideoon);
//           }
//           console.log('Check dta video satate ::::::::::::', data.videoState);
//           agoraEngineRef.current?.muteLocalVideoStream(!data.videoState);
//           setIsVideoOn(data.videoState);
//         }
//       }
//     } catch (error) {
//       console.log('eror arises on handling contols from teacher');
//     }
//   };

//   const manageJoiningList = (data: IStudentsRecord) => {
//     try {
//       const checkExist = checkUserExist(data.remoteUid);
//       if (!checkExist) {
//         let update = [...usersListRecords];
//         update.push(data);
//         usersListRecords = update;
//         setUsersList(usersListRecords);
//       } else {
//         console.log('user already exist in list useEffect');
//       }
//     } catch (error) {
//       console.log('Error arises on manage joining student list');
//     }
//   };

//   const initialization = async () => {
//     // channelName = route.params.information.roomid;

//     // setIsTeacher(route.params.id === 1);

//     setIsTeacher(userInfo?.roleid === 2);
//     const result = await requestCameraAndMicPermission();
//     if (!result) {
//       showToast('Permissions are denied.');
//       navigation.goBack();
//       return;
//     }

//     agoraEngineRef.current = createAgoraRtcEngine();
//     const agoraEngine = agoraEngineRef.current;

//     agoraEngine.initialize({
//       appId: agoraAppId,
//       channelProfile: ChannelProfileType.ChannelProfileCommunication,
//     });
//     showVideo();

//     handleRegisterEvents(agoraEngine);
//     joinChannel();
//   };

//   const handleRegisterEvents = (agoraEngine: IRtcEngine) => {
//     eventHandler.current = {
//       onJoinChannelSuccess: (_connection, uid) => {
//         if (!screenShareVar) {
//           setJoined(true);
//           if (userInfo?.roleid === 3) {
//             sendJoinSignalToTeacher(uid);
//           } else {
//             sendJoinSignalToStudent(uid);
//           }
//         }
//       },

//       onUserJoined: (_connection, uid) => {
//         if (userInfo?.roleid !== 2 && uid === screenShareId) {
//           screenShareVar = true;
//           setIsScreenSharing(true);
//         }
//       },

//       onUserOffline: (_connection, uid) => {
//         if (screenShareVar && userInfo?.roleid !== 2 && uid === screenShareId) {
//           screenShareVar = false;
//           setIsScreenSharing(false);
//         } else {
//           handleRemoveuser(uid);
//         }
//       },
//       onUserMuteAudio: (_connection, uid, muted) => {
//         console.log(` User ${uid} has ${muted ? 'muted' : 'unmuted'} audio`);
//         if (userInfo?.roleid === 2) {
//           handleAudioVideoControlRemote(uid, false, muted);
//         }
//       },

//       onUserMuteVideo: (_connection, uid, muted) => {
//         console.log(` User ${uid} has ${muted ? 'muted' : 'unmuted'} video`);
//         // if (userInfo?.roleid === 2) {
//         handleAudioVideoControlRemote(uid, true, muted);
//         // }
//       },

//       onError: (errCode, errMsg) => {
//         console.log('agora error ::', errCode, errMsg);
//       },
//     };
//     agoraEngine.registerEventHandler(eventHandler.current);
//   };

//   const handleRemoveuser = (uid: number) => {
//     try {
//       const checkExist = checkUserExist(uid);
//       if (checkExist) {
//         const filter = usersListRecords.filter(item => item.remoteUid !== uid);
//         usersListRecords = filter;
//         setUsersList(usersListRecords);
//       } else {
//         console.log('user not exist in list ');
//       }
//     } catch (error) {
//       console.log('error arises on removing user ');
//     }
//   };
//   const sendJoinSignalToTeacher = (uid: number) => {
//     try {
//       console.log('uid signal to teacher ::::', uid);
//       const ref = database().ref(`/signals/${channelName}`).push();
//       // ref.onDisconnect().remove(); // optional
//       ref.set({
//         type: 'join',
//         remoteUid: userInfo?.id,
//         name: userInfo?.fullname,
//         image: userInfo?.imagepath || '',
//         time: Date.now(),
//         userId: userInfo?.id,
//         role: 'student',
//         audioState: isMuted,
//         videoState: isVideoOn,
//       });
//     } catch (error) {
//       console.log('Erorr arises on sending singal join ', error);
//     }
//   };
//   const sendJoinSignalToStudent = (uid: number) => {
//     try {
//       const ref = database().ref(`/signals/${channelName}/teacher`).push();
//       ref.onDisconnect().remove(); // optional
//       ref.set({
//         type: 'join',
//         remoteUid: userInfo?.id,
//         name: userInfo?.fullname,
//         image: userInfo?.imagepath || '',
//         time: Date.now(),
//         userId: userInfo?.id,
//         role: 'teacher',
//         audioState: isMuted,
//         videoState: isVideoOn,
//       });
//     } catch (error) {
//       console.log('Erorr arises on sending singal join ', error);
//     }
//   };

//   const handleAudioVideoControlRemote = (
//     uid: number,
//     isVideosideCall: boolean,
//     state: boolean,
//   ) => {
//     try {
//       let update = [...usersListRecords];
//       const findIndex = update.findIndex(item => item.remoteUid === uid);
//       if (findIndex !== -1) {
//         let updatedUser: IStudentsRecord;
//         if (isVideosideCall) {
//           updatedUser = {
//             ...update[findIndex],
//             videoState: !state,
//           };
//         } else {
//           updatedUser = {
//             ...update[findIndex],
//             audioState: state,
//           };
//         }
//         update[findIndex] = updatedUser;
//         usersListRecords = update;
//         setUsersList(usersListRecords);
//         console.log('check after updating :::::', usersListRecords);
//       } else {
//         console.log('No user found in list audio video ');
//       }
//     } catch (error) {
//       console.log('eror arises on handling remote user audio video');
//     }
//   };

//   const joinChannel = () => {
//     // console.log(
//     //   'check user id before joining channel ::',
//     //   userInfo?.id,
//     //   '++',
//     //   userInfo?.roleid,
//     // );
//     agoraEngineRef.current?.joinChannel('', channelName, userInfo?.id!, {
//       channelProfile: ChannelProfileType.ChannelProfileCommunication,
//       clientRoleType: ClientRoleType.ClientRoleBroadcaster,
//       publishMicrophoneTrack: true,
//       publishCameraTrack: true,
//       autoSubscribeAudio: true,
//       autoSubscribeVideo: true,
//       // publishScreenTrack: true,   if it is uncommented then remote video is not shown
//       // publishScreenCaptureVideo: true,
//     });
//   };
//   const showVideo = () => {
//     agoraEngineRef.current!.enableVideo();
//     agoraEngineRef.current!.enableAudio();
//   };

//   const endCall = () => {
//     agoraEngineRef.current?.leaveChannel();
//     agoraEngineRef.current?.release();
//     agoraEngineRef.current?.unregisterEventHandler(eventHandler.current!);
//     agoraEngineRef.current = null;
//     screenShareVar = false;
//     setJoined(false);
//     usersListRecords = [];
//     if (userInfo?.roleid === 2) {
//       database().ref(`/signals/${channelName}/teacher`).remove();
//     }
//     // navigation.goBack();
//     navigation.replace('bottomTabs', {screen: 'Dashboard'});
//   };

//   const onPressVideo = () => {
//     setIsVideoOn(prev => {
//       const newState = !prev;

//       // Now use the correct toggled value
//       agoraEngineRef.current?.muteLocalVideoStream(!newState);
//       return newState;
//     });
//   };

//   const onPressAudio = () => {
//     setIsMuted(prevMuted => {
//       const newMuted = !prevMuted;
//       agoraEngineRef.current?.muteLocalAudioStream(newMuted);
//       return newMuted;
//     });
//   };
//   const onpressScreenShare = () => {
//     try {
//       try {
//         setIsScreenSharing(prev => !prev);
//         if (!screenShareVar) {
//           screenShareVar = !screenShareVar;

//           ({
//             captureVideo: true,
//           });

//           agoraEngineRef.current?.startScreenCapture({
//             captureVideo: true,
//           });

//           //@ts-ignore
//           let resp = agoraEngineRef.current?.joinChannelEx(
//             '',
//             {channelId: channelName, localUid: screenShareId},
//             {
//               autoSubscribeAudio: false,
//               autoSubscribeVideo: false,
//               publishMicrophoneTrack: false,
//               publishCameraTrack: false,
//               clientRoleType: ClientRoleType.ClientRoleBroadcaster,
//               publishScreenCaptureAudio: true,
//               publishScreenCaptureVideo: true,
//             },
//           );
//           console.log('Response of ex channel ::::::::::', resp);
//         } else {
//           agoraEngineRef.current?.stopScreenCapture();
//           (agoraEngineRef.current as any)?.leaveChannelEx({
//             channelId: channelName,
//             localUid: screenShareId,
//           });

//           screenShareVar = !screenShareVar;
//         }
//       } catch (error) {
//         console.log('Eror arise som screen sharing ');
//       }
//     } catch (e) {
//       console.log('Screen share error:', e);
//     }
//   };
//   const onPressChat = () => {
//     setIsShowChat(prev => !prev);
//     if (isShowChat) {
//     } else {
//     }
//   };
//   const onpressStudentListpopUp = () => {
//     setIsShowStudentPopup(true);
//   };
//   const onPressHideStudentlistPopUp = () => {
//     setIsShowStudentPopup(false);
//   };
//   const onPressHideChat = () => {
//     setIsShowChat(prev => !prev);
//   };
//   const onChangeMessage = (text: string) => {
//     if (text.trim().length === 0) {
//       setMessage('');
//       return;
//     }
//     setMessage(text);
//   };

//   const onpressSentMessage = async () => {
//     try {
//       if (message.trim().length === 0) {
//         return;
//       }

//       // const time = new Date().toLocaleTimeString([], {
//       //   hour: '2-digit',
//       //   minute: '2-digit',
//       // });
//       const messagePayload: IChatMessage = {
//         sender: userInfo?.roleid === 2 ? 'Teacher' : 'Student',
//         text: message,
//         timestamp: new Date().toISOString(),
//         image: userInfo?.imagepath!,
//         name: userInfo?.fullname!,
//         userId: userInfo?.id!,
//       };
//       database().ref(`/chats/${channelName}`).push(messagePayload);
//       // let update = [...chatMessages];
//       // update.push(messagePayload);
//       // setChatMessages(update);
//       setMessage('');

//       console.log('Message sent!');
//     } catch (error) {
//       console.error('Error sending message:', error);
//     }
//   };
//   const onAllowTeacherControl = (item: IStudentsRecord, isVideo: boolean) => {
//     const update = [...usersListRecords];
//     const findIndex = usersList.findIndex(
//       item => item.remoteUid === item.remoteUid,
//     );
//     if (findIndex !== -1) {
//       let updatedUser: IStudentsRecord;
//       if (isVideo) {
//         updatedUser = {
//           ...update[findIndex],
//           videoState: !item.videoState,
//         };
//       } else {
//         updatedUser = {
//           ...update[findIndex],
//           audioState: !item.audioState,
//         };
//       }
//       console.log('Check update user :::', updatedUser);
//       update[findIndex] = updatedUser;
//       usersListRecords = update;
//       setUsersList(usersListRecords);
//       sendAudioVideoSignaltoStudent(item, isVideo);
//     }
//   };

//   const checkUserExist = (uid: number) => {
//     try {
//       return usersListRecords.some(item => item.remoteUid === uid);
//     } catch (error) {
//       console.log('eror arises on checking existence');
//     }
//   };

//   const sendAudioVideoSignaltoStudent = (
//     item: IStudentsRecord,
//     isVideoState: boolean,
//   ) => {
//     const signalRef = database()
//       .ref(`/audioVideoControl/${item.remoteUid}`)
//       .push();
//     signalRef.set({
//       type: isVideoState ? 'video' : 'audio',
//       remoteUid: item.remoteUid,
//       name: item.name,
//       image: item?.image || '',
//       time: Date.now(),
//       userId: item.userId,
//       role: 'student',
//       audioState: !isVideoState ? !item.audioState : item.audioState,
//       videoState: isVideoState ? !item.videoState : item.videoState,
//     });
//   };
//   return (
//     <VideoCall
//       localUid={0}
//       joined={joined}
//       isTeacher={isTeacher}
//       message={message}
//       isMuted={isMuted}
//       usersList={usersList}
//       chatMessages={chatMessages}
//       isVideoOn={isVideoOn}
//       isShowChat={isShowChat}
//       screenShareId={screenShareId}
//       isShowStudentPopup={isShowStudentPopup}
//       isScreenSharing={isScreenSharing}
//       onPressVideo={onPressVideo}
//       onPressAudio={onPressAudio}
//       onpressScreenShare={onpressScreenShare}
//       onPressChat={onPressChat}
//       endCall={endCall}
//       onpressStudentListpopUp={onpressStudentListpopUp}
//       onPressHideChat={onPressHideChat}
//       onChangeMessage={onChangeMessage}
//       onpressSentMessage={onpressSentMessage}
//       onPressHideStudentlistPopUp={onPressHideStudentlistPopUp}
//       onAllowTeacherControl={onAllowTeacherControl}
//     />
//   );
// };

// export default VideoCallScreen;

const VideoCallScreen = () => {
  return <></>;
};

export default VideoCallScreen;
