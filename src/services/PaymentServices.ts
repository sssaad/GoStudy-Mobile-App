import {postRequest} from './NetworkServices';
import {Apinames} from '../constants/Apinames';

export const PaymentServices = {
  getPayments: async (tab: number, studentId: number) => {
    try {
      // 🔵 DIRECT PAYMENT
      if (tab === 0) {
        const res: any = await postRequest(
          Apinames.runStoredProcedure,
          {
            procedureName: 'get_student_direct_booking_payments',
            parameters: [studentId],
          },
        );

        return res?.data?.data || [];
      }

      // 🟣 SUBSCRIPTION (FIXED)
      if (tab === 1) {
        const res: any = await postRequest(
          Apinames.monhtlySubscription,
          {
            userid: studentId,
            showExpired: 'Yes',
          },
        );

        return res?.data?.data || []; // ✅ IMPORTANT FIX
      }

      // 🟢 BLOCK BOOKING
      if (tab === 2) {
        const res: any = await postRequest(
          Apinames.runStoredProcedure,
          {
            procedureName: 'get_user_block_payments',
            parameters: [studentId],
          },
        );

        return res?.data?.data || [];
      }

      return [];
    } catch (error) {
      console.log('PAYMENT ERROR:', error);
      return [];
    }
  },
};