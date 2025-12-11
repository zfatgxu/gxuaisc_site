<template>
  <Layout>
    <!-- Breadcrumb -->
    <div class="breadcrumb">
      <div class="container">
        <div class="breadcrumb-wrapper">
          <router-link to="/">首页</router-link>
          <span class="separator">&gt;</span>
          <router-link to="/competition-info">竞赛信息</router-link>
          <span class="separator">&gt;</span>
          <span class="current">大赛简介</span>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="main-content">
      <div class="container">
        <div class="content-wrapper">
          <main class="content-main">
            <div class="page-header">
              <h1>大赛简介与规则说明</h1>
              <div class="page-meta">
                <span class="date">发布时间:2025-01-15</span>
                <span class="views">浏览量:3256</span>
              </div>
            </div>

            <div class="content-body">
              <section class="intro-section">
                <h2>(一)大赛背景与宗旨</h2>
                <p>2025年第一届"广西大学生AI+软件创新大赛"(以下简称"大赛")由广西壮族自治区教育厅主办、广西大学承办。大赛旨在响应国家创新驱动发展战略和"人工智能+"战略行动,为广西高校学子搭建一个展示才华、交流学习、对接产业的优质平台,发掘和培养一批具备扎实理论基础和出色实践能力的AI+软件复合型创新人才,推动广西在人工智能与软件产业领域的发展,为区域经济社会发展注入新的活力。</p>
              </section>

              <section class="intro-section">
                <h2>大赛的核心目标</h2>
                <ul class="purpose-list">
                  <li>
                    <div class="purpose-icon">💡</div>
                    <div class="purpose-content">
                      <h3>激发创新思维</h3>
                      <p>鼓励参赛学生大胆探索AI与软件技术的前沿方向,提出具有创新性的理念、算法、模型或应用方案。</p>
                    </div>
                  </li>
                  <li>
                    <div class="purpose-icon">⚙️</div>
                    <div class="purpose-content">
                      <h3>提升实践能力</h3>
                      <p>强调理论与实践相结合,要求参赛作品不仅要有新颖的构思,更要具备可操作性和一定的完成度,能够体现学生解决实际问题的能力。</p>
                    </div>
                  </li>
                  <li>
                    <div class="purpose-icon">🤝</div>
                    <div class="purpose-content">
                      <h3>促进产教融合</h3>
                      <p>积极引入行业企业参与,通过设置企业命题、邀请企业专家担任评委等方式,加强高校人才培养与产业需求的有效衔接。</p>
                    </div>
                  </li>
                  <li>
                    <div class="purpose-icon">🎓</div>
                    <div class="purpose-content">
                      <h3>营造学术氛围</h3>
                      <p>在广西高校内营造积极向上、勇于创新的学术科技氛围,推动AI与软件相关学科的建设与发展。</p>
                    </div>
                  </li>
                </ul>
              </section>

              <section class="intro-section">
                <h2>(二)大赛名称、主题与时间安排</h2>
                
                <div class="info-box">
                  <h3 style="margin-bottom: 15px; color: #1e3a8a;">大赛名称</h3>
                  <p style="font-size: 18px; font-weight: 600; color: #2563eb;">第一届广西大学生AI+软件创新大赛</p>
                </div>

                <div class="info-box" style="margin-top: 20px;">
                  <h3 style="margin-bottom: 15px; color: #1e3a8a;">大赛主题</h3>
                  <p style="font-size: 18px; font-weight: 600; color: #2563eb;">"智启未来,能动广西"</p>
                </div>

                <div style="margin-top: 30px;">
                  <h3 style="font-size: 20px; color: #333; margin-bottom: 20px;">大赛时间安排</h3>
                  <div class="timeline">
                    <div class="timeline-item">
                      <div class="timeline-marker">1</div>
                      <div class="timeline-content">
                        <h4>大赛启动与宣传</h4>
                        <p class="timeline-date">【2025年3月】至【2025年5月】</p>
                      </div>
                    </div>
                    <div class="timeline-item">
                      <div class="timeline-marker">2</div>
                      <div class="timeline-content">
                        <h4>报名阶段</h4>
                        <p class="timeline-date">【2025年3月】至【2025年5月】</p>
                      </div>
                    </div>
                    <div class="timeline-item">
                      <div class="timeline-marker">3</div>
                      <div class="timeline-content">
                        <h4>初赛作品提交截止</h4>
                        <p class="timeline-date">【2025年5月】至【2025年9月】</p>
                      </div>
                    </div>
                    <div class="timeline-item">
                      <div class="timeline-marker">4</div>
                      <div class="timeline-content">
                        <h4>初赛评审</h4>
                        <p class="timeline-date">【2025年10月】至【2025年11月】</p>
                      </div>
                    </div>
                    <div class="timeline-item">
                      <div class="timeline-marker">5</div>
                      <div class="timeline-content">
                        <h4>复赛/决赛入围名单公布</h4>
                        <p class="timeline-date">【2025年11月】</p>
                      </div>
                    </div>
                    <div class="timeline-item">
                      <div class="timeline-marker">6</div>
                      <div class="timeline-content">
                        <h4>复赛/决赛作品提交/优化截止</h4>
                        <p class="timeline-date">【2025年11月】至【2025年12月】</p>
                      </div>
                    </div>
                    <div class="timeline-item">
                      <div class="timeline-marker">7</div>
                      <div class="timeline-content">
                        <h4>决赛阶段(现场答辩/演示)</h4>
                        <p class="timeline-date">【2025年12月】</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="info-box" style="margin-top: 30px; background: #fff3cd; border-left-color: #ffc107;">
                  <p style="margin: 0; color: #856404;"><strong>📌 注意:</strong>详细时间节点将通过大赛官方网站和官方通知发布。</p>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  </Layout>
</template>

<script setup lang="ts">
import Layout from '@/components/Layout.vue'
</script>

<style scoped>
@import '@/assets/css/competition-info.css';
</style>
