-- ============================================
-- 广西大学生AI+软件创新大赛 - 数据库建表语句
-- 数据库类型: MySQL 5.7+
-- 字符集: utf8mb4
-- ============================================

-- 创建数据库
CREATE DATABASE IF NOT EXISTS `competition_db` 
DEFAULT CHARACTER SET utf8mb4 
DEFAULT COLLATE utf8mb4_unicode_ci;

USE `competition_db`;

-- ============================================
-- 用户表 (users)
-- ============================================
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '用户ID',
    `name` VARCHAR(50) NOT NULL COMMENT '真实姓名',
    `phone` VARCHAR(11) UNIQUE COMMENT '手机号',
    `email` VARCHAR(100) UNIQUE COMMENT '邮箱',
    `password` VARCHAR(255) NOT NULL COMMENT '密码（加密后）',
    `is_active` TINYINT(1) NOT NULL DEFAULT 1 COMMENT '账户状态：1-启用，0-禁用',
    `is_verified` TINYINT(1) NOT NULL DEFAULT 0 COMMENT '验证状态：1-已验证，0-未验证',
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '注册时间',
    `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    INDEX `idx_phone` (`phone`),
    INDEX `idx_email` (`email`),
    INDEX `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户表';

-- ============================================
-- 验证码表 (verification_codes)
-- ============================================
DROP TABLE IF EXISTS `verification_codes`;
CREATE TABLE `verification_codes` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '验证码ID',
    `recipient` VARCHAR(100) NOT NULL COMMENT '接收方（手机号或邮箱）',
    `code` VARCHAR(6) NOT NULL COMMENT '验证码',
    `type` ENUM('register', 'login', 'reset') NOT NULL DEFAULT 'register' COMMENT '验证码类型',
    `used` TINYINT(1) NOT NULL DEFAULT 0 COMMENT '是否已使用：1-已使用，0-未使用',
    `expires_at` DATETIME NOT NULL COMMENT '过期时间',
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    INDEX `idx_recipient` (`recipient`),
    INDEX `idx_code` (`code`),
    INDEX `idx_expires_at` (`expires_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='验证码表';

-- ============================================
-- 报名表 (signups)
-- ============================================
DROP TABLE IF EXISTS `signups`;
CREATE TABLE `signups` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '报名ID',
    `user_id` INT UNSIGNED NOT NULL COMMENT '用户ID',
    
    -- 基本信息
    `name` VARCHAR(50) NOT NULL COMMENT '姓名',
    `gender` ENUM('male', 'female') NOT NULL COMMENT '性别',
    `student_id` VARCHAR(50) NOT NULL COMMENT '学号',
    `id_card` VARCHAR(18) NOT NULL COMMENT '身份证号',
    `phone` VARCHAR(11) NOT NULL COMMENT '手机号',
    `email` VARCHAR(100) NOT NULL COMMENT '邮箱',
    
    -- 学校信息
    `school` VARCHAR(100) NOT NULL COMMENT '学校名称',
    `college` VARCHAR(100) NOT NULL COMMENT '学院',
    `major` VARCHAR(100) NOT NULL COMMENT '专业',
    `grade` ENUM('freshman', 'sophomore', 'junior', 'senior', 'graduate') NOT NULL COMMENT '年级',
    
    -- 参赛信息
    `category` ENUM('ai-innovation', 'software-dev', 'ai-software') NOT NULL COMMENT '参赛类别',
    `project_name` VARCHAR(200) NOT NULL COMMENT '作品名称',
    `project_desc` TEXT NOT NULL COMMENT '作品简介',
    `advisor` VARCHAR(50) COMMENT '指导教师',
    `advisor_phone` VARCHAR(11) COMMENT '教师联系方式',
    
    -- 审核状态
    `status` ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending' COMMENT '审核状态',
    `reject_reason` TEXT COMMENT '拒绝原因',
    
    -- 时间戳
    `submitted_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '提交时间',
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
    INDEX `idx_user_id` (`user_id`),
    INDEX `idx_status` (`status`),
    INDEX `idx_submitted_at` (`submitted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='报名表';

-- ============================================
-- 管理员表 (admins) - 可选
-- ============================================
DROP TABLE IF EXISTS `admins`;
CREATE TABLE `admins` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '管理员ID',
    `username` VARCHAR(50) UNIQUE NOT NULL COMMENT '用户名',
    `password` VARCHAR(255) NOT NULL COMMENT '密码（加密后）',
    `name` VARCHAR(50) NOT NULL COMMENT '姓名',
    `role` ENUM('super_admin', 'admin', 'reviewer') NOT NULL DEFAULT 'admin' COMMENT '角色',
    `is_active` TINYINT(1) NOT NULL DEFAULT 1 COMMENT '状态',
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    INDEX `idx_username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='管理员表';

-- ============================================
-- 插入测试数据（可选）
-- ============================================

-- 插入测试管理员账号（密码: admin123，需要用bcrypt加密后替换）
INSERT INTO `admins` (`username`, `password`, `name`, `role`) VALUES
('admin', '$2a$10$exampleHashedPasswordHere', '系统管理员', 'super_admin');

-- ============================================
-- 清理过期验证码的定时任务（可选）
-- ============================================
-- 注意：需要开启MySQL的事件调度器
-- SET GLOBAL event_scheduler = ON;

DROP EVENT IF EXISTS `cleanup_expired_codes`;
CREATE EVENT `cleanup_expired_codes`
ON SCHEDULE EVERY 1 HOUR
DO
DELETE FROM `verification_codes` 
WHERE `expires_at` < NOW() OR `used` = 1;

-- ============================================
-- 查询示例
-- ============================================

-- 查询所有待审核的报名
-- SELECT * FROM signups WHERE status = 'pending' ORDER BY submitted_at DESC;

-- 查询某用户的报名信息
-- SELECT s.*, u.name as user_name FROM signups s 
-- LEFT JOIN users u ON s.user_id = u.id 
-- WHERE s.user_id = 1;

-- 统计各参赛类别人数
-- SELECT category, COUNT(*) as count FROM signups GROUP BY category;
