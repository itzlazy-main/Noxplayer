import nodemailer from "nodemailer";

const mailSender = async (email, subject, html) => {
  const { MAIL_HOST, MAIL_USER, MAIL_PASS } = process.env;
  if (!MAIL_HOST || !MAIL_USER || !MAIL_PASS) {
    console.error("Mail delivery is not configured.");
    return null;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: MAIL_HOST,
      port: 587,
      secure: false,
      auth: { user: MAIL_USER, pass: MAIL_PASS },
    });

    const info = await transporter.sendMail({
      from: `"NOXPLAYER" <${MAIL_USER}>`,
      to: email,
      subject,
      html,
    });

    return info;
  } catch (error) {
    console.error("Mail delivery failed:", error?.message || error);
    return null;
  }
};

export default mailSender;
