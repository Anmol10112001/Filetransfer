import { launchImageLibrary, Asset } from 'react-native-image-picker';
import { pick } from '@react-native-documents/picker';
import { PermissionsAndroid, Platform } from 'react-native';

type MediaPickedCallback = (media: Asset) => void;
type FilePickedCallback = (file: any) => void;

export const pickImage = (onMediaPickedUp: MediaPickedCallback) => {
  launchImageLibrary(
    {
      mediaType: 'photo',
      quality: 1,
      includeBase64: false,
    },
    (response: any) => {
      if (response.didCancel) {
        console.log('User canceled image picker');
      } else if (response.errorCode) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else {
        const { assets } = response;
        if (assets && assets.length > 0) {
          const selectedImage = assets[0];
          onMediaPickedUp(selectedImage);
        }
      }
    },
  );
};

export const pickDocument = async (onFilePickedUp: FilePickedCallback) => {
  try {
    const [pickResult] = await pick();
    onFilePickedUp(pickResult);
  } catch (err: unknown) {
    console.log(err);
  }
};

export const formatFileSize = (sizeInBytes: number): string => {
  if (sizeInBytes >= 1024 ** 3) {
    return (sizeInBytes / 1024 ** 3).toFixed(2) + ' GB';
  } else if (sizeInBytes >= 1024 ** 2) {
    return (sizeInBytes / 1024 ** 2).toFixed(2) + ' MB';
  } else if (sizeInBytes >= 1024) {
    return (sizeInBytes / 1024).toFixed(2) + ' KB';
  } else {
    return sizeInBytes + ' B';
  }
};

export const checkFilePermissions = async (): Promise<boolean> => {
  if (Platform.OS !== 'android') {
    return true;
  }

  const apiLevel = typeof Platform.Version === 'string' 
    ? parseInt(Platform.Version, 10) 
    : Platform.Version;

  console.log('Checking permissions for Android API Level:', apiLevel);

  try {
    if (apiLevel >= 33) {
      // Android 13+ (API 33+) requires granular media permissions
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_VIDEO,
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_AUDIO,
      ]);

      const isGranted =
        granted['android.permission.READ_MEDIA_IMAGES'] === 'granted' ||
        granted['android.permission.READ_MEDIA_VIDEO'] === 'granted' ||
        granted['android.permission.READ_MEDIA_AUDIO'] === 'granted';

      console.log('Android 13+ Media Permissions:', isGranted ? 'GRANTED' : 'DENIED');
      return isGranted;
    } else {
      // Android 12 and below use standard storage permissions
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      ]);

      const isGranted =
        granted['android.permission.READ_EXTERNAL_STORAGE'] === 'granted' &&
        granted['android.permission.WRITE_EXTERNAL_STORAGE'] === 'granted';

      console.log('Legacy Storage Permissions:', isGranted ? 'GRANTED' : 'DENIED');
      return isGranted;
    }
  } catch (err) {
    console.warn('Permission request error:', err);
    return false;
  }
};
