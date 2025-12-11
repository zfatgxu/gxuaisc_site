<template>
  <Layout>
    <!-- Banner -->
    <div class="hero-slider">
      <div class="banner-container">
        <img src="/images/banner.png" alt="广西大学生AI+软件创新大赛" class="banner-image">
      </div>
    </div>

    <!-- Quick Access -->
    <section class="quick-access">
      <div class="container">
        <div class="access-grid">
          <div class="access-item" @click="router.push('/competition-info')">
            <div class="icon">📋</div>
            <h3>竞赛信息</h3>
            <p>查看大赛详细信息</p>
          </div>
          <div class="access-item" @click="router.push('/signup')">
            <div class="icon">✍️</div>
            <h3>在线报名</h3>
            <p>快速完成报名流程</p>
          </div>
          <div class="access-item">
            <div class="icon">📤</div>
            <h3>作品提交</h3>
            <p>提交您的参赛作品</p>
          </div>
          <div class="access-item">
            <div class="icon">🏆</div>
            <h3>成绩查询</h3>
            <p>查询竞赛成绩结果</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Competitions -->
    <!-- <section class="competitions">
      <div class="container">
        <div class="section-header">
          <h2>热门竞赛</h2>
          <a href="#" class="more-link">查看更多 →</a>
        </div>
        <div class="competition-grid">
          <div class="competition-card">
            <span class="card-badge">报名中</span>
            <img src="https://via.placeholder.com/300x180" alt="竞赛图片">
            <div class="card-content">
              <h3>广西大学生AI+软件创新大赛</h3>
              <div class="card-info">🕒 报名截止：2025-05-31</div>
              <p class="card-desc">面向广西高校学生的AI与软件创新竞赛</p>
              <button class="btn-secondary" @click="router.push('/competition-info')">查看详情</button>
            </div>
          </div>
          <div class="competition-card">
            <span class="card-badge">进行中</span>
            <img src="https://via.placeholder.com/300x180" alt="竞赛图片">
            <div class="card-content">
              <h3>全国大学生软件设计大赛</h3>
              <div class="card-info">🕒 截止时间：2025-06-30</div>
              <p class="card-desc">展示软件开发实力的全国性竞赛</p>
              <button class="btn-secondary">查看详情</button>
            </div>
          </div>
          <div class="competition-card">
            <span class="card-badge">报名中</span>
            <img src="https://via.placeholder.com/300x180" alt="竞赛图片">
            <div class="card-content">
              <h3>中国大学生计算机设计大赛</h3>
              <div class="card-info">🕒 报名截止：2025-04-30</div>
              <p class="card-desc">培养创新思维和实践能力的综合性竞赛</p>
              <button class="btn-secondary">查看详情</button>
            </div>
          </div>
          <div class="competition-card">
            <span class="card-badge">即将开始</span>
            <img src="https://via.placeholder.com/300x180" alt="竞赛图片">
            <div class="card-content">
              <h3>蓝桥杯全国软件人才设计大赛</h3>
              <div class="card-info">🕒 开始时间：2025-07-01</div>
              <p class="card-desc">面向全国高校学生的编程竞赛</p>
              <button class="btn-secondary">查看详情</button>
            </div>
          </div>
        </div>
      </div>
    </section> -->

    <!-- News -->
    <section class="news">
      <div class="container">
        <div class="section-header">
          <h2>新闻动态</h2>
          <a href="#" class="more-link" @click.prevent="router.push('/news')">查看更多 →</a>
        </div>
        <div class="news-grid">
          <div class="news-item">
            <div class="news-date">
              <div class="day">15</div>
              <div class="month">01月</div>
            </div>
            <div class="news-content">
              <h3>关于公布2025年第一届"广西大学生AI+软件创新大赛"组委会等组织机构人员名单的通知</h3>
              <p>为确保大赛顺利进行,现公布组委会、专家委员会、仲裁委员会等组织机构人员名单...</p>
              <a href="#" class="read-more">阅读更多 →</a>
            </div>
          </div>
          <div class="news-item">
            <div class="news-date">
              <div class="day">12</div>
              <div class="month">01月</div>
            </div>
            <div class="news-content">
              <h3>组委会发布2025年第一届广西大学生AI+软件创新大赛章程</h3>
              <p>为规范大赛各项工作,保证大赛公平公正进行,组委会正式发布大赛章程...</p>
              <a href="#" class="read-more">阅读更多 →</a>
            </div>
          </div>
          <div class="news-item">
            <div class="news-date">
              <div class="day">08</div>
              <div class="month">01月</div>
            </div>
            <div class="news-content">
              <h3>高校学子踊跃报名参加2025年第一届"广西大学生AI+软件创新大赛"</h3>
              <p>大赛报名启动以来,得到了广西各高校师生的热烈响应,报名人数持续增长...</p>
              <a href="#" class="read-more">阅读更多 →</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Statistics -->
    <section class="statistics">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-number" data-target="5000">{{ animatedStats.participants }}</div>
            <div class="stat-label">参赛人数</div>
          </div>
          <div class="stat-item">
            <div class="stat-number" data-target="1200">{{ animatedStats.projects }}</div>
            <div class="stat-label">参赛项目</div>
          </div>
          <div class="stat-item">
            <div class="stat-number" data-target="150">{{ animatedStats.schools }}</div>
            <div class="stat-label">参赛院校</div>
          </div>
          <div class="stat-item">
            <div class="stat-number" data-target="500">{{ animatedStats.awards }}</div>
            <div class="stat-label">奖项设置</div>
          </div>
        </div>
      </div>
    </section>
  </Layout>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import Layout from '@/components/Layout.vue'

const router = useRouter()

const animatedStats = ref({
  participants: 0,
  projects: 0,
  schools: 0,
  awards: 0
})

let animated = false

const animateNumbers = () => {
  const targets = {
    participants: 5000,
    projects: 1200,
    schools: 150,
    awards: 500
  }
  
  const duration = 2000
  const steps = {
    participants: targets.participants / (duration / 16),
    projects: targets.projects / (duration / 16),
    schools: targets.schools / (duration / 16),
    awards: targets.awards / (duration / 16)
  }
  
  const interval = setInterval(() => {
    let allComplete = true
    
    Object.keys(targets).forEach((key) => {
      const k = key as keyof typeof targets
      if (animatedStats.value[k] < targets[k]) {
        animatedStats.value[k] = Math.min(
          Math.floor(animatedStats.value[k] + steps[k]),
          targets[k]
        )
        allComplete = false
      }
    })
    
    if (allComplete) {
      clearInterval(interval)
    }
  }, 16)
}

const handleScroll = () => {
  if (!animated) {
    const statistics = document.querySelector('.statistics')
    if (statistics) {
      const rect = statistics.getBoundingClientRect()
      if (rect.top < window.innerHeight && rect.bottom >= 0) {
        animateNumbers()
        animated = true
      }
    }
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<script setup lang="ts">
</script>

<style scoped>
.home {
  padding: 20px;
}
</style>
