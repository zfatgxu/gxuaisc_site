// 报名相关数据库操作
class Signup {
    // 创建报名记录
    static async create(db, signupData) {
        const {
            userId, name, gender, studentId, idCard, phone, email,
            school, college, major, grade,
            category, projectName, projectDesc, advisor, advisorPhone
        } = signupData;
        
        const [result] = await db.execute(
            `INSERT INTO signups (
                user_id, name, gender, student_id, id_card, phone, email,
                school, college, major, grade,
                category, project_name, project_desc, advisor, advisor_phone
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                userId, name, gender, studentId, idCard, phone, email,
                school, college, major, grade,
                category, projectName, projectDesc, advisor || null, advisorPhone || null
            ]
        );
        
        return {
            id: result.insertId,
            status: 'pending',
            submittedAt: new Date()
        };
    }

    // 通过用户ID查找报名
    static async findByUserId(db, userId) {
        const [rows] = await db.execute(
            'SELECT * FROM signups WHERE user_id = ? LIMIT 1',
            [userId]
        );
        return rows[0] || null;
    }

    // 获取所有报名记录
    static async findAll(db, options = {}) {
        const { status, page = 1, limit = 10 } = options;
        const offset = (page - 1) * limit;
        
        let query = `
            SELECT s.*, u.name as user_name, u.email as user_email, u.phone as user_phone
            FROM signups s
            LEFT JOIN users u ON s.user_id = u.id
        `;
        const params = [];
        
        if (status) {
            query += ' WHERE s.status = ?';
            params.push(status);
        }
        
        query += ' ORDER BY s.submitted_at DESC LIMIT ? OFFSET ?';
        params.push(parseInt(limit), offset);
        
        const [rows] = await db.execute(query, params);
        
        // 获取总数
        let countQuery = 'SELECT COUNT(*) as total FROM signups';
        const countParams = [];
        if (status) {
            countQuery += ' WHERE status = ?';
            countParams.push(status);
        }
        const [countResult] = await db.execute(countQuery, countParams);
        const total = countResult[0].total;
        
        return {
            signups: rows,
            total,
            totalPages: Math.ceil(total / limit),
            currentPage: parseInt(page)
        };
    }
}

module.exports = Signup;
