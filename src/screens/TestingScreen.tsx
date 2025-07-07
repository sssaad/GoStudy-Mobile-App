import React, {useState} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import moment from 'moment';

interface IBookTeacherAvailability {
  id: string;
  day: string;
  timefrom: string;
  timeto: string;
  isGroup: string;
}

const allSlots: IBookTeacherAvailability[] = [
  {id: '1', day: 'Monday', timefrom: '15:00', timeto: '16:00', isGroup: '0'},
  {id: '2', day: 'Monday', timefrom: '17:00', timeto: '18:00', isGroup: '0'},
  {id: '3', day: 'Tuesday', timefrom: '09:00', timeto: '10:00', isGroup: '1'},
  {id: '4', day: 'Wednesday', timefrom: '11:00', timeto: '12:00', isGroup: '0'},
  {id: '5', day: 'Wednesday', timefrom: '13:00', timeto: '14:00', isGroup: '1'},
  {id: '6', day: 'Friday', timefrom: '14:00', timeto: '15:00', isGroup: '0'},
  {id: '7', day: 'Sunday', timefrom: '08:00', timeto: '09:00', isGroup: '0'},
];

const WeeklySlotsHorizontal = () => {
  const initialStart = moment().subtract(1, 'day').startOf('day');
  const [visibleDays, setVisibleDays] = useState<moment.Moment[]>(
    Array.from({length: 7}, (_, i) => initialStart.clone().add(i, 'day')),
  );

  const handleNext = () => {
    const nextStart = visibleDays[visibleDays.length - 1].clone().add(1, 'day');
    const newDays = [...visibleDays.slice(1), nextStart];
    setVisibleDays(newDays);
  };

  const handleBack = () => {
    const min = moment().subtract(1, 'day').startOf('day');
    const previous = visibleDays[0].clone().subtract(1, 'day');
    if (previous.isBefore(min)) return;
    const newDays = [previous, ...visibleDays.slice(0, -1)];
    setVisibleDays(newDays);
  };

  const getSlotsForDay = (dayName: string) => {
    return allSlots.filter(slot => slot.day === dayName);
  };

  return (
    <View style={styles.container}>
      {/* Top Navigation */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack}>
          <Text style={styles.arrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.rangeText}>
          {visibleDays[0].format('MMM D')} -{' '}
          {visibleDays[6].format('MMM D, YYYY')}
        </Text>
        <TouchableOpacity onPress={handleNext}>
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>
      </View>

      {/* Horizontal Days with Slots */}
      <FlatList
        horizontal
        data={visibleDays}
        keyExtractor={item => item.format('YYYY-MM-DD')}
        renderItem={({item}) => {
          console.log('Item:::', item);
          const dayName = item.format('dddd');
          const dateNum = item.format('D');
          const slots = getSlotsForDay(dayName);

          return (
            <View style={styles.dayColumn}>
              <Text style={styles.dayText}>{dayName}</Text>
              <Text style={styles.dateText}>{dateNum}</Text>

              {slots.length === 0 ? (
                <Text style={styles.noSlot}>No Slots</Text>
              ) : (
                slots.map(slot => (
                  <TouchableOpacity
                    key={slot.id}
                    style={styles.slotBox}
                    onPress={() =>
                      console.log({
                        day: dayName,
                        date: item.format('YYYY-MM-DD'),
                        from: slot.timefrom,
                        to: slot.timeto,
                      })
                    }>
                    <Text style={styles.slotText}>
                      {slot.timefrom} - {slot.timeto}
                    </Text>
                  </TouchableOpacity>
                ))
              )}
            </View>
          );
        }}
      />
    </View>
  );
};

export default WeeklySlotsHorizontal;

const styles = StyleSheet.create({
  container: {
    paddingTop: 40,
    paddingHorizontal: 10,
    backgroundColor: '#f8f9fa',
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  arrow: {
    fontSize: 24,
    fontWeight: 'bold',
    paddingHorizontal: 10,
  },
  rangeText: {
    fontSize: 16,
    fontWeight: '600',
  },
  dayColumn: {
    width: 120,
    backgroundColor: '#ffffff',
    marginRight: 10,
    borderRadius: 8,
    padding: 10,
    elevation: 2,
  },
  dayText: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
    color: '#333',
    textAlign: 'center',
  },
  dateText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007bff',
    textAlign: 'center',
    marginBottom: 8,
  },
  slotBox: {
    backgroundColor: '#e7f3ff',
    padding: 8,
    borderRadius: 6,
    marginBottom: 6,
  },
  slotText: {
    fontSize: 14,
    textAlign: 'center',
  },
  noSlot: {
    fontSize: 12,
    fontStyle: 'italic',
    color: '#aaa',
    textAlign: 'center',
    marginTop: 10,
  },
});
