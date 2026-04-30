import api from './axios';

export const getPreferences = () => api.get('/preferences');
export const savePreferences = (data) => api.put('/preferences', data);
