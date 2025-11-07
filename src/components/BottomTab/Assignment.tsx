import React, {FC, memo} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import CustomText from '../common/reuseable/CustomText';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import {assignmentResponse, staticSubject} from '../../constants/StaticData';
import CustomTouchableOpacity from '../common/reuseable/CustomTouchable';
import {IAssignment} from '../../@types/CommonTypes';
import {IAllAssignment} from '../../@types/ApiInterfaces/IDashBoard';
import {AppColors} from '../../constants/AppColors';
import {IUser} from '../../@types/ApiInterfaces/IAuthentication';
import LinearGradient from 'react-native-linear-gradient';
import {activeOpacity} from '../../constants/AppConstants';
import Loader from '../common/reuseable/Loader';

interface IProps {
  loading: boolean;
  allAssignments: IAllAssignment[];
  selectedSubject: number;
  userInfo: IUser | null;
  onPressSubject: (val: number) => void;
  onPressBookTeacher: () => void;
  onPressSideMenu: () => void;
  onPressNotification: () => void;
}

// const Header = memo(() => (
//   <View style={styles.headerConatiner}>
//     <View style={styles.iconConatiner}>
//       <Image
//         source={require('../../assets/images/home/navigationIcon.webp')}
//         style={{height: normalizeWidth(20), width: normalizeWidth(26)}}
//         resizeMode="contain"
//       />
//       <CustomText
//         fontSize={20}
//         text={'Assignments'}
//         fontType={'medium'}
//         style={{marginLeft: normalizeWidth(16)}}
//       />
//     </View>
//     <Image
//       source={require('../../assets/images/home/notificationIcon.webp')}
//       style={{height: normalizeWidth(40), width: normalizeWidth(40)}}
//       resizeMode="contain"
//     />
//   </View>
// ));

const SubjectCard = memo(
  ({
    item,
    selectedSubject,
    onPress,
  }: {
    item: {id: number; title: string};
    selectedSubject: number;
    onPress: (val: number) => void;
  }) => (
    <TouchableOpacity
      style={[
        styles.innerSelectConatiner,
        {
          borderBottomColor: AppColors.white,
          borderBottomWidth: item.id === selectedSubject ? 2 : 0,
        },
      ]}
      onPress={() => onPress(item.id)}>
      <CustomText
        fontSize={12}
        text={item.title}
        fontType={'semiBold'}
        color={AppColors.white}
      />
    </TouchableOpacity>
  ),
);

