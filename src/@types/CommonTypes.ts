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
