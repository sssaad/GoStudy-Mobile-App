import {IUser} from './ApiInterfaces/IAuthentication';
import {
  IBookTeacherAvailability,
  IUpcommingSession,
} from './ApiInterfaces/IDashBoard';

export interface ILoader {
  loading: boolean;
  isnotTransparent?: boolean;
}

export type AssignmentStatus = 'Pending' | 'Progress' | 'Graded';

export interface IAssignment {
  id: number;
  assignmentpath: string;
  teacherid: number;
  studentid: number;
  title: string;
  duedate: string; // format: 'YYYY-MM-DD'
  status: AssignmentStatus;
  subjectid: number;
  subjectname: string;
  createddate: string; // format: 'YYYY-MM-DD HH:mm:ss'
  teachername: string;
  marks_obtained: number | null;
}

export interface IAssignmentResponse {
  statusCode: number;
  message: string;
  data: {
    assignment_data: IAssignment[];
  };
}

export interface IMessagePopUp extends IMessageCommon {
  message: string;
  chatMessages: IChatMessage[];
  onPressHideChat: () => void;
  onChangeMessage: (text: string) => void;
  onpressSentMessage: () => void;
}

export interface IMessageCommon {
  isShowChat: boolean;
}

export interface IChatMessage {
  sender: string;
  name: string;
  timestamp: string;
  image: string;
  text: string;
  userId: number;
}

export interface IStudentsOnlineList {
  isShowStudentPopup: boolean;
  usersList: IStudentsRecord[];
  onPressHideStudentlistPopUp: () => void;
  onAllowTeacherControl: (item: IStudentsRecord, isVideo: boolean) => void;
}

// ====================
export interface IStudentsRecord {
  type: string;
  remoteUid: number;
  name: string;
  image: string;
  time: string;
  userId: string;
  role: string;
  audioState: boolean;
  videoState: boolean;
}

export interface IsimpleHeader {
  onPressBack: () => void;
}
export interface ISimpleHeaderProps extends IsimpleHeader {
  title: string;
  backgroundColor?: string;
}
export interface IImagepickerCommon {
  onChangeImagePressed: (flat: number) => void;
  onImagePickerOpen: () => void;
  onImagePickerPopupClose: () => void;
}

export type IWeekDay =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

export interface ISlots {
  day: IWeekDay;
  slots: IBookTeacherAvailability[];
}

export interface IcurrentTimeIndex {
  index: number;
  subIndex: number;
}

export interface ISchedulePopUp {
  isShowPopUp: boolean;
  userInfo: IUser | null;
  selectedSession: IUpcommingSession | null;
  onPreeJoinnowPopUp: (id: number) => void;
  onPressHidePopUp: () => void;
}

export interface IMeritAssignmentResponse {
  statusCode: number;
  message: string;
  data: IMeritAssignment[];
}

export interface IMeritAssignment {
  id: string;
  session_id: string;
  teacherid: string;
  studentid: string;
  title: string;
  description: string;
  duedate: string; // "0000-00-00" or valid date
  marks_obtained: number | null;
  assignmentpath: string;
  status: string;
  createdby: string;
  createddate: string;
  modifiedby: string | null;
  modifieddate: string | null;
  deleted: string;
}

export interface ITeacherFeedbackResponse {
  statusCode: number;
  message: string;
  data: IMeritPerformance[];
}

export interface IMeritPerformance {
  id: string;
  sessionid: string;
  studentid: string;
  teacherid: string;
  punctuality: string;
  engagement: string;
  behaviour: string;
  understanding: string;
  final_class_grade: string;
  teacher_feedback: string;
  created_at: string; // keep as string, or convert to Date later
}
