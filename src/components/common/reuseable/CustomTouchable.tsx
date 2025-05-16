import React from 'react';
import {
  TouchableOpacity,
  TouchableOpacityProps,
  StyleSheet,
  Text,
} from 'react-native';
import CustomText from './CustomText';
import {normalizeHeight, normalizeWidth} from '../../../utils/CommonFunctions';
import {
  activeOpacity,
  borderWidth,
  buttonBorderRadius,
} from '../../../constants/AppConstants';

interface IProps extends TouchableOpacityProps {
  text: string;
  width?: number;
  fontSize: number;
  paddingHorizontal?: number;
  paddingVertical?: number;
  textColor: string;
  numberOfLines?: number;
  fontType: 'light' | 'bold' | 'medium' | 'regular' | 'semiBold';
}

const CustomTouchableOpacity: React.FC<IProps> = ({
  fontSize,
  fontType,
  numberOfLines,
  paddingHorizontal,
  paddingVertical,
  text,
  width,
  textColor,
  onPress,
  style,
  ...restProps
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={activeOpacity}
      style={[
        styles.container,
        {width},
        style,
        {
          paddingHorizontal: paddingHorizontal
            ? normalizeWidth(paddingHorizontal)
            : normalizeWidth(10),
          paddingVertical: paddingVertical
            ? normalizeHeight(paddingVertical)
            : normalizeHeight(3),
        },
      ]}
      {...restProps}>
      <CustomText
        text={text}
        fontType={fontType}
        numberOfLines={numberOfLines ? numberOfLines : 2}
        color={textColor}
        fontSize={fontSize}
        style={{
          textAlign: 'center',
        }}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: borderWidth,
    borderRadius: buttonBorderRadius,
  },
});

export default CustomTouchableOpacity;
