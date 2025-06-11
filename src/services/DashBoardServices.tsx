import {
  IallAssignmentResponse,
  IBookingTeachersResponse,
  ICountResponse,
  IMessageListResponse,
  ITeachersListResponse,
  IUpCommingSessionResponse,
  IUpcoomingAssignmentResponse,
  IUserProfileResponse,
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

export const bookTeacherService = async (data: {}) => {
  let {data: response}: {data: IBookingTeachersResponse} = await postRequest(
    Apinames.bookTeachers,
    data,
  );
  return response;
};

export const upcomingAssignmentService = async (data: {
  userid: number;
  type: string;
}) => {
  let {data: response}: {data: IUpcoomingAssignmentResponse} =
    await postRequest(Apinames.upcomingAssignment, data);
  return response;
};

export const allAssignmentsService = async (data: {}) => {
  let {data: response}: {data: IallAssignmentResponse} = await postRequest(
    Apinames.allAssignments,
    data,
  );
  return response;
};

export const userProfileService = async (data: {}) => {
  let {data: response}: {data: IUserProfileResponse} = await postRequest(
    Apinames.teacherProfile,
    data,
  );
  return response;
};

export const messagesServices = async (data: {}) => {
  let {data: response}: {data: IMessageListResponse} = await postRequest(
    Apinames.getLookUpData,
    data,
  );
  return response;
};
