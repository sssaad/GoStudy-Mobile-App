import {Icommon} from './IAuthentication';

export interface ICountResponse extends Icommon {
  data: {
    tablecounts: ICount;
  };
}
export interface ICount {
  totalbooking: string;
  totalassignment: string;
  totalrecordings: string;
}

interface SessionParticipant {
  name: string;
  image: string;
  userid: number;
}

export interface IUpcommingSession {
  bookingid: number;
  bookdate: string;
  slot_start: string;
  slot_end: string;
  payment_status: string;
  studentid: number;
  teacherid: number;
  subjectid: number;
  subjectname: string;
  teachername: string;
  roomid: string;
  sessionid: number | null;
  teacherimage: string;
  participant: SessionParticipant[];
}

export interface IUpCommingSessionResponse extends Icommon {
  data: {
    session_data: IUpcommingSession[];
  };
}

interface Availability {
  day: string;
  timeto: string; // e.g. "19:00:00.000000"
  timefrom: string; // e.g. "18:00:00.000000"
  timezoneid: number;
}

export interface ITeacher {
  id: number;
  userid: number;
  firstname: string;
  lastname: string;
  email: string;
  phonenumber?: string | null;
  country: string;
  city?: string | null;
  dob?: string | null; // date in "YYYY-MM-DD" format or null
  gender?: string | null;
  recoveryemail?: string | null;
  recoveryphonenumber?: string | null;
  imagepath?: string | null;
  levelid?: number | null;
  languageid?: number | null;
  nationalityid?: number | null;
  createdby?: number | null;
  createddate: string; // datetime string
  modifiedby?: number | null;
  modifieddate: string; // datetime string
  deleted: number;
  fees: string;
  subjectid: number;
  subjectname: string;
  intro: string;
  teachexp?: string | null;
  motivedesc: string;
  headline: string;
  description?: string | null;
  thumbnails: string;
  videolink: string;
  videopath: string;
  certified_flag: number;
  average_rating?: number | null;
  total_review: number;
  total_booking: number;
  lasttwodaybooking: number;
  availability: string; // JSON string of Availability[]
}

// Root response interface
export interface ITeachersListResponse extends Icommon {
  data: ITeacher[];
}
