import { Resend } from 'resend';

if (!process.env.RESEND_API_KEY) {
  console.warn('⚠️ RESEND_API_KEY is not set. Email functionality will not work.');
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
      subject: 'Welcome to Roshni Creations! 🎉',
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
  const itemsHTML = data.items
    .map(
      (item) => `
    <tr>
      <td style="padding: 16px 12px; border-bottom: 1px solid #e5e7eb;">
        <table cellpadding="0" cellspacing="0" width="100%">
          <tr>
            <td width="80" style="padding-right: 12px;">
              <img src="${item.image}" alt="${item.name}" style="width: 70px; height: 70px; object-fit: cover; border-radius: 8px; display: block;" />
            </td>
            <td style="vertical-align: middle;">
              <p style="margin: 0; font-weight: 600; color: #111827; font-size: 15px;">${item.name}</p>
              <p style="margin: 4px 0 0 0; color: #6b7280; font-size: 14px;">Quantity: ${item.quantity}</p>
            </td>
            <td style="text-align: right; vertical-align: middle; white-space: nowrap;">
              <p style="margin: 0; color: #111827; font-weight: 600; font-size: 16px;">₹${item.price.toFixed(2)}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `
    )
    .join('');

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Order Confirmation</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f3f4f6;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f3f4f6; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); overflow: hidden;">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 30px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 32px; font-weight: 700; letter-spacing: -0.5px;">
                Roshni Creations
              </h1>
              <p style="margin: 8px 0 0 0; color: #e0e7ff; font-size: 15px; font-weight: 400;">
                Handcrafted with Love
              </p>
            </td>
          </tr>

          <!-- Success Badge -->
          <tr>
            <td style="padding: 40px 30px 20px 30px; text-align: center;">
              <div style="width: 70px; height: 70px; background-color: #10b981; border-radius: 50%; margin: 0 auto 20px auto; display: inline-flex; align-items: center; justify-content: center;">
                <span style="color: #ffffff; font-size: 36px; line-height: 1;">✓</span>
              </div>
              <h2 style="margin: 0 0 8px 0; color: #111827; font-size: 26px; font-weight: 700;">
                Order Confirmed!
              </h2>
              <p style="margin: 0; color: #6b7280; font-size: 16px;">
                Thank you for your purchase, ${data.customerName}
              </p>
            </td>
          </tr>

          <!-- Order Info Card -->
          <tr>
            <td style="padding: 0 30px 30px 30px;">
              <table width="100%" cellpadding="0" cellspacing="0" style="background: linear-gradient(135deg, #f3e7ff 0%, #e9d5ff 100%); border-radius: 12px; padding: 24px; border: 2px solid #e9d5ff;">
                <tr>
                  <td style="padding-bottom: 16px;">
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td width="50%" style="vertical-align: top;">
                          <p style="margin: 0 0 4px 0; color: #6b7280; font-size: 13px; font-weight: 500;">Order Number</p>
                          <p style="margin: 0; color: #111827; font-size: 15px; font-weight: 700;">#${data.orderId}</p>
                        </td>
                        <td width="50%" style="text-align: right; vertical-align: top;">
                          <p style="margin: 0 0 4px 0; color: #6b7280; font-size: 13px; font-weight: 500;">Order Date</p>
                          <p style="margin: 0; color: #111827; font-size: 15px; font-weight: 700;">${data.orderDate}</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding-top: 16px; border-top: 2px dashed #c084fc;">
                    <p style="margin: 0 0 4px 0; color: #6b7280; font-size: 13px; font-weight: 500;">Payment ID</p>
                    <p style="margin: 0; color: #111827; font-size: 13px; font-family: 'Courier New', monospace; word-break: break-all;">
                      ${data.paymentId}
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Order Items -->
          <tr>
            <td style="padding: 0 30px 30px 30px;">
              <h3 style="margin: 0 0 16px 0; color: #111827; font-size: 20px; font-weight: 700;">
                Order Items
              </h3>
              <table width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden;">
                <tbody>
                  ${itemsHTML}
                  <tr>
                    <td style="padding: 20px 12px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                      <table width="100%" cellpadding="0" cellspacing="0">
                        <tr>
                          <td style="text-align: left;">
                            <p style="margin: 0; color: #ffffff; font-size: 18px; font-weight: 700;">Total Amount</p>
                          </td>
                          <td style="text-align: right;">
                            <p style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 700;">₹${data.totalAmount.toFixed(2)}</p>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>

          <!-- Shipping Address -->
          <tr>
            <td style="padding: 0 30px 40px 30px;">
              <h3 style="margin: 0 0 12px 0; color: #111827; font-size: 20px; font-weight: 700;">
                Shipping Address
              </h3>
              <div style="background-color: #f9fafb; border-left: 4px solid #667eea; border-radius: 6px; padding: 16px 20px;">
                <p style="margin: 0; color: #374151; font-size: 15px; line-height: 1.6; white-space: pre-line;">
