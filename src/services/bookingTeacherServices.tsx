import {ITeachersProfileReponse} from '../@types/ApiInterfaces/IBookTeachers';
import {Apinames} from '../constants/Apinames';
import {postRequest} from './NetworkServices';

export const teacherProfilesService = async () => {
  let {data: response}: {data: ITeachersProfileReponse} = await postRequest(
    Apinames.teacherProfiles,
    {},
  );
  return response;
};
