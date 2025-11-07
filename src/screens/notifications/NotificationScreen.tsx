import {useEffect, useState} from 'react';
import Notification from '../../components/notifications/Notification';
import {useUserContext} from '../../context/Context';
import {messagesServices} from '../../services/DashBoardServices';
import {IMessage} from '../../@types/ApiInterfaces/IDashBoard';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import React from 'react';

const NotificationScreen = ({
  navigation,
}: MainStackScreenProps<'Notification'>) => {
  const {userInfo} = useUserContext();
  const [chatMessages, setChatMessages] = useState<IMessage[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    getMessages();
  }, []);
  const getMessages = async () => {
    try {
      setLoading(true);
      let data = {};
      if (userInfo?.roleid === 2) {
        data = {
          tablename: 'chatmessage',
          conditions: [{teacherid: userInfo?.id}],
        };
      } else {
        data = {
          tablename: 'chatmessage',
          conditions: [{studentid: userInfo?.id}],
        };
      }

      const response = await messagesServices(data);
      console.log('Response of messages ::::', response);
      if (response.statusCode === 200) {
        setChatMessages(response.data);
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
  const onSelectUser = (item: IMessage) => {
    navigation.navigate('Chat', {
      user: item,
    });
  };

  return (
    <Notification
      userInfo={userInfo}
      chatMessages={chatMessages}
      loading={loading}
      onPressBack={onPressBack}
      onSelectUser={onSelectUser}
    />
  );
};
export default NotificationScreen;
