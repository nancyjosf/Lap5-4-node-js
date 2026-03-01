import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";
import { template } from "./emailTemplate.js";

const sendEmail = async (email) => {
  const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const emailToken = jwt.sign(
    { email },
    process.env.EMAIL_TOKEN_SECRET || "myEmail",
    {
      expiresIn: "1d",
    },
  );

  const verificationUrl = `${process.env.APP_BASE_URL || "http://localhost:9000"}/verify/${emailToken}`;

  const info = await transporter.sendMail({
    from: process.env.EMAIL_FROM || "no-reply@example.com",
    to: email,
    subject: "Confirm your account",
    text: "Welcome! Please confirm your account.",
    html: template(verificationUrl),
  });

  return info;
};

export default sendEmail;
