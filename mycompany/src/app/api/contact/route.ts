import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import nodemailer from 'nodemailer';
import { contactSubmissionSchema } from '@/lib/contact-schema';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Silent drop if honeypot field was filled by a bot
    if (typeof body?.websiteHoneypot === 'string' && body.websiteHoneypot.length > 0) {
      return NextResponse.json({ ok: true, mode: 'filtered' }, { status: 200 });
    }

    const parsed = contactSubmissionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Validation failed. Please review your fields.',
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const deliveryStatus = {
      supabaseSaved: false,
      emailSent: false,
      channel: 'demo-log',
    };

    // 1. Optional Supabase persistence (free tier)
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (supabaseUrl && supabaseServiceKey) {
      const supabase = createClient(supabaseUrl, supabaseServiceKey);
      const { error } = await supabase.from('quote_submissions').insert({
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company || null,
        project_type: data.projectType,
        budget_inr: data.budgetINR,
        timeline: data.timeline,
        details: data.details,
        reference_url: data.referenceUrl || null,
      });

      if (error) {
        console.error('[Gravitax Contact API] Supabase insert error:', error.message);
      } else {
        deliveryStatus.supabaseSaved = true;
      }
    }

    const emailSubject = `[Gravitax Quote] ${data.projectType} (${data.budgetINR}) — ${data.name}`;
    const emailHtml = `
      <div style="font-family: sans-serif; line-height: 1.6; color: #0f172a;">
        <h2>New Project Quote Request</h2>
        <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
        <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(data.phone)}</p>
        ${data.company ? `<p><strong>Company:</strong> ${escapeHtml(data.company)}</p>` : ''}
        <hr />
        <p><strong>Project Type:</strong> ${escapeHtml(data.projectType)}</p>
        ${data.productInterest ? `<p><strong>Product Interest:</strong> ${escapeHtml(data.productInterest)}</p>` : ''}
        <p><strong>Budget (INR):</strong> ${escapeHtml(data.budgetINR)}</p>
        <p><strong>Timeline:</strong> ${escapeHtml(data.timeline)}</p>
        ${data.referenceUrl ? `<p><strong>Reference URL:</strong> ${escapeHtml(data.referenceUrl)}</p>` : ''}
        <p><strong>Project Details:</strong></p>
        <p style="white-space: pre-wrap;">${escapeHtml(data.details)}</p>
      </div>
    `;

    const toEmail = process.env.CONTACT_TO_EMAIL || 'rakshan.2111@gmail.com';
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || 'Gravitax Innovations <onboarding@resend.dev>';

    // 2. Email via Resend if configured
    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const { error } = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: data.email,
        subject: emailSubject,
        html: emailHtml,
      });
      if (error) {
        console.error('[Gravitax Contact API] Resend error:', error);
      } else {
        deliveryStatus.emailSent = true;
        deliveryStatus.channel = 'resend';
      }
    } else if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      // 3. Fallback email via Nodemailer SMTP
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        replyTo: data.email,
        subject: emailSubject,
        html: emailHtml,
      });
      deliveryStatus.emailSent = true;
      deliveryStatus.channel = 'nodemailer';
    } else {
      // Local / demo mode without API keys
      console.info('[Gravitax Contact API] Demo mode submission received:', {
        name: data.name,
        email: data.email,
        projectType: data.projectType,
        budgetINR: data.budgetINR,
        timeline: data.timeline,
      });
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          'Thank you! Your project inquiry has been received. Our team will respond within 24 hours.',
        delivery: deliveryStatus,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('[Gravitax Contact API] Unexpected error:', err);
    return NextResponse.json(
      {
        ok: false,
        error: 'Unable to submit right now. Please try again or reach us on WhatsApp.',
      },
      { status: 500 }
    );
  }
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
