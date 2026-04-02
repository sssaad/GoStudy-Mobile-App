import {
  IAcceptRequestResponse,
  IallAssignmentResponse,
  IBookingTeachersParentResponse,
  IBookingTeachersResponse,
  IBookTeacherProfileResponse,
  ICancelResponse,
  IChildsRequestResponse,
  ICountResponse,
  IInviteSentResponse,
  IMessageListResponse,
  IParentAllPerformaceResponse,
  IParentChildsResponse,
  ITeacherRatingResponse,
  IUpCommingSessionResponse,
  IUpcoomingAssignmentResponse,
  IUserProfileResponse,
} from '../@types/ApiInterfaces/IDashBoard';
import {IPaymnetResponse} from '../@types/ApiInterfaces/IProfileInterfaces';
import {Apinames} from '../constants/Apinames';
import {postRequest} from './NetworkServices';

export const countSerivice = async (data: {}, isStudent: boolean) => {
  let {data: response}: {data: ICountResponse} = await postRequest(
    !isStudent ? Apinames.teacherCounts : Apinames.getCount,
    data,
  );
  return response;
};

export const sessionService = async (data: {}) => {
  let {data: response}: {data: IUpCommingSessionResponse} = await postRequest(
    Apinames.getSessions,
    data,
  );
  return response;
};

export const bookTeacherService = async (data: {}, isStudent: boolean) => {
  let {data: response}: {data: IBookingTeachersResponse} = await postRequest(
    !isStudent ? Apinames.enrolledStudents : Apinames.bookTeachers,
    data,
  );
  return response;
};

export const upcomingAssignmentService = async (data: {
  userid: number;
  type: string;
}) => {
  let {data: response}: {data: IUpcoomingAssignmentResponse} =
    await postRequest(Apinames.upcomingAssignment, data);
  return response;
};

export const allAssignmentsService = async (data: {}, isStudent: boolean) => {
  let {data: response}: {data: IallAssignmentResponse} = await postRequest(
    isStudent ? Apinames.allAssignmentsStudent : Apinames.allAssignmentTeacher,
    data,
  );
  return response;
};

export const userProfileService = async (data: {}) => {
  let {data: response}: {data: IUserProfileResponse} = await postRequest(
    Apinames.teacherProfile,
    data,
  );
  return response;
};

export const paymentdetailService = async (data: {}) => {
  let {data: response}: {data: IPaymnetResponse} = await postRequest(
    Apinames.paymentDetails,
    data,
  );
  return response;
};

export const messagesServices = async (data: {}) => {
  let {data: response}: {data: IMessageListResponse} = await postRequest(
    Apinames.getLookUpData,
    data,
  );
  return response;
};

export const teacherRatingServices = async (data: {}) => {
  let {data: response}: {data: ITeacherRatingResponse} = await postRequest(
    Apinames.teacherRating,
    data,
  );
  return response;
};

export const teacherProfilebookService = async (data: {}) => {
  let {data: response}: {data: IBookTeacherProfileResponse} = await postRequest(
    Apinames.teacherProfile,
    data,
  );
  return response;
};

export const bookTeacherParentService = async (data: {}) => {
  let {data: response}: {data: IBookingTeachersParentResponse} =
    await postRequest(Apinames.bookTeachers, data);
  return response;
};
export const getParentRequestService = async (data: {}) => {
  let {data: response}: {data: IParentChildsResponse} = await postRequest(
    Apinames.getParentRequest,
    data,
  );
  return response;
};

export const getallperformanceService = async (data: {}) => {
  let {data: response}: {data: IParentAllPerformaceResponse} =
    await postRequest(Apinames.allPerfomance, data);
  return response;
};

export const sentParentInvite = async (data: {}) => {
  let {data: response}: {data: IInviteSentResponse} = await postRequest(
    Apinames.addChildRequest,
    data,
  );
  return response;
};

export const DeleteInvite = async (data: {}) => {
  let {data: response}: {data: IInviteSentResponse} = await postRequest(
    Apinames.deleteDynamics,
    data,
  );
  return response;
};

export const getChildRequestService = async (data: {}) => {
  let {data: response}: {data: IChildsRequestResponse} = await postRequest(
    Apinames.childRequest,
    data,
  );
  return response;
};

export const acceptRequestService = async (data: {}) => {
  let {data: response}: {data: IAcceptRequestResponse} = await postRequest(
    Apinames.updateDynamic,
    data,
  );
  return response;
};

export const cancelPlanService = async (data: {}) => {
  let {data: response}: {data: ICancelResponse} = await postRequest(
    Apinames.cancelPlan,
    data,
  );
  return response;
};
export const teacherProfileService = async (teacherId: number) => {
  try {
    let {data: response} = await postRequest('teacher_profile', {
      teacherid: teacherId, // ✅ FINAL FIX
    });

    console.log('Teacher Profile API:', response);

    return response;
  } catch (error) {
    console.log('Teacher Profile Error:', error);
    return null;
  }
};

export const getEnrolledStudentsService = async (
  teacherId: number,
  classuserid: string
) => {
  try {
    let {data: response} = await postRequest('getallenrolledstudents', {
      teacherid: teacherId,
      classuserid: classuserid, // 🔥 MUST
    });

    console.log('student Profile API:', response);
    

    return response;
  } catch (error) {
    console.log(error);
    return null;
  }
};

