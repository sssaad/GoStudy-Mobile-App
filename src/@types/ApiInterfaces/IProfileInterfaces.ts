import {Icommon} from './IAuthentication';

export interface ILanguagesResposne extends Icommon {
  data: ILanguage[];
}
export interface ILanguage {
  id: string;
  language: string;
}

export interface INationalitiesResposne extends Icommon {
  data: INationnality[];
}
export interface INationnality {
  id: string;
  nationality: string;
}

export interface ILevelsResposne extends Icommon {
  data: ILevel[];
}
export interface ILevel {
  id: string;
  level: string;
}

export interface IDegreeType {
  id: string;
  title: string;
}

export interface IUpdateRecordReposne extends Icommon {
  data: {id: number};
}

// certifications inetrfaces
export interface ICertificationType {
  id: string;
  title: string;
}

export interface IProfileSubjectsResponse extends Icommon {
  data: IsubjectProfile[];
}

export interface IsubjectProfile {
  id: string;
  subjectname: string;
}

export interface IUpdateImageResponse extends Icommon {
  data: {file_path: string};
}

export interface ITimeZoneResposne extends Icommon {
  data: ITimeZone[];
}

export interface ITimeZone {
  id: string;
  timezone: string;
}

export interface ISelectedChild {
  id: string;
  childName: string;
}

export interface IPaymnetResponse {
  statusCode: number;
  message: string;
  data: IPaymentDetail[];
}

export interface IPaymentDetail {
  id: string;
  userid: string;
  bankname: string;
  accounttitle: string;
  bankaccountno: string;
  iban: string;
  sortcode: string;
  swiftcode: string;
  createdby: string | null;
  createddate: string;
  modifiedby: string | null;
  modifieddate: string | null;
  currency: string;
  hourlyrate: string;
}

export interface IUpdatePaymentDetails extends Icommon {
  data: {id: string};
}

export interface IGradesResponse extends Icommon {
  data: IGrade[];
}

export interface IGrade {
  id: string;
  Year: number;
  price_per_hour: number;
  price_per_month: number;
  is_deleted: number;
}

export interface IGradeUpdate {
  id: string;
  title: string;
}
