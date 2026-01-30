import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { firstName, lastName, email, propertyAddress, message } = body;

        // Validations
        if (!firstName || !email || !message) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        // Check for environment variables and clean them (remove potential spaces)
        const gmailUser = process.env.GMAIL_USER?.trim();
        const gmailPass = process.env.GMAIL_APP_PASSWORD?.trim();

        if (!gmailUser || !gmailPass) {
            console.error('Missing GMAIL_USER or GMAIL_APP_PASSWORD environment variables');
            return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
        }

        // Transporter setup with explicit SMTP settings
        // Using port 465 (SSL) is standard for legacy/simple usage, 
        // but 587 (TLS) is also common. 465 with secure:true is generally reliable for Gmail.
        const transporter = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 465,
            secure: true, // Use SSL
            auth: {
                user: gmailUser,
                pass: gmailPass,
            },
        });

        // Email options
        const mailOptions = {
            // "From" must be your authenticated email.
            // We use the object syntax { name, address } for cleaner formatting.
            // 'name' is the display name (visitor's email), 'address' is the sender (you).
            from: {
                name: email,
                address: gmailUser
            },

            // "To" is where you want to receive the email
            to: gmailUser,

            // "Reply-To" to the visitor
            replyTo: email,

            subject: `New Evaluation Request from ${firstName} ${lastName}`,
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
                    <h2 style="color: #cfae7d;">New Evaluation Request</h2>
                    <p><strong>Name:</strong> ${firstName} ${lastName}</p>
                    <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
                    <p><strong>Property Address:</strong> ${propertyAddress || 'N/A'}</p>
                    <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin-top: 10px;">
                        <p><strong>Message:</strong></p>
                        <p style="white-space: pre-wrap;">${message}</p>
                    </div>
                </div>
            `,
        };

        // Verify connection before sending (Optional debugging)
        await transporter.verify();

        // Send email
        await transporter.sendMail(mailOptions);

        return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });

    } catch (error) {
        console.error('Error sending email:', error);

        // Debug logging to help identify the issue
        console.log('--- Debug Info ---');
        console.log('GMAIL_USER present:', !!process.env.GMAIL_USER);
        console.log('GMAIL_APP_PASSWORD present:', !!process.env.GMAIL_APP_PASSWORD);
        if (error instanceof Error) {
            console.log('Error message:', error.message);
            console.log('Error stack:', error.stack);
        }
        console.log('------------------');

        return NextResponse.json({ error: 'Failed to send email', details: error instanceof Error ? error.message : String(error) }, { status: 500 });
    }
}
