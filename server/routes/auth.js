const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const VerificationCode = require('../models/VerificationCode');
const { sendVerificationCode } = require('../utils/email');

// 生成JWT Token
const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE
    });
};

// 发送验证码
router.post('/send-code', [
    body('recipient').notEmpty().withMessage('请输入手机号或邮箱')
], async (req, res) => {
    try {
        const db = req.app.locals.db;
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, errors: errors.array() });
        }

        const { recipient, type = 'register' } = req.body;
        
        // 生成6位随机验证码
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        
        // 保存验证码到数据库
        await VerificationCode.create(db, {
            recipient,
            code,
            type
        });
        
        // 发送验证码（邮件或短信）
        if (recipient.includes('@')) {
            // 发送邮件
            await sendVerificationCode(recipient, code);
        } else {
            // TODO: 集成短信服务发送验证码
            console.log(`验证码: ${code} 发送到 ${recipient}`);
        }
        
        res.json({ 
            success: true, 
            message: '验证码已发送',
            // 开发环境返回验证码（生产环境删除）
            code: process.env.NODE_ENV === 'development' ? code : undefined
        });
        
    } catch (error) {
        console.error('发送验证码错误:', error);
        res.status(500).json({ success: false, message: '发送验证码失败' });
    }
});

// 注册
router.post('/register', [
    body('name').notEmpty().withMessage('请输入姓名'),
    body('password')
        .isLength({ min: 8, max: 18 }).withMessage('密码长度必须在8-18位之间')
        .matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/).withMessage('密码必须包含数字和字母'),
    body('code').notEmpty().withMessage('请输入验证码')
], async (req, res) => {
    try {
        const db = req.app.locals.db;
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, errors: errors.array() });
        }

        const { name, phone, email, password, code } = req.body;
        const recipient = phone || email;
        
        if (!recipient) {
            return res.status(400).json({ success: false, message: '请输入手机号或邮箱' });
        }
        
        // 验证验证码
        const verificationCode = await VerificationCode.findValid(db, recipient, code, 'register');
        
        if (!verificationCode) {
            return res.status(400).json({ success: false, message: '验证码无效或已过期' });
        }
        
        // 检查用户是否已存在
        const existingUser = await User.exists(db, phone, email);
        
        if (existingUser) {
            return res.status(400).json({ success: false, message: '该手机号或邮箱已被注册' });
        }
        
        // 创建用户
        const user = await User.create(db, {
            name,
            phone,
            email,
            password
        });
        
        // 标记验证码为已使用
        await VerificationCode.markAsUsed(db, verificationCode.id);
        
        // 生成Token
        const token = generateToken(user.id);
        
        res.status(201).json({
            success: true,
            message: '注册成功',
            token,
            user: {
                id: user.id,
                name: user.name,
                phone: user.phone,
                email: user.email
            }
        });
        
    } catch (error) {
        console.error('注册错误:', error);
        res.status(500).json({ success: false, message: '注册失败' });
    }
});

// 登录
router.post('/login', [
    body('account').notEmpty().withMessage('请输入手机号或邮箱'),
    body('password').notEmpty().withMessage('请输入密码')
], async (req, res) => {
    try {
        const db = req.app.locals.db;
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, errors: errors.array() });
        }

        const { account, password } = req.body;
        
        // 查找用户
        const user = await User.findByAccount(db, account);
        
        if (!user) {
            return res.status(401).json({ success: false, message: '用户不存在' });
        }
        
        // 验证密码
        const isMatch = await User.comparePassword(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: '密码错误' });
        }
        
        // 生成Token
        const token = generateToken(user.id);
        
        res.json({
            success: true,
            message: '登录成功',
            token,
            user: {
                id: user.id,
                name: user.name,
                phone: user.phone,
                email: user.email
            }
        });
        
    } catch (error) {
        console.error('登录错误:', error);
        res.status(500).json({ success: false, message: '登录失败' });
    }
});

// 验证Token
router.get('/verify', async (req, res) => {
    try {
        const db = req.app.locals.db;
        const token = req.headers.authorization?.replace('Bearer ', '');
        
        if (!token) {
            return res.status(401).json({ success: false, message: '未提供Token' });
        }
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(db, decoded.id);
        
        if (!user) {
            return res.status(401).json({ success: false, message: '用户不存在' });
        }
        
        res.json({
            success: true,
            user: {
                id: user.id,
                name: user.name,
                phone: user.phone,
                email: user.email
            }
        });
        
    } catch (error) {
        res.status(401).json({ success: false, message: 'Token无效' });
    }
});

module.exports = router;
