import {Icommon} from './IAuthentication';
import {ITimeZone} from './IProfileInterfaces';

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
  session_link: string;
  studentname?: string | null;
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

export interface IUpcoomingAssignmentResponse extends Icommon {
  data: IAssignmentData;
}
export interface IAssignmentData {
  upcoming_assignment_data: IUpcomminAssignment[];
}

export interface IUpcomminAssignment {
  id: number;
  userid: number;
  assignmentpath: string;
  title: string;
  studentid: number;
  status: string;
  duedate: string;
  createddate: string;
  description: string;
  teacherid: number;
  teachername: string;
  studentname: string;
  teacherimage: string;
  subjectid: number;
  subjectname: string;
  studentimage: string;
}

export interface IBookingTeachersResponse extends Icommon {
  data: IBookingTeachersData;
}

export interface IBookingTeachersData {
  bookingteachers?: IBookingTeacher[];
  student_data?: IBookingTeacher[];
}

export interface IBookingTeachersParentResponse extends Icommon {
  data: {
    bookingteachers: IBookingTeacher[];
  };
}

export interface IBookingTeacher {
  bookingid: number;
  bookdate: string;
  slot_start: string;
  slot_end: string;
  payment_status: string;
  trail_done: number;
  studentid: number;
  teacherid: number;
  teachername: string;
  studentname: string;
  subjectid: number;
  subjectname: string;
  teacherimage?: string;
  studentimage?: string;
}

export interface IallAssignmentResponse extends Icommon {
  data: IallAssignmentData;
}
export interface IallAssignmentData {
  assignment_data: IAllAssignment[];
}

export interface IAllAssignment {
  id: number;
  assignmentpath: string;
  teacherid: number;
  studentid: number;
  title: string;
  duedate: string;
  status: string;
  subjectid: number;
  subjectname: string;
  createddate: string;
  teachername?: string;
  marks_obtained: number | null;
  studentname?: string;
}

export interface IUserProfileResponse extends Icommon {
  data: IUserProfileData;
}
export interface IUserProfileData {
  profile: IUserProfile[];
  educationdeails: IEducationDetail[];
  certifications: ICertification[];
  teacheravailability: Iavailability[];
  teachingprofile: ITeachingProfileinProfile[];
  video: IVideoProfile[];
}

export interface Iavailability {
  createdby: string;
  createddate: string;
  day: string;
  deleted: string;
  id: string;
  isGroup: string;
  modifiedby: string;
  modifieddate: string;
  noofParticipants: string;
  timefrom: string;
  timeto: string;
  timezoneid: string;
  userid: string;
}

export interface IGroupedAvailability {
  day: string;
  slots: Iavailability[];
}

export interface IUserProfile {
  id: number;
  userid: number;
  firstname: string;
  lastname: string;
  email: string;
  phonenumber: string;
  country: string;
  dob: string;
  gender: string;
  recoveryemail: string;
  recoveryphonenumber: string;
  imagepath: string;
  levelid: number;
  languageid: number;
  nationalityid: number;
  createdby: number;
  createddate: string;
  modifiedby: number;
  modifieddate: string;
  deleted: number;
  fees: number | null;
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
  certified_flag: boolean | null;
  average_rating: number | null;
  total_review: number;
  total_booking: number;
  lasttwodaybooking: number;
  availability: string | null;
  language?: string;
  nationality?: string;
  level?: string;
  drivinglicense: string;
  passportid: string;
  area: string;
  street: string;
  city: string;
  postcode: string;
  parentemail: string;
  timezoneid: string;
   currency: string;
}
export interface ICertification {
  id: string;
  teacherid: string;
  subject: string;
  type: string;
  description: string;
  issuedby: string;
  startdate: string;
  enddate: string;
  docpath: string;
  createdby: string;
  createddate: string;
  modifiedby: string;
  modifieddate: string;
  deleted: string;
}

export interface IEducationDetail {
  id: string;
  userid: string;
  university: string;
  degree: string;
  degreetype: string;
  Specialisation: string;
  // Specialisation: string;
  startdate: string;
  enddate: string;
  docpath: string;
  createdby: string;
  createddate: string;
  modifiedby: string;
  modifieddate: string;
  deleted: string;
}

export interface IMessageListResponse extends Icommon {
  data: IMessage[];
}
export interface IMessage {
  id: string;
  teacherid: string;
  studentid: string;
  studentname: string;
  teachername: string;
  status: string;
  studentimage: string;
  teacherimage: string;
  timestamp: string | null;
}

export interface ITeachingProfileinProfile {
  id: string;
  teacherid: string;
  subjectid: string;
  intro: string;
  teachexp: string;
  motivedesc: string;
  headline: string;
  createdby: string;
  createddate: string;
  modifiedby: string;
  modifieddate: string;
  deleted: string;
  certified_flag: string;
  subjectName?: string;
}

export interface IVideoProfile {
  id: string;
  teacherid: string;
  videopath: string;
  videolink: string;
  thumbnails: string;
  description: string;
  createdby: string;
  createddate: string;
  modifiedby: string;
  modifieddate: string;
  deleted: string;
}

export interface ITeacherRatingResponse extends Icommon {
  data: ITeacherRating[];
}

export interface ITeacherRating {
  id: number;
  bookingid: number;
  teacherid: number;
  studentid: number;
  rating: number;
  review: string;
  created_at: string;
  studentname: string;
  imagepath: string;
}

export interface IBookTeacherProfileResponse extends Icommon {
  data: IBookTeacherProfile;
}

export interface IBookTeacherProfile {
  profile: IUserProfile[];
  educationdeails: IEducationDetail[];
  certifications: ICertification[];
  teacheravailability: IBookTeacherAvailability[];
  teachingprofile: ITeachingProfileinProfile[];
  video: IVideoProfile[];
  teachingprofile_subjects?: {
  subjectname: string;
}[];

}

export interface IBookTeacherAvailability {
  id: string;
  userid: string;
  timezoneid: string;
  day: string;
  timefrom: string;
  timeto: string;
  createdby: string;
  createddate: string;
  modifiedby: string;
  modifieddate: string;
  deleted: string;
  isGroup: string;
  noofParticipants: string;
}

export interface IParentChildsResponse extends Icommon {
  data: {
    student_data: IChild[];
  };
}

export interface IChildsRequestResponse extends Icommon {
  data: {
    parent_data: IChild[];
  };
}

export interface IChild {
  userid: number;
  firstname: string;
  lastname: string;
  request_id: number;
  status: string;
}

export interface IParentAllPerformaceResponse extends Icommon {
  data: IChildPerformance[];
}

export interface IChildPerformance {
  id: number;
  sessionid: number;
  studentid: number;
  teacherid: number;
  punctuality: string;
  engagement: string;
  behaviour: string;
  understanding: string;
  final_class_grade: string;
  teacher_feedback: string;
  created_at: string;
  teachername: string;
  studentname: string;
  studentimage: string;
}

export interface IInviteSentResponse {
  statusCode: number;
  message: string;
  data?: any;
}

export interface IAcceptRequestResponse {
  statusCode: number;
  message: string;
  data: {
    id: number;
  };
}

export interface ICancelResponse {
  statusCode: number;
  message: string;
  data: [];
}
