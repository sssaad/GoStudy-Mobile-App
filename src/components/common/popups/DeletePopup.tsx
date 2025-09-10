import React from 'react';
import {
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';
import {AppColors} from '../../../constants/AppColors';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../../utils/CommonFunctions';
import CustomText from '../reuseable/CustomText';
import Feather from 'react-native-vector-icons/Feather';

interface IDeletePopUp {
  isVisible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeletePopup = (props: IDeletePopUp) => {
  return (
    <Modal
      visible={props.isVisible}
      transparent
      animationType="fade"
      onRequestClose={props.onCancel}>
      <TouchableOpacity
        style={styles.overlay}
        onPress={props.onCancel}
        activeOpacity={1}>
        <TouchableOpacity style={styles.modalContent} activeOpacity={1}>
          <View style={{width: '100%'}}>
            <CustomText
              fontSize={18}
              fontType="bold"
              text={'Delete'}
              color={AppColors.lightBlueText}
              style={{
                marginVertical: normalizeHeight(20),
                paddingLeft: normalizeWidth(20),
              }}
            />

            <View
              style={{
                width: '100%',
                height: 1,
                backgroundColor: AppColors.borderColor,
              }}
            />

            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: normalizeHeight(40),
                paddingHorizontal: normalizeWidth(20),
              }}>
              <Feather
                name="trash-2"
                size={normalizeFont(60)}
                color={AppColors.danger}
              />
              <CustomText
                fontSize={15}
                fontType="medium"
                text={'Are you sure you want to delete this item?'}
                color={AppColors.black}
                style={{textAlign: 'center', marginTop: normalizeHeight(20)}}
              />
            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-around',
                marginTop: normalizeHeight(40),
                marginBottom: normalizeHeight(20),
              }}>
              <TouchableOpacity
                onPress={props.onCancel}
                style={{
                  flex: 0.45,
                  paddingVertical: normalizeHeight(12),
                  backgroundColor: AppColors.borderColor,
                  alignItems: 'center',
                  borderRadius: normalizeWidth(100),
                }}>
                <CustomText
                  fontSize={14}
                  fontType="medium"
                  text={'Cancel'}
                  color={AppColors.black}
                />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={props.onConfirm}
                style={{
                  flex: 0.45,
                  paddingVertical: normalizeHeight(12),
                  backgroundColor: AppColors.danger,
                  alignItems: 'center',
                  borderRadius: normalizeWidth(100),
                }}>
                <CustomText
                  fontSize={14}
                  fontType="medium"
                  text={'Delete'}
                  color={AppColors.white}
                />
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

export default DeletePopup;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: AppColors.white,
    borderRadius: normalizeFont(10),
    paddingVertical: normalizeHeight(20),
    borderWidth: 1,
    borderColor: AppColors.borderColor,
    minHeight: normalizeHeight(250),
    elevation: 10,
  },
});