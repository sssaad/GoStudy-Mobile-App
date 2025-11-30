import {
  IFutureBookingResponse,
  IMonhtlyStripeCheckoutSessionResponse,
  IMonthlyResponse,
  IMyWhiteBoardResponse,
  IPaymentUrlResponse,
  IReviewResponse,
  ITeacherbookingResponse,
  ITeachersProfileReponse,
  SubscriptionDetailsResponse,
} from '../@types/ApiInterfaces/IBookTeachers';
import {IGradesResponse} from '../@types/ApiInterfaces/IProfileInterfaces';
import {Apinames} from '../constants/Apinames';
import {postRequest} from './NetworkServices';

export const teacherProfilesService = async () => {
  let {data: response}: {data: ITeachersProfileReponse} = await postRequest(
    Apinames.teacherProfiles,
    {},
  );
  return response;
};

export const urlService = async (data: {}) => {
  let {data: response}: {data: IPaymentUrlResponse} = await postRequest(
    Apinames.paymentUrl,
    data,
  );
  return response;
};

export const bookaTeacherService = async (data: {}) => {
  let {data: response}: {data: ITeacherbookingResponse} = await postRequest(
    Apinames.bookaTeacher,
    data,
  );
  return response;
};

export const ReviewService = async (data: {}) => {
  let {data: response}: {data: IReviewResponse} = await postRequest(
    Apinames.updateDynamic,
    data,
  );
  return response;
};

export const myWhiteBoardService = async (data: {}) => {
  let {data: response}: {data: IMyWhiteBoardResponse} = await postRequest(
    Apinames.getLookUpData,
    data,
  );
  return response;
};

export const GetPricing = async (data: {}) => {
  let {data: response}: {data: IGradesResponse} = await postRequest(
    Apinames.getpricing,
    data,
  );
  return response;
};

export const FutureCountsService = async (data: {}) => {
  let {data: response}: {data: IFutureBookingResponse} = await postRequest(
    Apinames.getFuturebookingCount,
    data,
  );
  return response;
};

export const getMonhtlySubscriptionService = async (data: {}) => {
  let {data: response}: {data: IMonthlyResponse} = await postRequest(
    Apinames.monhtlySubscription,
    data,
  );
  return response;
};

export const getSubsbcriptionDetailsService = async (data: {}) => {
  let {data: response}: {data: SubscriptionDetailsResponse} = await postRequest(
    Apinames.subscriptionDetails,
    data,
  );
  return response;
};

export const BlockMonhtlyPaymentService = async (data: {}) => {
  let {data: response}: {data: IMonhtlyStripeCheckoutSessionResponse} =
    await postRequest(Apinames.monhtlyPaymentIntent, data);
  return response;
};
