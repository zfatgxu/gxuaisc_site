// 标签切换功能
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', function() {
        // 移除所有active类
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.register-form').forEach(f => f.classList.remove('active'));
        
        // 添加active类
        this.classList.add('active');
        const targetForm = this.getAttribute('data-tab') === 'phone' ? 'phoneRegisterForm' : 'emailRegisterForm';
        document.getElementById(targetForm).classList.add('active');
    });
});

// 获取验证码功能
let countdown = 60;
let timer = null;

document.querySelectorAll('.btn-code').forEach(btn => {
    btn.addEventListener('click', function() {
        if (this.disabled) return;
        
        // 验证手机号或邮箱
        const form = this.closest('.register-form');
        const input = form.querySelector('.phone-input') || form.querySelector('input[type="email"]');
        
        if (!input.value) {
            alert('请先输入手机号或邮箱');
            return;
        }
        
        // 开始倒计时
        this.disabled = true;
        countdown = 60;
        this.textContent = `${countdown}秒后重试`;
        
        timer = setInterval(() => {
            countdown--;
            this.textContent = `${countdown}秒后重试`;
            
            if (countdown === 0) {
                clearInterval(timer);
                this.disabled = false;
                this.textContent = '获取验证码';
            }
        }, 1000);
        
        // 这里应该调用后端API发送验证码
        console.log('发送验证码到:', input.value);
    });
});

// 表单提交
document.querySelectorAll('.register-form').forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const inputs = this.querySelectorAll('.form-input');
        const password = inputs[inputs.length - 1].value;
        
        // 验证密码
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,18}$/;
        if (!passwordRegex.test(password)) {
            alert('密码必须包含数字和字母，且在8-18位之间');
            return;
        }
        
        // 这里应该调用后端API注册
        console.log('注册表单提交');
        
        // 模拟注册成功，设置登录状态并跳转
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', inputs[inputs.length - 2].value);
        
        alert('注册成功！');
        
        // 检查是否有跳转来源
        const redirect = new URLSearchParams(window.location.search).get('redirect');
        if (redirect) {
            window.location.href = redirect;
        } else {
            window.location.href = 'index.html';
        }
    });
});
