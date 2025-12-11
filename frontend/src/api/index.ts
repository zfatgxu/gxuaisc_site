import axios from 'axios'

// 创建axios实例
const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    // 从localStorage获取token
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token过期，清除登录状态
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/register'
    }
    return Promise.reject(error)
  }
)

// 认证相关API
export const authAPI = {
  // 发送验证码
  sendCode: (data: { recipient: string; type?: string }) => 
    api.post('/auth/send-code', data),
  
  // 用户注册
  register: (data: { name: string; phone?: string; email?: string; password: string; code: string }) =>
    api.post('/auth/register', data),
  
  // 用户登录
  login: (data: { account: string; password: string }) =>
    api.post('/auth/login', data),
  
  // 验证Token
  verify: () => api.get('/auth/verify')
}

// 报名相关API
export const signupAPI = {
  // 提交报名
  submit: (data: any) => api.post('/signup', data),
  
  // 获取我的报名
  getMySignup: () => api.get('/signup/my-signup'),
  
  // 获取所有报名（管理员）
  getAll: (params?: { status?: string; page?: number; limit?: number }) =>
    api.get('/signup/all', { params })
}

export default api
