import {Icommon} from './IAuthentication';

export interface IPaymentRecordsResponse extends Icommon {
  data: IPaymentRecord[];
}

export interface IPaymentRecord {
  id: string;
  bookingid: string;
  amount: string;
  userid: string;
  sessionscount: string;
  createdby: string;
  createddate: string;
  modifiedby: null;
  modifieddate: null;
  deleted: string;
  is_cancelled: string;
}

export interface INote {
  bookdate: string;
  studentid: number;
  teacherid: number;
  video_sessionid: string;
  file_path: string;
  file_type: string;
  createtime: string | null;
  subjectname: string;
  teachername: string;
  studentname: string;
}

export interface INotesResponse {
  statusCode: number;
  message: string;
  data: {
    user_notes: INote[];
  };
}
