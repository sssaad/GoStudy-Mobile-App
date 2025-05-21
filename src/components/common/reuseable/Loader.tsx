import {ActivityIndicator, Modal, StyleSheet, View} from 'react-native';
import {AppColors} from '../../../constants/AppColors';
import {ILoader} from '../../../@types/CommonTypes';
import {memo} from 'react';

const Loader = (props: ILoader) => {
  return (
    <Modal
      transparent={props.isnotTransparent ? false : true}
      visible={props.loading}>
      <View
        style={{
          ...style.parentContaineer,
          backgroundColor: props.isnotTransparent
            ? AppColors.white
            : AppColors.transparentBg,
        }}>
        <ActivityIndicator color={AppColors.primaryColor} size={'large'} />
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
  },
});
