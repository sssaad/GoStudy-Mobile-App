/**
 * @format
 */

import {AppRegistry, Text, TextInput} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import WeeklyCalendar from './src/screens/TestingScreen';

Text.defaultProps = Text.defaultProps || {};
Text.defaultProps.allowFontScaling = false;
TextInput.defaultProps = TextInput.defaultProps || {};
TextInput.defaultProps.allowFontScaling = false;
// console.log = function () {};/
console.error = function () {};
console.warn = function () {};
console.info = function () {};

AppRegistry.registerComponent(appName, () => App);
