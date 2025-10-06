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

interface ILogoutPopUp {
  isLogoutPopupVisible: boolean;
  onConfirmLogout: () => void;
  onCancelLogout: () => void;
}

const LogoutPopUp = ({isLogoutPopupVisible, onConfirmLogout, onCancelLogout}: ILogoutPopUp) => {
  return (
    <Modal
      visible={isLogoutPopupVisible}
      transparent
      animationType="fade"
      onRequestClose={onCancelLogout}>
      <TouchableOpacity
        style={styles.overlay}
        onPress={onCancelLogout}
        activeOpacity={1}>
        <TouchableOpacity style={styles.modalContent} activeOpacity={1}>
          <View style={{width: '100%'}}>
            <CustomText
              fontSize={22}
              fontType="bold"
              text={'Logout'}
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
              <Image
                source={require('../../../assets/images/sidemenu/exit.png')}
                style={{
                  width: normalizeWidth(80),
                  height: normalizeWidth(80),
                  marginBottom: normalizeHeight(20),
                  
                }}
                resizeMode="contain"
                // tintColor={AppColors.blueText}
              />
              <CustomText
                fontSize={18}
                fontType="medium"
                text={'Are you sure you want to logout?'}
                color={AppColors.black}
                style={{textAlign: 'center'}}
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
                onPress={onCancelLogout}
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
                onPress={onConfirmLogout}
                style={{
                  flex: 0.45,
                  paddingVertical: normalizeHeight(12),
                  backgroundColor: AppColors.blueText,
                  alignItems: 'center',
                  borderRadius: normalizeWidth(100),
                }}>
                <CustomText
                  fontSize={14}
                  fontType="medium"
                  text={'Yes, Logout'}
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

export default LogoutPopUp;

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