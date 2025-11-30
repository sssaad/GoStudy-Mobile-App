import {Text, View} from 'react-native';
import Loader from './reuseable/Loader';
import WebView from 'react-native-webview';
import {useState} from 'react';
import {AlertPopUp} from './popups/Alert';
import React from 'react';

import {SafeAreaView} from 'react-native-safe-area-context';
import {AppColors} from '../../constants/AppColors';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
interface IProps {
  url: string;
}
const CustomWebView = ({
  route,
  navigation,
}: MainStackScreenProps<'WebView'>) => {
  return (
    <SafeAreaView
      // edges={["top"]}
      style={{
        flex: 1,
        backgroundColor: AppColors.white,
      }}>
      <View
        style={{
          flex: 1,
        }}>
        {route?.params?.uri && (
          <WebView
            source={{uri: route?.params?.uri}}
            // javaScriptEnabled
            // domStorageEnabled
            onNavigationStateChange={() => {}}
            style={{flex: 1}}
            onError={error => {
              console.log('Eror arises on completion ::::', error);
            }}
          />
        )}
      </View>
    </SafeAreaView>
  );
};
export default CustomWebView;
