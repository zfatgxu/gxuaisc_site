const nodemailer = require('nodemailer');

// 创建邮件传输器
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// 发送验证码邮件
exports.sendVerificationCode = async (email, code) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_FROM,
            to: email,
            subject: '【广西大学生AI+软件创新大赛】验证码',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #2563eb;">验证码通知</h2>
                    <p>您好！</p>
                    <p>您正在进行注册操作，验证码为：</p>
                    <div style="background: #f3f4f6; padding: 20px; text-align: center; margin: 20px 0;">
                        <h1 style="color: #2563eb; margin: 0; font-size: 32px; letter-spacing: 5px;">${code}</h1>
                    </div>
                    <p>验证码10分钟内有效，请尽快完成验证。</p>
                    <p>如果这不是您的操作，请忽略此邮件。</p>
                    <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
                    <p style="color: #6b7280; font-size: 12px;">
                        此邮件由系统自动发送，请勿回复。<br>
                        广西大学生AI+软件创新大赛组委会
                    </p>
                </div>
            `
        };
        
        await transporter.sendMail(mailOptions);
        console.log(`✅ 验证码邮件已发送到 ${email}`);
        
    } catch (error) {
        console.error('❌ 发送邮件失败:', error);
        throw new Error('发送验证码邮件失败');
    }
};
