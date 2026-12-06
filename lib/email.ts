import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const from = process.env.EMAIL_FROM || 'AI Tool Forge <receipts@yourdomain.com>';

export async function sendReceiptEmail(to: string, idea: string) {
  if (!process.env.RESEND_API_KEY) return;
  await resend.emails.send({
    from,
    to,
    subject: 'Your AI Tool Forge generation',
    html: `
      <h2>Your concept is ready</h2>
      <p><strong>Idea:</strong> ${idea.slice(0, 200)}...</p>
      <p>View the full result in your <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard">dashboard</a>.</p>
    `,
  });
}

export async function sendProWelcomeEmail(to: string) {
  if (!process.env.RESEND_API_KEY) return;
  await resend.emails.send({
    from,
    to,
    subject: 'Welcome to AI Tool Forge Pro',
    html: `
      <h2>You're now on Pro</h2>
      <p>Unlimited generations are unlocked.</p>
      <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard">Go to your dashboard</a></p>
    `,
  });
}

export async function sendLimitWarningEmail(to: string, remaining: number) {
  if (!process.env.RESEND_API_KEY || remaining > 1) return;
  await resend.emails.send({
    from,
    to,
    subject: remaining === 0 ? 'You\'ve used all free generations' : '1 free generation left',
    html: `
      <h2>${remaining === 0 ? 'Free limit reached' : 'Almost at your free limit'}</h2>
      <p>You have ${remaining} free generation${remaining === 1 ? '' : 's'} left.</p>
      <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/upgrade">Upgrade to Pro</a> for unlimited access.</p>
    `,
  });
}

export async function sendWeeklySummaryEmail(to: string, count: number) {
  if (!process.env.RESEND_API_KEY) return;
  await resend.emails.send({
    from,
    to,
    subject: 'Your weekly AI Tool Forge summary',
    html: `
      <h2>This week</h2>
      <p>You generated <strong>${count}</strong> AI tool concept${count === 1 ? '' : 's'}.</p>
      <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard">View your history</a></p>
    `,
  });
}
