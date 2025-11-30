import {MainStackScreenProps} from '../../../@types/NavigationTypes';
import BlockBookingPayment from '../../../components/bookTeacher/BlockBookingPayment';
import React from 'react';

const BlockBookingPaymentScreen = ({
  navigation,
  route,
}: MainStackScreenProps<'BlockBookingPayment'>) => {
  const {noofclasses, price} = route.params || {};
  const onPressBack = () => {
    navigation.goBack();
  };
  return (
    <BlockBookingPayment
      noofclasses={noofclasses}
      price={price}
      onPressBack={onPressBack}
    />
  );
};
export default BlockBookingPaymentScreen;
