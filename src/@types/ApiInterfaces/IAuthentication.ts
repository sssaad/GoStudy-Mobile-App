export interface Icommon {
  statusCode: number;
  message: string;
}

export interface IToken extends Icommon {
  Token: string;
}

export interface IRolesResponse extends Icommon {
  data: IRole[];
}

export interface IRole {
  roleid: string;
  rolename: string;
  createdby: string | null;
  createddate: string;
  modifiedby: string | null;
  modifieddate: string | null;
  deleted: string;
}

export interface IAddUser extends Icommon {
  data: {
    id: number;
  };
}

export interface IResetPassword extends Icommon {
  data: {
    id: number;
    email: string;
  };
}

export interface ILoginResponse extends Icommon {
  data: {
    userdata: IUser[];
    other_data: boolean;
  };
}
export interface IUser {
  id: number;
  fullname: string;
  email: string;
  password: string;
  phonenumber: string;
  roleid: number;
  createdby: string | null;
  createddate: string;
  modifiedby: string | null;
  modifieddate: string;
  deleted: number;
  active: number;
  imagepath: string;
}

export interface ICheckEailReponse extends Icommon {
  data?: {
    id: number;
    otp: string;
    email_return: string;
  };
}

export interface IGetOtpResponse extends Icommon {
  data: {
    otp: number;
  };
}
