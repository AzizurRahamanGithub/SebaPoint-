import { Platform } from 'react-native';

// For a real phone, set this to your PC LAN IP, e.g. '192.168.0.105'
const LAN_IP = '';

function getHost() {
  if (LAN_IP) {
    return LAN_IP;
  }
  if (Platform.OS === 'android') {
    return '10.0.2.2';
  }
  return '127.0.0.1';
}

export const BASE_URL = `http://${getHost()}:8000/api/v1`;
