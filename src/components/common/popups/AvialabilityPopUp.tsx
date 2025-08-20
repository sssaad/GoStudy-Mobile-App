import React, {useEffect, useState} from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ScrollView,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

const days = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

const slotCategories = [
  {label: 'Morning', icon: 'sunrise'},
  {label: 'Daytime', icon: 'sun'},
  {label: 'Evening/Night', icon: 'moon'},
];

// Categorize time into 3 categories
const categorizeTime = (
  hour: number,
): 'Morning' | 'Daytime' | 'Evening/Night' => {
  if (hour >= 5 && hour < 12) return 'Morning';
  if (hour >= 12 && hour < 17) return 'Daytime';
  return 'Evening/Night';
};

// Parse and group availability from API response
const parseAvailability = (teacherData: any[]) => {
  const result: any = {
    Morning: [],
    Daytime: [],
    'Evening/Night': [],
  };

  teacherData.forEach(teacher => {
    if (!teacher.availability) return;

    let parsedSlots: any[] = [];
    try {
      parsedSlots = JSON.parse(teacher.availability);
    } catch (e) {
      console.warn('Invalid JSON for availability');
      return;
    }

    parsedSlots.forEach(slot => {
      const hour = parseInt(slot.timefrom?.slice(0, 2), 10);
      const category = categorizeTime(hour);

      result[category].push({
        day: slot.day,
        timeFrom: slot.timefrom,
        timeTo: slot.timeto,
      });
    });
  });

  return result;
};

const AvailabilityFilterModal = ({
  visible,
  onClose,
  teacherData,
}: {
  visible: boolean;
  onClose: () => void;
  teacherData: any[];
}) => {
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);
  const [slotsByCategory, setSlotsByCategory] = useState<any>({
    Morning: [],
    Daytime: [],
    'Evening/Night': [],
  });

  useEffect(() => {
    const groupedSlots = parseAvailability(teacherData);
    setSlotsByCategory(groupedSlots);
  }, [teacherData]);

  const toggleDay = (day: string) => {
    setSelectedDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day],
    );
  };

  const toggleSlot = (day: string, time: string) => {
    const key = `${day}_${time}`;
    setSelectedSlots(prev =>
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key],
    );
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Filter by Availability</Text>

          {/* Day Selection */}
          <FlatList
            horizontal
            data={days}
            keyExtractor={item => item}
            showsHorizontalScrollIndicator={false}
            renderItem={({item}) => {
              const selected = selectedDays.includes(item);
              return (
                <TouchableOpacity
                  onPress={() => toggleDay(item)}
                  style={[
                    styles.dayButton,
                    selected ? styles.daySelected : styles.dayUnselected,
                  ]}>
                  <Text style={{color: selected ? '#fff' : '#007AFF'}}>
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            }}
            contentContainerStyle={{paddingVertical: 10}}
          />

          {/* Time Slot Selection */}
          <ScrollView>
            {slotCategories.map(cat => (
              <View key={cat.label} style={styles.slotSection}>
                <View style={styles.slotHeader}>
                  <Icon name={cat.icon} size={18} color="#007AFF" />
                  <Text style={styles.slotLabel}>{cat.label}</Text>
                </View>
                <View style={styles.slotWrap}>
                  {slotsByCategory[cat.label]
                    .filter((slot: any) => selectedDays.includes(slot.day))
                    .map((slot: any, index: any) => {
                      const timeLabel = `${slot.timeFrom.slice(
                        0,
                        5,
                      )} - ${slot.timeTo.slice(0, 5)}`;
                      const key = `${slot.day}_${timeLabel}`;
                      const selected = selectedSlots.includes(key);
                      return (
                        <TouchableOpacity
                          key={key + index}
                          onPress={() => toggleSlot(slot.day, timeLabel)}
                          style={[
                            styles.slotCard,
                            selected
                              ? styles.slotSelected
                              : styles.slotUnselected,
                          ]}>
                          <Text style={{color: selected ? '#fff' : '#007AFF'}}>
                            {timeLabel}
                          </Text>
                          <Text
                            style={{
                              color: selected ? '#fff' : '#007AFF',
                              fontSize: 12,
                            }}>
                            {slot.day}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                </View>
              </View>
            ))}
          </ScrollView>

          {/* Apply Button */}
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={{color: 'white', fontWeight: 'bold'}}>
              Apply Filters
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default AvailabilityFilterModal;
const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    maxHeight: '85%',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  dayButton: {
    marginRight: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
  },
  daySelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  dayUnselected: {
    backgroundColor: 'white',
    borderColor: '#007AFF',
  },
  slotSection: {
    marginTop: 15,
  },
  slotHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  slotLabel: {
    marginLeft: 8,
    fontWeight: 'bold',
    fontSize: 16,
    color: '#007AFF',
  },
  slotWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  slotCard: {
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    margin: 5,
  },
  slotSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  slotUnselected: {
    backgroundColor: 'white',
    borderColor: '#007AFF',
  },
  closeButton: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 16,
  },
});
