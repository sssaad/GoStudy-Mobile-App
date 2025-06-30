import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import {ISimpleHeaderProps} from '../../@types/CommonTypes';
import CustomText from './reuseable/CustomText';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import {AppColors} from '../../constants/AppColors';

const SimpleHeader = (props: ISimpleHeaderProps) => {
  return (
    <View style={styles.headerConatiner}>
      <TouchableOpacity style={styles.backbutton} onPress={props.onPressBack}>
        <FontAwesome6
          name="arrow-left-long"
          size={normalizeFont(20)}
          color={AppColors.lightBlueText}
        />
      </TouchableOpacity>
      <CustomText
        fontSize={20}
        text={props.title}
        fontType={'medium'}
        style={{marginLeft: normalizeWidth(16)}}
        color={AppColors.lightBlueText}
      />
    </View>
  );
};
export default SimpleHeader;
const styles = StyleSheet.create({
  headerConatiner: {
    backgroundColor: AppColors.parentbg,
    width: '100%',
    flexDirection: 'row',
    paddingVertical: normalizeHeight(10),
    paddingHorizontal: normalizeWidth(20),
    justifyContent: 'center',
    alignItems: 'center',
  },
  backbutton: {
    position: 'absolute',
    left: normalizeWidth(20),
  },
});
