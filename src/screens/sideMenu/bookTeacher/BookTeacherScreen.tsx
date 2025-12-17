import {useEffect, useState} from 'react';
import BookTeacher from '../../../components/bookTeacher/BookTeacher';
import {
  GetPricing,
  teacherProfilesService,
} from '../../../services/bookingTeacherServices';
import {ITeachersProfile} from '../../../@types/ApiInterfaces/IBookTeachers';
import {MainStackScreenProps} from '../../../@types/NavigationTypes';
import {preferencesClearAll} from '@react-native-firebase/app';
import {useUserContext} from '../../../context/Context';
import React from 'react';
import {timeoutDelay} from '../../../constants/Config';
import {IGrade} from '../../../@types/ApiInterfaces/IProfileInterfaces';

interface Ifilters {
  searchText: string;
  priceSort: 'highest' | 'lowest' | null;
  tutorType: 'super' | 'professional' | null;
  days: string[]; // ['monday', 'tuesday', ...]
  timeSlots: string[]; // ['morning', 'daytime', 'evening']
}
interface ISlotAvailability {
  day: string;
  timefrom: string;
  timeto: string;
}

interface IGroupedSlots {
  morning: ISlotAvailability[];
  day: ISlotAvailability[];
  evening: ISlotAvailability[];
}

let orignalList: ITeachersProfile[] = [];

let filters: Ifilters = {
  searchText: '',
  priceSort: null,
  tutorType: null,
  days: [], // ['monday', 'tuesday', ...]
  timeSlots: [], // ['morning', 'daytime', 'evening']
};

// const timeRanges = {
//   morning: {start: '06:00:00', end: '12:00:00'},
//   day: {start: '12:00:01', end: '17:00:00'},
//   evening: {start: '17:00:01', end: '23:00:00'},
// };

