import {
  FlatList,
  Image,
  StyleSheet,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import {IChatMessage} from '../../@types/CommonTypes';
import {IMessage} from '../../@types/ApiInterfaces/IDashBoard';
import Loader from '../common/reuseable/Loader';
import {AppColors} from '../../constants/AppColors';
import SimpleHeader from '../common/SimpleHeader';
import {memo} from 'react';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import CustomText from '../common/reuseable/CustomText';
import {IUser} from '../../@types/ApiInterfaces/IAuthentication';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
interface IProps {
  userInfo: IUser | null;
  chatMessages: IMessage[];
  loading: boolean;
  onPressBack: () => void;
  onSelectUser: (item: IMessage) => void;
}

interface IRender {
  item: IMessage;
  userInfo: IUser | null;
  onSelectUser: (item: IMessage) => void;
}

const RenderItem = memo((props: IRender) => {
  return (
    <TouchableOpacity
      style={{
        width: '100%',
        // backgroundColor: AppColors.lightBlueText,
        paddingVertical: normalizeHeight(15),
        paddingHorizontal: normalizeWidth(15),
        marginTop: normalizeHeight(20),
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: AppColors.borderColor,
      }}
      onPress={() => {
        props.onSelectUser(props.item);
      }}>
      <Image
        source={{
          uri:
            props?.userInfo?.roleid === 2
              ? props.item.studentimage
              : props.item.teacherimage,
        }}
        style={{
          width: normalizeWidth(45),
          height: normalizeWidth(45),
          borderRadius: 100,
          marginRight: normalizeWidth(30),
        }}
      />
      <CustomText
        fontSize={normalizeFont(20)}
        fontType="semiBold"
        style={{textAlign: 'center'}}
        text={
          props?.userInfo?.roleid === 2
            ? props.item.studentname
            : props.item.teachername
        }
        color={AppColors.black}
      />
    </TouchableOpacity>
  );
});
const Notification = (props: IProps) => {
  return (
    <SafeAreaView edges={['top']} style={style.parentview}>
      <Loader loading={props.loading} isnotTransparent />
      <View
        style={{
          // marginTop: normalizeHeight(20),
          marginBottom: normalizeHeight(10),
        }}>
        <SimpleHeader onPressBack={props.onPressBack} title="Notifications" />
      </View>

      <FlatList
        contentContainerStyle={{
          paddingBottom: normalizeHeight(100),
        }}
        data={props.chatMessages}
        keyExtractor={(_, i) => i?.toString()}
        renderItem={({item}) => {
          return (
            <RenderItem
              item={item}
              userInfo={props.userInfo}
              onSelectUser={props.onSelectUser}
            />
          );
        }}
      />
    </SafeAreaView>
  );
};
export default Notification;
const style = StyleSheet.create({
  parentview: {
    flex: 1,
    backgroundColor: AppColors.parentbg,
  },
});
