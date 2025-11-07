import {
  FlatList,
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';

import AntDesign from 'react-native-vector-icons/AntDesign';

import {Dimensions} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {memo} from 'react';
import moment from 'moment';
import {IChatMessage, IMessagePopUp} from '../../@types/CommonTypes';
import {AppColors} from '../../constants/AppColors';
import CustomText from '../common/reuseable/CustomText';
import {activeOpacity} from '../../constants/AppConstants';
import SimpleHeader from '../common/SimpleHeader';
import {IMessage} from '../../@types/ApiInterfaces/IDashBoard';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';

interface IProps {
  chatMessages: IChatMessage[];
  message: string;
  user: IMessage;
  onChangeMessage: (text: string) => void;
  onpressSentMessage: () => void;
  onPressBack: () => void;
}

const RenderChat = memo(
  ({item, user}: {item: IChatMessage; user: IMessage}) => {
    return (
      <View
        style={{
          width: normalizeWidth(440),
          flexDirection: 'row',
          alignItems: 'center',
          alignSelf: 'center',
          paddingHorizontal: normalizeWidth(10),
          // marginTop: normalizeHeight(15),
          backgroundColor: AppColors.parentbg,
          paddingTop: normalizeHeight(15),
        }}>
        <View
          style={{
            // width: normalizeWidth(330),
            width: '100%',
            minHeight: normalizeHeight(42),
            paddingHorizontal: normalizeWidth(15),
            paddingVertical: normalizeHeight(20),
            flexDirection: 'row',
            alignItems: 'center',
            borderRadius: normalizeFont(7),
            justifyContent: 'space-between',

            backgroundColor:
              item.sender === 'Student' ? 'rgba(0,0,0,0.4)' : '#cccccc',
          }}>
          <Image
            source={{
              uri:
                item.sender === 'Student'
                  ? user.studentimage
                  : user.teacherimage,
            }}
            style={{
              width: normalizeWidth(42),
              height: normalizeWidth(42),
              borderRadius: 100,
              marginRight: normalizeWidth(15),
            }}
          />
          <View style={{width: normalizeWidth(200)}}>
            <CustomText
              fontSize={10}
              fontType="medium"
              text={
                item.sender === 'Student' ? user.studentname : user.teachername
              }
              color={AppColors.black}
              numberOfLines={1}
              style={{
                width: normalizeWidth(200),
              }}
            />
            <CustomText
              fontSize={14}
              fontType="regular"
              text={item.text}
              color={AppColors.black}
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
            color={AppColors.black}
            style={{
              maxWidth: normalizeWidth(100),
              marginTop: normalizeHeight(5),
            }}
            lineHeight={normalizeFont(17)}
          />
        </View>
      </View>
    );
  },
);

const Chat = (props: IProps) => {
  return (
    <SafeAreaView edges={['top']} style={style.parentView}>
      <View
        style={{
          marginBottom: normalizeHeight(20),
        }}>
        <SimpleHeader title="Chat" onPressBack={props.onPressBack} />
      </View>
      <FlatList
        inverted
        contentContainerStyle={{
          flexGrow: 1,
          // backgroundColor: 'rgba(175, 175, 175, 0.3)',
          backgroundColor: AppColors.parentbg,
        }}
        scrollEnabled
        data={props.chatMessages}
        renderItem={({item}) => <RenderChat item={item} user={props.user} />}
        keyExtractor={(_, index) => index.toString()}
        ListHeaderComponent={() => (
          <View style={{width: '100%', height: normalizeHeight(115)}}></View>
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
          placeholderTextColor={AppColors.black}
          value={props.message}
          style={{
            width: '88%',
            // paddingVertical: normalizeHeight(40),
            height: 60,
            paddingHorizontal: normalizeWidth(30),
            color: AppColors.black,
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
            color={AppColors.black}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};
export default Chat;
const style = StyleSheet.create({
  parentView: {
    flex: 1,
    backgroundColor: AppColors.parentbg,
  },
});
