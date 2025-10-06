import {
  View,
  StyleSheet,
  Modal,
  TouchableWithoutFeedback,
  SafeAreaView,
  Image,
} from 'react-native';
import React, {memo} from 'react';
import CustomText from '../reuseable/CustomText';
import {AppMessages} from '../../../constants/AppMessages';
import {AppColors} from '../../../constants/AppColors';
import CustomTouchableOpacity from '../reuseable/CustomTouchable';

interface IProps {
  isImagePickerPopupVisible: boolean;
  onChangeImagePressed: (flat: number) => void;
  onImagePickerPopupClose: () => void;
}

const ImagePickerPopup = (props: IProps) => {
  return (
    <Modal
      transparent={true}
      visible={props.isImagePickerPopupVisible}
      onRequestClose={props.onImagePickerPopupClose}>
      <SafeAreaView style={{flex: 1}}>
        <TouchableWithoutFeedback
          style={{
            flex: 1,
          }}
          onPress={props.onImagePickerPopupClose}>
          <View style={styles.container}>
            <TouchableWithoutFeedback
              style={{
                flex: 1,
              }}>
              <View style={styles.innerContainer}>
                <View style={styles.line}></View>
                <View style={styles.detailView}>
                  <View style={styles.logoView}>
                    <Image
                      style={styles.logoImage}
                      // source={require('../../../assets/images/')}
                    />
                  </View>

                  <CustomText
                    style={{
                      textAlign: 'center',
                    }}
                    text={AppMessages.imagePicker}
                    fontSize={15}
                    color={AppColors.black}
                    fontType="medium"
                  />
                  <View style={styles.buttonsView}>
                    <CustomTouchableOpacity
                      style={{
                        marginBottom: 10,
                        height: 35,
                      }}
                      text="Open Camera"
                      textColor={AppColors.white}
                      fontSize={15}
                      fontType="medium"
                      backgroundColor={AppColors.darkGreen}
                      onPress={() => props.onChangeImagePressed(2)}
                    />
                    <CustomTouchableOpacity
                      style={{
                        marginBottom: 10,
                        height: 35,
                      }}
                      text="Open Gallery"
                      textColor={AppColors.white}
                      fontSize={15}
                      fontType="medium"
                      backgroundColor={AppColors.darkGreen}
                      onPress={() => props.onChangeImagePressed(1)}
                    />
                  </View>
                </View>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </Modal>
  );
};

export default memo(ImagePickerPopup);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.transparentBg,
    justifyContent: 'flex-end',
  },
  innerContainer: {
    height: '40%',
    backgroundColor: AppColors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  line: {
    height: 3,
    backgroundColor: AppColors.borderColor,
    width: '15%',
    alignSelf: 'center',
    borderRadius: 5,
    marginTop: 5,
  },
  detailView: {
    flex: 1,
    width: '90%',
    alignSelf: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  logoView: {
    alignItems: 'center',
  },
  logoImage: {
    height: 50,
    width: 50,
  },
  buttonsView: {},
});
