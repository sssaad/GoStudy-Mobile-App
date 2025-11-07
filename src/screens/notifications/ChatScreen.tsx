import Chat from '../../components/notifications/Chat';
import {useEffect, useState} from 'react';
import database from '@react-native-firebase/database';
import {IChatMessage} from '../../@types/CommonTypes';
import {useUserContext} from '../../context/Context';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import React from 'react';

let chatId = '';
const ChatScreen = ({route, navigation}: MainStackScreenProps<'Chat'>) => {
  const {messages, userInfo} = useUserContext();
  const {user} = route?.params;
  const [chatMessages, setChatMessages] = useState<IChatMessage[]>([]);
  const [message, setMessage] = useState('');
  useEffect(() => {
    chatId = user.teacherid + '_' + user.studentid;
  }, []);

  useEffect(() => {
    const chatRef = database().ref(`/chats/${chatId}`);

    const listener = chatRef.on('child_added', snapshot => {
      const message = snapshot.val();
      handleNewMessage(message);
      // console.log('Message comed::::::', message);
    });

    return () => {
      chatRef.off('child_added', listener);
    };
  }, []);

  const handleNewMessage = (message: IChatMessage) => {
    try {
      setChatMessages(prevMessages => [message, ...prevMessages]);
    } catch (error) {
      console.log('Error arises on handling new message ');
    }
  };

  const onpressSentMessage = async () => {
    try {
      if (message.trim().length === 0) {
        return;
      }

      // const time = new Date().toLocaleTimeString([], {
      //   hour: '2-digit',
      //   minute: '2-digit',
      // });
      const messagePayload: IChatMessage = {
        sender: userInfo?.roleid === 2 ? 'Teacher' : 'Student',
        text: message,
        timestamp: new Date().toISOString(),
        image: userInfo?.imagepath!,
        name: userInfo?.fullname!,
        userId: userInfo?.id!,
      };
      database().ref(`/chats/${chatId}`).push(messagePayload);
      // let update = [...chatMessages];
      // update.push(messagePayload);
      // setChatMessages(update);
      setMessage('');

      console.log('Message sent!');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };
  const onChangeMessage = (text: string) => {
    if (text.trim().length === 0) {
      setMessage('');
      return;
    }
    setMessage(text);
  };

  const onPressBack = () => {
    navigation.goBack();
  };

  return (
    <Chat
      chatMessages={chatMessages}
      message={message}
      user={user}
      // userInfo={userInfo}
      onChangeMessage={onChangeMessage}
      onpressSentMessage={onpressSentMessage}
      onPressBack={onPressBack}
    />
  );
};
export default ChatScreen;
