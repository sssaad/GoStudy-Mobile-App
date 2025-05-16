import React, {forwardRef} from 'react';
import {AppColors} from '../../../constants/AppColors';
import {borderRadius} from '../../../constants/AppConstants';
import {TextInput, TextInputProps, StyleSheet} from 'react-native';
import {normalizeFont, normalizeWidth} from '../../../utils/CommonFunctions';
import {AppFonts} from '../../../constants/AppFonts';

interface IProps extends TextInputProps {
  fontFamily: keyof typeof AppFonts;
  onChangeText: (val: string) => void;
}

const CustomTextInput = forwardRef<TextInput, IProps>((props, ref) => {
  const {fontFamily, onChangeText, ...restProps} = props;
  return (
    <TextInput
      ref={ref}
      {...restProps}
      allowFontScaling={false}
      onChangeText={onChangeText}
      placeholderTextColor={AppColors.placeholderColor}
      style={[
        styles.input,
        {
          textAlign: props.textAlign || 'left',
          fontFamily: AppFonts[fontFamily] ?? AppFonts['regular'],
        },
        props.maxLength === 1 && {textAlign: 'center'},
        props.style,
      ]}
    />
  );
});

const styles = StyleSheet.create({
  input: {
    color: AppColors.black,
    borderRadius: borderRadius,
    fontSize: normalizeFont(15),
    paddingLeft: normalizeWidth(15),
    backgroundColor: AppColors.white,
  },
});

export default CustomTextInput;
