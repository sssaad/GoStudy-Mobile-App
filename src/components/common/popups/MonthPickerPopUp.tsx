import React from 'react';
import {
  Modal,
  TouchableOpacity,
  View,
  FlatList,
  Text,
  StyleSheet,
} from 'react-native';
import moment, {Moment} from 'moment';
import Icon from 'react-native-vector-icons/MaterialIcons';
import CustomText from '../reuseable/CustomText';
import {activeOpacity} from '../../../constants/AppConstants';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../../utils/CommonFunctions';
import {AppColors} from '../../../constants/AppColors';

interface MonthPickerModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectMonth: (month: Moment) => void;
}

const MonthPickerPopUp: React.FC<MonthPickerModalProps> = ({
  visible,
  onClose,
  onSelectMonth,
}) => {
  const months = Array.from({length: 12}, (_, i) => moment().month(i));

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}>
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPressOut={onClose}>
        <TouchableOpacity style={styles.popup} activeOpacity={1}>
          <View style={{width: '100%', maxHeight: '100%'}}>
            <View
              style={{
                alignItems: 'center',
                borderBottomWidth: 1,
                borderBottomColor: AppColors.borderColor,
                paddingBottom: normalizeHeight(20),
                paddingTop: normalizeHeight(10),
              }}>
              <CustomText
                fontSize={20}
                fontType="medium"
                text={'Select Month'}
              />
              <TouchableOpacity
                activeOpacity={activeOpacity}
                onPress={onClose}
                style={{
                  position: 'absolute',
                  right: normalizeWidth(10),
                  top: normalizeHeight(11),
                }}>
                <Icon name="close" size={normalizeFont(24)} color="#333" />
              </TouchableOpacity>
            </View>
            <FlatList
              data={months}
              keyExtractor={item => item.format('YYYY-MM')}
              renderItem={({item}) => (
                <TouchableOpacity
                  activeOpacity={activeOpacity}
                  style={styles.monthOption}
                  onPress={() => {
                    onSelectMonth(item.clone().startOf('month'));
                    onClose();
                  }}>
                  <Text style={styles.monthOptionText}>
                    {item.format('MMMM ')}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

export default MonthPickerPopUp;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  popup: {
    width: '85%',
    maxHeight: '60%',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  monthOption: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  monthOptionText: {
    fontSize: 16,
    textAlign: 'center',
  },
});
