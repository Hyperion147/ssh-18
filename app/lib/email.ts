import { Resend } from 'resend';

if (!process.env.RESEND_API_KEY) {
  console.warn('âš ï¸ RESEND_API_KEY is not set. Email functionality will not work.');
}

const resend = new Resend(process.env.RESEND_API_KEY);

export interface OrderEmailData {
  customerEmail: string;
  customerName: string;
  orderId: string;
  orderDate: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
    image: string;
  }>;
  totalAmount: number;
  shippingAddress: string;
  paymentId: string;
}

export interface WelcomeEmailData {
  customerEmail: string;
  customerName: string;
}

export async function sendOrderConfirmationEmail(data: OrderEmailData) {
  if (!process.env.RESEND_API_KEY) {
    console.error('Cannot send email: RESEND_API_KEY is not configured');
    return { success: false, error: 'Email service not configured' };
  }

  const emailHtml = generateOrderEmailHTML(data);

  try {
    console.log('Attempting to send order confirmation email to:', data.customerEmail);
    
    const result = await resend.emails.send({
      from: 'Roshni Creations <onboarding@resend.dev>',
      to: data.customerEmail,
      subject: `Order Confirmation #${data.orderId}`,
      html: emailHtml,
    });

    console.log('Resend API response:', result);
    
    // Check if there's an error in the response
    if (result.error) {
      console.error('Resend API error:', result.error);
      return { success: false, error: result.error };
    }
    
    return { success: true, data: result };
  } catch (error: any) {
    console.error('Failed to send order confirmation email:', error);
    console.error('Error details:', error.message, error.statusCode);
    return { success: false, error };
  }
}

export async function sendWelcomeEmail(data: WelcomeEmailData) {
  if (!process.env.RESEND_API_KEY) {
    console.error('Cannot send email: RESEND_API_KEY is not configured');
    return { success: false, error: 'Email service not configured' };
  }

  const emailHtml = generateWelcomeEmailHTML(data);

  try {
    const result = await resend.emails.send({
      from: 'Roshni Creations <onboarding@resend.dev>',
      to: data.customerEmail,
      subject: 'Welcome to Roshni Creations! ðŸŽ‰',
      html: emailHtml,
    });

    // Check if there's an error in the response
    if (result.error) {
      console.error('Resend API error:', result.error);
      return { success: false, error: result.error };
    }

    return { success: true, data: result };
  } catch (error: any) {
    console.error('Failed to send welcome email:', error);
    return { success: false, error };
  }
}

