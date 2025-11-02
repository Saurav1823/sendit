import pkg from 'nodemailer';
const { createTransport } = pkg;
import dotenv from 'dotenv';

dotenv.config();

const testEmail = async () => {
  try {
    console.log('📧 Testing email configuration...\n');
    console.log('Email Host:', process.env.EMAIL_HOST);
    console.log('Email Port:', process.env.EMAIL_PORT);
    console.log('Email User:', process.env.EMAIL_USER);
    console.log('Email Password:', process.env.EMAIL_PASSWORD ? '****' + process.env.EMAIL_PASSWORD.slice(-4) : 'NOT SET');
    console.log('\n🔌 Creating transporter...');

    const transporter = createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT),
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    console.log('✅ Transporter created');
    console.log('\n📨 Sending test email...');

    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_USER, // Send to yourself for testing
      subject: '✅ Test Email - File Sharing App',
      html: `
        <h1>Email Configuration Test</h1>
        <p>If you received this email, your email configuration is working correctly!</p>
        <p>Sent at: ${new Date().toLocaleString()}</p>
      `,
    });

    console.log('✅ Email sent successfully!');
    console.log('Message ID:', info.messageId);
    console.log('\n🎉 Email configuration is working!');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Email test failed!');
    console.error('Error:', error.message);
    console.error('\nCommon issues:');
    console.error('1. Gmail blocking "less secure apps" - Need App Password');
    console.error('2. Wrong email/password');
    console.error('3. 2-Step Verification not enabled');
    console.error('\nSolution: Create Gmail App Password at:');
    console.error('https://myaccount.google.com/apppasswords');
    process.exit(1);
  }
};

testEmail();
