import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

// ⚠️  Change this to your machine's local IP when testing on a physical device
// For Android emulator: http://10.0.2.2:5000
// For physical device: http://YOUR_LOCAL_IP:5000
export const BASE_URL = 'http://192.168.153.136:5000';

const api = axios.create({
  baseURL: `${BASE_URL}/api`,
  headers: { 'Content-Type': 'application/json' },
});

// Attach token to every request automatically
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
