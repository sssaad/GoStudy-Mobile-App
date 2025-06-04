import {PermissionsAndroid, Alert, Platform} from 'react-native';

export const requestCameraAndMicPermission = async () => {
  try {
    const granted = await PermissionsAndroid.requestMultiple([
      PermissionsAndroid.PERMISSIONS.CAMERA,
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
    ]);

    const cameraGranted =
      granted['android.permission.CAMERA'] ===
      PermissionsAndroid.RESULTS.GRANTED;
    const micGranted =
      granted['android.permission.RECORD_AUDIO'] ===
      PermissionsAndroid.RESULTS.GRANTED;

    if (!cameraGranted || !micGranted) {
      return false;
    }

    return true;
  } catch (err) {
    console.warn('Permission error:', err);
    return false;
  }
};