const AssignmentCard = memo(
  ({item, userInfo}: {item: IAllAssignment; userInfo: IUser | null}) => (
    <View style={styles.assignmentCardConatiner}>
      <View style={styles.innerAssignmentCardConatiner}>
        <View>
          <CustomText
            fontSize={16}
            text={item.title}
            fontType={'semiBold'}
            color={AppColors.black}
          />
          <CustomText
            fontSize={7}
            text={
              userInfo?.roleid === 2
                ? `Student : ${item.studentname}`
                : `Teacher : ${item.teachername}`
            }
            fontType={'semiBold'}
            color={AppColors.black}
          />
          <CustomText
            fontSize={7}
            text={`Course: ${item.subjectname}`}
            fontType={'semiBold'}
            color={AppColors.black}
          />
        </View>
        <Image
          source={
            item.status === 'Pending'
              ? require('../../assets/images/assignment/pendingIcon.webp')
              : item.status === 'Progress'
              ? require('../../assets/images/assignment/progressIcon.webp')
              : require('../../assets/images/assignment/DoneIcon.webp')
          }
          style={{width: normalizeWidth(55.54), height: normalizeWidth(17)}}
        />
      </View>
      <View style={styles.dateContainer}>
        <CustomText
          fontSize={8}
          text={`Due Date : ${item.duedate}`}
          fontType={'semiBold'}
          color={AppColors.black}
        />
        {(item.status === 'Pending' || item.status === 'Progress') &&
          userInfo?.roleid === 3 && (
            <CustomTouchableOpacity
              text={'Download'}
              fontSize={7}
              backgroundColor={AppColors.lightBlueText}
              textColor={'white'}
              fontType={'bold'}
              paddingHorizontal={10.5}
              paddingVertical={6}
              style={{borderRadius: 10}}
            />
          )}
      </View>
    </View>
  ),
);
const Header = memo(
  ({
    userInfo,
    onPressBookTeacher,
    onPressSideMenu,
    onPressNotification,
  }: {
    userInfo: IUser | null;
    onPressBookTeacher: () => void;
    onPressSideMenu: () => void;
    onPressNotification: () => void;
  }) => (
    <LinearGradient
      // colors={['#062E52', '#062E52', '#2399F3', '#2399F3']}
      colors={['#2399F3', '#062E52']}
      locations={[0, 0.5, 0.5, 1]}
      start={{x: 0, y: 0}} // left
      end={{x: 1, y: 0}}
      style={styles.headerConatiner}>
    <View style={{
      width: '100%',
      flexDirection: 'row',
      paddingVertical: normalizeHeight(15),
      paddingHorizontal: normalizeWidth(20),
      justifyContent: 'space-between',
    }}>
    <View style={styles.iconConatiner}>
        <TouchableOpacity
          activeOpacity={activeOpacity}
          onPress={onPressSideMenu}>
          <Image
            source={require('../../assets/images/home/navigationIcon.webp')}
            style={{height: normalizeWidth(20), width: normalizeWidth(26)}}
            resizeMode="contain"
            tintColor={AppColors.white}
          />
        </TouchableOpacity>
        <CustomText
          fontSize={20}
          text={'Dashboard'}
          fontType={'medium'}
           style={{marginLeft: normalizeWidth(16),marginTop: normalizeWidth(5), alignItems: 'center',
                        justifyContent: 'center', }}
          color={AppColors.white}
        />
      </View>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        {userInfo?.roleid !== 2 && (
          <TouchableOpacity
            activeOpacity={activeOpacity}
            onPress={onPressBookTeacher}
            style={{
              width: normalizeWidth(110),
              height: normalizeHeight(35),
              // backgroundColor: AppColors.darkYellow,
              backgroundColor: AppColors.lightBlueText,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: normalizeFont(7),
              marginRight: normalizeWidth(10),
            }}>
            <CustomText
              fontSize={12}
              fontType="medium"
              text={'Book a Teacher'}
              color={AppColors.white}
            />
          </TouchableOpacity>
        )}
        {userInfo?.roleid !== 4 && (
          <TouchableOpacity
            activeOpacity={activeOpacity}
            onPress={onPressNotification}>
            <Image
              source={require('../../assets/images/home/notificationIcon.webp')}
              style={{height: normalizeWidth(40), width: normalizeWidth(40)}}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
    </LinearGradient>
  ),
);

const Assignment: FC<IProps> = props => {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        // paddingTop: normalizeHeight(20),
        backgroundColor: AppColors.parentbg,
      }}>
      {/* <Header /> */}
      <Header
        userInfo={props.userInfo}
        onPressBookTeacher={props.onPressBookTeacher}
        onPressSideMenu={props.onPressSideMenu}
        onPressNotification={props.onPressNotification}
      />
      <Loader loading={props.loading} isnotTransparent />
      <View style={styles.innerConatiner}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.assignmentMainContainer}>
            {/* Assignment Container */}
            <View style={styles.innerAssignmentContainer}>
              {/* <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <CustomText
                  fontSize={16}
                  text={'My Assignment'}
                  fontType={'semiBold'}
                  color={AppColors.mainHeading}
                />
              </View> */}
              {/* Select Container */}
              {/* <View style={styles.selectConatiner}>
                <FlatList
                  style={{marginTop: normalizeHeight(15)}}
                  data={staticSubject}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(_, index) => index.toString()}
                  showsVerticalScrollIndicator={false}
                  renderItem={({item}: {item: {id: number; title: string}}) => {
                    return (
                      <SubjectCard
                        item={item}
                        selectedSubject={props.selectedSubject}
                        onPress={props.onPressSubject}
                      />
                    );
                  }}
                />
              </View> */}
            </View>

            <FlatList
              style={{marginTop: normalizeHeight(24)}}
              data={props.allAssignments}
              scrollEnabled={false}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(_, index) => index.toString()}
              showsVerticalScrollIndicator={false}
              renderItem={({item}: {item: IAllAssignment}) => {
                return <AssignmentCard item={item} userInfo={props.userInfo} />;
              }}
              ListEmptyComponent={() => {
                return (
                  <View
                    style={{
                      width: '100%',
                      marginTop: normalizeHeight(100),
                    }}>
                    <CustomText
                      fontSize={normalizeFont(17)}
                      fontType="semiBold"
                      style={{
                        textAlign: 'center',
                        paddingBottom: normalizeHeight(100),
                      }}
                      text={'No schedules available at the moment.'}
                      color={AppColors.white}
                    />
                  </View>
                );
              }}
            />
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default Assignment;
const styles = StyleSheet.create({
  innerAssignmentCardConatiner: {
    flexDirection: 'row',

    justifyContent: 'space-between',
  },
  assignmentCardConatiner: {
    backgroundColor: 'white',
    // backgroundColor: AppColors.innerCardBg,
    borderRadius: 10,
    paddingVertical: normalizeHeight(16),
    paddingHorizontal: normalizeWidth(20),
    marginBottom: normalizeHeight(15),
    borderColor: AppColors.borderColor,
    borderWidth: 1,
  },
  innerSelectConatiner: {
    // backgroundColor: 'red',
    paddingHorizontal: normalizeWidth(11.45),
    paddingVertical: normalizeHeight(16.18),
  },
  selectConatiner: {
    marginTop: normalizeHeight(5),
  },
  innerAssignmentContainer: {},
  headerConatiner: {
    // backgroundColor: '#D0EBCB',
    // backgroundColor: AppColors.backgorundColor,
    width: '100%',
    
  },
  innerConatiner: {
    paddingHorizontal: normalizeWidth(20),
  },
  iconConatiner: {
    flexDirection: 'row',

    alignItems: 'center',
  },
  assignmentMainContainer: {
    paddingHorizontal: normalizeWidth(17),
    paddingVertical: normalizeHeight(20),
    marginTop: normalizeHeight(19),

    // backgroundColor: '#DDEADE',
    // backgroundColor: AppColors.backgorundColor,
    marginBottom: normalizeHeight(180),
    borderRadius: 10,
  },
  dateContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: normalizeHeight(8),
  },
});
