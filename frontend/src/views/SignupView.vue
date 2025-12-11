<template>
  <Layout>
    <!-- Breadcrumb -->
    <div class="breadcrumb">
      <div class="container">
        <div class="breadcrumb-wrapper">
          <router-link to="/">首页</router-link>
          <span class="separator">></span>
          <span class="current">大赛报名</span>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="main-content">
      <div class="container">
        <div class="signup-container">
          <h1>第一届广西大学生AI+软件创新大赛报名</h1>
          
          <form @submit.prevent="handleSubmit" class="signup-form">
            <!-- Basic Information -->
            <div class="form-section">
              <h2>基本信息</h2>
              
              <div class="form-row">
                <div class="form-group">
                  <label>姓名 <span class="required">*</span></label>
                  <input type="text" v-model="formData.name" required>
                </div>
                <div class="form-group">
                  <label>性别 <span class="required">*</span></label>
                  <select v-model="formData.gender" required>
                    <option value="">请选择</option>
                    <option value="male">男</option>
                    <option value="female">女</option>
                  </select>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>学号 <span class="required">*</span></label>
                  <input type="text" v-model="formData.studentId" required>
                </div>
                <div class="form-group">
                  <label>身份证号 <span class="required">*</span></label>
                  <input type="text" v-model="formData.idCard" required>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>手机号 <span class="required">*</span></label>
                  <input type="tel" v-model="formData.phone" required>
                </div>
                <div class="form-group">
                  <label>电子邮箱 <span class="required">*</span></label>
                  <input type="email" v-model="formData.email" required>
                </div>
              </div>
            </div>

            <!-- School Information -->
            <div class="form-section">
              <h2>学校信息</h2>
              
              <div class="form-row">
                <div class="form-group">
                  <label>学校名称 <span class="required">*</span></label>
                  <input type="text" v-model="formData.school" required>
                </div>
                <div class="form-group">
                  <label>学院 <span class="required">*</span></label>
                  <input type="text" v-model="formData.college" required>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>专业 <span class="required">*</span></label>
                  <input type="text" v-model="formData.major" required>
                </div>
                <div class="form-group">
                  <label>年级 <span class="required">*</span></label>
                  <select v-model="formData.grade" required>
                    <option value="">请选择</option>
                    <option value="freshman">大一</option>
                    <option value="sophomore">大二</option>
                    <option value="junior">大三</option>
                    <option value="senior">大四</option>
                    <option value="graduate">研究生</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- Competition Information -->
            <div class="form-section">
              <h2>参赛信息</h2>
              
              <div class="form-row">
                <div class="form-group full-width">
                  <label>参赛类别 <span class="required">*</span></label>
                  <select v-model="formData.category" required>
                    <option value="">请选择</option>
                    <option value="ai-innovation">AI算法创新</option>
                    <option value="software-dev">软件应用开发</option>
                    <option value="ai-software">AI+软件综合应用</option>
                  </select>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group full-width">
                  <label>作品名称 <span class="required">*</span></label>
                  <input type="text" v-model="formData.projectName" required>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group full-width">
                  <label>作品简介 <span class="required">*</span></label>
                  <textarea v-model="formData.projectDesc" rows="5" required></textarea>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>指导教师</label>
                  <input type="text" v-model="formData.advisor">
                </div>
                <div class="form-group">
                  <label>教师联系方式</label>
                  <input type="text" v-model="formData.advisorPhone">
                </div>
              </div>
            </div>

            <!-- Submit Buttons -->
            <div class="form-actions">
              <button type="button" class="btn-cancel" @click="router.back()">取消</button>
              <button type="submit" class="btn-submit" :disabled="loading">
                {{ loading ? '提交中...' : '提交报名' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </Layout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { signupAPI } from '@/api'
import Layout from '@/components/Layout.vue'

const router = useRouter()
const userStore = useUserStore()
const loading = ref(false)

const formData = ref({
  name: '',
  gender: '',
  studentId: '',
  idCard: '',
  phone: '',
  email: '',
  school: '',
  college: '',
  major: '',
  grade: '',
  category: '',
  projectName: '',
  projectDesc: '',
  advisor: '',
  advisorPhone: ''
})

onMounted(() => {
  // Check login status
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    router.push('/register?redirect=/signup')
  }
})

const handleSubmit = async () => {
  try {
    loading.value = true
    
    // Validate phone
    const phoneRegex = /^1[3-9]\d{9}$/
    if (!phoneRegex.test(formData.value.phone)) {
      ElMessage.warning('请输入正确的手机号')
      return
    }
    
    // Validate ID card
    const idCardRegex = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/
    if (!idCardRegex.test(formData.value.idCard)) {
      ElMessage.warning('请输入正确的身份证号')
      return
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.value.email)) {
      ElMessage.warning('请输入正确的邮箱地址')
      return
    }
    
    await signupAPI.submit(formData.value)
    ElMessage.success('报名提交成功!我们会尽快审核您的信息。')
    router.push('/')
  } catch (error: any) {
    ElMessage.error(error.response?.data?.message || '报名提交失败')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
@import '@/assets/css/competition-info.css';
@import '@/assets/css/signup.css';
</style>
