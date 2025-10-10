import {Platform} from 'react-native';

export const baseUrl =
  'https://api.learnyourlanguage.org/RestController_Thirdparty.php?view=';

export const webClientId: string =
  '152661386565-6vc8vvh9ei903kbs7qt5319ornbpdu03.apps.googleusercontent.com"';
// export const agoraAppId = 'f7dc2f644cf24a68b7e851ab1c570015';

export const agoraAppId = '657a11665536414aa071877acb459a0e';
// export const agoraAppId = '9875a76218284c9d8f2fe2bf20da901e';

export const requestTimeout = 60 * 1000;
export const timeoutDelay = Platform.OS === 'ios' ? 250 : 0;

export const CardColors = {
  upCommingCardThemes: [
    {
      key: 'darkBlueIcon',
      iconColor: '#4D56A2',
      bgColor: '#D5D8F2',
      icon: require('../assets/images/home/upcomming/darkBlueIcon.webp'),
    },
    {
      key: 'orangeIcon',
      iconColor: '#EB7340',
      bgColor: '#FFE6E1',
      icon: require('../assets/images/home/upcomming/orangeIcon.webp'),
    },
    {
      key: 'pinkIcon',
      iconColor: '#F37AB4',
      bgColor: '#FFE1F5',
      icon: require('../assets/images/home/upcomming/pinkIcon.webp'),
    },
    {
      key: 'greenIcon',
      iconColor: '#00B1A8',
      bgColor: '#CDF2EC',
      icon: require('../assets/images/home/upcomming/greenIcon.webp'),
    },
    {
      key: 'yellowIcon',
      iconColor: '#FAB41E',
      bgColor: '#FFF1D1',
      icon: require('../assets/images/home/upcomming/yellowIcon.webp'),
    },
  ],
};
