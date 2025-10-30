import React, {useEffect, useState} from 'react';
import {
  Modal,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import {AppColors} from '../../../constants/AppColors';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../../utils/CommonFunctions';
import CustomText from '../reuseable/CustomText';
import {activeOpacity} from '../../../constants/AppConstants';

interface IProps {
  isVisible: boolean;
  image: string;
  title: string;
  description: string;
  onhidePopUp: () => void;
}

export function TalkPopup(props: IProps) {
  return (
    <Modal
      visible={props.isVisible}
      transparent
      animationType="fade"
      onRequestClose={props.onhidePopUp}>
      <TouchableOpacity
        style={styles.overlay}
        onPress={props.onhidePopUp}
        activeOpacity={1}>
        <TouchableOpacity style={styles.modalContent} activeOpacity={1}>
          <View style={{width: '100%', alignItems: 'center'}}>
            <Image
              source={{uri: props.image}}
              resizeMode="cover"
              style={{
                width: normalizeWidth(100),
                height: normalizeWidth(100),
                borderRadius: 100,
              }}
            />
            <CustomText
              fontSize={18}
              fontType="medium"
              text={props.title}
              color={AppColors.lightBlueText}
              style={{
                marginVertical: normalizeHeight(20),
              }}
            />
            <CustomText
              fontSize={14}
              fontType="regular"
              text={props.description}
              color={AppColors.black}
              style={{
                textAlign: 'center',
                marginHorizontal: normalizeWidth(25),
              }}
              lineHeight={normalizeFont(24)}
            />
            <CustomText
              fontSize={14}
              fontType="medium"
              text={'Check your notification in the Student Dashboard'}
              color={AppColors.lightBlueText}
              style={{
                marginTop: normalizeHeight(20),
              }}
            />
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    // backgroundColor: 'rgba(0,0,0,0.3)',
    backgroundColor: AppColors.white,
    justifyContent: 'center',
    paddingHorizontal: normalizeHeight(15),
  },
  modalContent: {
    backgroundColor: AppColors.white,
    borderRadius: normalizeFont(10),
    paddingVertical: normalizeHeight(30),
    borderWidth: 1,
    borderColor: AppColors.borderColor,
    minHeight: normalizeHeight(390),
    elevation: 10,
  },
});
// import React, {useState} from 'react';
// import {
//   Modal,
//   View,
//   TouchableOpacity,
//   StyleSheet,
//   TextInput,
//   FlatList,
// } from 'react-native';
// import {AppColors} from '../../../constants/AppColors';
// import {
//   normalizeFont,
//   normalizeHeight,
//   normalizeWidth,
// } from '../../../utils/CommonFunctions';
// import CustomText from '../reuseable/CustomText';
// import {activeOpacity} from '../../../constants/AppConstants';

// interface IProps {
//   isVisible: boolean;
//   onhidePopUp: () => void;
// }

// export function TalkPopup(props: IProps) {
//   const [selectedCurrency, setSelectedCurrency] = useState('AED');
//   const [dropdownVisible, setDropdownVisible] = useState(false);
//   const [hourlyRate, setHourlyRate] = useState('');

//   const currencies = ['AED', 'USD', 'GBP', 'EUR'];

//   const toggleDropdown = () => {
//     setDropdownVisible(!dropdownVisible);
//   };

//   const selectCurrency = (item: string) => {
//     setSelectedCurrency(item);
//     setDropdownVisible(false);
//   };

//   return (
//     <Modal
//       visible={props.isVisible}
//       transparent
//       animationType="fade"
//       onRequestClose={props.onhidePopUp}>
//       <TouchableOpacity
//         style={styles.overlay}
//         onPress={props.onhidePopUp}
//         activeOpacity={1}>
//         <TouchableOpacity style={styles.modalContent} activeOpacity={1}>
//           <View style={{width: '100%'}}>
//             {/* Heading */}
//             <CustomText
//               fontSize={18}
//               fontType="medium"
//               text="Let’s Talk About Money"
//               color={AppColors.lightBlueText}
//               style={{textAlign: 'center', marginBottom: normalizeHeight(10)}}
//             />

