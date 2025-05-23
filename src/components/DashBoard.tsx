import React, {memo} from 'react';
import {
  View,
  StyleSheet,
  Image,
  ImageBackground,
  FlatList,
  ScrollView,
} from 'react-native';
import {
  imageAspectHeight,
  normalizeHeight,
  normalizeWidth,
  shadowProperties,
} from '../utils/CommonFunctions';
import CustomText from './common/reuseable/CustomText';
import {
  staticAssigment,
  staticImage,
  staticUpcommingSlots,
} from '../constants/StaticData';
import CustomTouchableOpacity from './common/reuseable/CustomTouchable';
import {CardColors} from '../constants/Config';

const Header = memo(() => (
  <View style={styles.headerConatiner}>
    <View style={styles.iconConatiner}>
      <Image
        source={require('../assets/images/home/navigationIcon.webp')}
        style={{height: normalizeWidth(20), width: normalizeWidth(26)}}
        resizeMode="contain"
      />
      <CustomText
        fontSize={20}
        text={'Dashboard'}
        fontType={'medium'}
        style={{marginLeft: normalizeWidth(16)}}
      />
    </View>
    <Image
      source={require('../assets/images/home/notificationIcon.webp')}
      style={{height: normalizeWidth(40), width: normalizeWidth(40)}}
      resizeMode="contain"
    />
  </View>
));

const UpCommingCard = memo(({item, index}: {item: any; index: number}) => {
  const themeIndex = index % CardColors.upCommingCardThemes.length;
  const theme = CardColors.upCommingCardThemes[themeIndex];

  return (
    <View style={styles.upcommingCardMainConatiner}>
      <View style={styles.timeContainer}>
        <CustomText
          fontSize={14}
          text={item.time}
          fontType={'semiBold'}
          color="#908F8C"
        />
        <View
          style={[styles.dotContainer, {backgroundColor: theme.iconColor}]}
        />
      </View>

      <View
        style={[styles.upcommingInnerCard, {backgroundColor: theme.bgColor}]}>
        <Image
          source={theme.icon}
          style={{width: normalizeWidth(24), height: normalizeWidth(24)}}
          resizeMode="contain"
        />
        <View style={styles.subjectContainer}>
          <CustomText
            fontSize={11}
            text={item.subject}
            fontType={'bold'}
            color={theme.iconColor}
          />
          <CustomText
            fontSize={11}
            text={item.duration}
            style={{marginTop: 2}}
            fontType={'bold'}
            color={theme.iconColor}
          />
        </View>
        <CustomTouchableOpacity
          text={'Join Now'}
          style={{position: 'absolute', right: 15}}
          fontSize={7}
          backgroundColor={theme.iconColor}
          textColor={'white'}
          paddingHorizontal={10}
          paddingVertical={4}
          fontType={'medium'}
        />
      </View>
    </View>
  );
});

const InfoCard = memo(({item}: {item: any}) => (
  <View style={styles.infoCardContainer}>
    <Image
      source={item.image}
      style={{
        width: normalizeWidth(61),
        height: normalizeWidth(61),
        right: 0,
        position: 'absolute',
      }}
    />
    <View style={{bottom: 11, position: 'absolute'}}>
      <CustomText
        fontSize={25}
        text={item.number}
        fontType={'bold'}
        style={{marginLeft: normalizeWidth(13)}}
      />
      <CustomText
        fontSize={9}
        text={item.title}
        fontType={'bold'}
        color="#575A89"
        style={{marginLeft: normalizeWidth(13)}}
      />
    </View>
  </View>
));

