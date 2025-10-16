import {
  IMyWhiteBoardResponse,
  IPaymentUrlResponse,
  IReviewResponse,
  ITeacherbookingResponse,
  ITeachersProfileReponse,
} from '../@types/ApiInterfaces/IBookTeachers';
import {Apinames} from '../constants/Apinames';
import {postRequest} from './NetworkServices';

export const teacherProfilesService = async () => {
  let {data: response}: {data: ITeachersProfileReponse} = await postRequest(
    Apinames.teacherProfiles,
    {},
  );
  return response;
};

export const urlService = async (data: {}) => {
  let {data: response}: {data: IPaymentUrlResponse} = await postRequest(
    Apinames.paymentUrl,
    data,
  );
  return response;
};

export const bookaTeacherService = async (data: {}) => {
  let {data: response}: {data: ITeacherbookingResponse} = await postRequest(
    Apinames.bookaTeacher,
    data,
  );
  return response;
};

export const ReviewService = async (data: {}) => {
  let {data: response}: {data: IReviewResponse} = await postRequest(
    Apinames.updateDynamic,
    data,
  );
  return response;
};

export const myWhiteBoardService = async (data: {}) => {
  let {data: response}: {data: IMyWhiteBoardResponse} = await postRequest(
    Apinames.getLookUpData,
    data,
  );
  return response;
};
