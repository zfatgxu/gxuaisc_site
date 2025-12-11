const jwt = require('jsonwebtoken');
const User = require('../models/User');

// 身份验证中间件
exports.authenticate = async (req, res, next) => {
    try {
        const db = req.app.locals.db;
        
        // 从请求头获取Token
        const token = req.headers.authorization?.replace('Bearer ', '');
        
        if (!token) {
            return res.status(401).json({ 
                success: false, 
                message: '未提供认证Token，请先登录' 
            });
        }
        
        // 验证Token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // 查找用户
        const user = await User.findById(db, decoded.id);
        
        if (!user) {
            return res.status(401).json({ 
                success: false, 
                message: '用户不存在' 
            });
        }
        
        if (!user.is_active) {
            return res.status(401).json({ 
                success: false, 
                message: '账户已被禁用' 
            });
        }
        
        // 将用户信息添加到请求对象
        req.user = {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone
        };
        
        next();
        
    } catch (error) {
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ 
                success: false, 
                message: 'Token无效' 
            });
        }
        
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ 
                success: false, 
                message: 'Token已过期，请重新登录' 
            });
        }
        
        res.status(500).json({ 
            success: false, 
            message: '认证失败' 
        });
    }
};
