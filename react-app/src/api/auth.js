import api, { getPayload } from './client';

export async function loginUser(email, password) {
  const res = await api.post('/auth/login/', {
    identifier: email,
    password,
  });
  return getPayload(res);
}

export async function registerUser(fullName, email, password) {
  const res = await api.post('/auth/register/', {
    full_name: fullName,
    email,
    password,
  });
  return getPayload(res);
}

export async function getProfile() {
  const res = await api.get('/auth/profile/');
  return getPayload(res);
}
