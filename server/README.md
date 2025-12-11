# 广西大学生AI+软件创新大赛 - 后端API

基于Express.js + MongoDB的后端服务系统，提供用户注册、登录、报名等功能。

## 技术栈

- **框架**: Express.js 4.x
- **数据库**: MongoDB + Mongoose
- **认证**: JWT (JSON Web Token)
- **密码加密**: bcryptjs
- **邮件服务**: nodemailer
- **验证**: express-validator

## 快速开始

### 1. 安装依赖

```bash
cd server
npm install
```

### 2. 配置环境变量

编辑 `.env` 文件，配置以下内容：

```env
# 服务器端口
PORT=3000

# MongoDB连接字符串
MONGODB_URI=mongodb://localhost:27017/competition_db

# JWT密钥（请修改为复杂密钥）
JWT_SECRET=your_super_secret_key_change_this

# 邮件服务配置（可选，用于发送验证码）
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_password
```

### 3. 安装MongoDB

确保本地已安装并运行MongoDB：

**Windows:**
```bash
# 下载并安装MongoDB Community Server
# 启动MongoDB服务
net start MongoDB
```

**Mac (使用Homebrew):**
```bash
brew install mongodb-community
brew services start mongodb-community
```

### 4. 启动服务器

```bash
# 开发模式（自动重启）
npm run dev

# 生产模式
npm start
```

服务器将运行在 `http://localhost:3000`

## API文档

### 认证相关 (`/api/auth`)

#### 1. 发送验证码
```
POST /api/auth/send-code
```
**请求体:**
```json
{
  "recipient": "phone_or_email",
  "type": "register"
}
```
**响应:**
```json
{
  "success": true,
  "message": "验证码已发送",
  "code": "123456"
}
```

#### 2. 用户注册
```
POST /api/auth/register
```
**请求体:**
```json
{
  "name": "张三",
  "phone": "13800138000",
  "email": "user@example.com",
  "password": "Password123",
  "code": "123456"
}
```
**响应:**
```json
{
  "success": true,
  "message": "注册成功",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "xxx",
    "name": "张三",
    "phone": "13800138000"
  }
}
```

#### 3. 用户登录
```
POST /api/auth/login
```
**请求体:**
```json
{
  "account": "13800138000",
  "password": "Password123"
}
```

#### 4. 验证Token
```
GET /api/auth/verify
Headers: Authorization: Bearer <token>
```

### 报名相关 (`/api/signup`)

#### 1. 提交报名（需要登录）
```
POST /api/signup
Headers: Authorization: Bearer <token>
```
**请求体:**
```json
{
  "name": "张三",
  "gender": "male",
  "studentId": "2021001",
  "idCard": "110101199001011234",
  "phone": "13800138000",
  "email": "user@example.com",
  "school": "广西大学",
  "college": "计算机学院",
  "major": "软件工程",
  "grade": "junior",
  "category": "ai-software",
  "projectName": "智能XXX系统",
  "projectDesc": "这是一个...",
  "advisor": "李老师",
  "advisorPhone": "13900139000"
}
```

#### 2. 查看我的报名
```
GET /api/signup/my-signup
Headers: Authorization: Bearer <token>
```

#### 3. 获取所有报名（管理员）
```
GET /api/signup/all?status=pending&page=1&limit=10
```

## 数据模型

### User（用户）
- name: 姓名
- phone: 手机号
- email: 邮箱
- password: 密码（加密存储）
- isActive: 账户状态
- isVerified: 验证状态

### Signup（报名）
- userId: 用户ID
- 基本信息: 姓名、性别、学号、身份证等
- 学校信息: 学校、学院、专业、年级
- 参赛信息: 类别、作品名称、作品简介、指导教师
- status: 审核状态（pending/approved/rejected）

### VerificationCode（验证码）
- recipient: 接收方
- code: 验证码
- type: 类型
- expiresAt: 过期时间（10分钟）
- used: 是否已使用

## 目录结构

```
server/
├── models/              # 数据模型
│   ├── User.js
│   ├── Signup.js
│   └── VerificationCode.js
├── routes/              # 路由
│   ├── auth.js
│   └── signup.js
├── middleware/          # 中间件
│   └── auth.js
├── utils/               # 工具函数
│   └── email.js
├── .env                 # 环境变量
├── server.js            # 主服务器文件
└── package.json
```

## 注意事项

1. **安全性**:
   - 生产环境务必修改JWT_SECRET为复杂密钥
   - 密码采用bcrypt加密存储
   - 使用HTTPS传输敏感数据

2. **邮件服务**:
   - 需要配置SMTP服务器信息
   - 建议使用专业邮件服务（如SendGrid、阿里云邮件）

3. **短信服务**:
   - 手机验证码发送需要集成短信服务商API
   - 推荐：阿里云短信、腾讯云短信

4. **数据库**:
   - 生产环境建议使用MongoDB Atlas云数据库
   - 定期备份数据

## 后续扩展

- [ ] 管理员权限系统
- [ ] 报名审核功能
- [ ] 文件上传（作品附件）
- [ ] 数据统计和导出
- [ ] 邮件通知功能
- [ ] 短信验证码集成
