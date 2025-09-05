import {useState} from 'react';
import {MainStackScreenProps} from '../../../@types/NavigationTypes';
import BookPayment from '../../../components/bookTeacher/BookPayment';

const BookPaymentScreen = ({
  navigation,
  route,
}: MainStackScreenProps<'BookPayment'>) => {
  const {item, selectedSlotDate} = route.params;
  const [selectedSlotDates, setselectedslotDate] = useState(selectedSlotDate);
  const [isselected, setISselected] = useState(false);

  const onpressBookNow = () => {
    navigation.navigate('Payment', {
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
  return (
    <BookPayment
      item={item}
      isselected={isselected}
      selectedSlotDates={selectedSlotDates}
      onpressBookNow={onpressBookNow}
      onPressBack={onPressBack}
      onPressStripe={onPressStripe}
    />
  );
};
export default BookPaymentScreen;
