import {useState} from 'react';
import {MainStackScreenProps} from '../../../@types/NavigationTypes';
import BookPayment from '../../../components/bookTeacher/BookPayment';
import React from 'react';

const BookPaymentScreen = ({
  navigation,
  route,
}: MainStackScreenProps<'BookPayment'>) => {
  const {item, selectedSlotDate, priceAccordingToGrade} = route.params || {};
  const [selectedSlotDates, setselectedslotDate] = useState(selectedSlotDate);
  const [isselected, setISselected] = useState(false);

  const onpressBookNow = () => {
    navigation.navigate('Payment', {
      priceAccordingToGrade: priceAccordingToGrade,
      item: item,
      selectedSlotDate: selectedSlotDate,
    });
  };
  const onPressBack = () => {
    navigation.goBack();
  };
  const onPressStripe = () => {
    setISselected(true);
  };

  const onpressBlockBooking = () => {
    navigation.navigate('BlockBooking', {isFromHome: false});
  };
  return (
    <BookPayment
      item={item}
      priceAccordingToGrade={priceAccordingToGrade}
      isselected={isselected}
      selectedSlotDates={selectedSlotDates}
      onpressBookNow={onpressBookNow}
      onPressBack={onPressBack}
      onPressStripe={onPressStripe}
      onpressBlockBooking={onpressBlockBooking}
    />
  );
};
export default BookPaymentScreen;
