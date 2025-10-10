import {useEffect, useState} from 'react';
import Payment from '../../components/payment/Payment';
import {urlService} from '../../services/bookingTeacherServices';
import {showToast} from '../../utils/CommonFunctions';
import {AppMessages} from '../../constants/AppMessages';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import moment from 'moment';
import React from 'react';
import {timeoutDelay} from '../../constants/Config';

const PaymentScreen = ({
  navigation,
  route,
}: MainStackScreenProps<'Payment'>) => {
  const {item, selectedSlotDate} = route?.params;
  const [loading, setLoading] = useState(true);
  const [paymentUrl, setPaymentUrl] = useState('');
  const [showWebView, setShowWebView] = useState(true);
  const [isShowPopUp, setIsShowPoUp] = useState(false);
  const [infoText, setInfoText] = useState('');
  const [title, setTitle] = useState('');
  useEffect(() => {
    getUrl();
  }, []);
  const getUrl = async () => {
    try {
      setLoading(true);
      let data = {
        // amount: Number(item.fees) >= 58 ? item.fees?.toString() : '58',
        amount: `${item.fees}00`,
        product_name: item.subjectname,
        success_url: 'http://successpage',
        cancel_url: 'http://cancelpage',
      };
      console.log('Data ::::', data);
      const response = await urlService(data);
      console.log('response of payment url :::', response);
      if (response.statusCode === 200) {
        setPaymentUrl(response.data.url);
      } else {
        showToast(AppMessages.wentWrong);
      }
    } catch (error) {
      showToast(AppMessages.wentWrong);
      console.log('error arises on getting url', error);
    } finally {
      setLoading(false);
    }
  };

  const handleNavigationChange = (navState: any) => {
    const url = navState.url;

    if (url.includes('successpage') || url.includes('cancelpage')) {
      setShowWebView(false);
      setTimeout(() => {
        setIsShowPoUp(true);
      }, timeoutDelay);

      if (url.includes('successpage')) {
        // Fallback if parsing fails
        setInfoText(
          `You've booked a slot with ${item.firstname} ${
            item.lastname
          } of ${selectedSlotDate.slice(-13)} on ${selectedSlotDate.slice(
            10,
            19,
          )}.`,
        );
        setTitle('Successfully Booked!');
      } else {
        setInfoText(AppMessages.wentWrong);
        setTitle('Alert');
      }
    }
  };

  const onpressHide = () => {
    setIsShowPoUp(false);
    setTimeout(() => {
      navigation.replace('bottomTabs', {screen: 'Dashboard'});
    }, timeoutDelay);
  };
  return (
    <Payment
      loading={loading}
      paymentUrl={paymentUrl}
      infoText={infoText}
      title={title}
      showWebView={showWebView}
      isShowPopUp={isShowPopUp}
      onpressHide={onpressHide}
      handleNavigationChange={handleNavigationChange}
    />
  );
};
export default PaymentScreen;