const timeRanges = {
  daytime: {start: '09:01:00', end: '16:59:59'},
  eveningNight: {start: '18:00:00', end: '02:59:59'},
  morning: {start: '03:00:00', end: '09:00:00'},
};
// const timeRanges = {
//   morning: {start: 3, end: 9}, // 03:00 to 06:00
//   day: {start: 9, end: 16}, // 09:00 to 16:00
//   evening: {start: 18, end: 3}, // 18:00 to 03:00 (wrap past midnight)
// };
let pricinglist: IGrade[] = [];
const BookTeacherScreen = ({
  navigation,
  route,
}: MainStackScreenProps<'BookTeacher'>) => {
  const {userInfo, updateRefresh, refresh, userProfile} = useUserContext();

  const [loading, setLoading] = useState(true);
  const [teacherProfilesList, setTeacherProfilesList] = useState<
    ITeachersProfile[]
  >([]);
  const [isShowvideo, setIsShowVideo] = useState(false);
  const [selectedIndex, setSelectedindex] = useState(-1);
  const [searchValue, setSearchValue] = useState('');
  // const [pricinglist, setPricinglist] = useState<IGrade[]>([]);
  const [userCurrentPrice, setUserCurrentPrice] = useState<IGrade>();

  const [selectedAvailability, setSelectedAvailability] = useState<{
    [day: string]: string[]; // example: { Monday: ['10:00', '18:00'] }
  }>({});
  const [isshowPopularity, setIsshowPopularity] = useState(false);
  const [selectedPopularity, setSelectedPopularity] = useState({
    id: -1,
    value: '',
  });

  const [popularitylist, setPopularitylist] = useState([
    {
      id: 1,
      value: 'Price: Highest First',
    },
    {
      id: 2,
      value: 'Price: Lowest First',
    },
  ]);

  // ----------
  const [isshowsuperTutor, setIsshowSuperTutor] = useState(false);
  const [selectedSuperTutor, setSelectedSuperTutor] = useState({
    id: -1,
    value: '',
  });

  const [slots, setSlots] = useState<IGroupedSlots>({
    morning: [],
    day: [],
    evening: [],
  });
  const [weekDays, setWeekDays] = useState([
    {key: 'monday', label: 'Monday'},
    {key: 'tuesday', label: 'Tuesday'},
    {key: 'wednesday', label: 'Wednesday'},
    {key: 'thursday', label: 'Thursday'},
    {key: 'friday', label: 'Friday'},
    {key: 'saturday', label: 'Saturday'},
    {key: 'sunday', label: 'Sunday'},
  ]);
  const [isShowAvailability, setisShowAvailability] = useState(false);
  const [selecteddays, setSelectedDays] = useState<string[]>([]);
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);

  useEffect(() => {
    getTechersProfiles();
    getPricingList();
  }, [route.params]);
  const getTechersProfiles = async () => {
    try {
      setLoading(true);
      const response = await teacherProfilesService();
      // console.log('teacher profiles list ::', response);
      orignalList = response.data!;
      setTeacherProfilesList(response.data!);

      if (route.params.subjectname) {
        setSearchValue(route.params.subjectname);
        filters.searchText = route.params.subjectname;
        applyFilters();
      }
    } catch (error) {
      console.log('Error arises on getting teachers profile ');
    } finally {
      setLoading(false);
    }
  };

  const getPricingList = async () => {
    try {
      const response = await GetPricing({});
      console.log('Response of pricing  ', response);
      if (response.statusCode == 200) {
        pricinglist = response.data;

        console.log(
          'User grade id :::',
          userProfile?.educationdeails[0].degree,
        );
        const result = response.data.find(
          it => it.id === Number(userProfile?.educationdeails[0].degree),
        );
        console.log('result ::::', result);
        if (result) {
          setUserCurrentPrice(result);
        } else {
          if (!userInfo) {
            setUserCurrentPrice(pricinglist[0]);
          }
        }
      }
    } catch (error) {
      console.log('Erorr arises on getting payment profile');
    }
  };
  const onPressBack = () => {
    if (!userInfo) {
      navigation.replace('Walkthrough', {
        navigationstate: 'Login',
        subjectname: '',
      });
      return;
    }
    navigation.goBack();
  };
  const onPressBook = (item: ITeachersProfile) => {
    navigation.navigate('BookTeacherProfile', {
      priceAccordingToGrade: userCurrentPrice,
      teacherId: item.userid,
      selectedTeacher: item,
      isTickFlag: item.certified_flag,
      isFromLogin: false,
    });
  };

  const onPressShowVideo = (index: number) => {
    setIsShowVideo(true);
    setSelectedindex(index);
  };

  const onPressHidePopUp = () => {
    setIsShowVideo(false);
    setSelectedindex(-1);
  };
  const onSearchTeacher = (text: string) => {
    setSearchValue(text);
    filters.searchText = text;
    applyFilters();
    // if (!text) {
    //   setTeacherProfilesList(orignalList); // Reset to full list if search is empty
    //   return;
    // }

    // const lowerText = text.toLowerCase();

    // const filtered = orignalList.filter(teacher => {
    //   const fullName = `${teacher.firstname ?? ''} ${
    //     teacher.lastname ?? ''
    //   }`.toLowerCase();
    //   const courseName = teacher.subjectname?.toLowerCase() ?? '';

    //   return fullName.includes(lowerText) || courseName.includes(lowerText);
    // });

    // setTeacherProfilesList(filtered);
  };

  const onPressPopularity = () => {
    setIsshowSuperTutor(false);
    setTimeout(() => {
      setIsshowPopularity(true);
    }, timeoutDelay);
  };
  const onHidePopularity = () => {
    setIsshowPopularity(false);
  };

  const onSelectPopularity = (
    field: 'level' | 'nationality' | 'language' | 'gender' | 'country',
    item: any,
  ) => {
    setSelectedPopularity(item);

    filters.priceSort = item.id === 1 ? 'highest' : 'lowest';
    applyFilters();

    setIsshowPopularity(false);
  };

  const onPressSuperTutor = () => {
    setIsshowPopularity(false);
    setTimeout(() => {
      setIsshowSuperTutor(true);
    }, timeoutDelay);
  };
  const onHideSuperTutor = () => {
    setIsshowSuperTutor(false);
  };

  const onSelectSuperTutor = (item: {id: number; value: string}) => {
    setIsshowSuperTutor(false);
    setSelectedSuperTutor(item);
    filters.tutorType = item.id === 1 ? 'super' : 'professional';
    applyFilters();
  };

  const applyFilters = () => {
    let finalizeArray: ITeachersProfile[] = [];

    let temp: ITeachersProfile[] = [...orignalList];
    if (
      filters.days.length === 0 &&
      filters.timeSlots.length === 0 &&
      !filters.searchText &&
      !filters.priceSort &&
      !filters.tutorType
    ) {
      finalizeArray = temp;
    }

    // 1. Search filter
    if (filters.searchText.trim()) {
      const lowerText = filters.searchText.toLowerCase();

      const filteredSearch = temp.filter(teacher => {
        const fullName = `${teacher.firstname ?? ''} ${
          teacher.lastname ?? ''
        }`.toLowerCase();
        const courseName = teacher.subjectname?.toLowerCase() ?? '';

        return fullName.includes(lowerText) || courseName.includes(lowerText);
      });
      temp = filteredSearch;
      finalizeArray = filteredSearch;
    }

    // 3. Price sort

    if (filters.priceSort === 'highest') {
      const sortedList = [...temp].sort((a, b) => {
        const priceA = Number(a.fees);
        const priceB = Number(b.fees);

        return priceB - priceA;
      });
      temp = sortedList;
      finalizeArray = sortedList;
    } else if (filters.priceSort === 'lowest') {
      const sortedList = [...teacherProfilesList].sort((a, b) => {
        const priceA = Number(a.fees);
        const priceB = Number(b.fees);

        return priceA - priceB;
      });
      temp = sortedList;
      finalizeArray = sortedList;
    }

    // 2. Tutor type filter
    if (filters.tutorType === 'super') {
      temp = temp.filter(item => item.certified_flag === 1);
      finalizeArray = temp.filter(item => item.certified_flag === 1);
    } else if (filters.tutorType === 'professional') {
      temp = temp.filter(
        item => item.certified_flag === 0 || item.certified_flag === 1,
      );
      finalizeArray = temp.filter(
        item => item.certified_flag === 0 || item.certified_flag === 1,
      );
    }

    // // 3. Availability filter - Days
    if (filters.days.length > 0) {
      const result = temp.filter(item => {
        if (!item.availability) return false;

        // Parse JSON string
        let availabilityArray;
        try {
          availabilityArray = JSON.parse(item.availability);
        } catch {
          return false;
        }

        // Check if any availability day matches filters.days
        return filters.days.some(day =>
          availabilityArray.some(
            (avail: any) => avail.day.toLowerCase() === day.toLowerCase(),
          ),
        );
      });
      temp = result;
      finalizeArray = result;
    }
    // 4. Availability filter - Time slots
    if (filters.timeSlots.length > 0) {
      const result = temp.filter(item => {
        if (!item.availability) return false;

        // Parse JSON string
        let availabilityArray;
        try {
          availabilityArray = JSON.parse(item.availability);
        } catch {
          return false;
        }

        // Check if any availability slot matches filters.timeSlots
        return filters.timeSlots.some(slot => {
          // assuming slot format is "9-6" meaning 9:00 to 18:00 (6pm)
          const [slotFromStr, slotToStr] = slot.split('-');
          const slotFrom = parseInt(slotFromStr, 10);
          const slotTo = parseInt(slotToStr, 10);
          return availabilityArray.some((avail: any) => {
            const teacherFrom = parseInt(avail.timefrom.split(':')[0], 10);
            const teacherTo = parseInt(avail.timeto.split(':')[0], 10);

            // Filter out invalid ranges
            if (
              teacherFrom >= teacherTo ||
              (teacherFrom === 0 && teacherTo === 0)
            ) {
              return false;
            }

            return teacherFrom <= slotTo && teacherTo >= slotFrom;
          });
        });
      });
      temp = result;
      finalizeArray = temp;
    }

    setTeacherProfilesList(finalizeArray);
  };

  const filterByAvailability = (
    teachers: ITeachersProfile[], // from API
    selectedAvailability: {[day: string]: string[]},
  ) => {
    return teachers.filter(teacher => {
      if (!teacher.availability) return false;

      let teacherAvailability;

      try {
        teacherAvailability = JSON.parse(teacher.availability);
      } catch (err) {
        console.warn(
          'Invalid availability format for teacher',
          teacher.firstname,
        );
        return false;
      }

      // Check if any selected day and time matches teacher's availability
      for (const selectedDay in selectedAvailability) {
        const selectedTimes = selectedAvailability[selectedDay]; // e.g., ['10:00']

        const availableSlots = teacherAvailability.filter(
          (slot: any) => slot.day === selectedDay,
        );

        for (const slot of availableSlots) {
          const timeFrom = slot.timefrom?.slice(0, 5); // '10:00:00' → '10:00'

          if (selectedTimes.includes(timeFrom)) {
            return true; // teacher has availability that matches user preference
          }
        }
      }

      return false;
    });
  };

  const onfilterByAvailability = () => {
    const filteredTeachers = filterByAvailability(
      orignalList,
      selectedAvailability,
    );
    setTeacherProfilesList(filteredTeachers);
  };
  const onPressclearSuporTutor = () => {
    filters.tutorType = 'professional';
    applyFilters();
    setIsshowSuperTutor(false);
  };

  const onShowtimeAVailability = () => {
    setisShowAvailability(true);
  };
  const onHidetimeAvailability = () => {
    setisShowAvailability(false);
  };
  const onSelectDay = (item: {key: string; label: string}) => {
    if (filters.days.includes(item.key)) {
      const result: string[] = filters.days.filter(day => day !== item.key);
      filters.days = result;

      setSelectedDays(result);
      return;
    }
    filters.days.push(item.key);

    setSelectedDays(prev => [...prev, item.key]);
  };
  const onSelectSlot = (slot: string) => {
    const trimmedSlot = slot.trim();

    setSelectedSlots(prev => {
      let newSlots: string[];
      if (prev.includes(trimmedSlot)) {
        newSlots = prev.filter(item => item !== trimmedSlot);
      } else {
        newSlots = [...prev, trimmedSlot];
      }

      filters.timeSlots = newSlots;
      return newSlots;
    });
  };

  const onClearAll = () => {
    filters.days = [];
    filters.timeSlots = [];
    applyFilters();
    setSelectedDays([]);
    setSelectedSlots([]);
    setisShowAvailability(false);
  };
  const onapply = () => {
    applyFilters();
    setisShowAvailability(false);
  };
  return (
    <BookTeacher
      loading={loading}
      isshowPopularity={isshowPopularity}
      popularitylist={popularitylist}
      selectedPopularity={selectedPopularity}
      searchValue={searchValue}
      isShowvideo={isShowvideo}
      selectedIndex={selectedIndex}
      userCurrentPrice={userCurrentPrice}
      teacherProfilesList={teacherProfilesList}
      onPressBack={onPressBack}
      onPressBook={onPressBook}
      onPressShowVideo={onPressShowVideo}
      onPressHidePopUp={onPressHidePopUp}
      onSearchTeacher={onSearchTeacher}
      onPressPopularity={onPressPopularity}
      onSelectPopularity={onSelectPopularity}
      onHidePopularity={onHidePopularity}
      //
      isshowsuperTutor={isshowsuperTutor}
      selectedSuperTutor={selectedSuperTutor}
      onPressSuperTutor={onPressSuperTutor}
      onHideSuperTutor={onHideSuperTutor}
      onSelectSuperTutor={onSelectSuperTutor}
      onPressclearSuporTutor={onPressclearSuporTutor}
      //
      weekDays={weekDays}
      isShowAvailability={isShowAvailability}
      onShowtimeAVailability={onShowtimeAVailability}
      onHidetimeAvailability={onHidetimeAvailability}
      onSelectDay={onSelectDay}
      onSelectSlot={onSelectSlot}
      filters={filters}
      onClearAll={onClearAll}
      onapply={onapply}
      selecteddays={selecteddays}
      selectedSlots={selectedSlots}
    />
  );
};
export default BookTeacherScreen;
