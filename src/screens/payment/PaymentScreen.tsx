import {useEffect, useRef, useState} from 'react';
import Payment from '../../components/payment/Payment';
import {urlService} from '../../services/bookingTeacherServices';
import {showToast} from '../../utils/CommonFunctions';
import {AppMessages} from '../../constants/AppMessages';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import React from 'react';
import {timeoutDelay} from '../../constants/Config';
import {useUserContext} from '../../context/Context';


const PaymentScreen = ({
  navigation,
  route,
}: MainStackScreenProps<'Payment'>) => {
  const {item, selectedSlotDate, blockSidePayment, priceAccordingToGrade} =
    route?.params;

  const {refresh, updateRefresh} = useUserContext();

  const [loading, setLoading] = useState(true);
  const [paymentUrl, setPaymentUrl] = useState('');
  const [showWebView, setShowWebView] = useState(true);
  const [isShowPopUp, setIsShowPoUp] = useState(false);
  const [infoText, setInfoText] = useState('');
  const [title, setTitle] = useState('');

  // prevents multiple triggers
  const isHandled = useRef(false);

  useEffect(() => {
    getUrl();
  }, []);

  const getUrl = async () => {
    try {
      setLoading(true);

      const data = blockSidePayment
        ? {
            amount: blockSidePayment.productPrice,
            product_name: blockSidePayment.productName,
            success_url: blockSidePayment.successUrl,
            cancel_url: blockSidePayment.cancelUrl,
          }
        : {
            amount: `${
              priceAccordingToGrade
                ? priceAccordingToGrade.price_per_hour
                : item?.fees
            }00`,
            product_name: item?.subjectname,
            success_url: 'http://successpage',
            cancel_url: 'http://cancelpage',
          };

      const response = await urlService(data);

      if (response.statusCode === 200) {
        setPaymentUrl(response.data.url);
      } else {
        showToast(AppMessages.wentWrong);
      }
    } catch (error) {
      showToast(AppMessages.wentWrong);
    } finally {
      setLoading(false);
    }
  };

  const handleNavigationChange = (navState: any) => {
    const url = navState.url;
    if (!url || isHandled.current) return;

    // ---------- BLOCK SIDE PAYMENT ----------
    if (blockSidePayment) {
      if (url.includes('?success')) {
        isHandled.current = true;
        setShowWebView(false);
        setTitle('Successfully Booked!');
        setInfoText(`You've booked a slot.`);
        setIsShowPoUp(true);
      }

      if (url.includes('?cancel')) {
        isHandled.current = true;
        setShowWebView(false);
        setTitle('Alert');
        setInfoText(AppMessages.wentWrong);
        setIsShowPoUp(true);
      }
      return;
    }

    // ---------- NORMAL PAYMENT ----------
    if (url.includes('successpage')) {
      isHandled.current = true;
      setShowWebView(false);
      setTitle('Successfully Booked!');
      setInfoText(
        `You've booked a slot with ${item?.firstname} ${item?.lastname}
        of ${selectedSlotDate?.slice(-13)} on ${selectedSlotDate?.slice(
          10,
          19,
        )}.`,
      );
      setIsShowPoUp(true);
    }

    if (url.includes('cancelpage')) {
      isHandled.current = true;
      setShowWebView(false);
      setTitle('Alert');
      setInfoText(AppMessages.wentWrong);
      setIsShowPoUp(true);
    }
  };

  const onpressHide = () => {
    setIsShowPoUp(false);
    updateRefresh(!refresh);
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
