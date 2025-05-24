import {
  ICountResponse,
  ITeachersListResponse,
  IUpCommingSessionResponse,
} from '../@types/ApiInterfaces/IDashBoard';
import {Apinames} from '../constants/Apinames';
import {postRequest} from './NetworkServices';

export const countSerivice = async (data: {studentid: number}) => {
  let {data: response}: {data: ICountResponse} = await postRequest(
    Apinames.getCount,
    data,
  );
  return response;
};

export const sessionService = async (data: {studentid: number}) => {
  let {data: response}: {data: IUpCommingSessionResponse} = await postRequest(
    Apinames.getSessions,
    data,
  );
  return response;
};

export const teacherListService = async () => {
  let {data: response}: {data: ITeachersListResponse} = await postRequest(
    Apinames.teachersList,
    {},
  );
  return response;
};
