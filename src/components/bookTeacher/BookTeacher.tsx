import {
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {ITeachersProfile} from '../../@types/ApiInterfaces/IBookTeachers';
import SimpleHeader from '../common/SimpleHeader';
import {IsimpleHeader} from '../../@types/CommonTypes';
import {memo} from 'react';
import {
  imageAspectHeight,
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import {AppColors} from '../../constants/AppColors';
import CustomText from '../common/reuseable/CustomText';
import Loader from '../common/reuseable/Loader';
import {activeOpacity} from '../../constants/AppConstants';
interface IBookTeachers extends IsimpleHeader {
  loading: boolean;
  teacherProfilesList: ITeachersProfile[];
  onPressBook: (item: ITeachersProfile) => void;
}
interface IRenderProps {
  item: ITeachersProfile;
  onPressBook: (item: ITeachersProfile) => void;
}
const RenderTeacherProfile = memo((props: IRenderProps) => {
  return (
    <View
      style={{
        width: normalizeWidth(440),
        minHeight: normalizeHeight(150),
        backgroundColor: AppColors.backgorundColor,
        marginTop: normalizeHeight(25),
        paddingVertical: normalizeHeight(10),
        paddingHorizontal: normalizeWidth(15),
        elevation: 3,
      }}>
      <View
        style={{
          width: '100%',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <Image
          source={{uri: props.item.thumbnails ?? ''}}
          resizeMode="stretch"
          style={{
            width: normalizeWidth(140),
            height: imageAspectHeight(140, 100),
            borderRadius: normalizeWidth(10),
          }}
        />
        <View
          style={{
            width: normalizeWidth(268),
            flexDirection: 'row',
            minHeight: normalizeHeight(100),
            justifyContent: 'space-between',
          }}>
          <View
            style={{
              width: normalizeWidth(175),
            }}>
            <View
              style={{
                width: normalizeWidth(170),
              }}>
              <CustomText
                fontSize={16}
                fontType="semiBold"
                text={`${props.item.firstname} ${props.item.lastname}`}
                numberOfLines={1}
                style={{
                  lineHeight: normalizeFont(18),
                  marginTop: normalizeHeight(6),
                  width: normalizeWidth(160),
                }}
                color={AppColors.lightBlueText}
              />
              <CustomText
                fontSize={13}
                fontType="medium"
                text={props.item.headline ?? ''}
                style={{
                  width: normalizeWidth(160),
                }}
                color={AppColors.white}
              />
            </View>
            <View
              style={{
                width: normalizeWidth(170),
                marginTop: normalizeHeight(7),
              }}>
              <View
                style={{
                  width: normalizeWidth(170),
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <CustomText
                  fontSize={16}
                  fontType="semiBold"
                  text={props.item.subjectname ?? ''}
                  style={{
                    lineHeight: normalizeFont(18),
                    width: normalizeWidth(110),
                  }}
                  color={AppColors.white}
                />

                <CustomText
                  fontSize={16}
                  fontType="semiBold"
                  text={`${props.item.total_booking}+`}
                  style={{
                    marginLeft: normalizeWidth(20),
                    lineHeight: normalizeFont(18),
                  }}
                  color={AppColors.white}
                />
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <CustomText
                  fontSize={13}
                  fontType="medium"
                  text={'Language'}
                  style={{
                    width: normalizeWidth(90),
                  }}
                  color={AppColors.white}
                />

                <CustomText
                  fontSize={13}
                  fontType="medium"
                  text={'Students'}
                  style={{
                    width: normalizeWidth(90),
                    marginLeft: normalizeWidth(20),
                  }}
                  color={AppColors.white}
                />
              </View>
            </View>
          </View>

          <View
            style={{
              width: normalizeWidth(100),
            }}>
            {/* icons right side  */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: normalizeHeight(10),
              }}>
              <Image
                source={require('../../assets/images/bookteacher/wallet.webp')}
                resizeMode="contain"
                style={{
                  width: normalizeWidth(35),
                  height: normalizeHeight(35),
                }}
              />
              <View
                style={{
                  alignItems: 'center',
                }}>
                <CustomText
                  fontSize={14}
                  fontType="medium"
                  text={props.item.fees ?? ''}
                  lineHeight={normalizeFont(14)}
                  numberOfLines={1}
                  color={AppColors.white}
                />
                <CustomText
                  fontSize={12}
                  fontType="medium"
                  text={'Per Hour'}
                  lineHeight={normalizeFont(13)}
                  style={{
                    marginTop: normalizeHeight(5),
                  }}
                  numberOfLines={1}
                  color={AppColors.white}
                />
              </View>
            </View>

            {/* rating view */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: normalizeHeight(17),
              }}>
              <Image
                source={require('../../assets/images/bookteacher/stars.webp')}
                resizeMode="contain"
                style={{
                  width: normalizeWidth(35),
                  height: normalizeHeight(35),
                }}
              />
              <View
                style={{
                  alignItems: 'center',
                }}>
                <CustomText
                  fontSize={14}
                  fontType="medium"
                  text={props.item.average_rating ?? '0.0'}
                  lineHeight={normalizeFont(14)}
                  numberOfLines={1}
                  color={AppColors.white}
                />
                <CustomText
                  fontSize={11}
                  fontType="medium"
                  text={`${props.item.total_review}   Reviews`}
                  lineHeight={normalizeFont(13)}
                  style={{
                    marginTop: normalizeHeight(5),
                    width: normalizeWidth(65),
                  }}
                  numberOfLines={1}
                  color={AppColors.white}
                />
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* intro section */}
      <View
        style={{
          width: '100%',
        }}>
        <CustomText
          fontSize={18}
          fontType="medium"
          text={'Intro'}
          style={{
            marginTop: normalizeHeight(10),
          }}
          color={AppColors.lightBlueText}
        />
        <View
          style={{
            width: '100%',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <View
            style={{
              width: '70%',
            }}>
            <CustomText
              fontSize={12}
              fontType="light"
              text={props.item.intro ?? ''}
              lineHeight={normalizeFont(14)}
              color={AppColors.white}
            />
          </View>

          <TouchableOpacity
            style={{
              width: normalizeWidth(90),
              borderRadius: normalizeWidth(7),
              backgroundColor: AppColors.lightBlueText,
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: normalizeHeight(4),
            }}
            onPress={() => {
              props.onPressBook(props.item);
            }}
            activeOpacity={activeOpacity}>
            <CustomText
              fontSize={14}
              fontType="semiBold"
              text={'Book Now'}
              color={AppColors.white}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
});
const BookTeacher = (props: IBookTeachers) => {
  return (
    <View style={styles.parentView}>
      <Loader loading={props.loading} isnotTransparent />
      <SimpleHeader title={'Book a Teacher'} onPressBack={props.onPressBack} />
      <FlatList
        data={props.teacherProfilesList}
        contentContainerStyle={{
          paddingBottom: normalizeHeight(60),
        }}
        renderItem={({item}) => {
          return (
            <RenderTeacherProfile item={item} onPressBook={props.onPressBook} />
          );
        }}
      />
    </View>
  );
};
export default BookTeacher;
const styles = StyleSheet.create({
  parentView: {
    flex: 1,
    backgroundColor: AppColors.parentbg,
  },
});
