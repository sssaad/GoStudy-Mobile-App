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

interface DropdownItem {
  id: number;
  title: string;
}

interface CustomDropdownProps {
  isVisible: boolean;
  field:
    | 'punctuality'
    | 'engagement'
    | 'behaviour'
    | 'understanding'
    | 'final_class_grade'
    | 'teacher_feedback';
  data: DropdownItem[];
  selectedValue: string;
  onSelect: (field: CustomDropdownProps['field'], value: string) => void;
  onHide: () => void;
}

export function TeacherFormDropdown({
  isVisible,
  field,
  data,
  selectedValue,
  onSelect,
  onHide,
}: CustomDropdownProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(isVisible);
  }, [isVisible]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onHide}>
      <TouchableOpacity
        style={styles.overlay}
        onPress={onHide}
        activeOpacity={1}>
        <View style={styles.modalContent}>
          <FlatList
            data={data}
            keyExtractor={item => item.id.toString()}
            renderItem={({item}) => {
              const isSelected = selectedValue === item.title;
              return (
                <TouchableOpacity
                  style={[
                    styles.item,
                    {
                      backgroundColor: isSelected
                        ? AppColors.borderColor
                        : 'transparent',
                    },
                  ]}
                  onPress={() => {
                    onSelect(field, item.title);
                    onHide();
                  }}>
                  <Text
                    style={[
                      styles.itemText,
                      {fontWeight: isSelected ? 'bold' : 'normal'},
                    ]}>
                    {item.title}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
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
