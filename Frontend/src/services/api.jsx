import API from '../config/api';
import AuthService from './authService';

export const login = async (credentials) => {
  const response = await API.post('/auth/login', credentials);

  if (response.data.token) {
    AuthService.saveToken(response.data.token);
    AuthService.saveUser(response.data.user);
  }

  return response;
};

export const signup = async (userData) => {
  const response = await API.post('/auth/signup', userData);

  if (response.data.token) {
    AuthService.saveToken(response.data.token);
    AuthService.saveUser(response.data.user);
  }

  return response;
};

export const checkAuth = () => {
  return AuthService.isAuthenticated();
};

export const getRooms = async () => {
  const response = await API.get('/rooms');
  return response.data;
};

export const createRoom = async (roomData) => {
  const response = await API.post('/rooms', roomData);
  return response.data;
};

export const checkRoomPassword = async (roomId, password) => {
  const response = await API.post('/rooms/check-password', {
    roomId,
    password,
  });
  return response.data;
};

export const fileService = {
  uploadFile: async (file, roomId, userId) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('roomId', roomId);
    formData.append('userId', userId);

    return API.post('/files/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  getFilesByRoom: async (roomId) => {
    return API.get(`/files/room/${roomId}`);
  },

  getFilesByUser: async (userId) => {
    return API.get(`/files/user/${userId}`);
  },

  deleteFile: async (fileId) => {
    return API.delete(`/files/${fileId}`);
  },

  getDownloadUrl: async (fileId) => {
    return API.get(`/files/download/${fileId}`);
  },
};

export const summarizePdf = async (fileId) => {
  return API.get(`/files/summarize/${fileId}`);
};

export const startVideoCall = async (roomId) => {
  const res = await API.post('/video-calls/start', { roomId });
  return res.data;
};

export const endVideoCall = async (callId) => {
  const res = await API.post('/video-calls/end', { callId });
  return res.data;
};

export const getVideoCallStatus = async (roomId) => {
  const res = await API.get(`/video-calls/status/${roomId}`);
  return res.data;
};

export const isUserBanned = async (roomId, userId) => {
  const response = await API.get(`/bans/check-ban/${roomId}/${userId}`);
  return response.data;
};

export const createReport = async (reportData) => {
  return API.post('/reports', reportData);
};

export default API;