//             {/* Subtext */}
//             <CustomText
//               fontSize={14}
//               fontType="regular"
//               text="Please share your expected minimum rate per hour. This helps us match you with suitable teaching opportunities."
//               color={AppColors.black}
//               style={{
//                 textAlign: 'center',
//                 marginHorizontal: normalizeWidth(20),
//                 marginBottom: normalizeHeight(20),
//               }}
//               lineHeight={normalizeFont(22)}
//             />

//             {/* Select Currency */}
//             <CustomText
//               fontSize={14}
//               fontType="medium"
//               text="Select Currency"
//               color={AppColors.black}
//               style={{marginLeft: normalizeWidth(20), marginBottom: normalizeHeight(5)}}
//             />

//             {/* Custom Dropdown */}
//             <TouchableOpacity
//               activeOpacity={activeOpacity}
//               onPress={toggleDropdown}
//               style={styles.dropdownButton}>
//               <CustomText
//                 fontSize={14}
//                 fontType="regular"
//                 text={selectedCurrency}
//                 color={AppColors.black}
//               />
//             </TouchableOpacity>

//             {dropdownVisible && (
//               <View style={styles.dropdownList}>
//                 <FlatList
//                   data={currencies}
//                   keyExtractor={(item) => item}
//                   renderItem={({item}) => (
//                     <TouchableOpacity
//                       activeOpacity={activeOpacity}
//                       style={styles.dropdownItem}
//                       onPress={() => selectCurrency(item)}>
//                       <CustomText
//                         fontSize={14}
//                         fontType="regular"
//                         text={item}
//                         color={AppColors.black}
//                       />
//                     </TouchableOpacity>
//                   )}
//                 />
//               </View>
//             )}

//             {/* Hourly Rate Input */}
//             <CustomText
//               fontSize={14}
//               fontType="medium"
//               text="What is Your Expected Minimum Session Per Hour Rate?"
//               color={AppColors.black}
//               style={{
//                 marginLeft: normalizeWidth(20),
//                 marginTop: normalizeHeight(20),
//                 marginBottom: normalizeHeight(5),
//               }}
//             />
//             <TextInput
//               style={styles.input}
//               placeholder="Minimum hourly rate"
//               placeholderTextColor="#888"
//               keyboardType="numeric"
//               value={hourlyRate}
//               onChangeText={(text) => setHourlyRate(text.replace(/[^0-9.]/g, ''))}
//             />
//           </View>
//         </TouchableOpacity>
//       </TouchableOpacity>
//     </Modal>
//   );
// }

// const styles = StyleSheet.create({
//   overlay: {
//     flex: 1,
//     backgroundColor: AppColors.white,
//     justifyContent: 'center',
//     paddingHorizontal: normalizeHeight(15),
//   },
//   modalContent: {
//     backgroundColor: AppColors.white,
//     borderRadius: normalizeFont(10),
//     paddingVertical: normalizeHeight(30),
//     borderWidth: 1,
//     borderColor: AppColors.borderColor,
//     minHeight: normalizeHeight(390), // same popup size retained
//     elevation: 10,
//   },
//   dropdownButton: {
//     marginHorizontal: normalizeWidth(20),
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 10,
//     paddingVertical: normalizeHeight(10),
//     paddingHorizontal: normalizeWidth(12),
//   },
//   dropdownList: {
//     marginHorizontal: normalizeWidth(20),
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 10,
//     backgroundColor: '#fff',
//     marginTop: 4,
//     elevation: 3,
//     maxHeight: normalizeHeight(100),
//   },
//   dropdownItem: {
//     paddingVertical: normalizeHeight(8),
//     paddingHorizontal: normalizeWidth(12),
//   },
//   input: {
//     marginHorizontal: normalizeWidth(20),
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 10,
//     paddingVertical: normalizeHeight(10),
//     paddingHorizontal: normalizeWidth(12),
//     fontSize: 14,
//     color: '#000',
//   },
// });

// export default TalkPopup;

