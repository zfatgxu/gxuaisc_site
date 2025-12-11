const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const dotenv = require('dotenv');

// 加载环境变量
dotenv.config();

// 创建Express应用
const app = express();

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 创建数据库连接池
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    connectTimeout: 60000,
    acquireTimeout: 60000,
    timeout: 60000,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,
    charset: 'utf8mb4',
    ssl: {
        rejectUnauthorized: false
    }
});

// 打印连接信息用于调试
console.log('数据库连接配置:');
console.log('Host:', process.env.DB_HOST);
console.log('Port:', process.env.DB_PORT);
console.log('User:', process.env.DB_USER);
console.log('Database:', process.env.DB_NAME);
console.log('Password length:', process.env.DB_PASSWORD?.length);

// 测试数据库连接
pool.getConnection()
    .then(connection => {
        console.log('✅ MySQL连接成功');
        connection.release();
    })
    .catch(err => {
        console.error('❌ MySQL连接失败:', err.message);
    });

// 将连接池添加到app中，供路由使用
app.locals.db = pool;

// 路由
app.use('/api/auth', require('./routes/auth'));
app.use('/api/signup', require('./routes/signup'));

// 测试路由
app.get('/', (req, res) => {
    res.json({ 
        message: '广西大学生AI+软件创新大赛后端API',
        version: '1.0.0',
        status: 'running'
    });
});

// 错误处理中间件
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        success: false,
        message: '服务器内部错误',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// 启动服务器
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 服务器运行在端口 ${PORT}`);
    console.log(`📍 访问地址: http://localhost:${PORT}`);
});
