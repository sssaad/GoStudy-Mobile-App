import {useEffect, useState} from 'react';
import Payment from '../../components/payment/Payment';
import {
  BlockMonhtlyPaymentService,
  urlService,
} from '../../services/bookingTeacherServices';
import {showToast} from '../../utils/CommonFunctions';
import {AppMessages} from '../../constants/AppMessages';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import moment from 'moment';
import React from 'react';
import {timeoutDelay} from '../../constants/Config';
import {useUserContext} from '../../context/Context';

const BlockPaymentScreen = ({
  navigation,
  route,
}: MainStackScreenProps<'BlockPayment'>) => {
  const {userInfo} = useUserContext();
  const {price} = route?.params;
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
        userid: userInfo?.id,
        price_id: price,
        success_url: `https://gostudy.ae/pricing?openSubscription=true&success=true&price_id=${price}`,
        cancel_url: `https://gostudy.ae/pricing?openSubscription=true&cancel=true&price_id=${price}`,
      };
      console.log('Data ::::', data);
      const response = await BlockMonhtlyPaymentService(data);
      console.log('response of block booking  payment url :::', response);
      if (response.statusCode === 200) {
        setPaymentUrl(response.data.url ? response.data.url : '');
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

    if (url.includes('success') || url.includes('cancel')) {
      setShowWebView(false);
      setTimeout(() => {
        setIsShowPoUp(true);
      }, timeoutDelay);

      if (url.includes('success')) {
        // Fallback if parsing fails
        setInfoText(`You've booked a slot.`);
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
export default BlockPaymentScreen;
