import React, { useEffect, useState } from 'react';
import {
  View,
  TouchableOpacity,
  Modal,
  FlatList,
  TextInput,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { AppColors } from '../../../constants/AppColors';
import CustomText from '../../common/reuseable/CustomText';
import { normalizeHeight, normalizeWidth } from '../../../utils/CommonFunctions';

interface CurriculumDropdownProps {
  value: string; // current selected value
  onSelect: (selectedValue: string) => void; // callback when user selects a curriculum
}

const CurriculumDropdown: React.FC<CurriculumDropdownProps> = ({ value, onSelect }) => {
  const [selectedValue, setSelectedValue] = useState(value || '');
  const [showModal, setShowModal] = useState(false);
  const [otherText, setOtherText] = useState('');

  const curriculumOptions = [
    { id: '1', name: 'British Curriculum (e.g., GCSE, A Levels)' },
    { id: '2', name: 'American Curriculum' },
    { id: '3', name: 'IB (International Baccalaureate)' },
    { id: '4', name: 'Indian Curriculum (CBSE/ICSE)' },
    { id: '5', name: 'UAE Ministry of Education Curriculum' },
    { id: '6', name: 'Other (please specify)' },
  ];

  const handleSelect = (itemName: string) => {
    setSelectedValue(itemName);
    onSelect(itemName); // notify parent
    setShowModal(false);
  };

  useEffect(() => {
    if (selectedValue === 'Other (please specify)') {
      onSelect(otherText);
    }
  }, [otherText]);

  return (
    <View style={styles.container}>
      {/* Dropdown visible field */}
      <TouchableOpacity
        style={styles.dropdown}
        activeOpacity={0.8}
        onPress={() => setShowModal(true)}>
        <CustomText
          text={selectedValue || 'Select Curriculum'}
          color={selectedValue ? AppColors.black : AppColors.backgorundColor}
          fontSize={15}
          fontType="medium"
        />
        <Icon
          name={showModal ? 'chevron-up' : 'chevron-down'}
          size={20}
          color={AppColors.mainHeading}
        />
      </TouchableOpacity>

      {/* Modal dropdown list */}
      <Modal
        visible={showModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowModal(false)}>
        <TouchableOpacity
          style={styles.modalBackground}
          activeOpacity={1}
          onPressOut={() => setShowModal(false)}>
          <View style={styles.modalContainer}>
            <FlatList
              data={curriculumOptions}
              keyExtractor={item => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.option}
                  onPress={() => handleSelect(item.name)}>
                  <CustomText
                    text={item.name}
                    color={AppColors.black}
                    fontSize={15}
                    fontType="medium"
                  />
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Other input field */}
      {selectedValue === 'Other (please specify)' && (
        <TextInput
          style={styles.otherInput}
          placeholder="Please specify your curriculum"
          placeholderTextColor={AppColors.placeholder}
          value={otherText}
          onChangeText={setOtherText}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: normalizeWidth(3),
    marginTop: normalizeHeight(5),
    
  },
  dropdown: {
    borderWidth: 2,
    borderColor: AppColors.borderColor,
    borderRadius: 7,
    paddingHorizontal: normalizeWidth(12),
    paddingVertical: normalizeHeight(15),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: AppColors.white,
    
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    paddingHorizontal: normalizeWidth(20),
  },
  modalContainer: {
    backgroundColor: AppColors.white,
    borderRadius: 10,
    paddingVertical: normalizeHeight(10),
  },
  option: {
    paddingVertical: normalizeHeight(12),
    paddingHorizontal: normalizeWidth(15),
    borderBottomWidth: 1,
    borderBottomColor: AppColors.borderColor,
  },
  otherInput: {
    borderWidth: 1,
    borderColor: AppColors.borderColor,
    borderRadius: 8,
    marginTop: normalizeHeight(10),
    paddingHorizontal: normalizeWidth(10),
    paddingVertical: normalizeHeight(8),
    fontSize: 15,
    color: AppColors.mainHeading,
    backgroundColor: AppColors.white,
  },
});

export default CurriculumDropdown;
