import React, {memo} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import {RtcSurfaceView} from 'react-native-agora';
import Loader from '../common/reuseable/Loader';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {activeOpacity} from '../../constants/AppConstants';
import {normalizeUnits} from 'moment';
import MessagePopUp from '../common/popups/MessagePopUp';
import {
  IMessageCommon,
  IMessagePopUp,
  IStudentsOnlineList,
  IStudentsRecord,
} from '../../@types/CommonTypes';
import StudentsListPopUp from '../common/popups/StudentsListPopUp';

interface Iprops extends Icontrols, IMessagePopUp, IStudentsOnlineList {
  localUid: number;
  joined: boolean;
  remoteUserIds: number[];
}
interface Icontrols extends IMessageCommon {
  isVideoOn: boolean;
  isMuted: boolean;
  isScreenSharing: boolean;
  isTeacher: boolean;
  isShowStudentPopup: boolean;
  onPressVideo: () => void;
  onPressAudio: () => void;
  onpressScreenShare: () => void;
  onPressChat: () => void;
  endCall: () => void;
  onpressStudentListpopUp: () => void;
}
interface IRemoteUsers {
  item: IStudentsRecord;
  length: number;
}

const controlIconColor = '#fff';
const controlIconSize = normalizeFont(25);
const Controls = memo((props: Icontrols) => {
  return (
    <>
      <View style={styles.controlMainView}>
        {/* video */}
        <TouchableOpacity
          activeOpacity={activeOpacity}
          onPress={props.onPressVideo}>
          {props.isVideoOn ? (
            <Feather
              name="video"
              color={controlIconColor}
              size={controlIconSize}
            />
          ) : (
            <Feather
              name="video-off"
              color={controlIconColor}
              size={controlIconSize}
            />
          )}
        </TouchableOpacity>
        {/* mic */}
        <TouchableOpacity
          activeOpacity={activeOpacity}
          onPress={props.onPressAudio}>
          {props.isMuted ? (
            <Feather
              name="mic-off"
              color={controlIconColor}
              size={controlIconSize}
            />
          ) : (
            <Feather
              name="mic"
              color={controlIconColor}
              size={controlIconSize}
            />
          )}
        </TouchableOpacity>
        {/* recording screen */}
        <TouchableOpacity
          activeOpacity={activeOpacity}
          onPress={props.onpressScreenShare}>
          {props.isScreenSharing ? (
            <MaterialCommunityIcons
              name="record-circle"
              color={controlIconColor}
              size={controlIconSize}
            />
          ) : (
            <MaterialCommunityIcons
              name="record-circle-outline"
              color={controlIconColor}
              size={controlIconSize}
            />
          )}
        </TouchableOpacity>
        {/* chat icon */}
        <TouchableOpacity
          activeOpacity={activeOpacity}
          onPress={props.onPressChat}>
          <Ionicons
            name="chatbox-ellipses-outline"
            color={controlIconColor}
            size={controlIconSize}
          />
        </TouchableOpacity>

        {/* cancel */}
        <TouchableOpacity activeOpacity={activeOpacity} onPress={props.endCall}>
          <MaterialIcons
            name="cancel"
            color={controlIconColor}
            size={controlIconSize}
          />
        </TouchableOpacity>
      </View>
      {props.isTeacher && (
        <TouchableOpacity
          activeOpacity={activeOpacity}
          onPress={props.onpressStudentListpopUp}
          style={{
            position: 'absolute',
            right: normalizeWidth(20),
            top: normalizeHeight(30),
          }}>
          <MaterialCommunityIcons
            name="dots-horizontal-circle-outline"
            color={controlIconColor}
            size={controlIconSize}
          />
        </TouchableOpacity>
      )}
    </>
  );
});
const RenderRemoteItem = (props: IRemoteUsers) => {
  return (
    <View
      style={{
        ...styles.remoteTile,
        width:
          props.length > 1
            ? Dimensions.get('window').width / 2 - 10
            : Dimensions.get('window').width,
        height:
          props.length > 1
            ? Dimensions.get('window').height / 3
            : Dimensions.get('window').height / 2.2,
        borderRadius: props.length > 1 ? 8 : 0,
      }}>
      <RtcSurfaceView
        style={styles.video}
        canvas={{uid: props.item.remoteUid}}
        zOrderMediaOverlay={true}
      />
      <Text style={styles.uidLabel}>{`User ${props.item}`}</Text>
    </View>
  );
};

const VideoCall = (props: Iprops) => {
  const {width, height} = Dimensions.get('window');

  return (
    <View style={styles.container}>
      <Loader loading={!props.joined} isnotTransparent={true} />
      <MessagePopUp
        isShowChat={props.isShowChat}
        message={props.message}
        chatMessages={props.chatMessages}
        onPressHideChat={props.onPressHideChat}
        onChangeMessage={props.onChangeMessage}
        onpressSentMessage={props.onpressSentMessage}
      />
      <StudentsListPopUp
        isShowStudentPopup={props.isShowStudentPopup}
        studentsList={props.studentsList}
        onPressHideStudentlistPopUp={props.onPressHideStudentlistPopUp}
        onAllowTeacherControl={props.onAllowTeacherControl}
      />

      {/* Local user full-width */}
      {props.joined && (
        <View style={styles.localTile}>
          <RtcSurfaceView
            style={styles.video}
            canvas={{uid: 0}}
            // zOrderMediaOverlay={true}
          />
          <Text style={styles.uidLabel}>You</Text>
        </View>
      )}
      {/* Remote users in grid */}
      {props.studentsList.length === 0 ? (
        <View style={styles.centerMessage}>
          <Text style={{color: '#ccc'}}>Waiting for remote users...</Text>
        </View>
      ) : (
        <FlatList
          data={props.studentsList}
          renderItem={({item}) => {
            return (
              <RenderRemoteItem
                item={item}
                length={props.remoteUserIds.length}
              />
            );
          }}
          keyExtractor={item => item.toString()}
          numColumns={2}
          contentContainerStyle={styles.grid}
        />
      )}
      <Controls
        isTeacher={props.isTeacher}
        isMuted={props.isMuted}
        isShowStudentPopup={props.isShowStudentPopup}
        isScreenSharing={props.isScreenSharing}
        isShowChat={props.isShowChat}
        isVideoOn={props.isVideoOn}
        onPressAudio={props.onPressAudio}
        onPressChat={props.onPressChat}
        onPressVideo={props.onPressVideo}
        onpressScreenShare={props.onpressScreenShare}
        endCall={props.endCall}
        onpressStudentListpopUp={props.onpressStudentListpopUp}
      />
    </View>
  );
};

export default VideoCall;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  localTile: {
    width: '100%',
    height: Dimensions.get('window').height / 3,
    backgroundColor: '#111',
    marginBottom: 8,
  },
  remoteTile: {
    margin: 5,
    backgroundColor: '#111',
    overflow: 'hidden',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  uidLabel: {
    position: 'absolute',
    bottom: 4,
    right: 8,
    color: '#fff',
    fontSize: 12,
    backgroundColor: '#000a',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  centerMessage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  grid: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  // -------------------
  controlMainView: {
    position: 'absolute',
    right: 0,
    left: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    justifyContent: 'space-evenly',
    paddingVertical: normalizeHeight(45),
    paddingHorizontal: normalizeHeight(15),
    backgroundColor: 'rgba(30, 30, 30, 0.8)',
  },
});
