<template>
  <div class="register-page">
    <div class="register-container">
      <!-- Logo -->
      <div class="register-header">
        <img src="/images/logo.png" alt="Logo" class="logo">
      </div>

      <!-- Register Box -->
      <div class="register-box">
        <!-- Tabs -->
        <div class="register-tabs">
          <div 
            :class="['tab', { active: activeTab === 'phone' }]"
            @click="activeTab = 'phone'"
          >
            手机号注册
          </div>
          <div 
            :class="['tab', { active: activeTab === 'email' }]"
            @click="activeTab = 'email'"
          >
            邮箱注册
          </div>
        </div>

        <!-- Phone Register Form -->
        <form 
          v-show="activeTab === 'phone'"
          @submit.prevent="handleRegister('phone')"
          class="register-form active"
        >
          <div class="form-group">
            <div class="phone-group">
              <select class="country-code" v-model="phoneForm.countryCode">
                <option value="+86">中国大陆 +86</option>
                <option value="+852">中国香港 +852</option>
                <option value="+853">中国澳门 +853</option>
                <option value="+886">中国台湾 +886</option>
              </select>
              <input 
                type="tel" 
                class="form-input phone-input" 
                placeholder="请输入手机号"
                v-model="phoneForm.phone"
                required
              >
            </div>
          </div>

          <div class="form-group">
            <div class="verification-group">
              <input 
                type="text" 
                class="form-input" 
                placeholder="请输入验证码"
                v-model="phoneForm.code"
                required
              >
              <button 
                type="button" 
                class="btn-code" 
                :disabled="phoneCountdown > 0"
                @click="sendCode('phone')"
              >
                {{ phoneCountdown > 0 ? `${phoneCountdown}秒后重试` : '获取验证码' }}
              </button>
            </div>
          </div>

          <div class="form-group">
            <input 
              type="text" 
              class="form-input" 
              placeholder="请输入用户名"
              v-model="phoneForm.name"
              required
            >
          </div>

          <div class="form-group">
            <input 
              type="password" 
              class="form-input" 
              placeholder="请输入密码（8-18位，包含数字和字母）"
              v-model="phoneForm.password"
              required
            >
          </div>
          <div class="password-hint">密码必须包含数字和字母，且8-18位之间</div>

          <button type="submit" class="btn-register" :disabled="loading">
            {{ loading ? '注册中...' : '注册' }}
          </button>
        </form>

        <!-- Email Register Form -->
        <form 
          v-show="activeTab === 'email'"
          @submit.prevent="handleRegister('email')"
          class="register-form"
        >
          <div class="form-group">
            <input 
              type="email" 
              class="form-input" 
              placeholder="请输入邮箱地址"
              v-model="emailForm.email"
              required
            >
          </div>

          <div class="form-group">
            <div class="verification-group">
              <input 
                type="text" 
                class="form-input" 
                placeholder="请输入验证码"
                v-model="emailForm.code"
                required
              >
              <button 
                type="button" 
                class="btn-code" 
                :disabled="emailCountdown > 0"
                @click="sendCode('email')"
              >
                {{ emailCountdown > 0 ? `${emailCountdown}秒后重试` : '获取验证码' }}
              </button>
            </div>
          </div>

          <div class="form-group">
            <input 
              type="text" 
              class="form-input" 
              placeholder="请输入用户名"
              v-model="emailForm.name"
              required
            >
          </div>

          <div class="form-group">
            <input 
              type="password" 
              class="form-input" 
              placeholder="请输入密码（8-18位，包含数字和字母）"
              v-model="emailForm.password"
              required
            >
          </div>
          <div class="password-hint">密码必须包含数字和字母，且8-18位之间</div>

          <button type="submit" class="btn-register" :disabled="loading">
            {{ loading ? '注册中...' : '注册' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { authAPI } from '@/api'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const activeTab = ref('phone')
const loading = ref(false)
const phoneCountdown = ref(0)
const emailCountdown = ref(0)

const phoneForm = ref({
  countryCode: '+86',
  phone: '',
  code: '',
  name: '',
  password: ''
})

const emailForm = ref({
  email: '',
  code: '',
  name: '',
  password: ''
})

let phoneTimer: number | null = null
let emailTimer: number | null = null

const sendCode = async (type: 'phone' | 'email') => {
  try {
    const account = type === 'phone' ? phoneForm.value.phone : emailForm.value.email
    
    if (!account) {
      ElMessage.warning(`请先输入${type === 'phone' ? '手机号' : '邮箱'}`)
      return
    }

    await authAPI.sendCode({ type, account })
    ElMessage.success('验证码已发送')

    // Start countdown
    const countdown = type === 'phone' ? phoneCountdown : emailCountdown
    countdown.value = 60

    const timer = setInterval(() => {
      countdown.value--
      if (countdown.value === 0) {
        clearInterval(timer)
      }
    }, 1000)

    if (type === 'phone') {
      phoneTimer = timer as unknown as number
    } else {
      emailTimer = timer as unknown as number
    }
  } catch (error: any) {
    ElMessage.error(error.response?.data?.message || '验证码发送失败')
  }
}

const handleRegister = async (type: 'phone' | 'email') => {
  try {
    loading.value = true
    const form = type === 'phone' ? phoneForm.value : emailForm.value

    // Validate password
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,18}$/
    if (!passwordRegex.test(form.password)) {
      ElMessage.warning('密码必须包含数字和字母，且8-18位之间')
      return
    }

    const registerData: any = {
      name: form.name,
      password: form.password,
      code: form.code
    }

    if (type === 'phone') {
      registerData.phone = phoneForm.value.phone
    } else {
      registerData.email = emailForm.value.email
    }

    await userStore.register(registerData)
    ElMessage.success('注册成功！')

    // Check redirect
    const redirect = route.query.redirect as string
    if (redirect) {
      router.push(redirect)
    } else {
      router.push('/')
    }
  } catch (error: any) {
    ElMessage.error(error.response?.data?.message || '注册失败')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
@import '@/assets/css/register.css';

.register-page {
  background: linear-gradient(135deg, #a8d5e2 0%, #d4e9f2 100%);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
</style>
