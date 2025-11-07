import {
  FlatList,
  Image,
  Modal,
  
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomText from '../common/reuseable/CustomText';
import {AppColors} from '../../constants/AppColors';
import SimpleHeader from '../common/SimpleHeader';
import {IsimpleHeader, ISimpleHeaderProps} from '../../@types/CommonTypes';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import {INote} from '../../@types/ApiInterfaces/ISideMenu';
import Loader from '../common/reuseable/Loader';
import {activeOpacity} from '../../constants/AppConstants';
import React from 'react';

interface Iprops extends IsimpleHeader {
  loading: boolean;
  isshow: boolean;
  notes: INote[];
  selected: null | INote;
  onPressSHow: (item: INote) => void;
  onPressHide: () => void;
}

const Notes = (props: Iprops) => {
  return (
    <SafeAreaView
    edges={["top"]}
      style={{
        flex: 1,
        backgroundColor: AppColors.white,
      }}>
      <Loader loading={props.loading} isnotTransparent />
      <SimpleHeader title={'Notes'} onPressBack={props.onPressBack} />
      <CustomText
        fontSize={18}
        fontType="bold"
        text={'My Notes'}
        style={{
          marginTop: normalizeHeight(20),
          marginLeft: normalizeWidth(20),
          marginBottom: normalizeHeight(20),
        }}
        color={AppColors.black}
      />

      {props.isshow && (
        <Modal
          animationType="slide"
          transparent={true}
          visible={props.isshow}
          onRequestClose={props.onPressHide}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={props.onPressHide}
            style={{
              flex: 1,
              backgroundColor: AppColors.transparentBg,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <TouchableOpacity
              activeOpacity={1}
              style={{
                width: '90%',
                height: normalizeHeight(300),
                backgroundColor: AppColors.white,
                borderRadius: normalizeFont(10),
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Image
                source={{uri: props.selected?.file_path}}
                style={{
                  alignItems: 'center',
                  width: normalizeWidth(250),
                  height: normalizeHeight(250),
                }}
                resizeMode="cover"
              />
            </TouchableOpacity>
          </TouchableOpacity>
        </Modal>
      )}
      <FlatList
        data={props.notes}
        contentContainerStyle={{
          flexGrow: 1,
          paddingBottom: normalizeHeight(140),
        }}
        renderItem={({item}) => {
          return (
            <View
              style={{
                width: '95%',
                alignSelf: 'center',
                borderColor: AppColors.borderColor,
                borderWidth: 0.6,
                backgroundColor: AppColors.white,
                minHeight: normalizeHeight(200),
                justifyContent: 'space-between',
                marginTop: normalizeHeight(20),
                borderRadius: normalizeFont(6),
              }}>
              <CustomText
                fontSize={14}
                fontType="bold"
                text={item.subjectname}
                color={AppColors.black}
                style={{
                  marginLeft: normalizeWidth(20),
                  marginTop: normalizeHeight(20),
                }}
              />
              <TouchableOpacity
                activeOpacity={activeOpacity}
                onPress={() => {
                  props.onPressSHow(item);
                }}
                style={{
                  width: normalizeWidth(100),
                  height: normalizeHeight(100),
                  marginVertical: normalizeHeight(20),
                  marginHorizontal: normalizeWidth(20),
                }}>
                <Image
                  source={{uri: item.file_path}}
                  style={{
                    alignItems: 'center',
                    width: normalizeWidth(100),
                    height: normalizeHeight(100),
                  }}
                  resizeMode="cover"
                />
              </TouchableOpacity>
              <View
                style={{
                  width: '100%',
                  paddingHorizontal: normalizeWidth(20),
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingVertical: normalizeHeight(10),
                  borderTopColor: AppColors.borderColor,
                  borderTopWidth: 0.6,
                }}>
                <CustomText
                  fontSize={14}
                  fontType="bold"
                  text={item.teachername}
                  color={AppColors.black}
                />
                <CustomText
                  fontSize={14}
                  fontType="regular"
                  text={item.bookdate}
                  color={AppColors.black}
                />
              </View>
            </View>
          );
        }}
        ListEmptyComponent={() => {
          return (
            <View
              style={{
                flex: 1,
              }}>
              <CustomText
                fontSize={18}
                fontType="medium"
                text={'No available Notes.'}
                style={{
                  marginTop: normalizeHeight(300),
                  textAlign: 'center',
                }}
                color={AppColors.black}
              />
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
};

export default Notes;
