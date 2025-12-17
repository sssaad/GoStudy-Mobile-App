import {useEffect, useState} from 'react';
import {MainStackScreenProps} from '../../../@types/NavigationTypes';
import BookTeacherProfile from '../../../components/bookTeacher/BookTeacherProfile';
import {
  teacherProfilebookService,
  teacherRatingServices,
  userProfileService,
} from '../../../services/DashBoardServices';
import {
  IBookTeacherAvailability,
  IBookTeacherProfile,
  ITeacherRating,
  IUserProfileData,
} from '../../../@types/ApiInterfaces/IDashBoard';
import {showToast} from '../../../utils/CommonFunctions';
import {AppMessages} from '../../../constants/AppMessages';
import {timeZonesService} from '../../../services/ProfileServices';
import {ITimeZone} from '../../../@types/ApiInterfaces/IProfileInterfaces';
import {ISlots, IWeekDay} from '../../../@types/CommonTypes';
import moment from 'moment';
import {useUserContext} from '../../../context/Context';
import {bookaTeacherService} from '../../../services/bookingTeacherServices';
import {BackHandler} from 'react-native';
import React from 'react';
import {timeoutDelay} from '../../../constants/Config';
let timezonesApicall = 0;
let profileCall = 0;
let teacherRatingCall = 0;
let allSlots: IBookTeacherAvailability[] = [];
let selectedSlotDate = '';

