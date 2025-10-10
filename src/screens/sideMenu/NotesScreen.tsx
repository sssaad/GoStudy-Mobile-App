import {useEffect, useState} from 'react';
import {MainStackScreenProps} from '../../@types/NavigationTypes';
import Notes from '../../components/sideMenu/Notes';
import {useUserContext} from '../../context/Context';
import {notesService} from './SideMenuServices';
import {INote} from '../../@types/ApiInterfaces/ISideMenu';
import React from 'react';

const NotesScreen = ({navigation}: MainStackScreenProps<'Notes'>) => {
  const {userInfo} = useUserContext();
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState<INote[]>([]);
  const [isshow, setIsShow] = useState(false);
  const [selected, setSelected] = useState<null | INote>(null);
  useEffect(() => {
    getnotes();
  }, []);

  const getnotes = async () => {
    try {
      let data = {
        userid: userInfo?.id,
      };

      const response = await notesService(data);
      // console.log('Response of notes ::::', response);
      if (response.statusCode === 200) {
        setNotes(response.data.user_notes);
      }
    } catch (error) {
      console.log('Error arises on notes  ', error);
    } finally {
      setLoading(false);
    }
  };
  const onPressBack = () => {
    navigation.goBack();
  };
  const onPressSHow = (item: INote) => {
    setSelected(item);
    setIsShow(true);
  };
  const onPressHide = () => {
    setIsShow(false);
  };
  return (
    <Notes
      loading={loading}
      isshow={isshow}
      notes={notes}
      selected={selected}
      onPressBack={onPressBack}
      onPressSHow={onPressSHow}
      onPressHide={onPressHide}
    />
  );
};
export default NotesScreen;