const DashBoard = () => {
  return (
    <View style={styles.mainConatiner}>
      <Header />
      <ScrollView style={{marginBottom: 100}}>
        <View style={styles.innerConatiner}>
          <ImageBackground
            source={require('../assets/images/home/HomeBanner.webp')}
            style={{
              width: normalizeWidth(392),
              height: imageAspectHeight(392, 291),
              alignSelf: 'center',
              marginTop: normalizeHeight(16),
              paddingHorizontal: normalizeWidth(20),
              paddingTop: normalizeHeight(26),
            }}
            resizeMode="stretch">
            <View style={styles.infoConatiner}>
              <Image
                source={require('../assets/images/home/profileImage.webp')}
                style={{width: normalizeWidth(70), height: normalizeWidth(70)}}
                resizeMode="contain"
              />
              <View style={styles.innerInfoContainer}>
                <CustomText
                  fontSize={11}
                  text={'September 4, 2023'}
                  fontType={'regular'}
                  color="white"
                />
                <CustomText
                  fontSize={18}
                  text={'Welcome back, Sarah!'}
                  fontType={'semiBold'}
                  color="white"
                  style={{marginTop: normalizeHeight(11)}}
                />
                <CustomText
                  fontSize={11}
                  text={'Always stay updated in your student portal'}
                  fontType={'regular'}
                  color="white"
                  style={{marginTop: normalizeHeight(3)}}
                />
              </View>
            </View>
          </ImageBackground>

          <FlatList
            style={{marginTop: normalizeHeight(22)}}
            horizontal
            data={staticAssigment}
            contentContainerStyle={{
              width: '100%',
              justifyContent: 'space-between',
            }}
            keyExtractor={(_, index) => index.toString()}
            showsVerticalScrollIndicator={false}
            renderItem={({item}) => {
              return <InfoCard item={item} />;
            }}
          />
          {/* upcomming */}
          <View style={styles.upComingContainer}>
            <View style={styles.upCommingInnerContainer}>
              <View>
                <CustomText
                  fontSize={14}
                  text={'Upcoming Sessions'}
                  fontType={'bold'}
                  color="black"
                />

                <CustomText
                  fontSize={14}
                  text={'25 Dec 2024, Wednesday'}
                  fontType={'bold'}
                  color="#908F8C"
                  style={{marginTop: normalizeHeight(5)}}
                />
              </View>
              <Image
                source={require('../assets/images/home/calender.webp')}
                style={{
                  width: normalizeWidth(115),
                  height: normalizeHeight(24),
                }}
              />
            </View>
            <FlatList
              data={staticUpcommingSlots}
              contentContainerStyle={{marginTop: normalizeHeight(24)}}
              renderItem={({item, index}) => (
                <UpCommingCard item={item} index={index} />
              )}
              keyExtractor={(item, index) => index.toString()}
            />
          </View>
          {/*  Course Instrucutor*/}
          <View style={styles.instructorContainer}>
            <View style={styles.instructorTextConatiner}>
              <CustomText
                fontSize={18}
                text={'Course Instructors'}
                fontType={'semiBold'}
                color="#2B3034"
              />
              <CustomText
                fontSize={12}
                text={'See All'}
                fontType={'semiBold'}
                color="#0097EE"
              />
            </View>
            <FlatList
              style={{marginTop: normalizeHeight(15)}}
              horizontal
              data={staticImage}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(_, index) => index.toString()}
              showsVerticalScrollIndicator={false}
              renderItem={({item}) => {
                return (
                  <Image
                    source={item.image}
                    style={{
                      width: normalizeWidth(86),
                      height: normalizeWidth(86),
                      borderRadius: normalizeWidth(86),
                      borderWidth: 3,
                      borderColor: '#0097EE',
                      marginHorizontal: normalizeWidth(11),
                    }}
                  />
                );
              }}
            />
          </View>
          {/*  Banner Instrucutor*/}
          <Image
            source={require('../assets/images/home/AssignmentDeadlineBanner.webp')}
            style={{
              width: normalizeWidth(359),
              height: imageAspectHeight(359, 533),
              alignSelf: 'center',
              marginTop: normalizeHeight(40),
            }}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  instructorTextConatiner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  instructorContainer: {
    backgroundColor: 'white',
    marginTop: normalizeHeight(40),
    borderRadius: 20,
    paddingVertical: normalizeHeight(21),
    paddingHorizontal: normalizeWidth(19),
    ...shadowProperties(5),
    marginHorizontal: 3,
  },
  upcommingCardMainConatiner: {
    width: '100%',
    height: normalizeHeight(80),
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: normalizeWidth(1),
    flexDirection: 'row',
  },
  subjectContainer: {marginLeft: normalizeWidth(14)},
  upcommingInnerCard: {
    borderRadius: 5,
    alignItems: 'center',

    paddingHorizontal: normalizeWidth(14),
    paddingVertical: normalizeHeight(8),
    width: normalizeWidth(234),

    backgroundColor: '#D5D8F2',
    flexDirection: 'row',
  },
  dotContainer: {
    width: normalizeWidth(12),
    height: normalizeWidth(12),
    position: 'absolute',
    right: normalizeWidth(-5),

    borderRadius: normalizeWidth(12),
  },
  timeContainer: {
    paddingHorizontal: normalizeWidth(17),
    width: '23%',
    borderRightWidth: 1.5,
    marginLeft: 20,
    justifyContent: 'center',
    borderRightColor: '#E2E3EF',
    height: '100%',
  },
  upCommingInnerContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: normalizeWidth(17),
  },
  upComingContainer: {
    backgroundColor: 'white',
    marginTop: normalizeHeight(40),
    paddingHorizontal: normalizeWidth(17),
    paddingVertical: normalizeHeight(24),
    borderRadius: 20,

    marginHorizontal: 5,
    ...shadowProperties(5),
  },
  infoCardContainer: {
    backgroundColor: 'white',
    width: normalizeWidth(120),
    marginVertical: 5,
    height: normalizeHeight(110),
    borderRadius: 10,
    ...shadowProperties(10),
  },
  infoConatiner: {flexDirection: 'row'},
  innerInfoContainer: {
    width: normalizeWidth(232),

    marginLeft: normalizeWidth(15),
  },
  headerConatiner: {
    backgroundColor: '#E1F3FF',
    width: '100%',
    flexDirection: 'row',
    paddingVertical: normalizeHeight(10),
    paddingHorizontal: normalizeWidth(20),
    justifyContent: 'space-between',
  },
  innerConatiner: {
    paddingHorizontal: normalizeWidth(20),
  },
  iconConatiner: {
    flexDirection: 'row',

    alignItems: 'center',
  },
  mainConatiner: {
    flex: 1,
  },
});

export default DashBoard;
