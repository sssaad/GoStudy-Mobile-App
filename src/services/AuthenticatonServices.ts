import {
  IAddUser,
  ICheckEailReponse,
  Icommon,
  IGetOtpResponse,
  ILoginResponse,
  IResetPassword,
  IRolesResponse,
  IToken,
  IUser,
} from '../@types/ApiInterfaces/IAuthentication';
import {Apinames} from '../constants/Apinames';
import {getRequest, postRequest, postRequestFormData} from './NetworkServices';

export const userLoginService = async (data: {
  userid: string;
  password: string;
}) => {
  let {data: response}: {data: ILoginResponse} = await postRequestFormData(
    Apinames.userLogin,
    data,
  );

  return response;
};

export const addUserService = async (data: {
  fullname: string;
  // userid: string;
  email: string;
  password: string;
  firstname: string;
  lastname: string;
  // country: string;
  roleid: string;
  // city: string;
}) => {
  let {data: response}: {data: IAddUser} = await postRequest(
    Apinames.addUser,
    data,
  );
  return response;
};

export const getTokenService = async () => {
  const {data: response}: {data: IToken} = await getRequest(Apinames.getToken);
  return response;
};

export const getRoleService = async () => {
  const {data: response}: {data: IRolesResponse} = await postRequest(
    Apinames.getRole,
    {},
  );

  return response;
};

export const checkEmailService = async (data: {email: string}) => {
  const {data: response}: {data: ICheckEailReponse} = await postRequest(
    Apinames.sendOtp,
    data,
  );

  return response;
};

export const resetPasswordService = async (data: {
  email: string;
  newpassword: string;
}) => {
  const {data: response}: {data: IResetPassword} = await postRequest(
    Apinames.resetPassword,
    data,
  );

  return response;
};

export const registerOtpService = async (data: {userId: number}) => {
  const {data: response}: {data: IGetOtpResponse} = await postRequest(
    Apinames.registerOtp,
    data,
  );

  return response;
};
