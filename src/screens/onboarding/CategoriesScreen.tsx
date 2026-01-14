import {useEffect, useState} from 'react';
import {
  BackHandler,
  FlatList,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import {AppColors} from '../../constants/AppColors';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import {StyleSheet} from 'react-native';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import {activeOpacity, borderRadius} from '../../constants/AppConstants';
import {Fonts} from '../../constants/AppFonts';
import CustomText from '../../components/common/reuseable/CustomText';
import CustomTextInput from '../../components/common/reuseable/CustomTextInput';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import Ionicons from 'react-native-vector-icons/Ionicons';
import SimpleHeader from '../../components/common/SimpleHeader';
import {useUserContext} from '../../context/Context';
const CategoriesScreen = ({navigation}: MainStackScreenProps<'Categories'>) => {
  const {top, bottom} = useSafeAreaInsets();

  const {userInfo, updateRefresh, refresh} = useUserContext();
  const [visibleState, setVisibleState] = useState(0);
  const [categories, setCategories] = useState([
    {
      id: 1,
      title: 'Primary (4-11)',
    },
    {
      id: 2,
      title: 'Secondary (11-16)',
    },
    {
      id: 3,
      title: 'Post 16',
    },
    {
      id: 4,
      title: 'School Admissions',
    },
    {
      id: 7,
      title: 'Homeschooling',
    },
    {
      id: 5,
      title: 'Additional Needs',
    },
    {
      id: 6,
      title: 'Music',
    },
  ]);

  const [subCategories, setSubCategories] = useState([
    {
      categoryId: 1,
      id: 1,
      title: 'SATs',
    },
    {
      categoryId: 1,
      id: 2,
      title: 'Reading',
    },
    {
      categoryId: 1,
      id: 3,
      title: 'Phonics',
    },
    {
      categoryId: 1,
      id: 4,
      title: 'Writing',
    },
    {
      categoryId: 1,
      id: 5,
      title: 'Maths',
    },
    {
      categoryId: 1,
      id: 6,
      title: 'Reception',
    },
    {
      categoryId: 1,
      id: 6,
      title: 'Key Stage 1(5-7)',
    },
    {
      categoryId: 1,
      id: 6,
      title: 'Key Stage 2(7-11)',
    },
    {
      categoryId: 2,
      id: 7,
      title: 'Maths',
    },
    {
      categoryId: 2,
      id: 8,
      title: 'Biology',
    },
    {
      categoryId: 2,
      id: 9,
      title: 'Physics',
    },
    {
      categoryId: 2,
      id: 10,
      title: 'Science (combined)',
    },
    {
      categoryId: 2,
      id: 11,
      title: 'English',
    },
    {
      categoryId: 2,
      id: 12,
      title: 'English Language',
    },
    {
      categoryId: 2,
      id: 1,
      title: 'English Literature',
    },
    {
      categoryId: 2,
      id: 13,
      title: 'Computer Science',
    },
    {
      categoryId: 2,
      id: 14,
      title: 'Spanish',
    },
    {
      categoryId: 2,
      id: 15,
      title: 'German',
    },
    {
      categoryId: 2,
      id: 16,
      title: 'French',
    },
    {
      categoryId: 2,
      id: 17,
      title: 'History',
    },
    {
      categoryId: 2,
      id: 18,
      title: 'Geography',
    },
    {
      categoryId: 2,
      id: 19,
      title: 'Music',
    },
    {
      categoryId: 4,
      id: 20,
      title: 'Seven Plus 7+',
    },
    {
      categoryId: 4,
      id: 21,
      title: 'Eight Plus 8+',
    },
    {
      categoryId: 4,
      id: 22,
      title: 'Eleven Plus 11+',
    },
    {
      categoryId: 4,
      id: 23,
      title: 'ISEB Pre-Test',
    },
    {
      categoryId: 4,
      id: 24,
      title: 'ISEB',
    },
    {
      categoryId: 4,
      id: 25,
      title: 'Non Verbal Reasoning',
    },
    {
      categoryId: 4,
      id: 26,
      title: 'Verbal Reasoning',
    },

    {
      categoryId: 6,
      id: 27,
      title: 'SEN',
    },
    {
      categoryId: 6,
      id: 28,
      title: 'Autism',
    },
    {
      categoryId: 6,
      id: 29,
      title: 'Dyslexia',
    },
    {
      categoryId: 6,
      id: 30,
      title: 'Dyscalculia',
    },
    {
      categoryId: 6,
      id: 31,
      title: 'Sign Language',
    },
    {
      categoryId: 6,
      id: 32,
      title: 'Aspergers',
    },
    {
      categoryId: 7,
      id: 33,
      title: 'Singing',
    },
    {
      categoryId: 7,
      id: 34,
      title: 'Piano',
    },

    {
      categoryId: 7,
      id: 35,
      title: 'Guitar',
    },
    {
      categoryId: 7,
      id: 36,
      title: 'Drums',
    },
    {
      categoryId: 7,
      id: 37,
      title: 'Bass Guitar',
    },
    {
      categoryId: 7,
      id: 38,
      title: 'Keyboard',
    },
    {
      categoryId: 7,
      id: 39,
      title: 'Saxophone',
    },
    {
      categoryId: 7,
      id: 40,
      title: 'Violin',
    },
    {
      categoryId: 3,
      id: 41,
      title: 'Maths',
    },
    {
      categoryId: 3,
      id: 42,
      title: 'Psychology',
    },
    {
      categoryId: 3,
      id: 43,
      title: 'Biology',
    },
    {
      categoryId: 3,
      id: 44,
      title: 'Chemistry',
    },

    {
      categoryId: 3,
      id: 45,
      title: 'English',
    },
    {
      categoryId: 3,
      id: 46,
      title: 'Sociology',
    },
    {
      categoryId: 3,
      id: 47,
      title: 'History',
    },
    {
      categoryId: 3,
      id: 48,
      title: 'History',
    },
    {
      categoryId: 3,
      id: 49,
      title: 'Buisness Studies',
    },
    {
      categoryId: 3,
      id: 50,
      title: 'Physics',
    },
    {
      categoryId: 3,
      id: 51,
      title: 'Economics',
    },
    {
      categoryId: 3,
      id: 52,
      title: 'Geography',
    },
    {
      categoryId: 3,
      id: 53,
      title: 'Computing',
    },
  ]);

  const [lastcategories, setLastcategories] = useState([
    {
      subCategoryId: 3,
      id: 1,
      title: 'A-Level',
    },
    {
      subCategoryId: 3,
      id: 2,
      title: 'Scottish Highers',
    },
    {
      subCategoryId: 3,
      id: 3,
      title: 'IB',
    },
    {
      subCategoryId: 6,
      id: 4,
      title: 'Beginner',
    },
    {
      subCategoryId: 6,
      id: 5,
      title: 'Advanced',
    },
    {
      subCategoryId: 6,
      id: 6,
      title: 'Grade 1-3',
    },
    {
      subCategoryId: 6,
      id: 7,
      title: 'Grade 4-5',
    },
    {
      subCategoryId: 6,
      id: 8,
      title: 'Grade 6-7',
    },
    {
      subCategoryId: 6,
      id: 9,
      title: 'Grade 8+',
    },
  ]);

  const [list, setList] = useState<any>([]);
  const [lastCat, setlastCat] = useState<any>([]);
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      onBackPress,
    );

    return () => backHandler.remove();
  }, [visibleState]);

  const onBackPress = () => {
    console.log('Check ::', visibleState);

    if (visibleState === 0) {
      // Replace current screen with Walkthrough and pass navigationstate param
      navigation.replace('Walkthrough', {
        navigationstate: 'Login',
        subjectname: '',
      });
    } else if (visibleState === 1) {
      setVisibleState(0);
    } else {
      setVisibleState(1);
    }

    return true;
  };

  const onPressCategory = (id: number, item: any) => {
    const result = subCategories.filter(item => item.categoryId === id);
    setList(result);
    if (result.length > 0) {
      setVisibleState(1);
    } else {
      navigation.replace('Walkthrough', {
        navigationstate: 'BookTeacher',
        subjectname: item.title,
      });
    }
  };
  const onPressSubject = (subId: number, item: any) => {
    const result = lastcategories.filter(item => item.subCategoryId === subId);
    setlastCat(result);

    if (result.length > 0) {
      setVisibleState(2);
    } else {
      navigation.replace('Walkthrough', {
        navigationstate: 'BookTeacher',
        subjectname: item.title,
      });
    }
  };
  const onPressSubCategory = (item: any) => {
    navigation.replace('Walkthrough', {
      navigationstate: 'BookTeacher',
      subjectname: item.title,
    });
  };
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#0B1A2A',
        paddingTop: top,
      }}>
      <SimpleHeader onPressBack={onBackPress} title="Courses" />
      <View
        style={{
          width: '100%',
          paddingHorizontal: normalizeWidth(18),
        }}>
        <View
          style={{
            width: '90%',
            alignSelf: 'center',
            alignItems: 'center',
            justifyContent: 'center',
            marginVertical: normalizeHeight(30),
          }}>
          <CustomText
            text="Brilliant tutors who bring"
            fontSize={normalizeFont(14)}
            color={AppColors.white}
            fontType="medium"
            style={{
              width: '100%',
              marginBottom: normalizeHeight(5),
              textAlign: 'center',
            }}
          />
          <CustomText
            text="Every Subject to Life"
            fontSize={normalizeFont(24)}
            color={AppColors.lightBlueText}
            fontType="medium"
            style={{
              width: '100%',
              marginBottom: normalizeHeight(2),
              textAlign: 'center',
            }}
          />
          <CustomText
            text="We handpick only the best-qualified and most-experienced tutors to provide you with inspiring lessons that make learning easier."
            fontSize={normalizeFont(12)}
            color={AppColors.white}
            fontType="medium"
            style={{
              width: '100%',
              marginBottom: normalizeHeight(8),
              textAlign: 'center',
            }}
          />
        </View>

        {visibleState === 0 ? (
          <FlatList
            data={categories}
            contentContainerStyle={{
              paddingBottom: normalizeHeight(300),
              
            }}
            renderItem={({item}) => {
              return (
                <TouchableOpacity
                  activeOpacity={activeOpacity}
                  onPress={() => {
                    onPressCategory(item.id, item);
                  }}
                  style={{
                    ...style.textInpuViews,
                    backgroundColor: AppColors.parentbg,
                    borderWidth: 0,
                    justifyContent: 'center',
                    
                  }}>
                  <CustomTextInput
                    editable={false}
                    style={[
                      style.textInput,
                      {
                        borderColor: AppColors.lightBlueText,
                      },
                    ]}
                    maxLength={25}
                    value={item.title}
                    fontFamily="medium"
                    onChangeText={text => {
                      //   props.onchangeVideoProfileInputs(text, index, 'description');
                    }}
                  />
                  <Ionicons
                    name="arrow-forward"
                    size={normalizeFont(20)}
                    color={AppColors.lightBlueText}
                    style={{
                      position: 'absolute',
                      right: normalizeWidth(20),
                    }}
                  />
                </TouchableOpacity>
              );
            }}
          />
        ) : visibleState === 1 ? (
          <FlatList
            data={list}
            contentContainerStyle={{
              paddingBottom: normalizeHeight(300),
            }}
            renderItem={({item}) => {
              return (
                <TouchableOpacity
                  activeOpacity={activeOpacity}
                  onPress={() => {
                    onPressSubject(item.categoryId, item);
                  }}
                  style={{
                    ...style.textInpuViews,
                    backgroundColor: AppColors.parentbg,
                    borderWidth: 0,
                    justifyContent: 'center',
                  }}>
                  <CustomTextInput
                    editable={false}
                    style={[
                      style.textInput,
                      {
                        borderColor: AppColors.lightBlueText,
                      },
                    ]}
                    maxLength={25}
                    value={item.title}
                    fontFamily="medium"
                    onChangeText={text => {
                      //   props.onchangeVideoProfileInputs(text, index, 'description');
                    }}
                  />
                  <Ionicons
                    name="arrow-forward"
                    size={normalizeFont(20)}
                    color={AppColors.lightBlueText}
                    style={{
                      position: 'absolute',
                      right: normalizeWidth(20),
                    }}
                  />
                </TouchableOpacity>
              );
            }}
          />
        ) : visibleState === 2 ? (
          <FlatList
            data={lastCat}
            contentContainerStyle={{
              paddingBottom: normalizeHeight(300),
            }}
            renderItem={({item}) => {
              return (
                <TouchableOpacity
                  activeOpacity={activeOpacity}
                  onPress={() => {
                    onPressSubCategory(item);
                  }}
                  style={{
                    ...style.textInpuViews,
                    backgroundColor: AppColors.parentbg,
                    borderWidth: 0,
                    justifyContent: 'center',
                  }}>
                  <CustomTextInput
                    editable={false}
                    style={[
                      style.textInput,
                      {
                        borderColor: AppColors.lightBlueText,
                      },
                    ]}
                    maxLength={25}
                    value={item.title}
                    fontFamily="medium"
                    onChangeText={text => {
                      //   props.onchangeVideoProfileInputs(text, index, 'description');
                    }}
                  />
                  <Ionicons
                    name="arrow-forward"
                    size={normalizeFont(20)}
                    color={AppColors.lightBlueText}
                    style={{
                      position: 'absolute',
                      right: normalizeWidth(20),
                    }}
                  />
                </TouchableOpacity>
              );
            }}
          />
        ) : null}
      </View>
    </View>
  );
};
export default CategoriesScreen;
const style = StyleSheet.create({
  textInpuViews: {
    marginBottom: normalizeHeight(25),
    // backgroundColor: AppColors.innerCardBg,
    borderRadius: borderRadius,
    borderColor: AppColors.borderColor,
    borderWidth: 1,
    
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E6E6E6',
    paddingLeft: normalizeWidth(13),
    paddingRight: normalizeWidth(13),
    fontSize: normalizeFont(14),
    height: normalizeHeight(70),
    color: AppColors.lightBlueText,
    fontFamily: Fonts.regular,
    backgroundColor: AppColors.green,
    borderRadius: borderRadius,
  },
});