const BookTeacherProfileScreen = ({
  navigation,
  route,
}: MainStackScreenProps<'BookTeacherProfile'>) => {
  const {teacherId, selectedTeacher, isTickFlag, priceAccordingToGrade} =
    route.params || {};
  const {userInfo, updateRefresh, refresh} = useUserContext();
  const [loading, setLoading] = useState(true);
  const [teacherRating, setTeacherRating] = useState<ITeacherRating[]>([]);
  const [timeZones, setTimeZones] = useState<ITimeZone[]>([]);
  const [isSHowSingleSchedulePopUp, setIsSHowSingleSchedulePopUp] =
    useState(false);
  const [selectedTimeZone, setSelectedTimeZone] = useState<ITimeZone | null>(
    null,
  );
  const [slots, setSlots] = useState<IBookTeacherAvailability[]>([]);
  const [teacherProfile, setTeacherProfile] =
    useState<IBookTeacherProfile | null>(null);
  const initialStart = moment().subtract(1, 'day').startOf('day');
  const [visibleDaysSingle, setVisibleDays] = useState<moment.Moment[]>(
    Array.from({length: 7}, (_, i) => initialStart.clone().add(i, 'day')),
  );
  const [selectedSlotSingle, setSelectedSlot] =
    useState<IBookTeacherAvailability | null>(null);
  const [isShowBookingPopUp, setIsShowBookingPopUp] = useState(false);

  // grouped
  const [visibleDaysGrouped, setVisibleDaysGrouped] = useState<moment.Moment[]>(
    Array.from({length: 7}, (_, i) => initialStart.clone().add(i, 'day')),
  );
  const [isSHowGroupSchedulePopUp, setIsSHowGroupSchedulePopUp] =
    useState(false);
  const [selectedGroupTimeZone, setSelectedGroupTimeZone] =
    useState<ITimeZone | null>(null);
  const [selectedSlotGroupSlot, setSelectedGroupedSlot] =
    useState<IBookTeacherAvailability | null>(null);
  const [isShowTalkPopup, setIsShowTalkPopup] = useState(false);

  useEffect(() => {
    setLoading(true);
    const promise: Promise<any>[] = [];
    promise.push(getTeacherProfile());
    // promise.push(getTimeZones());
    promise.push(getTeacherRating());
    Promise.all(promise).finally(() => {
      setLoading(false);
    });

    return () => {
      timezonesApicall = 0;
      profileCall = 0;
      teacherRatingCall = 0;
    };
  }, []);
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      onPressBack,
    );
    return () => {
      backHandler.remove();
    };
  }, [route.params.isFromLogin]);

  const onPressBack = () => {
    if (route.params.isFromLogin) {
      // navigation.replace('bottomTabs', {screen: 'Dashboard'});
      navigation.reset({
        index: 0,
        routes: [{name: 'bottomTabs', params: {screen: 'Dashboard'}}],
      });
    } else {
      navigation.goBack();
    }

    return true;
  };
  const getTeacherProfile = async () => {
    try {
      let data = {
        teacherid: teacherId,
      };
      const response = await teacherProfilebookService(data);
      //   console.log('Response of Book Teacher  profile ', response);
      if (response.statusCode == 200) {
        setTeacherProfile(response.data);
        if (
          response?.data?.teacheravailability &&
          response.data.teacheravailability.length > 0
        ) {
          allSlots = response.data.teacheravailability;
          setSlots(allSlots);
          // handleUpdateavailabilities(response.data.teacheravailability);
        }

        if (response.data.teacheravailability[0]) {
          await getTimeZones(response.data.teacheravailability[0].timezoneid);
        } else {
          await getTimeZones();
        }
      }
    } catch (error) {
      console.log('Erorr arises on getting booking  teacher profile');
      if (profileCall === 3) {
        profileCall = 0;
        showToast(AppMessages.wentWrong);
        navigation.goBack();
      } else {
        getTeacherProfile();
      }
    }
  };

  const getTimeZones = async (availableId?: string) => {
    try {
      let data = {
        tablename: 'timezones',
      };
      const response = await timeZonesService(data);
      //   console.log('Reoosne of  Book teacher time zones::', response);
      if (response.statusCode === 200) {
        setTimeZones(response.data);
        if (availableId) {
          const find = response.data.find(item => item.id === availableId);
          if (find) {
            setSelectedTimeZone(find);
            setSelectedGroupTimeZone(find);
          }
        }
      } else {
        setTimeZones([]);
      }
    } catch (error) {
      if (timezonesApicall === 3) {
        timezonesApicall = 0;
        setTimeZones([]);
      } else {
        getTimeZones();
      }
      console.log('Error arises on getting booking time zones');
    }
  };

  const getTeacherRating = async () => {
    try {
      let data = {
        teacherid: teacherId,
      };
      const response = await teacherRatingServices(data);
      //   console.log('Response of teacher rating ', response);
      if (response.statusCode == 200) {
        setTeacherRating(response.data);
      } else {
        setTeacherRating([]);
      }
    } catch (error) {
      console.log('Erorr arises on getting booking  teacher profile ', error);
      if (teacherRatingCall === 3) {
        teacherRatingCall = 0;
        setTeacherRating([]);
      } else {
        getTeacherRating();
      }
    }
  };

  const onPressShowSingleTimePopUp = () => {
    setIsSHowSingleSchedulePopUp(true);
  };
  const onPressHideSingleTimePopUp = () => {
    setIsSHowSingleSchedulePopUp(false);
  };
  const handleSelectDropDownItem = (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => {
    setSelectedTimeZone(item);
    setIsSHowSingleSchedulePopUp(false);
  };

  const handleNextDateSingle = () => {
    const nextStart = visibleDaysSingle[visibleDaysSingle.length - 1]
      .clone()
      .add(1, 'day');
    const newDays = [...visibleDaysSingle.slice(1), nextStart];
    setVisibleDays(newDays);
  };

  const handleBackDateSingle = () => {
    const min = moment().subtract(1, 'day').startOf('day');
    const previous = visibleDaysSingle[0].clone().subtract(1, 'day');
    if (previous.isBefore(min)) return;
    const newDays = [previous, ...visibleDaysSingle.slice(0, -1)];
    setVisibleDays(newDays);
  };

  const getSlotsForDay = (dayName: string) => {
    return allSlots.filter(slot => slot.day === dayName);
  };

  // const onSelectSlotSingle = (
  //   item: IBookTeacherAvailability,
  //   date: string,
  //   day: string,
  //   month: string,
  // ) => {
  //   console.log('dat e:::', date);
  //   console.log('Day :::', day);
  //   console.log('month ::', month);

  //   selectedSlotDate = date + day + month;

  //   setSelectedSlot(item);
  //   setSelectedGroupedSlot(null);
  // };

  const onSelectSlotSingle = (
    item: IBookTeacherAvailability,
    date: string, // e.g. "6"
    day: string, // e.g. "Wednesday"
    month: string, // e.g. "Aug,2025"
  ) => {
    // Ensure date is 2 digits (e.g. "06")
    const paddedDate = date.padStart(2, '0');

    // Extract month and year
    const [monthStr, year] = month.split(','); // "Aug", "2025"

    // Convert short month to month number
    const monthMap: Record<string, string> = {
      Jan: '01',
      Feb: '02',
      Mar: '03',
      Apr: '04',
      May: '05',
      Jun: '06',
      Jul: '07',
      Aug: '08',
      Sep: '09',
      Oct: '10',
      Nov: '11',
      Dec: '12',
    };

    const monthNum = monthMap[monthStr]; // "08"

    // Construct full date
    const fullDate = `${year}-${monthNum}-${paddedDate}`; // "2025-08-06"

    // Format times (remove seconds)
    const formatTime = (time: string) => time.slice(0, 5);
    const startTime = formatTime(item.timefrom); // "03:00"
    const endTime = formatTime(item.timeto); // "04:00"

    // Final display string
    const finalDisplay = `${day}, ${fullDate} at ${startTime} - ${endTime}`;
    console.log(finalDisplay); // ✅ Your desired output

    selectedSlotDate = finalDisplay;
    setSelectedSlot(item);
    setSelectedGroupedSlot(null);
  };

  // group schedule
  const onPressShowGroupTimePopUp = () => {
    setIsSHowGroupSchedulePopUp(true);
  };
  const onPressHideGroupTimePopUp = () => {
    setIsSHowGroupSchedulePopUp(false);
  };
  const handleSelectGroupDropDownItem = (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => {
    setSelectedGroupTimeZone(item);
    setIsSHowGroupSchedulePopUp(false);
  };
  const handleNextDateGrouped = () => {
    const nextStart = visibleDaysGrouped[visibleDaysGrouped.length - 1]
      .clone()
      .add(1, 'day');
    const newDays = [...visibleDaysGrouped.slice(1), nextStart];
    setVisibleDaysGrouped(newDays);
  };

  const handleBackDateGrouped = () => {
    const min = moment().subtract(1, 'day').startOf('day');
    const previous = visibleDaysGrouped[0].clone().subtract(1, 'day');
    if (previous.isBefore(min)) return;
    const newDays = [previous, ...visibleDaysGrouped.slice(0, -1)];
    setVisibleDaysGrouped(newDays);
  };

  const onSelectSlotGrouped = (
    item: IBookTeacherAvailability,
    date: string, // e.g. "6"
    day: string, // e.g. "Wednesday"
    month: string, // e.g. "Aug,2025"
  ) => {
    const paddedDate = date.padStart(2, '0');

    // Extract month and year
    const [monthStr, year] = month.split(','); // "Aug", "2025"

    // Convert short month to month number
    const monthMap: Record<string, string> = {
      Jan: '01',
      Feb: '02',
      Mar: '03',
      Apr: '04',
      May: '05',
      Jun: '06',
      Jul: '07',
      Aug: '08',
      Sep: '09',
      Oct: '10',
      Nov: '11',
      Dec: '12',
    };

    const monthNum = monthMap[monthStr]; // "08"

    // Construct full date
    const fullDate = `${year}-${monthNum}-${paddedDate}`; // "2025-08-06"

    // Format times (remove seconds)
    const formatTime = (time: string) => time.slice(0, 5);
    const startTime = formatTime(item.timefrom); // "03:00"
    const endTime = formatTime(item.timeto); // "04:00"

    // Final display string
    const finalDisplay = `${day}, ${fullDate} at ${startTime} - ${endTime}`;
    console.log(finalDisplay); // ✅ Your desired output

    selectedSlotDate = finalDisplay;
    setSelectedGroupedSlot(item);
    setSelectedSlot(null);
  };

  const onPressFreeTrial = () => {
    if (!userInfo) {
      navigation.navigate('Login', {
        teacherId: teacherId,
        selectedTeacher: selectedTeacher,
        isTickFlag: isTickFlag,
      });
      return;
    }
    if (!selectedSlotSingle) {
      if (selectedSlotGroupSlot) {
        return;
      }
      showToast(AppMessages.selectSlot);
    } else {
      if (selectedSlotSingle.isGroup === '0') {
        handleBooking();
      } else {
        return;
      }
    }
  };

  const handleBooking = async () => {
    try {
      setLoading(true);
      let data = {
        tablename: 'bookteacher',
        studentid: userInfo?.id,
        userid: userInfo?.id,
        createdby: userInfo?.id,
        teacherid: teacherId,
        bookdate: Date.now.toString(),
        slot_start: selectedSlotSingle?.timefrom,
        slot_end: selectedSlotSingle?.timeto,
        payment_status: 'Free',
        isGroup: selectedSlotSingle?.isGroup,
        noofParticipants: selectedSlotSingle?.noofParticipants,
        trail_done: '',
      };
      const response = await bookaTeacherService(data);
      // console.log('Reposne of free trial book ::::', response);
      if (response.statusCode === 200) {
        setIsShowBookingPopUp(true);
      } else {
        showToast(AppMessages.wentWrong);
      }
    } catch (error) {
      showToast(AppMessages.wentWrong);
      console.log('error arises on handle booking ');
    } finally {
      setLoading(false);
    }
  };
  const hidebookingPopUp = () => {
    setIsShowBookingPopUp(false);
    updateRefresh(!refresh);
    setTimeout(() => {
      navigation.replace('bottomTabs', {screen: 'Dashboard'});
    }, timeoutDelay);
  };

  const onpressBookNow = () => {
    if (!userInfo) {
      navigation.navigate('Login', {
        teacherId: teacherId,
        selectedTeacher: selectedTeacher,
        isTickFlag: isTickFlag,
      });
      return;
    }
    if (!selectedSlotSingle && !selectedSlotGroupSlot) {
      showToast(AppMessages.selectSlot);
    } else {
      navigation.navigate('BookPayment', {
        priceAccordingToGrade: priceAccordingToGrade,
        item: selectedTeacher,
        selectedSlotDate: selectedSlotDate,
      });
    }
    // navigation.navigate('Payment', {
    //   item: selectedTeacher,
    // });
  };
  const onPressTalk = () => {
    setIsShowTalkPopup(true);
  };

  const onPressOkTalkPopUp = () => {
    setIsShowTalkPopup(false);
  };

  return (
    <BookTeacherProfile
      loading={loading}
      isTickFlag={isTickFlag}
      slots={slots}
      teacherProfile={teacherProfile}
      teacherRating={teacherRating}
      timeZones={timeZones}
      selectedTimeZone={selectedTimeZone}
      visibleDaysSingle={visibleDaysSingle}
      selectedSlotSingle={selectedSlotSingle}
      isShowBookingPopUp={isShowBookingPopUp}
      isShowTalkPopup={isShowTalkPopup}
      selectedTeacher={selectedTeacher}
      isSHowSingleSchedulePopUp={isSHowSingleSchedulePopUp}
      onPressShowSingleTimePopUp={onPressShowSingleTimePopUp}
      handleSelectDropDownItem={handleSelectDropDownItem}
      onPressHideSingleTimePopUp={onPressHideSingleTimePopUp}
      handleNextDateSingle={handleNextDateSingle}
      handleBackDateSingle={handleBackDateSingle}
      getSlotsForDay={getSlotsForDay}
      onSelectSlotSingle={onSelectSlotSingle}
      onpressBookNow={onpressBookNow}
      onPressTalk={onPressTalk}
      onPressFreeTrial={onPressFreeTrial}
      hidebookingPopUp={hidebookingPopUp}
      // grouped
      visibleDaysGrouped={visibleDaysGrouped}
      isSHowGroupSchedulePopUp={isSHowGroupSchedulePopUp}
      selectedGroupTimeZone={selectedGroupTimeZone}
      selectedSlotGroupSlot={selectedSlotGroupSlot}
      // ----
      onPressHideGroupTimePopUp={onPressHideGroupTimePopUp}
      handleSelectGroupDropDownItem={handleSelectGroupDropDownItem}
      onPressShowGroupTimePopUp={onPressShowGroupTimePopUp}
      handleNextDateGrouped={handleNextDateGrouped}
      handleBackDateGrouped={handleBackDateGrouped}
      onSelectSlotGrouped={onSelectSlotGrouped}
      onPressOkTalkPopUp={onPressOkTalkPopUp}
      onPressBack={onPressBack}
    />
  );
};
export default BookTeacherProfileScreen;
