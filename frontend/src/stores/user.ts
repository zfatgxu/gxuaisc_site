import { defineStore } from 'pinia'
import { ref } from 'vue'
import { authAPI } from '@/api'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))
  const isLoggedIn = ref(!!token.value)

  // 登录
  const login = async (account: string, password: string) => {
    const res: any = await authAPI.login({ account, password })
    if (res.success) {
      token.value = res.token
      user.value = res.user
      isLoggedIn.value = true
      
      localStorage.setItem('token', res.token)
      localStorage.setItem('user', JSON.stringify(res.user))
      
      return res
    }
    throw new Error(res.message)
  }

  // 注册
  const register = async (data: any) => {
    const res: any = await authAPI.register(data)
    if (res.success) {
      token.value = res.token
      user.value = res.user
      isLoggedIn.value = true
      
      localStorage.setItem('token', res.token)
      localStorage.setItem('user', JSON.stringify(res.user))
      
      return res
    }
    throw new Error(res.message)
  }

  // 登出
  const logout = () => {
    token.value = ''
    user.value = null
    isLoggedIn.value = false
    
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  // 验证登录状态
  const verifyToken = async () => {
    try {
      const res: any = await authAPI.verify()
      if (res.success) {
        user.value = res.user
        return true
      }
    } catch (error) {
      logout()
    }
    return false
  }

  return {
    token,
    user,
    isLoggedIn,
    login,
    register,
    logout,
    verifyToken
  }
})
