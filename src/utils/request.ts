import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from 'axios';

// 创建 axios 实例，设置 baseURL
const axiosInstance: AxiosInstance = axios.create({
  baseURL: '/api',
  timeout: 10000, // 设置超时时间为 10 秒
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
axiosInstance.interceptors.request.use(
  (config: any) => {
    // 可以在这里添加 token 等认证信息
    // 例如: config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
axiosInstance.interceptors.response.use(
  (response: { data: any; }) => {
    // 直接返回响应数据
    return response.data;
  },
  (error: AxiosError) => {
    // 错误处理
    if (error.response) {
      // 服务器返回错误状态码
      console.error('请求错误:', error.response.status, error.response.data);
    } else if (error.request) {
      // 请求已发出但没有收到响应
      console.error('网络错误:', error.request);
    } else {
      // 请求配置出错
      console.error('请求配置错误:', error.message);
    }
    return Promise.reject(error);
  }
);

// 实现 request 函数
export function request<T>(options: {
  url: string;
  method: string;
  data?: any;
}): Promise<T> {
  const { url, method, data } = options;
  
  // 构建 axios 请求配置
  const config: AxiosRequestConfig = {
    url,
    method,
    data,
  };
  
  // 使用 axios 实例发送请求
  return axiosInstance(config) as Promise<T>;
}