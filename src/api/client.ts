import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getTransactions = async () => {
  const response = await apiClient.get('/transactions/');
  return response.data;
};

export const addTransaction = async (data: any) => {
  const response = await apiClient.post('/transactions/', data);
  return response.data;
};

export const submitVoiceLog = async (text: string) => {
  const response = await apiClient.post('/transactions/voice-log', { text });
  return response.data;
};

export const getAnalysis = async () => {
  const response = await apiClient.get('/analysis/');
  return response.data;
};

export const simulateRunway = async (incomeDropPercent: number) => {
  const response = await apiClient.post('/analysis/simulate', { income_drop_percent: incomeDropPercent });
  return response.data;
};
