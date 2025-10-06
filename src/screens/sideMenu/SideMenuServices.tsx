import {
  INotesResponse,
  IPaymentRecordsResponse,
} from '../../@types/ApiInterfaces/ISideMenu';
import {Apinames} from '../../constants/Apinames';
import {postRequest} from '../../services/NetworkServices';

export const paymentRecordService = async (data: {}) => {
  let {data: response}: {data: IPaymentRecordsResponse} = await postRequest(
    Apinames.getLookUpData,
    data,
  );
  return response;
};

export const notesService = async (data: {}) => {
  let {data: response}: {data: INotesResponse} = await postRequest(
    Apinames.notes,
    data,
  );
  return response;
};
