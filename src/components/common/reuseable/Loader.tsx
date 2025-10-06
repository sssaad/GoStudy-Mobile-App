import {ActivityIndicator, Image, Modal, StyleSheet, View} from 'react-native';
import {AppColors} from '../../../constants/AppColors';
import {memo} from 'react';
import {ILoader} from '../../../@types/CommonTypes';
import LottieView from 'lottie-react-native';
import FastImage from 'react-native-fast-image';

const Loader = (props: ILoader) => {
  return (
    <Modal
      // transparent={props.isnotTransparent ? false : true}
      transparent
      visible={props.loading}>
      <View
        style={{
          ...style.parentContaineer,
          backgroundColor: AppColors.transparentBg,
          // backgroundColor: props.isnotTransparent
          //   ? AppColors.white
          //   : AppColors.transparentBg,
        }}>
        <FastImage
          source={require('../../../assets/images/gifs/loader.gif')}
          style={style.lottie}
          resizeMode="contain"
        />
        {/* <LottieView
          source={require('../../../assets/images/gifs/loader.gif')}
          style={style.lottie}
          autoPlay
          loop
        /> */}
        {/* <ActivityIndicator color={AppColors.lightBlueText} size={'large'} /> */}
      </View>
    </Modal>
  );
};
export default memo(Loader);
const style = StyleSheet.create({
  parentContaineer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: AppColors.backgorundColor,
  },
  lottie: {
    height: '70%',
    width: '70%',
  },
});
