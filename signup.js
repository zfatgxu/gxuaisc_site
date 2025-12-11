// 检查登录状态
function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if (!isLoggedIn || isLoggedIn !== 'true') {
        // 未登录，跳转到注册页面，并带上当前页面URL作为redirect参数
        window.location.href = 'register.html?redirect=signup.html';
    }
}

// 页面加载时检查登录状态
checkLoginStatus();

// 表单提交
document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // 验证必填项
    const requiredInputs = this.querySelectorAll('[required]');
    let isValid = true;
    
    requiredInputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#ef4444';
        } else {
            input.style.borderColor = '#d1d5db';
        }
    });
    
    if (!isValid) {
        alert('请填写所有必填项');
        return;
    }
    
    // 验证手机号
    const phone = this.querySelector('[name="phone"]').value;
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
        alert('请输入正确的手机号');
        return;
    }
    
    // 验证身份证号
    const idCard = this.querySelector('[name="idCard"]').value;
    const idCardRegex = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/;
    if (!idCardRegex.test(idCard)) {
        alert('请输入正确的身份证号');
        return;
    }
    
    // 验证邮箱
    const email = this.querySelector('[name="email"]').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('请输入正确的邮箱地址');
        return;
    }
    
    // 收集表单数据
    const formData = new FormData(this);
    const data = {};
    formData.forEach((value, key) => {
        data[key] = value;
    });
    
    // 这里应该调用后端API提交报名信息
    console.log('报名数据:', data);
    
    // 模拟提交成功
    alert('报名提交成功！我们会尽快审核您的信息。');
    
    // 跳转到首页
    window.location.href = 'index.html';
});

// 输入框失去焦点时验证
document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(input => {
    input.addEventListener('blur', function() {
        if (this.hasAttribute('required') && !this.value.trim()) {
            this.style.borderColor = '#ef4444';
        } else {
            this.style.borderColor = '#d1d5db';
        }
    });
});
