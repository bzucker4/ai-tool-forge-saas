import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendReceiptEmail(to: string, idea: string) {
  if (!process.env.RESEND_API_KEY) return;

  await resend.emails.send({
    from: 'AI Tool Forge <receipts@yourdomain.com>',
    to,
    subject: 'Your AI Tool Forge generation',
    html: `
      <h2>Your concept is ready</h2>
      <p><strong>Idea:</strong> ${idea.slice(0, 200)}...</p>
      <p>View the full result in your <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard">dashboard</a>.</p>
      <p style="color:#666;font-size:12px;margin-top:24px;">AI Tool Forge</p>
    `,
  });
}

export async function sendProWelcomeEmail(to: string) {
  if (!process.env.RESEND_API_KEY) return;

  await resend.emails.send({
    from: 'AI Tool Forge <hello@yourdomain.com>',
    to,
    subject: 'Welcome to AI Tool Forge Pro',
    html: `
      <h2>You're now on Pro</h2>
      <p>Unlimited generations are unlocked.</p>
      <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard">Go to your dashboard</a></p>
    `,
  });
}
