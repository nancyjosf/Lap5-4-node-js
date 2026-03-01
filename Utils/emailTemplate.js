export const template = (verificationUrl) => {
  return `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
    <h2>Welcome to our app</h2>
    <p>Your account has been created successfully.</p>
    <p>Please confirm your email by clicking the button below:</p>
    <a href="${verificationUrl}" style="display:inline-block;padding:10px 16px;background:#111;color:#fff;text-decoration:none;border-radius:6px;">Confirm Email</a>
    <p style="margin-top:16px;">If you did not create this account, please ignore this email.</p>
  </div>`;
};
