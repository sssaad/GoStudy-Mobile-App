// import {postRequest} from './NetworkServices';

// export const reviewService = async (studentId: number) => {
//   try {
//     let {data: response} = await postRequest('get_session', {
//       studentid: studentId,
//     });

//     console.log('Review API Response:', response);

//     return response;
//   } catch (error) {
//     console.log('Review Error:', error);
//     return null;
//   }
// };

import {postRequest} from './NetworkServices';

// ✅ STUDENT REVIEWS (EXISTING - NO CHANGE)
export const reviewService = async (studentId: number) => {
  try {
    let {data: response} = await postRequest('get_session', {
      studentid: studentId,
    });

    console.log('Review API Response:', response);

    return response;
  } catch (error) {
    console.log('Review Error:', error);
    return null;
  }
};

// ✅ TEACHER RATINGS (NEW)
export const teacherRatingService = async (teacherId: number) => {
  try {
    let {data: response} = await postRequest('get_session', {
      teacherid: teacherId, // 🔥 DIFFERENCE
    });

    console.log('Teacher Rating API Response:', response);

    return response;
  } catch (error) {
    console.log('Teacher Rating Error:', error);
    return null;
  }
};