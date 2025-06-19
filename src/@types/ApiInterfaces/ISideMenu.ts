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