${data.shippingAddress}
                </p>
              </div>
            </td>
          </tr>

          <!-- Support Section -->
          <tr>
            <td style="padding: 0 30px 40px 30px;">
              <table width="100%" cellpadding="0" cellspacing="0" style="background: linear-gradient(135deg, #f3e7ff 0%, #e9d5ff 100%); border-radius: 12px; padding: 24px;">
                <tr>
                  <td style="text-align: center;">
                    <p style="margin: 0 0 8px 0; color: #111827; font-size: 16px; font-weight: 600;">Need Help?</p>
                    <p style="margin: 0 0 16px 0; color: #6b7280; font-size: 14px;">
                      Our team is here to assist you with any questions
                    </p>
                    <a href="mailto:support@roshnicreations.com" style="display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; text-decoration: none; padding: 12px 32px; border-radius: 8px; font-size: 15px; font-weight: 600;">
                      Contact Support
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f9fafb; padding: 30px; text-align: center; border-top: 1px solid #e5e7eb;">
              <p style="margin: 0 0 8px 0; color: #6b7280; font-size: 14px;">
                Questions about your order?
              </p>
              <p style="margin: 0 0 16px 0;">
                <a href="mailto:support@roshnicreations.com" style="color: #667eea; text-decoration: none; font-weight: 600;">
                  support@roshnicreations.com
                </a>
              </p>
              <p style="margin: 0; color: #9ca3af; font-size: 12px;">
                © ${new Date().getFullYear()} Roshni Creations. All rights reserved.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

