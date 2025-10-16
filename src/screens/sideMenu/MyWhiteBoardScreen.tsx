import {useEffect, useState} from 'react';
import Payment from '../../components/payment/Payment';
import {
  myWhiteBoardService,
  urlService,
} from '../../services/bookingTeacherServices';
import {showToast} from '../../utils/CommonFunctions';
import {AppMessages} from '../../constants/AppMessages';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import React from 'react';
import {timeoutDelay} from '../../constants/Config';
import MyWhiteBoard from '../../components/sideMenu/MyWhiteBoard';
import {useUserContext} from '../../context/Context';

const MyWhiteBoardScreen = ({
  navigation,
}: MainStackScreenProps<'WhiteBoard'>) => {
  const {userInfo} = useUserContext();
  const [loading, setLoading] = useState(true);
  const [url, setUrl] = useState('');
  const [showWebView, setShowWebView] = useState(true);

  useEffect(() => {
    getUrl();
  }, []);
  const getUrl = async () => {
    try {
      setLoading(true);
      let data = {
        tablename: 'mywhiteboard',
        conditions: [{userid: userInfo?.id}],
      };
      console.log('Data ::::', data);
      const response = await myWhiteBoardService(data);
      console.log('response of payment url :::', response);
      if (response.statusCode === 200) {
        const parsedResponse = JSON.parse(response.data[0].response);

        // Extract the correct URL
        // const whiteboardUrl = parsedResponse.commonLinks.commonHostLink;
        // console.log('Show white board url :::', whiteboardUrl);

        setUrl(response.data[0].hostLink);
        setShowWebView(true);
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

  const onPressBack = () => {
    navigation.goBack();
  };

  return (
    <MyWhiteBoard
      loading={loading}
      url={url}
      showWebView={showWebView}
      onPressBack={onPressBack}
    />
  );
};
export default MyWhiteBoardScreen;
