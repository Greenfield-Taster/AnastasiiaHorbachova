import { Resend } from 'resend';
import DOMPurify from 'isomorphic-dompurify';

function getResendClient() {
    if (!process.env.RESEND_API_KEY) {
        throw new Error('RESEND_API_KEY not configured');
    }
    return new Resend(process.env.RESEND_API_KEY);
}

const rateLimit = new Map();
const RATE_LIMIT_WINDOW = 60 * 1000;
const MAX_REQUESTS = 3;

function isRateLimited(ip) {
    const now = Date.now();
    const userRequests = rateLimit.get(ip) || [];
    const recentRequests = userRequests.filter((time) => now - time < RATE_LIMIT_WINDOW);
    if (recentRequests.length >= MAX_REQUESTS) return true;
    recentRequests.push(now);
    rateLimit.set(ip, recentRequests);
    return false;
}

const MAX_LENGTHS = { fullName: 100, email: 255, subject: 200, message: 5000 };
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function notifyHtml({ fullName, email, subject, message }) {
    return `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #fff; color: #1a1a1a;">
            <div style="background: linear-gradient(135deg, #5B78F6 0%, #667eea 100%); padding: 40px; text-align: center; color: #fff;">
                <h1 style="margin: 0; font-size: 24px; font-weight: 600;">New message from portfolio</h1>
            </div>
            <div style="padding: 32px;">
                <p><strong>Name:</strong> ${fullName}</p>
                <p><strong>Email:</strong> <a href="mailto:${email}" style="color: #5B78F6;">${email}</a></p>
                <p><strong>Subject:</strong> ${subject}</p>
                <div style="background: #f8f9fa; border-radius: 8px; padding: 16px; margin-top: 16px;">
                    <p style="white-space: pre-wrap; margin: 0;">${message}</p>
                </div>
            </div>
        </div>
    `;
}

function replyHtml({ fullName }) {
    return `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #fff; color: #1a1a1a;">
            <div style="background: linear-gradient(135deg, #5B78F6 0%, #667eea 100%); padding: 40px; text-align: center; color: #fff;">
                <h1 style="margin: 0; font-size: 24px; font-weight: 600;">Message received</h1>
            </div>
            <div style="padding: 32px;">
                <p>Hi ${fullName.split(' ')[0]},</p>
                <p>Thank you for reaching out. I've received your message and will get back to you within 24-48 hours.</p>
                <p style="margin-top: 24px;">Best regards,<br/><strong>Anastasiia Horbachova</strong><br/>Full Stack Developer</p>
            </div>
        </div>
    `;
}

export async function POST(request) {
    try {
        const clientIP =
            request.headers.get('x-forwarded-for') ||
            request.headers.get('x-real-ip') ||
            '127.0.0.1';

        if (isRateLimited(clientIP)) {
            return Response.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });
        }

        const formData = await request.formData();
        const fullName = DOMPurify.sanitize(formData.get('full-name') || '');
        const email = DOMPurify.sanitize(formData.get('email') || '');
        const subject = DOMPurify.sanitize(formData.get('subject') || '');
        const message = DOMPurify.sanitize(formData.get('message') || '');

        if (!fullName || !email || !subject || !message) {
            return Response.json({ error: 'All fields are required' }, { status: 400 });
        }

        if (
            fullName.length > MAX_LENGTHS.fullName ||
            email.length > MAX_LENGTHS.email ||
            subject.length > MAX_LENGTHS.subject ||
            message.length > MAX_LENGTHS.message
        ) {
            return Response.json({ error: 'Input exceeds maximum allowed length' }, { status: 400 });
        }

        if (!EMAIL_REGEX.test(email)) {
            return Response.json({ error: 'Please enter a valid email address' }, { status: 400 });
        }

        const fromEmail = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';
        const toEmail = process.env.RESEND_TO_EMAIL || 'horbachova.site@gmail.com';
        const resend = getResendClient();

        await resend.emails.send({
            from: fromEmail,
            to: toEmail,
            subject: `New message from portfolio — ${subject}`,
            html: notifyHtml({ fullName, email, subject, message }),
        });

        await resend.emails.send({
            from: fromEmail,
            to: email,
            subject: 'Thank you for contacting Anastasiia Horbachova',
            html: replyHtml({ fullName }),
        });

        return Response.json({ message: 'Message sent successfully!' }, { status: 200 });
    } catch (error) {
        console.error('Contact form error:', error);
        return Response.json({ error: 'Failed to send message. Please try again.' }, { status: 500 });
    }
}
