// frontend/src/services/api.js

import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// API 인스턴스 생성
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 연구 실적 관련 API
export const achievementsAPI = {
  // 모든 연구 실적 가져오기
  getAll: async () => {
    try {
      const response = await api.get('/achievements');
      return response.data;
    } catch (error) {
      console.error('Error fetching achievements:', error);
      throw error;
    }
  },
  
  // 특정 연구 실적 가져오기
  getById: async (id) => {
    try {
      const response = await api.get(`/achievements/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching achievement ${id}:`, error);
      throw error;
    }
  },
  
  // 새 연구 실적 추가
  create: async (achievementData) => {
    try {
      const response = await api.post('/achievements', achievementData);
      return response.data;
    } catch (error) {
      console.error('Error creating achievement:', error);
      throw error;
    }
  },
  
  // 연구 실적 수정
  update: async (id, achievementData) => {
    try {
      const response = await api.put(`/achievements/${id}`, achievementData);
      return response.data;
    } catch (error) {
      console.error(`Error updating achievement ${id}:`, error);
      throw error;
    }
  },
  
  // 연구 실적 삭제
  delete: async (id) => {
    try {
      const response = await api.delete(`/achievements/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting achievement ${id}:`, error);
      throw error;
    }
  }
};

// 특허 관련 API
export const patentsAPI = {
  // 모든 특허 가져오기
  getAll: async () => {
    try {
      const response = await api.get('/patents');
      return response.data;
    } catch (error) {
      console.error('Error fetching patents:', error);
      throw error;
    }
  },
  
  // 특정 특허 가져오기
  getById: async (id) => {
    try {
      const response = await api.get(`/patents/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching patent ${id}:`, error);
      throw error;
    }
  },
  
  // 새 특허 추가
  create: async (patentData) => {
    try {
      const response = await api.post('/patents', patentData);
      return response.data;
    } catch (error) {
      console.error('Error creating patent:', error);
      throw error;
    }
  },
  
  // 특허 수정
  update: async (id, patentData) => {
    try {
      const response = await api.put(`/patents/${id}`, patentData);
      return response.data;
    } catch (error) {
      console.error(`Error updating patent ${id}:`, error);
      throw error;
    }
  },
  
  // 특허 삭제
  delete: async (id) => {
    try {
      const response = await api.delete(`/patents/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting patent ${id}:`, error);
      throw error;
    }
  }
};

// 관리자 인증 API
export const authAPI = {
  // 관리자 로그인
  login: async (password) => {
    try {
      const response = await api.post('/auth', { password });
      return response.data;
    } catch (error) {
      console.error('Error during authentication:', error);
      throw error;
    }
  }
};

export default {
  achievements: achievementsAPI,
  patents: patentsAPI,
  auth: authAPI
};