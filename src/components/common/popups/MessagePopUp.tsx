import {
  FlatList,
  Image,
  Modal,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../../utils/CommonFunctions';
import {IChatMessage, IMessagePopUp} from '../../../@types/CommonTypes';
import {AppColors} from '../../../constants/AppColors';

import AntDesign from 'react-native-vector-icons/AntDesign';
import {activeOpacity} from '../../../constants/AppConstants';
import CustomText from '../reuseable/CustomText';
import {Dimensions} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {memo} from 'react';
import moment from 'moment';
const RenderChat = memo(({item}: {item: IChatMessage}) => {
  return (
    <View
      style={{
        width: normalizeWidth(440),
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'center',
        paddingHorizontal: normalizeWidth(20),
        // marginTop: normalizeHeight(15),
        backgroundColor: AppColors.parentbg,
        paddingTop: normalizeHeight(15),
      }}>
      <Image
        // source={require('../../../assets/images/agora/girlProfile.webp')}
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
          backgroundColor: '#cccccc',
          // item.sender === 'Student' ? 'rgba(0,0,0,0.4)' : '#cccccc',
          paddingHorizontal: normalizeWidth(15),
          paddingVertical: normalizeHeight(10),
          flexDirection: 'row',
          alignItems: 'center',
          borderRadius: normalizeFont(7),
          justifyContent: 'space-between',
        }}>
        <View style={{width: normalizeWidth(200)}}>
          <CustomText
            fontSize={10}
            fontType="medium"
            text={item.name}
            color={AppColors.white}
            numberOfLines={1}
            style={{
              width: normalizeWidth(200),
            }}
          />
          <CustomText
            fontSize={14}
            fontType="regular"
            text={item.text}
            color={AppColors.white}
            style={{
              width: normalizeWidth(200),
              marginTop: normalizeHeight(5),
            }}
            lineHeight={normalizeFont(17)}
          />
        </View>
        <CustomText
          fontSize={14}
          fontType="regular"
          text={`${moment(item.timestamp).local().format('hh:mm A')}`}
          color={AppColors.white}
          style={{
            maxWidth: normalizeWidth(100),
            marginTop: normalizeHeight(5),
          }}
          lineHeight={normalizeFont(17)}
        />
      </View>
    </View>
  );
});

const MessagePopUp = (props: IMessagePopUp) => {
  return (
    <Modal
      visible={props.isShowChat}
      transparent
      animationType="slide"
      style={{
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
      }}
      onRequestClose={props.onPressHideChat}>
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
            onPress={props.onPressHideChat}>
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
            inverted
            contentContainerStyle={{
              flexGrow: 1,
              // backgroundColor: 'rgba(175, 175, 175, 0.3)',
              backgroundColor: AppColors.parentbg,
            }}
            scrollEnabled
            data={props.chatMessages}
            renderItem={({item}) => <RenderChat item={item} />}
            keyExtractor={(_, index) => index.toString()}
            ListHeaderComponent={() => (
              <View
                style={{width: '100%', height: normalizeHeight(115)}}></View>
            )}
          />
          <View
            style={{
              position: 'absolute',
              width: '100%',
              height: 60,
              // backgroundColor: 'rgba(0,0,0,0.7)',
              // backgroundColor: AppColors.lightBlueText,
              backgroundColor: AppColors.white,
              bottom: normalizeHeight(0),
              flexDirection: 'row',
              alignItems: 'center',
              borderTopColor: AppColors.borderColor,
              borderTopWidth: 1,
            }}>
            <TextInput
              placeholder="Enter message "
              placeholderTextColor={AppColors.borderColor}
              value={props.message}
              style={{
                width: '88%',
                // paddingVertical: normalizeHeight(40),
                height: 60,
                paddingHorizontal: normalizeWidth(30),
                color: AppColors.white,
                fontSize: normalizeFont(15),
              }}
              onChangeText={text => {
                props.onChangeMessage(text);
              }}
              returnKeyType="send"
              onSubmitEditing={props.onpressSentMessage}
            />
            <TouchableOpacity
              onPress={props.onpressSentMessage}
              activeOpacity={activeOpacity}>
              <Feather
                name="play"
                size={normalizeFont(23)}
                color={AppColors.borderColor}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};
export default memo(MessagePopUp);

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
    backgroundColor: AppColors.parentbg,
    height: normalizeHeight(932 - 180),
    borderWidth: 1,
    borderColor: AppColors.borderColor,
  },
});
