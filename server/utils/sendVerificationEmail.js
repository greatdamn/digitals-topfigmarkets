// server/utils/sendVerificationEmail.js   ← keep the same path

// CORRECT WAY for resend ^6.6.0 in CommonJS (require)
const { Resend } = require('resend');

// Use env var on Render, fallback only for local testing (remove later for security)
const resend = new Resend('re_MAuJ3nxV_sb1JmzaQWSkd6WGkhxb63YHc');

const sendVerificationEmail = async (email, fullname, verificationToken, userId) => {
  try {
    const { data, error } = await resend.emails.send({
      from: 'Support Team <digitaltopfigmarket@gmail.com>',   // Make sure this is verified in Resend dashboard
      to: [email],
      subject: 'Verify Your Email - Digital Figtop',
      html:`
      <div style="background-color: #1C2526; padding: 20px; font-family: Arial, sans-serif; color: #F5F6F5; text-align: center; max-width: 600px; margin: 0 auto;">
        <!-- Header -->
        <div style="background-color: #2E3A3B; padding: 15px; border-bottom: 2px solid #F5F6F5;">
          <img src="https://ci3.googleusercontent.com/meips/ADKq_NbWvndY7ipL-Nw8Hmdp3YA_hWPJyT9lZ-TMEC-sIUnu2jcyRInbm0Y0JFSMU-KNB5MRgIwNfml_cVYKSqj0543VjAghNO6rZA=s0-d-e1-ft#https://digital-figtopmarkets.com/images/email.png" alt="Digital Figtop Logo" style="max-width: 150px; height: auto; display: block; margin: 0 auto;">
          <h2 style="color: #F5F6F5; margin: 10px 0 0; font-size: 24px;">Verify Your Email Account</h2>
        </div>
        <!-- Body -->
        <div style="padding: 20px; font-size: 16px; line-height: 1.5;">
          <p>Hi ${fullname},</p>
          <p style="color: #F5F6F5;">Thanks for creating an account with us at Digital Figtop. Please click the button below to verify your account:</p>
          <a href="${verificationUrl}" style="display: inline-block; padding: 12px 24px; background-color: #3F3EED; color: white; text-decoration: none; border-radius: 4px; margin: 20px 0;">Confirm Email</a>
          <p style="color: #F5F6F5;">If the button above doesn't work, please copy and paste this link into your browser:</p>
          <p><a href="${verificationUrl}" style="color: #4A90E2; text-decoration: none;">${verificationUrl}</a></p>
          <!-- Contact/Support Links in Body -->
          <div style="margin: 20px 0; display: flex; justify-content: center; gap: 20px;">
            <a href="mailto:support@digital-topfigmarkets.com" style="color: #4A90E2; text-decoration: none; display: flex; align-items: center; gap: 5px;">
              <img src="https://img.icons8.com/ios-filled/24/4A90E2/email.png" alt="Email Icon" style="width: 20px; height: 20px;">
              <span>Contact Support</span>
            </a>
            <a href="digital-topfigmarkets.com" style="color: #4A90E2; text-decoration: none; display: flex; align-items: center; gap: 5px;">
              <img src="https://img.icons8.com/ios-filled/24/4A90E2/globe.png" alt="Website Icon" style="width: 20px; height: 20px;">
              <span>Visit Website</span>
            </a>
          </div>
        </div>
        <!-- Footer -->
        <div style="background-color: #2E3A3B; padding: 15px; border-top: 2px solid #F5F6F5; font-size: 14px;">
          <p style="margin: 0 0 10px; color: #F5F6F5;">© ${new Date().getFullYear()} Digital Figtop. All rights reserved.</p>
          <div style="display: flex; justify-content: center; gap: 20px;">
            <a href="mailto:support@digital-topfigmarkets.com" style="color: #4A90E2; text-decoration: none; display: flex; align-items: center; gap: 5px;">
              <img src="https://img.icons8.com/ios-filled/24/4A90E2/email.png" alt="Email Icon" style="width: 20px; height: 20px;">
              <span>Contact Support</span>
            </a>
            <a href="digital-topfigmarkets.com" style="color: #4A90E2; text-decoration: none; display: flex; align-items: center; gap: 5px;">
              <img src="https://img.icons8.com/ios-filled/24/4A90E2/globe.png" alt="Website Icon" style="width: 20px; height: 20px;">
              <span>Visit Website</span>
            </a>
          </div>
        </div>
      </div>
    `
    });

    if (error) {
      console.error('Resend error:', error);
      throw new Error(error.message || 'Failed to send email');
    }

    console.log('Verification email sent successfully:', data.id);
    return data;
  } catch (error) {
    console.error('Failed to send verification email:', error.message || error);
    throw error;
  }
};

module.exports = { sendVerificationEmail };