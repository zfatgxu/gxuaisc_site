// 公共布局组件
const Layout = {
    // 导航栏HTML
    getHeader: function(activePage = 'index') {
        return `
    <header class="header">
        <div class="container">
            <div class="nav-wrapper">
                <div class="logo">
                    <a href="index.html">
                        <img src="images/logo.png" alt="广西大学生AI+软件创新大赛">
                    </a>
                </div>
                <nav class="main-nav">
                    <ul>
                        <li><a href="index.html" ${activePage === 'index' ? 'class="active"' : ''}>首页</a></li>
                        <li><a href="competition-info.html" ${activePage === 'competition' ? 'class="active"' : ''}>竞赛信息</a></li>
                        <li><a href="news.html" ${activePage === 'news' ? 'class="active"' : ''}>新闻动态</a></li>
                        <li><a href="#about">关于我们</a></li>
                    </ul>
                </nav>
                <div class="user-actions">
                    <button class="btn-login" onclick="window.location.href='register.html'">登录</button>
                    <button class="btn-register" onclick="window.location.href='register.html'">注册</button>
                </div>
            </div>
        </div>
    </header>`;
    },

    // 页脚HTML
    getFooter: function() {
        return `
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h3>关于我们</h3>
                    <ul>
                        <li><a href="#">平台介绍</a></li>
                        <li><a href="#">联系方式</a></li>
                        <li><a href="#">合作机构</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h3>竞赛服务</h3>
                    <ul>
                        <li><a href="#">竞赛报名</a></li>
                        <li><a href="#">成绩查询</a></li>
                        <li><a href="#">证书下载</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h3>帮助中心</h3>
                    <ul>
                        <li><a href="#">常见问题</a></li>
                        <li><a href="#">使用指南</a></li>
                        <li><a href="#">意见反馈</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h3>联系我们</h3>
                    <p>电话：010-12345678</p>
                    <p>邮箱：info@moocollege.com</p>
                    <p>地址：北京市海淀区xx路xx号</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2025 高校学生竞赛网 版权所有 | ICP备案号：京ICP备xxxxxxxx号</p>
            </div>
        </div>
    </footer>`;
    },

    // 右侧浮动工具条HTML
    getToolbar: function() {
        return `
    <div class="floating-toolbar">
        <div class="toolbar-item" onclick="window.location.href='competition-info.html'">
            <div class="toolbar-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="#ffffff">
                    <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-1 2l5 5h-5V4zM6 20V4h6v6h6v10H6z"/>
                    <rect x="8" y="12" width="8" height="1.5"/>
                    <rect x="8" y="15" width="8" height="1.5"/>
                    <rect x="8" y="9" width="5" height="1.5"/>
                </svg>
            </div>
            <div class="toolbar-text">大赛简介</div>
        </div>
        <div class="toolbar-item" onclick="window.location.href='signup.html'">
            <div class="toolbar-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="#ffffff">
                    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                    <path d="M5 18v1h1l.94-.94-1-1L5 18z"/>
                </svg>
            </div>
            <div class="toolbar-text">报名参赛</div>
        </div>
        <div class="toolbar-item">
            <div class="toolbar-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="#ffffff">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z"/>
                </svg>
            </div>
            <div class="toolbar-text">提交作品</div>
        </div>
        <div class="toolbar-item">
            <div class="toolbar-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="#ffffff">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                    <rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="#ffffff" stroke-width="1.5"/>
                    <path d="M7 12l3 3 7-7" stroke="#ffffff" stroke-width="2" fill="none"/>
                </svg>
            </div>
            <div class="toolbar-text">参赛指南</div>
        </div>
        <div class="toolbar-item">
            <div class="toolbar-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="#ffffff">
                    <path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z"/>
                    <path d="M13.5 11c0-1.1.9-2 2-2h3c.55 0 1 .45 1 1v5c0 .55-.45 1-1 1h-3c-1.1 0-2-.9-2-2v-3z"/>
                </svg>
            </div>
            <div class="toolbar-text">操作手册</div>
        </div>
    </div>`;
    },

    // 初始化布局
    init: function(activePage = 'index') {
        // 插入导航栏
        const headerPlaceholder = document.getElementById('header-placeholder');
        if (headerPlaceholder) {
            headerPlaceholder.outerHTML = this.getHeader(activePage);
        }

        // 插入页脚
        const footerPlaceholder = document.getElementById('footer-placeholder');
        if (footerPlaceholder) {
            footerPlaceholder.outerHTML = this.getFooter();
        }

        // 插入浮动工具条
        const toolbarPlaceholder = document.getElementById('toolbar-placeholder');
        if (toolbarPlaceholder) {
            toolbarPlaceholder.outerHTML = this.getToolbar();
        }
    }
};

// 页面加载完成后自动初始化
document.addEventListener('DOMContentLoaded', function() {
    // 从body的data-page属性获取当前页面标识
    const activePage = document.body.getAttribute('data-page') || 'index';
    Layout.init(activePage);
});
