const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Signup = require('../models/Signup');
const { authenticate } = require('../middleware/auth');

// 提交报名（需要登录）
router.post('/', authenticate, [
    body('name').notEmpty().withMessage('请输入姓名'),
    body('gender').isIn(['male', 'female']).withMessage('请选择性别'),
    body('studentId').notEmpty().withMessage('请输入学号'),
    body('idCard').matches(/^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/).withMessage('请输入有效的身份证号'),
    body('phone').matches(/^1[3-9]\d{9}$/).withMessage('请输入有效的手机号'),
    body('email').isEmail().withMessage('请输入有效的邮箱地址'),
    body('school').notEmpty().withMessage('请输入学校名称'),
    body('college').notEmpty().withMessage('请输入学院'),
    body('major').notEmpty().withMessage('请输入专业'),
    body('grade').isIn(['freshman', 'sophomore', 'junior', 'senior', 'graduate']).withMessage('请选择年级'),
    body('category').isIn(['ai-innovation', 'software-dev', 'ai-software']).withMessage('请选择参赛类别'),
    body('projectName').notEmpty().withMessage('请输入作品名称'),
    body('projectDesc').notEmpty().withMessage('请输入作品简介')
], async (req, res) => {
    try {
        const db = req.app.locals.db;
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, errors: errors.array() });
        }

        // 检查是否已报名
        const existingSignup = await Signup.findByUserId(db, req.user.id);
        if (existingSignup) {
            return res.status(400).json({ success: false, message: '您已提交过报名，请勿重复提交' });
        }

        // 创建报名记录
        const signup = await Signup.create(db, {
            userId: req.user.id,
            ...req.body
        });

        res.status(201).json({
            success: true,
            message: '报名提交成功',
            signup: {
                id: signup.id,
                status: signup.status,
                submittedAt: signup.submittedAt
            }
        });

    } catch (error) {
        console.error('报名提交错误:', error);
        res.status(500).json({ success: false, message: '报名提交失败' });
    }
});

// 获取报名信息（需要登录）
router.get('/my-signup', authenticate, async (req, res) => {
    try {
        const db = req.app.locals.db;
        const signup = await Signup.findByUserId(db, req.user.id);
        
        if (!signup) {
            return res.status(404).json({ success: false, message: '未找到报名记录' });
        }

        res.json({
            success: true,
            signup
        });

    } catch (error) {
        console.error('获取报名信息错误:', error);
        res.status(500).json({ success: false, message: '获取报名信息失败' });
    }
});

// 获取所有报名记录（管理员功能）
router.get('/all', async (req, res) => {
    try {
        const db = req.app.locals.db;
        const { status, page = 1, limit = 10 } = req.query;
        
        const result = await Signup.findAll(db, { status, page, limit });
        
        res.json({
            success: true,
            ...result
        });

    } catch (error) {
        console.error('获取报名列表错误:', error);
        res.status(500).json({ success: false, message: '获取报名列表失败' });
    }
});

module.exports = router;
