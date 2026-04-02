import {postRequest} from './NetworkServices';

// ✅ GET STUDENT RECORDINGS
export const recordingsService = async (studentId: number) => {
  try {
    let {data: response} = await postRequest(
      'get_student_recordings',
      {
        studentid: studentId,
      },
    );

    console.log('Recording API Response:', response);

    return response;
  } catch (error) {
    console.log('Recording Error:', error);
    return null;
  }
};