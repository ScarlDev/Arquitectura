import API from './api';

export const createPoll = async ({ roomId, question, options }) => {
  return API.post('/polls/create', { roomId, question, options });
};

export const getPollsByRoom = async (roomId) => {
  return API.get(`/polls/room/${roomId}`);
};

export const votePoll = async ({ pollId, optionIndex }) => {
  return API.post('/polls/vote', { pollId, optionIndex });
};

export const getVotesByPoll = async (pollId) => {
  return API.get(`/polls/votes/${pollId}`);
};

export const closePoll = async (pollId) => {
  return API.post('/polls/close', { pollId });
};