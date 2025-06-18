import {useEffect, useState} from 'react';
import BookTeacher from '../components/BookTeacher';
import {teacherProfilesService} from '../services/bookingTeacherServices';
import {ITeachersProfile} from '../@types/ApiInterfaces/IBookTeachers';
import {MainStackScreenProps} from '../@types/NavigationTypes';

const BookTeacherScreen = ({
  navigation,
}: MainStackScreenProps<'BookTeacher'>) => {
  const [loading, setLoading] = useState(true);
  const [teacherProfilesList, setTeacherProfilesList] = useState<
    ITeachersProfile[]
  >([]);
  useEffect(() => {
    getTechersProfiles();
  }, []);
  const getTechersProfiles = async () => {
    try {
      setLoading(true);
      const response = await teacherProfilesService();
      console.log('teacher profiles list ::', response);
      setTeacherProfilesList(response.data!);
    } catch (error) {
      console.log('Error arises on getting teachers profile ');
    } finally {
      setLoading(false);
    }
  };
  const onPressBack = () => {
    navigation.goBack();
  };

  return (
    <BookTeacher
      loading={loading}
      teacherProfilesList={teacherProfilesList}
      onPressBack={onPressBack}
    />
  );
};
export default BookTeacherScreen;