function generateWelcomeEmailHTML(data: WelcomeEmailData): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to Roshni Creations</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f9fafb;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f9fafb; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); overflow: hidden;">
          
          <!-- Header with Logo -->
          <tr>
            <td style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 50px 30px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 32px; font-weight: 600; letter-spacing: -0.5px;">
                Roshni Creations
              </h1>
              <p style="margin: 8px 0 0 0; color: #e0e7ff; font-size: 16px;">
                Handcrafted with Love
              </p>
            </td>
          </tr>

          <!-- Welcome Message -->
          <tr>
            <td style="padding: 50px 30px 30px 30px; text-align: center;">
              <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 50%; margin: 0 auto 24px auto; display: flex; align-items: center; justify-content: center;">
                <span style="color: #ffffff; font-size: 40px;">👋</span>
              </div>
              <h2 style="margin: 0 0 12px 0; color: #111827; font-size: 28px; font-weight: 600;">
                Welcome, ${data.customerName}!
              </h2>
              <p style="margin: 0; color: #6b7280; font-size: 18px; line-height: 1.6;">
                We're thrilled to have you join the Roshni Creations family
              </p>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding: 0 30px 40px 30px;">
              <p style="margin: 0 0 20px 0; color: #374151; font-size: 16px; line-height: 1.6; text-align: center;">
                Your account has been successfully created! Get ready to explore our collection of handcrafted treasures, each piece made with care and attention to detail.
              </p>
            </td>
          </tr>

          <!-- Features Grid -->
          <tr>
            <td style="padding: 0 30px 40px 30px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="width: 50%; padding: 0 10px 20px 0;">
                    <div style="background-color: #f9fafb; border-radius: 8px; padding: 24px; text-align: center; height: 100%;">
                      <div style="width: 48px; height: 48px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 50%; margin: 0 auto 16px auto; display: flex; align-items: center; justify-content: center;">
                        <span style="color: #ffffff; font-size: 24px;">🎨</span>
                      </div>
                      <h3 style="margin: 0 0 8px 0; color: #111827; font-size: 16px; font-weight: 600;">
                        Unique Designs
                      </h3>
                      <p style="margin: 0; color: #6b7280; font-size: 14px; line-height: 1.5;">
                        Discover one-of-a-kind handcrafted pieces
                      </p>
                    </div>
                  </td>
                  <td style="width: 50%; padding: 0 0 20px 10px;">
                    <div style="background-color: #f9fafb; border-radius: 8px; padding: 24px; text-align: center; height: 100%;">
                      <div style="width: 48px; height: 48px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 50%; margin: 0 auto 16px auto; display: flex; align-items: center; justify-content: center;">
                        <span style="color: #ffffff; font-size: 24px;">✨</span>
                      </div>
                      <h3 style="margin: 0 0 8px 0; color: #111827; font-size: 16px; font-weight: 600;">
                        Quality Craftsmanship
                      </h3>
                      <p style="margin: 0; color: #6b7280; font-size: 14px; line-height: 1.5;">
                        Every item made with love and care
                      </p>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style="width: 50%; padding: 0 10px 0 0;">
                    <div style="background-color: #f9fafb; border-radius: 8px; padding: 24px; text-align: center; height: 100%;">
                      <div style="width: 48px; height: 48px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 50%; margin: 0 auto 16px auto; display: flex; align-items: center; justify-content: center;">
                        <span style="color: #ffffff; font-size: 24px;">🚚</span>
                      </div>
                      <h3 style="margin: 0 0 8px 0; color: #111827; font-size: 16px; font-weight: 600;">
                        Fast Shipping
                      </h3>
                      <p style="margin: 0; color: #6b7280; font-size: 14px; line-height: 1.5;">
                        Quick and secure delivery to your door
                      </p>
                    </div>
                  </td>
                  <td style="width: 50%; padding: 0 0 0 10px;">
                    <div style="background-color: #f9fafb; border-radius: 8px; padding: 24px; text-align: center; height: 100%;">
                      <div style="width: 48px; height: 48px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 50%; margin: 0 auto 16px auto; display: flex; align-items: center; justify-content: center;">
                        <span style="color: #ffffff; font-size: 24px;">💝</span>
                      </div>
                      <h3 style="margin: 0 0 8px 0; color: #111827; font-size: 16px; font-weight: 600;">
                        Special Offers
                      </h3>
                      <p style="margin: 0; color: #6b7280; font-size: 14px; line-height: 1.5;">
                        Exclusive deals for our members
                      </p>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA Button -->
          <tr>
            <td style="padding: 0 30px 40px 30px; text-align: center;">
              <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'https://roshnicreations.com'}/products" style="display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-size: 16px; font-weight: 600; box-shadow: 0 4px 6px rgba(102, 126, 234, 0.3);">
                Start Shopping
              </a>
            </td>
          </tr>

          <!-- Help Section -->
          <tr>
            <td style="padding: 0 30px 40px 30px;">
              <div style="background-color: #f9fafb; border-radius: 8px; padding: 24px; border-left: 4px solid #667eea;">
                <h3 style="margin: 0 0 12px 0; color: #111827; font-size: 16px; font-weight: 600;">
                  Need Help Getting Started?
                </h3>
                <p style="margin: 0 0 16px 0; color: #6b7280; font-size: 14px; line-height: 1.6;">
                  Our team is here to help! If you have any questions about our products, shipping, or anything else, don't hesitate to reach out.
                </p>
                <a href="mailto:support@roshnicreations.com" style="color: #667eea; text-decoration: none; font-weight: 500; font-size: 14px;">
                  Contact Support →
                </a>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f9fafb; padding: 30px; text-align: center; border-top: 1px solid #e5e7eb;">
              <p style="margin: 0 0 8px 0; color: #6b7280; font-size: 14px;">
                Follow us for updates and inspiration
              </p>
              <div style="margin: 16px 0;">
                <a href="#" style="display: inline-block; margin: 0 8px; color: #667eea; text-decoration: none;">
                  <span style="font-size: 24px;">📘</span>
                </a>
                <a href="#" style="display: inline-block; margin: 0 8px; color: #667eea; text-decoration: none;">
                  <span style="font-size: 24px;">📷</span>
                </a>
                <a href="#" style="display: inline-block; margin: 0 8px; color: #667eea; text-decoration: none;">
                  <span style="font-size: 24px;">🐦</span>
                </a>
              </div>
              <p style="margin: 16px 0 0 0; color: #9ca3af; font-size: 12px;">
                © ${new Date().getFullYear()} Roshni Creations. All rights reserved.
              </p>
              <p style="margin: 8px 0 0 0; color: #9ca3af; font-size: 12px;">
                You're receiving this email because you created an account with us.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}
