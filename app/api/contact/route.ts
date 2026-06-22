import { Resend } from "resend";
import { NextResponse } from "next/server";

const TO_EMAILS = ["akhil381@gmail.com", "saurabh_guptachd@yahoo.com"];
const FROM_EMAIL = process.env.FROM_EMAIL ?? "Financial Jack <onboarding@resend.dev>";

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Email service not configured." }, { status: 503 });
  }
  const resend = new Resend(apiKey);

  try {
    const body = await request.json();
    const { name, email, phone, businessType, message } = body;

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
    }

    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAILS,
      replyTo: email,
      subject: `New Consultation Request — ${name}`,
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #f7f9fc; padding: 32px;">
          <div style="background: #0B1F3B; padding: 24px 32px; border-radius: 8px 8px 0 0;">
            <h1 style="color: #C8A24A; font-size: 20px; margin: 0; font-family: Georgia, serif;">Financial Jack</h1>
            <p style="color: rgba(255,255,255,0.6); font-size: 12px; margin: 4px 0 0; font-family: Arial, sans-serif; letter-spacing: 0.1em; text-transform: uppercase;">New Consultation Request</p>
          </div>

          <div style="background: white; padding: 32px; border-radius: 0 0 8px 8px; border: 1px solid #E6EAF0; border-top: none;">
            <table style="width: 100%; border-collapse: collapse; font-family: Arial, sans-serif;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #6B7280; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; width: 36%;">Name</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #1C1F26; font-size: 15px; font-weight: 600;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #6B7280; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em;">Email</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #1C1F26; font-size: 15px;"><a href="mailto:${email}" style="color: #0B1F3B;">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #6B7280; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em;">Phone</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #1C1F26; font-size: 15px;">${phone || "—"}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #6B7280; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em;">Business Type</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #1C1F26; font-size: 15px;">${businessType || "—"}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0 0; color: #6B7280; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; vertical-align: top;">Message</td>
                <td style="padding: 12px 0 0; color: #1C1F26; font-size: 15px; line-height: 1.6;">${message || "—"}</td>
              </tr>
            </table>

            <div style="margin-top: 28px; padding-top: 20px; border-top: 1px solid #E6EAF0; text-align: center;">
              <a href="mailto:${email}?subject=Re: Your Financial Jack Consultation Request"
                style="display: inline-block; background: #C8A24A; color: #0B1F3B; text-decoration: none; font-family: Arial, sans-serif; font-weight: 700; font-size: 13px; padding: 12px 28px; border-radius: 4px; letter-spacing: 0.05em;">
                REPLY TO ${name.split(" ")[0].toUpperCase()}
              </a>
            </div>
          </div>

          <p style="text-align: center; font-family: Arial, sans-serif; font-size: 11px; color: #b0b0b0; margin-top: 20px;">
            Financial Jack · financialjack.com
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
