import React, {useEffect, useState} from 'react';
import {
  Modal,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {AppColors} from '../../../constants/AppColors';

interface ISubjectDropdownProps<T> {
  isVisible: boolean;
  data: T[];
  labelKey: keyof T; // e.g. 'name', 'title'
  onSelectSubject: (id: string) => void;
  selectedItem: T | null;
  placeholder?: string;
  onhideDropDown: () => void;
}

export function ProfileSubjectPopUp<T extends {id: string | number}>({
  isVisible,
  data,
  labelKey,
  onSelectSubject,
  selectedItem,
  placeholder = 'Select an option',
  onhideDropDown,
}: ISubjectDropdownProps<T>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setVisible(isVisible);
  }, [isVisible]);

  return (
    <>
      {/* Dropdown Display Box */}

      {/* Modal Popup */}
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={onhideDropDown}>
        <TouchableOpacity
          style={styles.overlay}
          onPress={onhideDropDown}
          activeOpacity={1}>
          <View style={styles.modalContent}>
            <FlatList
              data={data}
              keyExtractor={item => item.id.toString()}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={{
                    ...styles.item,
                    backgroundColor: 'transparent',
                  }}
                  onPress={() => onSelectSubject(String(item.id))}>
                  <Text
                    style={{
                      ...styles.itemText,
                      color: AppColors.black,
                      // selectedItem?.id === item.id
                      //   ? AppColors.lightBlueText
                      //   : AppColors.white,
                    }}>
                    {String(item[labelKey])}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  dropdown: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 6,
    // backgroundColor: AppColors.lightBlueText,
    marginVertical: 10,
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    // backgroundColor: AppColors.backgorundColor,
    borderRadius: 10,
    paddingVertical: 12,
    maxHeight: 300,
    borderWidth: 1,
    borderColor: AppColors.borderColor,
    backgroundColor: AppColors.white,
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  itemText: {
    fontSize: 16,
    color: AppColors.black,
  },
});
