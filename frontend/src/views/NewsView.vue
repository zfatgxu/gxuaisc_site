<template>
  <Layout>
    <!-- Breadcrumb -->
    <div class="breadcrumb">
      <div class="container">
        <div class="breadcrumb-wrapper">
          <router-link to="/">首页</router-link>
          <span class="separator">&gt;</span>
          <span class="current">新闻动态</span>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="main-content">
      <div class="container">
        <div class="content-wrapper">
          <main class="content-main">
            <div class="page-header">
              <h1>新闻动态</h1>
            </div>

            <div class="news-list">
              <div class="news-card" v-for="news in newsList" :key="news.id">
                <div class="news-date-box">
                  <div class="date-day">{{ news.day }}</div>
                  <div class="date-month">{{ news.month }}</div>
                  <div class="date-year">{{ news.year }}</div>
                </div>
                <div class="news-content">
                  <div class="news-meta">
                    <span :class="['news-tag', `tag-${news.tag}`]">{{ news.tagName }}</span>
                    <span class="news-time">{{ news.time }}</span>
                  </div>
                  <h2 class="news-title">
                    <a href="#">{{ news.title }}</a>
                  </h2>
                  <p class="news-summary">{{ news.summary }}</p>
                  <div class="news-footer">
                    <div class="news-stats">
                      <span>👁️ {{ news.views }}</span>
                      <span>👍 {{ news.likes }}</span>
                    </div>
                    <a href="#" class="read-more-btn">阅读更多 →</a>
                  </div>
                </div>
              </div>
            </div>

            <!-- Pagination -->
            <div class="pagination">
              <button class="page-btn" :disabled="currentPage === 1">&laquo;</button>
              <button 
                v-for="page in totalPages" 
                :key="page"
                :class="['page-btn', { active: page === currentPage }]"
                @click="currentPage = page"
              >
                {{ page }}
              </button>
              <button class="page-btn" :disabled="currentPage === totalPages">&raquo;</button>
            </div>
          </main>
        </div>
      </div>
    </div>
  </Layout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Layout from '@/components/Layout.vue'

const currentPage = ref(1)
const totalPages = ref(3)

const newsList = ref([
  {
    id: 1,
    day: '15',
    month: '01月',
    year: '2025',
    tag: 'notice',
    tagName: '通知公告',
    time: '14:30',
    title: '关于公布2025年第一届"广西大学生AI+软件创新大赛"组委会等组织机构人员名单的通知',
    summary: '为确保大赛顺利进行,现公布组委会、专家委员会、仲裁委员会等组织机构人员名单。各组织机构将按照大赛章程,各司其职,共同保障大赛公平、公正、公开地开展...',
    views: 2856,
    likes: 234
  },
  {
    id: 2,
    day: '12',
    month: '01月',
    year: '2025',
    tag: 'important',
    tagName: '重要文件',
    time: '10:20',
    title: '组委会发布2025年第一届广西大学生AI+软件创新大赛章程',
    summary: '为规范大赛各项工作,保证大赛公平公正进行,组委会正式发布大赛章程。章程详细规定了大赛的组织机构、参赛对象、赛事安排、奖项设置等重要内容...',
    views: 3421,
    likes: 412
  },
  {
    id: 3,
    day: '08',
    month: '01月',
    year: '2025',
    tag: 'news',
    tagName: '新闻动态',
    time: '16:45',
    title: '高校学子踊跃报名参加2025年第一届"广西大学生AI+软件创新大赛"',
    summary: '大赛报名启动以来,得到了广西各高校师生的热烈响应,报名人数持续增长。截至目前,已有超过50所高校的1200余支队伍报名参赛,充分展现了广西高校学生的创新热情...',
    views: 1987,
    likes: 156
  }
])
</script>

<style scoped>
@import '@/assets/css/competition-info.css';
@import '@/assets/css/news.css';
</style>
