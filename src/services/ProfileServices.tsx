import {
  IGradesResponse,
  ILanguagesResposne,
  ILevelsResposne,
  INationalitiesResposne,
  IProfileSubjectsResponse,
  ITimeZoneResposne,
  IUpdateImageResponse,
  IUpdatePaymentDetails,
  IUpdateRecordReposne,
} from '../@types/ApiInterfaces/IProfileInterfaces';
import {
  IMeritAssignmentResponse,
  ITeacherFeedbackResponse,
} from '../@types/CommonTypes';
import {Apinames} from '../constants/Apinames';
import {
  postRequest,
  postRequestFormData,
  postRequestFormDataImages,
} from './NetworkServices';

export const languageService = async (data: {}) => {
  let {data: response}: {data: ILanguagesResposne} = await postRequest(
    Apinames.getLookUpData,
    data,
  );
  return response;
};

export const nationalitiesService = async (data: {}) => {
  let {data: response}: {data: INationalitiesResposne} = await postRequest(
    Apinames.getLookUpData,
    data,
  );
  return response;
};

export const levelService = async (data: {}) => {
  let {data: response}: {data: ILevelsResposne} = await postRequest(
    Apinames.getLookUpData,
    data,
  );
  return response;
};

export const updateUserImageService = async (data: {}) => {
  let {data: response}: {data: IUpdateImageResponse} =
    await postRequestFormDataImages(Apinames.uploadImage, data);

  return response;
};

export const updateprofileRecordService = async (data: {}) => {
  let {data: response}: {data: IUpdateRecordReposne} = await postRequest(
    Apinames.updateUserRecord,
    data,
  );
  return response;
};

export const subjectsService = async (data: {}) => {
  let {data: response}: {data: IProfileSubjectsResponse} = await postRequest(
    Apinames.getLookUpData,
    data,
  );
  return response;
};

export const timeZonesService = async (data: {}) => {
  let {data: response}: {data: ITimeZoneResposne} = await postRequest(
    Apinames.getLookUpData,
    data,
  );
  return response;
};

export const addUserprofileService = async (data: {}) => {
  let {data: response}: {data: IUpdateRecordReposne} = await postRequest(
    Apinames.addUserProfile,
    data,
  );
  return response;
};
export const addParentService = async (data: {}) => {
  let {data: response}: {data: IUpdateRecordReposne} = await postRequest(
    Apinames.dynamicData,
    data,
  );
  return response;
};

export const updateUserPaymentDetailsService = async (data: {}) => {
  let {data: response}: {data: IUpdatePaymentDetails} = await postRequest(
    Apinames.updateDynamic,
    data,
  );
  return response;
};

export const getAssignmentService = async (data: {}) => {
  let {data: response}: {data: IMeritAssignmentResponse} = await postRequest(
    Apinames.getLookUpData,
    data,
  );
  return response;
};

export const getPerformanceService = async (data: {}) => {
  let {data: response}: {data: ITeacherFeedbackResponse} = await postRequest(
    Apinames.getLookUpData,
    data,
  );
  return response;
};

export const updatemeritPerformance = async (data: {}) => {
  let {data: response}: {data: IUpdatePaymentDetails} = await postRequest(
    Apinames.updateDynamic,
    data,
  );
  return response;
};

export const GradeService = async (data: {}) => {
  let {data: response}: {data: IGradesResponse} = await postRequest(
    Apinames.grades,
    data,
  );
  return response;
};
