import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import nodemailer from "nodemailer";

const otpStore = new Map();

const JWT_SECRET = process.env.JWT_SECRET || "supersecret";
const JWT_EXPIRES = "7d";

export const registerUser = async ({ fullName, email, password, role,latitude, longitude }) => {
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new Error("Email already registered");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await prisma.user.create({
    data: {
      fullName,
      email,
      password: hashedPassword,
      role: role || "CLIENT",
      latitude, longitude
    },
  });

  return newUser;
};

export const loginUser = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error("Invalid email or password");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid email or password");

  const token = jwt.sign(
    { id: user.id, role: user.role },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES }
  );

  return { token, user };
};


// export const getAllUsers = async () => {
//   return await prisma.user.findMany({
//     select: {
//       id: true,
//       fullName: true,
//       email: true,
//       role: true,
//       latitude:true, 
//       longitude:true,
//       createdAt: true
//     }
//   });
// };


export const getAllUsers = async (currentUserId) => {
  if (!currentUserId) {
    throw new Error("Current user ID is required");
  }

  const friends = await prisma.friend.findMany({
    where: {
      OR: [
        { requesterId: currentUserId, status: "ACCEPTED" },
        { addresseeId: currentUserId, status: "ACCEPTED" }
      ]
    },
    select: { requesterId: true, addresseeId: true }
  });

  const friendIds = friends.map(f =>
    f.requesterId === currentUserId ? f.addresseeId : f.requesterId
  );

  const sentRequests = await prisma.friend.findMany({
    where: {
      requesterId: currentUserId,
      status: "PENDING"
    },
    select: { addresseeId: true }
  });

  const pendingIds = sentRequests.map(r => r.addresseeId);

  let excludeIds = [currentUserId, ...friendIds, ...pendingIds];
  excludeIds = excludeIds.filter(id => id !== undefined && id !== null);

  return await prisma.user.findMany({
    where: {
      id: { notIn: excludeIds }
    },
    select: {
      id: true,
      fullName: true,
      email: true,
      role: true,
      latitude: true,
      longitude: true,
      createdAt: true
    }
  });
};


export const getUserById = async (id) => {
  return await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      fullName: true,
      email: true,
      role: true,
      latitude:true, 
      longitude:true,
      createdAt: true
    }
  });
};

export const updateUser = async (id, data) => {
  const { fullName, email, password ,latitude, longitude} = data;

  let updatedData = {};
  if (fullName) updatedData.fullName = fullName;
  if (email) updatedData.email = email;
  if (latitude !== undefined) updatedData.latitude = latitude;
  if (longitude !== undefined) updatedData.longitude = longitude;
  if (password) {
    updatedData.password = await bcrypt.hash(password, 10);
  }

  return await prisma.user.update({
    where: { id },
    data: updatedData,
    select: {
      id: true,
      fullName: true,
      email: true,
      role: true,
      latitude:true, 
      longitude:true,
      createdAt: true,
    },
  });
};

export const deleteUser = async (id) => {
  // Delete related data manually
  await prisma.like.deleteMany({ where: { userId: id } });
  await prisma.post.deleteMany({ where: { userId: id } });
  await prisma.story.deleteMany({ where: { userId: id } });
  await prisma.order.deleteMany({ where: { userId: id } });
  await prisma.review.deleteMany({ where: { userId: id } });
  await prisma.notification.deleteMany({ where: { userId: id } });
  await prisma.friend.deleteMany({
    where: { OR: [{ requesterId: id }, { addresseeId: id }] }
  });
  await prisma.groupMember.deleteMany({ where: { userId: id } });
  await prisma.conversationMember.deleteMany({ where: { userId: id } });
  await prisma.message.deleteMany({ where: { senderId: id } });
  await prisma.groupMessage.deleteMany({ where: { senderId: id } });
  await prisma.wishlist.deleteMany({ where: { userId: id } });
  await prisma.profile.deleteMany({ where: { userId: id } });

  // Finally, delete the user
  return await prisma.user.delete({
    where: { id },
  });
};




const createTransporter = async () => {
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    return nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE || "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }

  const testAccount = await nodemailer.createTestAccount();
  return nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false,
    auth: { user: testAccount.user, pass: testAccount.pass },
  });
};


export const requestPasswordReset = async (email) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error("No account with that e-mail");

  const otp = String(Math.floor(100000 + Math.random() * 900000)); 
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000); 

  await prisma.user.update({
    where: { email },
    data: { resetOtp: otp, resetOtpExpiry: expiresAt },
  });
  otpStore.set(email, { otp, expiresAt: expiresAt.getTime() });

  const transporter = await createTransporter();

  const mailOptions = {
    from: `"Your App" <no-reply@yourapp.com>`,
    to: email,
    subject: "Password Reset – Your OTP",
    html: `
      <h2>Password Reset</h2>
      <p>Your OTP is <strong style="font-size:1.2em;">${otp}</strong></p>
      <p>It expires in <strong>5 minutes</strong>.</p>
      <p>If you didn’t request this, ignore this e-mail.</p>
    `,
  };

  const info = await transporter.sendMail(mailOptions);

  if (process.env.NODE_ENV !== "production") {
    console.log("E-mail preview:", nodemailer.getTestMessageUrl(info));
  }

  return { message: "OTP sent to your e-mail" };
};


export const resetPassword = async (email, otp, newPassword) => {
  const user = await prisma.user.findUnique({
    where: { email },
    select: { id: true, resetOtp: true, resetOtpExpiry: true },
  });

  if (!user) throw new Error("User not found");

  const now = new Date();

  if (!user.resetOtp || !user.resetOtpExpiry || user.resetOtpExpiry < now) {
    throw new Error("OTP expired or not requested");
  }

  if (user.resetOtp !== otp) {
    throw new Error("Invalid OTP");
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  await prisma.user.update({
    where: { email },
    data: {
      password: hashedPassword,
      resetOtp: null,
      resetOtpExpiry: null,
    },
  });

  otpStore.delete(email);

  return { message: "Password reset successfully" };
};