import {Icommon} from './IAuthentication';

export interface ITeachersProfileReponse extends Icommon {
  data?: ITeachersProfile[];
}

export interface ITeachersProfile {
  id: number;
  userid: number;
  firstname: string | null;
  lastname: string | null;
  email: string | null;
  phonenumber: string | null;
  country: string | null;
  city: string | null;
  dob: string | null;
  gender: string | null;
  recoveryemail: string | null;
  recoveryphonenumber: string | null;
  imagepath: string;
  levelid: number | null;
  languageid: number | null;
  nationalityid: number | null;
  createdby: number | null;
  createddate: string | null;
  modifiedby: number | null;
  modifieddate: string | null;
  deleted: number | null;
  fees: string | null;
  subjectid: number | null;
  subjectname: string | null;
  intro: string | null;
  teachexp: string | null;
  motivedesc: string | null;
  headline: string | null;
  description: string | null;
  thumbnails: string | null;
  videolink: string | null;
  videopath: string | null;
  certified_flag: number | null;
  average_rating: number | null;
  total_review: number | null;
  total_booking: number | null;
  lasttwodaybooking: number | null;
  availability: string | null;
}

export interface IPaymentUrlResponse extends Icommon {
  data: {
    url: string;
  };
}
export interface ITeacherbookingResponse extends Icommon {
  data: {
    id: number;
  };
}

export interface IReviewResponse {
  statusCode: number;
  message: string;
  data: {
    id: number;
  };
}

export interface ICommonLinks {
  commonHostLink: string;
  commonModeratorLink: string;
  commonParticipantLink: string;
}

export interface IParsedResponseData {
  classId: string;
  commonLinks: ICommonLinks;
  hostLink: string;
}

export interface IMyWhiteBoardData {
  id: string;
  userid: string;
  hostLink: string;
  response: string;
  parsedResponse?: IParsedResponseData;
}

export interface IMyWhiteBoardResponse {
  statusCode: number;
  message: string;
  data: IMyWhiteBoardData[];
}
