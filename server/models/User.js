const bcrypt = require('bcryptjs');

// 用户相关数据库操作
class User {
    // 通过手机号或邮箱查找用户
    static async findByAccount(db, account) {
        const [rows] = await db.execute(
            'SELECT * FROM users WHERE phone = ? OR email = ? LIMIT 1',
            [account, account]
        );
        return rows[0] || null;
    }

    // 通过ID查找用户
    static async findById(db, id) {
        const [rows] = await db.execute(
            'SELECT * FROM users WHERE id = ? LIMIT 1',
            [id]
        );
        return rows[0] || null;
    }

    // 创建新用户
    static async create(db, userData) {
        const { name, phone, email, password } = userData;
        
        // 加密密码
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        
        const [result] = await db.execute(
            'INSERT INTO users (name, phone, email, password, is_verified) VALUES (?, ?, ?, ?, ?)',
            [name, phone || null, email || null, hashedPassword, 1]
        );
        
        return {
            id: result.insertId,
            name,
            phone,
            email
        };
    }

    // 验证密码
    static async comparePassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }

    // 检查用户是否存在
    static async exists(db, phone, email) {
        const [rows] = await db.execute(
            'SELECT id FROM users WHERE phone = ? OR email = ? LIMIT 1',
            [phone || '', email || '']
        );
        return rows.length > 0;
    }
}

module.exports = User;
