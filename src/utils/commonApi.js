import axios from 'axios';
import { API_BASE_URL } from '../constants';

const axiosInstance = axios.create({
    baseURL: API_BASE_URL
});

// Optional: allow manually injecting loading toggle handlers
let setGlobalLoading = () => {};

export const setLoadingHandler = (handler) => {
  setGlobalLoading = handler;
};

// Add interceptors
axiosInstance.interceptors.request.use(
  (config) => {
    setGlobalLoading(true);
    return config;
  },
  (error) => {
    setGlobalLoading(false);
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    setGlobalLoading(false);
    return response;
  },
  (error) => {
    setGlobalLoading(false);
    return Promise.reject(error);
  }
);

export default axiosInstance;

export const makeRequest = async (url, method, data = null,token=null,multifile=false) => {
    try {
        const headers = {};
        if (!multifile && method.toLowerCase() === 'post') {
            headers['Content-Type'] = 'application/json';
        }
        if(multifile)
        {
            headers['Content-Type']= "multipart/form-data"; 
        }
        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }
        const config = {
            url,method,headers
        }
        if (method.toLowerCase() === 'get' && data) {
            config.params = data; 
        } else if (data) {
            config.data = data; 
        }

        const response = await axiosInstance(config);
        return response;
    } catch (error) {
        return error.response;
    }
};