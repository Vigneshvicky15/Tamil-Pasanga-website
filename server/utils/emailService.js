import nodemailer from "nodemailer";

export async function sendEnquiryNotification(enquiry) {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD || !process.env.ADMIN_EMAIL) return;
  const transporter = nodemailer.createTransport({ host: process.env.EMAIL_HOST || "smtp.gmail.com", port: Number(process.env.EMAIL_PORT || 465), secure: process.env.EMAIL_SECURE !== "false", auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASSWORD } });
  await transporter.sendMail({ from: process.env.EMAIL_USER, to: process.env.ADMIN_EMAIL, subject: `New enquiry ${enquiry.enquiryId}`, text: Object.entries(enquiry).map(([key, value]) => `${key}: ${value}`).join("\n") });
}
