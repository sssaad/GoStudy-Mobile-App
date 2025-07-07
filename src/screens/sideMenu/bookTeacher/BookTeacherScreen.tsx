import {useEffect, useState} from 'react';
import BookTeacher from '../../../components/bookTeacher/BookTeacher';
import {teacherProfilesService} from '../../../services/bookingTeacherServices';
import {ITeachersProfile} from '../../../@types/ApiInterfaces/IBookTeachers';
import {MainStackScreenProps} from '../../../@types/NavigationTypes';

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
  const onPressBook = (item: ITeachersProfile) => {
    navigation.navigate('BookTeacherProfile', {
      teacherId: item.userid,
      selectedTeacher: item,
    });
  };

  return (
    <BookTeacher
      loading={loading}
      teacherProfilesList={teacherProfilesList}
      onPressBack={onPressBack}
      onPressBook={onPressBook}
    />
  );
};
export default BookTeacherScreen;
