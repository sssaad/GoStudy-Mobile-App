import {Apinames} from '../constants/Apinames';
import {getRequest, postRequestFormData} from './NetworkServices';

export const userLoginService = async (data: {
  userid: string;
  password: string;
}) => {
  let {data: response} = await postRequestFormData(Apinames.userLogin, data);

  return response;
};

export const addUserService = async (data: {
  fullname: string;
  userid: string;
  email: string;
  password: string;
  firstname: string;
  lastname: string;
  country: string;
  roleid: string;
  city: string;
  token: string;
}) => {
  const queryString = new URLSearchParams(data).toString();
  const fullEndpoint = `${Apinames.addUser}&${queryString}`;

  let {data: response} = await getRequest(fullEndpoint);

  return response;
};

export const getTokenService = async () => {
  const {data: response} = await getRequest(Apinames.getToken);
  return response;
};

export const getRoleService = async (token: string) => {
  const body = {token};
  const queryString = new URLSearchParams(body).toString();
  const fullEndpoint = `${Apinames.getRole}&${queryString}`;
  const {data: response} = await getRequest(fullEndpoint);

  return response;
};
