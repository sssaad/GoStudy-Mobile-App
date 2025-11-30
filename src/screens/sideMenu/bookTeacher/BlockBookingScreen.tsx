import {MainStackScreenProps} from '../../../@types/NavigationTypes';
import BlockBooking from '../../../components/bookTeacher/BlockBooking';
import React, {useEffect, useState} from 'react';
import {
  FutureCountsService,
  getMonhtlySubscriptionService,
  GetPricing,
} from '../../../services/bookingTeacherServices';
import {IGrade} from '../../../@types/ApiInterfaces/IProfileInterfaces';
import {useUserContext} from '../../../context/Context';
import {
  IFutureBookingItem,
  MonthlySubscription,
} from '../../../@types/ApiInterfaces/IBookTeachers';

const blockBookingScreen = ({
  navigation,
  route,
}: MainStackScreenProps<'BlockBooking'>) => {
  const {userInfo} = useUserContext();
  const [isShowBlockBooking, setIsShowBlockBooking] = useState(false);
  const [dropDownBlockBookingid, setDropDownBlockBookingid] = useState('-1');
  const [pricinglist, setPricinglist] = useState<IGrade[]>([]);
  const [fuftureCounts, setFutureCounts] = useState<IFutureBookingItem[]>([]);
  const [monhltySubsription, setMonhtlySubscription] = useState<
    MonthlySubscription[]
  >([]);
  const [isShowMonthlyPopUp, setIsShowMonthlyPopUp] = useState(false);
  const [selectedMonthlySubscriptionid, setSelectedMonthlySubscriptionid] =
    useState('0');
  const [isShowMothlySelectionPopup, setIsShowMothlySelectionPopup] =
    useState(false);

  useEffect(() => {
    if (route.params?.isFromHome) {
      setIsShowMonthlyPopUp(true);
    }
  }, []);
  useEffect(() => {
    getGrades();
    getFutureCounts();
    getMonhtlySubscription();
  }, []);
  const getGrades = async () => {
    try {
      const response = await GetPricing({});
      console.log('Response of pricing  ', response);
      if (response.statusCode == 200) {
        setPricinglist(response.data);
      }
    } catch (error) {
      console.log('Erorr arises on getting payment profile');
    }
  };

  const getFutureCounts = async () => {
    try {
      let data = {
        tablename: 'bookteacher',
        conditions: [{studentid: userInfo?.id, bookdate: 'CURDATE()'}],
        studentid: userInfo?.id,
      };
      const response = await FutureCountsService(data);
      console.log('Response of future counts :::: ', response);
      if (response.statusCode == 200) {
        setFutureCounts(response.data);
      }
    } catch (error) {
      console.log('Erorr arises on getting payment profile');
    }
  };

  const getMonhtlySubscription = async () => {
    try {
      let data = {userid: userInfo?.id};
      const response = await getMonhtlySubscriptionService(data);
      console.log('Response of monthly subscription :::: ', response);
      if (response.statusCode == 200) {
        setMonhtlySubscription(response.data);
      }
    } catch (error) {
      console.log('Erorr arises on getting payment profile');
    }
  };
  const onPressBack = () => {
    navigation.goBack();
  };
  const onPressBookTeacher = () => {
    navigation.pop();
    navigation.popTo('BookTeacher', {subjectname: ''});
  };
  const onPressBlockBookingButton = () => {
    setIsShowBlockBooking(true);
  };
  const onHideBlockBooking = () => {
    setDropDownBlockBookingid('-1');
    setIsShowBlockBooking(false);
  };
  const onselectDropDown = (id: string) => {
    if (id === dropDownBlockBookingid) {
      setDropDownBlockBookingid('-1');
    } else {
      setDropDownBlockBookingid(id);
    }
  };

  const onPressShowMonthlyPopup = () => {
    setIsShowMonthlyPopUp(true);
  };

  const onPressHideMonthlyPopup = () => {
    setIsShowMonthlyPopUp(false);
  };

  const onshowMonthlyDropDown = () => {};
  const onSelectMonthlySubsbription = (id: string) => {
    if (selectedMonthlySubscriptionid === id) {
      setSelectedMonthlySubscriptionid('-1');
    } else {
      setSelectedMonthlySubscriptionid(id);
    }
    setIsShowMothlySelectionPopup(false);
  };
  const onShowMonthlySelectionPopup = () => {
    setIsShowMothlySelectionPopup(true);
  };

  const onSelectPayment = () => {
    setIsShowMothlySelectionPopup(false);
    let price = '';
    if (selectedMonthlySubscriptionid === '0') {
      price = 'price_1SUW2y4F5BoDBhJGyTpx0yWP';
    } else if (selectedMonthlySubscriptionid === '1') {
      price = 'price_1SUW404F5BoDBhJGoguFeCrE';
    } else {
      price = 'price_1SUW4k4F5BoDBhJGLuqiCNvx';
    }

    navigation.navigate('BlockPayment', {
      price: price,
    });
  };

  const onSelectBlockNow = () => {
    setIsShowBlockBooking(false);
    setDropDownBlockBookingid('-1');
    if (dropDownBlockBookingid === '0') {
      navigation.navigate('Payment', {
        blockSidePayment: {
          cancelUrl: 'https://gostudy.ae/block-payment?cancel',
          successUrl: 'https://gostudy.ae/block-payment?success',
          productPrice: '213750',
          productName: 'Stripe Test',
        },
      });
    } else {
      navigation.navigate('Payment', {
        blockSidePayment: {
          cancelUrl: 'https://gostudy.ae/block-payment?cancel',
          successUrl: 'https://gostudy.ae/block-payment?success',
          productPrice: '382500',
          productName: 'Stripe Test',
        },
      });
    }
  };

  // = {
  //         amount: 213750,
  //         product_name: ,
  //         success_url: 'https://gostudy.ae/block-payment?success',
  //         cancel_url: 'https://gostudy.ae/block-payment?cancel',
  //       };
  return (
    <BlockBooking
      dropDownBlockBookingid={dropDownBlockBookingid}
      isShowBlockBooking={isShowBlockBooking}
      isShowMonthlyPopUp={isShowMonthlyPopUp}
      isShowMothlySelectionPopup={isShowMothlySelectionPopup}
      selectedMonthlySubscriptionid={selectedMonthlySubscriptionid}
      onPressBack={onPressBack}
      onPressBookTeacher={onPressBookTeacher}
      onPressBlockBookingButton={onPressBlockBookingButton}
      onHideBlockBooking={onHideBlockBooking}
      onselectDropDown={onselectDropDown}
      onSelectBlockNow={onSelectBlockNow}
      onPressShowMonthlyPopup={onPressShowMonthlyPopup}
      onPressHideMonthlyPopup={onPressHideMonthlyPopup}
      onshowMonthlyDropDown={onshowMonthlyDropDown}
      onSelectMonthlySubsbription={onSelectMonthlySubsbription}
      onShowMonthlySelectionPopup={onShowMonthlySelectionPopup}
      onSelectPayment={onSelectPayment}
    />
  );
};
export default blockBookingScreen;
