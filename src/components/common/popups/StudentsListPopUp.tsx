import {
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../../utils/CommonFunctions';
import {
  IStudentsRecord,
  IStudentsOnlineList,
} from '../../../@types/CommonTypes';
import {AppColors} from '../../../constants/AppColors';

import AntDesign from 'react-native-vector-icons/AntDesign';
import {activeOpacity} from '../../../constants/AppConstants';
import CustomText from '../reuseable/CustomText';
4;
import Feather from 'react-native-vector-icons/Feather';
import {memo} from 'react';
const controlIconColor = '#AFAFAF';
const controlIconSize = normalizeFont(20);
const RenderItem = ({
  item,
  onAllowTeacherControl,
}: {item: IStudentsRecord} & {
  onAllowTeacherControl: (item: IStudentsRecord, isVideo: boolean) => void;
}) => {
  return (
    <View
      style={{
        width: normalizeWidth(440),
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'center',
        paddingHorizontal: normalizeWidth(20),
        marginTop: normalizeHeight(15),
      }}>
      <Image
        source={{uri: item.image}}
        style={{
          width: normalizeWidth(38),
          height: normalizeWidth(38),
          borderRadius: 100,
          marginRight: normalizeWidth(15),
        }}
      />
      <View
        style={{
          width: normalizeWidth(330),
          minHeight: normalizeHeight(42),
          backgroundColor: AppColors.white,
          paddingHorizontal: normalizeWidth(15),
          paddingVertical: normalizeHeight(10),
          flexDirection: 'row',
          alignItems: 'center',
          borderRadius: normalizeFont(3),
          justifyContent: 'space-between',
        }}>
        <View style={{width: normalizeWidth(200)}}>
          <CustomText
            fontSize={10}
            fontType="medium"
            text={item.name}
            color="#AFAFAF"
            numberOfLines={1}
            style={{
              width: normalizeWidth(200),
            }}
          />
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          {/* video */}
          <TouchableOpacity
            activeOpacity={activeOpacity}
            onPress={() => {
              onAllowTeacherControl(item, true);
            }}>
            {item.videoState ? (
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
            style={{
              marginLeft: normalizeWidth(15),
            }}
            onPress={() => {
              onAllowTeacherControl(item, false);
            }}>
            {item.audioState ? (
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
        </View>
      </View>
    </View>
  );
};

const StudentsListPopUp = (props: IStudentsOnlineList) => {
  return (
    <Modal
      visible={props.isShowStudentPopup}
      transparent
      animationType="slide"
      style={{
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
      }}
      onRequestClose={props.onPressHideStudentlistPopUp}>
      <View
        style={style.overlay}
        // activeOpacity={1}
        // onPress={props.onPressHideChat}>
      >
        <View style={style.parentView}>
          <TouchableOpacity
            activeOpacity={activeOpacity}
            style={{
              position: 'absolute',
              top: normalizeHeight(30),
              right: normalizeWidth(20),
            }}
            onPress={props.onPressHideStudentlistPopUp}>
            <AntDesign
              name="close"
              color={AppColors.black}
              size={normalizeFont(20)}
            />
          </TouchableOpacity>
          <View
            style={{
              alignItems: 'center',
              marginTop: normalizeHeight(20),
              paddingVertical: normalizeHeight(12),
            }}>
            <CustomText
              fontSize={18}
              fontType="medium"
              text={'Class Chat'}
              color={AppColors.black}
            />
          </View>
          <View
            style={{
              width: '100%',
              height: 1,
              backgroundColor: AppColors.borderColor,
            }}></View>

          <FlatList
            contentContainerStyle={{
              flexGrow: 1,
              backgroundColor: 'rgba(175, 175, 175, 0.3)',
            }}
            scrollEnabled
            data={props.studentsList}
            renderItem={({item}) => (
              <RenderItem
                item={item}
                onAllowTeacherControl={props.onAllowTeacherControl}
              />
            )}
            keyExtractor={(_, index) => index.toString()}
            ListFooterComponent={() => (
              <View style={{width: '100%', height: 50}}></View>
            )}
            ListEmptyComponent={() => {
              return (
                <View
                  style={{
                    height: normalizeHeight(500),
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <CustomText
                    fontSize={15}
                    fontType="medium"
                    text={'No students have joined the session yet.'}
                  />
                </View>
              );
            }}
          />
        </View>
      </View>
    </Modal>
  );
};
export default StudentsListPopUp;

const style = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  parentView: {
    marginTop: normalizeHeight(180),
    width: normalizeWidth(440),
    borderTopRightRadius: normalizeWidth(22),
    borderTopLeftRadius: normalizeWidth(22),
    backgroundColor: AppColors.white,
    height: normalizeHeight(932 - 180),
  },
});
