import {useEffect, useState} from 'react';
import Payment from '../../components/payment/Payment';
import {urlService} from '../../services/bookingTeacherServices';
import {showToast} from '../../utils/CommonFunctions';
import {AppMessages} from '../../constants/AppMessages';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import moment from 'moment';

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
      setIsShowPoUp(true);

      if (url.includes('successpage')) {
        // selectedSlotDate example: "Saturday, 2025-09-06 at 10:00 - 11:00"
        const regex = /(\d{4}-\d{2}-\d{2}) at (\d{2}:\d{2}) - (\d{2}:\d{2})/;
        const match = selectedSlotDate.match(regex);

        if (match) {
          const [, datePart, startTime, endTime] = match;

          const startDateTime = moment(
            `${datePart} ${startTime}`,
            'YYYY-MM-DD HH:mm',
          );
          const endDateTime = moment(
            `${datePart} ${endTime}`,
            'YYYY-MM-DD HH:mm',
          );

          const message = `You've booked a slot with ${item.firstname} ${
            item.lastname
          } of ${startDateTime.format('HH:mm')} - ${endDateTime.format(
            'HH:mm',
          )} on ${startDateTime.format('YYYY-MM-DD')}.`;

          setInfoText(message);
          setTitle('Successfully Booked!');
        } else {
          // Fallback if parsing fails
          setInfoText(
            `You've booked a slot with ${item.firstname} ${item.lastname}.`,
          );
          setTitle('Successfully Booked!');
        }
      } else {
        setInfoText(AppMessages.wentWrong);
        setTitle('Alert');
      }
    }
  };

  const onpressHide = () => {
    setIsShowPoUp(false);
    navigation.replace('bottomTabs', {screen: 'Dashboard'});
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