function generateOrderEmailHTML(data: OrderEmailData): string {
  const storeUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://roshnicreations.com';
  const supportEmail = process.env.SUPPORT_EMAIL || 'support@roshnicreations.com';
  const year = new Date().getFullYear();

  const itemsHTML = data.items.map((item) => `
    <tr>
      <td width="55%" style="padding: 12px 0; border-bottom: 1px solid #F5F1ED; vertical-align: top; font-family: 'Manrope', Arial, sans-serif;">
        <div style="font-weight: 600; font-size: 13px; color: #4A2424;">${item.name}</div>
      </td>
      <td width="15%" align="center" style="padding: 12px 0; border-bottom: 1px solid #F5F1ED; vertical-align: top; font-family: 'Manrope', Arial, sans-serif; font-size: 13px; color: #4A2424;">
        ${item.quantity}
      </td>
      <td width="30%" align="right" style="padding: 12px 0; border-bottom: 1px solid #F5F1ED; vertical-align: top; font-family: 'Manrope', Arial, sans-serif; font-size: 13px; color: #4A2424; font-weight: 600;">
        â‚¹${(item.price * item.quantity).toLocaleString('en-IN')}
      </td>
    </tr>
  `).join('');

  return `<!DOCTYPE html>
<html dir="ltr" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>Order Confirmation â€” Roshni Creations</title>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Manrope:wght@400;500;600&display=swap" rel="stylesheet" />
</head>
<body style="margin:0;padding:0;background-color:#F5F1ED;font-family:'Manrope',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#F5F1ED;padding:40px 0;">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;max-width:600px;">

      <!-- Header -->
      <tr>
        <td style="background-color:#4A2424;padding:32px 40px;text-align:center;">
          <p style="margin:0;font-family:'Cormorant Garamond',Georgia,serif;font-size:28px;font-weight:600;color:#F5F1ED;letter-spacing:0.08em;">Roshni Creations</p>
          <p style="margin:6px 0 0;font-size:10px;color:#C9A393;letter-spacing:0.3em;text-transform:uppercase;">Handcrafted Jewellery</p>
        </td>
      </tr>

      <!-- Hero -->
      <tr>
        <td style="background-color:#5C2E2E;padding:36px 40px;text-align:center;">
          <h1 style="margin:0 0 8px;font-family:'Cormorant Garamond',Georgia,serif;font-size:32px;font-weight:600;color:#F5F1ED;letter-spacing:0.04em;">Your Order is Confirmed</h1>
          <p style="margin:0;font-size:13px;color:#C9A393;">Thank you for shopping with us, ${data.customerName}.</p>
        </td>
      </tr>

      <!-- Body -->
      <tr>
        <td style="padding:36px 40px 0;">
          <p style="margin:0 0 8px;font-family:'Cormorant Garamond',Georgia,serif;font-size:20px;color:#4A2424;">Dear ${data.customerName},</p>
          <p style="margin:0 0 28px;font-size:14px;color:#6B3838;line-height:1.7;">
            We're delighted to confirm your order. Our artisans are carefully preparing your pieces and we'll notify you once your order is on its way.
          </p>

          <!-- Order meta -->
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#F5F1ED;border-left:3px solid #C9A393;padding:16px 20px;margin-bottom:28px;">
            <tr>
              <td width="50%" style="padding:0 0 12px;">
                <p style="margin:0 0 4px;font-size:10px;font-weight:600;color:#C9A393;text-transform:uppercase;letter-spacing:0.1em;">Order ID</p>
                <p style="margin:0;font-size:13px;color:#4A2424;">#${data.orderId}</p>
              </td>
              <td width="50%" style="padding:0 0 12px;">
                <p style="margin:0 0 4px;font-size:10px;font-weight:600;color:#C9A393;text-transform:uppercase;letter-spacing:0.1em;">Order Date</p>
                <p style="margin:0;font-size:13px;color:#4A2424;">${data.orderDate}</p>
              </td>
            </tr>
            <tr>
              <td colspan="2" style="padding-top:12px;border-top:1px solid #E8E4E0;">
                <p style="margin:0 0 4px;font-size:10px;font-weight:600;color:#C9A393;text-transform:uppercase;letter-spacing:0.1em;">Payment Reference</p>
                <p style="margin:0;font-size:12px;color:#4A2424;word-break:break-all;">${data.paymentId}</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- Items header -->
      <tr>
        <td style="padding:0 40px;">
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td width="55%" style="padding-bottom:8px;border-bottom:1px solid #E8E4E0;font-size:10px;font-weight:600;color:#C9A393;text-transform:uppercase;letter-spacing:0.2em;">Item</td>
              <td width="15%" align="center" style="padding-bottom:8px;border-bottom:1px solid #E8E4E0;font-size:10px;font-weight:600;color:#C9A393;text-transform:uppercase;letter-spacing:0.2em;">Qty</td>
              <td width="30%" align="right" style="padding-bottom:8px;border-bottom:1px solid #E8E4E0;font-size:10px;font-weight:600;color:#C9A393;text-transform:uppercase;letter-spacing:0.2em;">Price</td>
            </tr>
            ${itemsHTML}
          </table>
        </td>
      </tr>

      <!-- Totals -->
      <tr>
        <td style="padding:20px 40px 0;">
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td style="font-size:13px;color:#6B3838;padding:5px 0;">Shipping</td>
              <td align="right" style="font-size:13px;color:#4A2424;font-weight:600;padding:5px 0;">Free</td>
            </tr>
            <tr>
              <td style="font-size:15px;font-weight:600;color:#4A2424;border-top:1px solid #E8E4E0;padding-top:12px;">Total</td>
              <td align="right" style="font-size:15px;font-weight:600;color:#4A2424;border-top:1px solid #E8E4E0;padding-top:12px;">â‚¹${data.totalAmount.toLocaleString('en-IN')}</td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- Shipping address -->
      <tr>
        <td style="padding:28px 40px 0;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#F5F1ED;padding:20px 24px;">
            <tr>
              <td>
                <p style="margin:0 0 6px;font-size:10px;font-weight:600;color:#C9A393;text-transform:uppercase;letter-spacing:0.2em;">Delivering To</p>
                <p style="margin:0;font-size:13px;color:#4A2424;line-height:1.6;white-space:pre-line;">${data.shippingAddress}</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- CTA -->
      <tr>
        <td style="padding:28px 40px 36px;text-align:center;">
          <a href="${storeUrl}/profile" style="display:inline-block;background-color:#4A2424;color:#F5F1ED;font-family:'Manrope',Arial,sans-serif;font-size:12px;font-weight:600;letter-spacing:0.2em;text-transform:uppercase;text-decoration:none;padding:14px 36px;">View My Orders</a>
        </td>
      </tr>

      <tr><td style="border-top:1px solid #E8E4E0;"></td></tr>

      <!-- Footer -->
      <tr>
        <td style="background-color:#4A2424;padding:28px 40px;text-align:center;">
          <p style="margin:0 0 12px;font-family:'Cormorant Garamond',Georgia,serif;font-size:18px;color:#F5F1ED;letter-spacing:0.1em;">Roshni Creations</p>
          <p style="margin:0 0 4px;font-size:11px;color:#C9A393;line-height:1.6;">Handcrafted jewellery designed for timeless beauty and modern grace.</p>
          <p style="margin:12px 0 0;font-size:11px;color:#C9A393;">
            Questions? <a href="mailto:${supportEmail}" style="color:#C9A393;text-decoration:underline;">${supportEmail}</a>
          </p>
          <p style="margin:12px 0 0;font-size:11px;color:#C9A393;">
            <a href="${storeUrl}" style="color:#C9A393;text-decoration:underline;">${storeUrl}</a>
          </p>
          <p style="margin:16px 0 0;font-size:10px;color:#6B3838;">Â© ${year} Roshni Creations. All rights reserved.</p>
        </td>
      </tr>

    </table>
  </td></tr>
</table>
</body>
</html>`;
}

