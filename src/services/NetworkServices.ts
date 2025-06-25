import axios from 'axios';
import {baseUrl, requestTimeout} from '../constants/Config';

export const getRequest = async (endPoint: string) => {
  console.log('url :::', baseUrl + endPoint);
  const response = await axios({
    url: `${baseUrl}${endPoint}`,
    method: 'get',
    headers: {
      'Content-Type': 'application/json',
      Connection: 'close',
      'x-api-key': 'abc123456789',
      userid: 'test',
      password: 'test',
      projectid: '1',
    },

    timeout: requestTimeout,
  });

  return response;
};

export const postRequest = async (endPoint: string, data: {}) => {
  let update = {
    ...data,
    token: global.token,
  };
  const response = await axios({
    url: `${baseUrl}${endPoint}`,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Connection: 'close',
      'x-api-key': 'abc123456789',
      userid: 'test',
      password: 'test',
      projectid: '1',
    },
    data: update,
    timeout: requestTimeout,
  });

  return response;
};

// export const postRequestFormData = async (endPoint: string, data: any) => {
//   const formData = new URLSearchParams();
//   Object.keys(data).forEach(key => {
//     formData.append(key, data[key]);
//   });

//   const response = await axios({
//     url: `${baseUrl}${endPoint}`,
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/x-www-form-urlencoded',
//       Connection: 'close',
//       Authorization: 'Bearer ' + global.token,
//       'x-api-key': 'abc123456789',
//       userid: 'test',
//       password: 'test',
//       projectid: '1',
//     },
//     data: formData.toString(),
//     timeout: requestTimeout,
//   });

//   return response;
// };

export const postRequestFormData = async (endPoint: string, data: any) => {
  const formData = new FormData();
  Object.keys(data).forEach(key => {
    formData.append(key, data[key]);
  });

  console.log('Check form data ', formData);
  const response = await axios.post(`${baseUrl}${endPoint}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      Authorization: 'Bearer ' + global.token,
      'x-api-key': 'abc123456789',
      userid: 'test',
      password: 'test',
      projectid: '1',
      token: global.token,
    },
    timeout: requestTimeout,
  });

  return response;
};

export const postRequestFormDataImages = async (
  endPoint: string,
  data: any,
) => {
  const formData = new FormData();
  formData.append('uploadfile', data);
  // Object.keys(data).forEach(key => {
  //   formData.append(key, data[key]);
  // });

  console.log('Check form data ', formData);
  const response = await axios.post(`${baseUrl}${endPoint}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      Authorization: 'Bearer ' + global.token,
      'x-api-key': 'abc123456789',
      userid: 'test',
      password: 'test',
      projectid: '1',
      token: global.token,
    },
    timeout: requestTimeout,
  });

  return response;
};
