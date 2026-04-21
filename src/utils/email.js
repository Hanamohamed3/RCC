import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // Use true for 465, false for 587
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});


export const sendOTPEmail = async (email, otp) => {
  const mailOptions = {
    from: `"North App Support" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Your One-Time Password (OTP)",
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; margin: auto; border: 1px solid #ddd; border-radius: 8px;">
        <h2 style="color: #333; text-align: center;">🔒 Your OTP Code</h2>
        <p style="font-size: 16px; color: #555;">Hello,</p>
        <p style="font-size: 16px; color: #555;">
          You have requested a One-Time Password (OTP) for verification. Use the code below to complete your process:
        </p>
        <div style="text-align: center; margin: 20px 0;">
          <span style="font-size: 24px; font-weight: bold; color: #007BFF; padding: 10px 20px; border: 2px dashed #007BFF; border-radius: 5px;">${otp}</span>
        </div>
        <p style="font-size: 16px; color: #555;">
          This OTP is valid for <strong>5 minutes</strong>. Please do not share it with anyone.
        </p>
        <p style="font-size: 14px; color: #999; text-align: center; margin-top: 20px;">
          If you did not request this OTP, please ignore this email.
        </p>
        <p style="font-size: 14px; color: #999; text-align: center;">
          Regards, <br><strong>North App Support Team</strong>
        </p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ OTP sent to ${email}`);
  } catch (error) {
    console.error("❌ Error sending OTP:", error);
  }
};

