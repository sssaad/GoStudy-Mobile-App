import {Text, View} from 'react-native';
import Loader from '../common/reuseable/Loader';
import WebView from 'react-native-webview';
import {useState} from 'react';
import {AlertPopUp} from '../common/popups/Alert';
import React from 'react';

interface IProps {
  loading: boolean;
  showWebView: boolean;
  isShowPopUp: boolean;
  paymentUrl: string;
  title: string;
  infoText: string;
  handleNavigationChange: (nav: any) => void;
  onpressHide: () => void;
}
const Payment = (props: IProps) => {
  return (
    <View
      style={{
        flex: 1,
      }}>
      <Loader loading={props.loading} isnotTransparent />
      <AlertPopUp
        isVisible={props.isShowPopUp}
        onhidePopUp={props.onpressHide}
        title={props.title}
        description={props.infoText}
      />
      {props.paymentUrl && props.showWebView ? (
        <WebView
          source={{uri: props.paymentUrl}}
          // javaScriptEnabled
          // domStorageEnabled
          onNavigationStateChange={props.handleNavigationChange}
          style={{flex: 1}}
          onError={error => {
            console.log('Eror arises on completion ::::', error);
          }}
        />
      ) : null}
    </View>
  );
};
export default Payment;
