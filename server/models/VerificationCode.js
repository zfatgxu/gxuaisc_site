// 验证码相关数据库操作
class VerificationCode {
    // 创建验证码
    static async create(db, codeData) {
        const { recipient, code, type = 'register' } = codeData;
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10分钟后过期
        
        const [result] = await db.execute(
            'INSERT INTO verification_codes (recipient, code, type, expires_at) VALUES (?, ?, ?, ?)',
            [recipient, code, type, expiresAt]
        );
        
        return {
            id: result.insertId,
            recipient,
            code,
            type,
            expiresAt
        };
    }

    // 查找有效的验证码
    static async findValid(db, recipient, code, type = 'register') {
        const [rows] = await db.execute(
            `SELECT * FROM verification_codes 
             WHERE recipient = ? AND code = ? AND type = ? 
             AND used = 0 AND expires_at > NOW() 
             LIMIT 1`,
            [recipient, code, type]
        );
        return rows[0] || null;
    }

    // 标记验证码为已使用
    static async markAsUsed(db, id) {
        await db.execute(
            'UPDATE verification_codes SET used = 1 WHERE id = ?',
            [id]
        );
    }
}

module.exports = VerificationCode;