function generateWelcomeEmailHTML(data: WelcomeEmailData): string {
  const storeUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://roshnicreations.com';
  const supportEmail = process.env.SUPPORT_EMAIL || 'support@roshnicreations.com';
  const year = new Date().getFullYear();

  return `<!DOCTYPE html>
<html dir="ltr" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>Welcome to Roshni Creations</title>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Manrope:wght@400;500;600&display=swap" rel="stylesheet" />
</head>
<body style="margin:0;padding:0;background-color:#F5F1ED;font-family:'Manrope',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#F5F1ED;padding:40px 0;">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;max-width:600px;">

      <!-- Header -->
      <tr>
        <td style="background-color:#4A2424;padding:32px 40px;text-align:center;">
          <p style="margin:0;font-family:'Cormorant Garamond',Georgia,serif;font-size:28px;font-weight:600;color:#F5F1ED;letter-spacing:0.08em;">Roshni Creations</p>
          <p style="margin:6px 0 0;font-size:10px;color:#C9A393;letter-spacing:0.3em;text-transform:uppercase;">Handcrafted Jewellery</p>
        </td>
      </tr>

      <!-- Hero -->
      <tr>
        <td style="background-color:#5C2E2E;padding:36px 40px;text-align:center;">
          <h1 style="margin:0 0 8px;font-family:'Cormorant Garamond',Georgia,serif;font-size:32px;font-weight:600;color:#F5F1ED;letter-spacing:0.04em;">Welcome, ${data.customerName}</h1>
          <p style="margin:0;font-size:13px;color:#C9A393;">You're now part of the Roshni Creations family.</p>
        </td>
      </tr>

      <!-- Body -->
      <tr>
        <td style="padding:36px 40px 28px;">
          <p style="margin:0 0 8px;font-family:'Cormorant Garamond',Georgia,serif;font-size:20px;color:#4A2424;">Dear ${data.customerName},</p>
          <p style="margin:0 0 20px;font-size:14px;color:#6B3838;line-height:1.7;">
            Thank you for creating an account with us. We're delighted to welcome you to Roshni Creations â€” a curated collection of handcrafted jewellery designed for timeless beauty and modern grace.
          </p>
          <p style="margin:0;font-size:14px;color:#6B3838;line-height:1.7;">
            Explore our collections of chokers, necklaces, mangalsutras, bracelets, earrings, rings, and watches â€” each piece crafted with care and attention to detail.
          </p>
        </td>
      </tr>

      <!-- Features -->
      <tr>
        <td style="padding:0 40px 28px;">
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td width="50%" style="padding-right:10px;vertical-align:top;">
                <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#F5F1ED;padding:20px;">
                  <tr><td>
                    <p style="margin:0 0 6px;font-size:10px;font-weight:600;color:#C9A393;text-transform:uppercase;letter-spacing:0.2em;">Unique Designs</p>
                    <p style="margin:0;font-size:13px;color:#4A2424;line-height:1.6;">One-of-a-kind handcrafted pieces for every occasion.</p>
                  </td></tr>
                </table>
              </td>
              <td width="50%" style="padding-left:10px;vertical-align:top;">
                <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#F5F1ED;padding:20px;">
                  <tr><td>
                    <p style="margin:0 0 6px;font-size:10px;font-weight:600;color:#C9A393;text-transform:uppercase;letter-spacing:0.2em;">Free Shipping</p>
                    <p style="margin:0;font-size:13px;color:#4A2424;line-height:1.6;">Complimentary delivery on orders over â‚¹2,000.</p>
                  </td></tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- CTA -->
      <tr>
        <td style="padding:0 40px 36px;text-align:center;">
          <a href="${storeUrl}/products" style="display:inline-block;background-color:#4A2424;color:#F5F1ED;font-family:'Manrope',Arial,sans-serif;font-size:12px;font-weight:600;letter-spacing:0.2em;text-transform:uppercase;text-decoration:none;padding:14px 36px;">Explore the Collection</a>
        </td>
      </tr>

      <tr><td style="border-top:1px solid #E8E4E0;"></td></tr>

      <!-- Footer -->
      <tr>
        <td style="background-color:#4A2424;padding:28px 40px;text-align:center;">
          <p style="margin:0 0 12px;font-family:'Cormorant Garamond',Georgia,serif;font-size:18px;color:#F5F1ED;letter-spacing:0.1em;">Roshni Creations</p>
          <p style="margin:0 0 4px;font-size:11px;color:#C9A393;line-height:1.6;">Handcrafted jewellery designed for timeless beauty and modern grace.</p>
          <p style="margin:12px 0 0;font-size:11px;color:#C9A393;">
            Questions? <a href="mailto:${supportEmail}" style="color:#C9A393;text-decoration:underline;">${supportEmail}</a>
          </p>
          <p style="margin:12px 0 0;font-size:11px;color:#C9A393;">
            <a href="${storeUrl}" style="color:#C9A393;text-decoration:underline;">${storeUrl}</a>
          </p>
          <p style="margin:16px 0 0;font-size:10px;color:#6B3838;">Â© ${year} Roshni Creations. All rights reserved.</p>
        </td>
      </tr>

    </table>
  </td></tr>
</table>
</body>
</html>`;
}
