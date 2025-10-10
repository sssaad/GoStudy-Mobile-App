import {useEffect, useState} from 'react';
import PaymentsRecord from '../../components/sideMenu/PaymentsRecord';
import {useUserContext} from '../../context/Context';
import {paymentRecordService} from './SideMenuServices';
import {IPaymentRecord} from '../../@types/ApiInterfaces/ISideMenu';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import React from 'react';

const PaymentRecordScreen = ({
  navigation,
}: MainStackScreenProps<'PaymentRecords'>) => {
  const {userInfo} = useUserContext();
  const [loading, setLoading] = useState(true);
  const [list, setList] = useState<IPaymentRecord[]>([]);

  useEffect(() => {
    getPaymentRecords();
  }, []);

  const getPaymentRecords = async () => {
    try {
      let data = {
        tablename: 'paymentdetails',
        conditions: [
          {userid: userInfo?.roleid === 4 ? global.childId : userInfo?.id},
        ],
      };

      const response = await paymentRecordService(data);
      console.log('Response of messages ::::', response);
      console.log('API Response for Payment Records:', response);
      if (response.statusCode === 200) {
        setList(response.data);
      }
    } catch (error) {
      console.log('Error arises on getting chat ');
    } finally {
      setLoading(false);
    }
  };
  const onPressBack = () => {
    navigation.goBack();
  };

  return (
    <PaymentsRecord loading={loading} list={list} onPressBack={onPressBack} />
  );
};
export default PaymentRecordScreen;
