import {Text, TextProps} from 'react-native';
import {Fonts} from '../../../constants/AppFonts';
import {normalizeFont} from '../../../utils/CommonFunctions';
import {AppColors} from '../../../constants/AppColors';
import React from 'react';
interface IProps extends TextProps {
  color?: string;
  fontSize: number;
  lineHeight?: number;
  text: string | number;
  fontType: keyof typeof Fonts;
}

const CustomText = ({
  text,
  fontSize,
  lineHeight,
  color,
  fontType,
  style,
  ...styleProp
}: IProps) => {
  return (
    <Text
      {...styleProp}
      style={[
        {
          fontSize: normalizeFont(fontSize),
          color: color ? color : AppColors.black,
          lineHeight,
          fontFamily: Fonts[fontType] ?? Fonts['regular'],
        },
        style,
      ]}
      allowFontScaling={false}>
      {text}
    </Text>
  );
};

export default CustomText;
