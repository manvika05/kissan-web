const AUTH_KEY = 'kissan_auth';

export const getLocalAuth = () => {
  if (typeof window === 'undefined') return null;
  try {
    return JSON.parse(localStorage.getItem(AUTH_KEY) || 'null');
  } catch {
    return null;
  }
};

export const setLocalAuth = (auth) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
};

export const clearLocalAuth = () => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(AUTH_KEY);
};

export const getUserRole = () => getLocalAuth()?.user?.role || 'guest';

export const isTokenExpired = (token) => {
  if (!token) return true;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
};

export const getAccessToken = () => getLocalAuth()?.accessToken;
export const getRefreshToken = () => getLocalAuth()?.refreshToken;
