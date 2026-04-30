import api from './axios';

export const getSessions      = ()          => api.get('/chat/sessions').then(r => r.data);
export const createSession    = (data)      => api.post('/chat/sessions', data).then(r => r.data);
export const deleteSession    = (id)        => api.delete(`/chat/sessions/${id}`).then(r => r.data);
export const renameSession    = (id, title) => api.patch(`/chat/sessions/${id}/title`, { sessionTitle: title }).then(r => r.data);
export const getMessages      = (id)        => api.get(`/chat/sessions/${id}/messages`).then(r => r.data);
export const sendMessage      = (id, msg)   => api.post(`/chat/sessions/${id}/messages`, { message: msg }).then(r => r.data);
