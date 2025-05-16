import {Text, TextProps} from 'react-native';
import {AppFonts} from '../../../constants/AppFonts';
import {normalizeFont} from '../../../utils/CommonFunctions';

interface IProps extends TextProps {
  color?: string;
  fontSize: number;
  lineHeight?: number;
  text: string | number;
  fontType: keyof typeof AppFonts;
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
          color: color ? color : 'black',
          lineHeight,
          fontFamily: AppFonts[fontType] ?? AppFonts['regular'],
        },
        style,
      ]}
      allowFontScaling={false}>
      {text}
    </Text>
  );
};

export default CustomText;
