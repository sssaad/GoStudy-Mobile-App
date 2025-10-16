import {View} from 'react-native';
import Loader from '../common/reuseable/Loader';
import WebView from 'react-native-webview';
import React from 'react';
import SimpleHeader from '../common/SimpleHeader';

interface IProps {
  loading: boolean;
  showWebView: boolean;
  url: string;
  onPressBack: () => void;
}
const MyWhiteBoard = (props: IProps) => {
  return (
    <View
      style={{
        flex: 1,
      }}>
      <Loader loading={props.loading} isnotTransparent />
      <SimpleHeader onPressBack={props.onPressBack} title="My WhiteBoard" />

      {props.url && props.showWebView ? (
        <WebView
          source={{
            uri: `https://live.merithub.com/info/room/d1aom8b92kq5r8c19pjg/${props.url}`,
          }}
          // javaScriptEnabled
          // domStorageEnabled
          onNavigationStateChange={() => {}}
          style={{flex: 1}}
          onError={error => {
            console.log('Eror arises on completion ::::', error);
          }}
        />
      ) : null}
    </View>
  );
};
export default MyWhiteBoard;
