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
