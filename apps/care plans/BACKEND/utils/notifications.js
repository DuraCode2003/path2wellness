// Email Notification Utility
import nodemailer from 'nodemailer';

// Configure email transporter
const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: process.env.SMTP_PORT || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

// Send email notification
export const sendEmail = async (to, subject, html, text) => {
  try {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log('Email not configured. Would send:', { to, subject });
      return { success: false, message: 'Email not configured' };
    }

    const transporter = createTransporter();
    
    const mailOptions = {
      from: `"Path2Wellness" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>/g, '') // Strip HTML for text version
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email error:', error);
    return { success: false, error: error.message };
  }
};

// Notification templates
export const emailTemplates = {
  carePlanCreated: (patientName, doctorName, planTitle) => ({
    subject: 'New Care Plan Created - Path2Wellness',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">New Care Plan Created</h2>
        <p>Dear ${patientName},</p>
        <p>Dr. ${doctorName} has created a new care plan for you:</p>
        <div style="background: #f8fafc; padding: 16px; border-radius: 8px; margin: 16px 0;">
          <h3 style="margin: 0; color: #1e293b;">${planTitle}</h3>
        </div>
        <p>Please log in to your Path2Wellness account to view the details and start following your care plan.</p>
        <p>Best regards,<br>Path2Wellness Team</p>
      </div>
    `
  }),

  carePlanUpdated: (patientName, doctorName, planTitle) => ({
    subject: 'Care Plan Updated - Path2Wellness',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Care Plan Updated</h2>
        <p>Dear ${patientName},</p>
        <p>Dr. ${doctorName} has updated your care plan:</p>
        <div style="background: #f8fafc; padding: 16px; border-radius: 8px; margin: 16px 0;">
          <h3 style="margin: 0; color: #1e293b;">${planTitle}</h3>
        </div>
        <p>Please review the updated instructions and continue following your care plan.</p>
        <p>Best regards,<br>Path2Wellness Team</p>
      </div>
    `
  }),

  symptomAlert: (doctorName, patientName, symptom) => ({
    subject: 'Patient Symptom Alert - Path2Wellness',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #dc2626;">Symptom Alert</h2>
        <p>Dear Dr. ${doctorName},</p>
        <p>Patient ${patientName} has reported a new symptom:</p>
        <div style="background: #fef2f2; padding: 16px; border-radius: 8px; margin: 16px 0; border-left: 4px solid #dc2626;">
          <h3 style="margin: 0; color: #991b1b;">Severity: ${symptom.severity}</h3>
          <p style="margin: 8px 0 0 0;">${symptom.description}</p>
        </div>
        <p>Please review the patient's condition and take appropriate action.</p>
        <p>Best regards,<br>Path2Wellness System</p>
      </div>
    `
  })
};
