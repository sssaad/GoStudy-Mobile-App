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
  console.log('URL', baseUrl + endPoint);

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
    data: data,
    timeout: requestTimeout,
  });

  return response;
};

export const postRequestFormData = async (endPoint: string, data: any) => {
  const formData = new URLSearchParams();
  Object.keys(data).forEach(key => {
    formData.append(key, data[key]);
  });

  const response = await axios({
    url: `${baseUrl}${endPoint}`,
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Connection: 'close',
      Authorization: 'Bearer ' + global.authToken,
      'x-api-key': 'abc123456789',
      userid: 'test',
      password: 'test',
      projectid: '1',
    },
    data: formData.toString(),
    timeout: requestTimeout,
  });

  return response;
};
