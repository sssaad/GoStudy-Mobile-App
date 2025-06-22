import {
  ILanguagesResposne,
  ILevelsResposne,
  INationalitiesResposne,
  IUpdateRecordReposne,
} from '../@types/ApiInterfaces/IProfileInterfaces';
import {Apinames} from '../constants/Apinames';
import {postRequest, postRequestFormData} from './NetworkServices';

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
  let {data: response}: {data: any} = await postRequestFormData(
    Apinames.uploadImage,
    data,
  );

  return response;
};

export const updateprofileRecordService = async (data: {}) => {
  let {data: response}: {data: IUpdateRecordReposne} = await postRequest(
    Apinames.updateUserRecord,
    data,
  );
  return response;
};
