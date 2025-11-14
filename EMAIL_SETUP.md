# Email Setup Instructions for Automatic Booking Emails

## Quick Setup (5 minutes)

To enable automatic email sending when customers book, follow these steps:

### Step 1: Create EmailJS Account
1. Go to https://www.emailjs.com/
2. Click "Sign Up" and create a free account
3. Verify your email address

### Step 2: Add Email Service
1. In EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Select "Gmail" (recommended)
4. Click "Connect Account" and authorize EmailJS to send emails from your Gmail
5. Note down your **Service ID** (e.g., `service_abc123`)

### Step 3: Create Email Template
1. Go to "Email Templates" in EmailJS dashboard
2. Click "Create New Template"
3. Use this template:

**Template Name:** Booking Request

**Subject:** New Booking Request - {{service}}

**Content:**
```
Hello DRNS Group of Studio,

You have received a new booking request:

Customer Details:
- Name: {{from_name}}
- Email: {{customer_email}}
- Phone: {{phone}}

Booking Details:
- Service: {{service}}
- Preferred Date: {{date}}
- Message: {{message}}

You can reply directly to this email to contact the customer.

---
This email was sent from your website contact form.
```

4. Save the template and note down your **Template ID** (e.g., `template_xyz789`)

### Step 4: Get Your Public Key
1. Go to "Account" → "General" in EmailJS dashboard
2. Find your **Public Key** (e.g., `abcdefghijklmnop`)

### Step 5: Update Your Website
1. Open `script.js` file
2. Find the `EMAILJS_CONFIG` section at the top
3. Replace the placeholder values:
   ```javascript
   const EMAILJS_CONFIG = {
       PUBLIC_KEY: "your_actual_public_key_here",
       SERVICE_ID: "your_actual_service_id_here",
       TEMPLATE_ID: "your_actual_template_id_here",
       STUDIO_EMAIL: "group.of.drns@gmail.com"  // Already set
   };
   ```

### Step 6: Test
1. Open your website
2. Fill out the booking form
3. Submit it
4. Check your email inbox (group.of.drns@gmail.com) - you should receive the booking request automatically!

## Important Notes

- **Free Plan:** EmailJS free plan allows 200 emails per month
- **Email Address:** The customer's email address will be included in the booking email
- **Reply To:** You can reply directly to the customer's email from the booking notification
- **No Backend Required:** This works entirely from the browser, no server needed!

## Troubleshooting

- If emails don't send, check the browser console (F12) for error messages
- Make sure all three IDs (Public Key, Service ID, Template ID) are correctly entered
- Verify your Gmail account is properly connected in EmailJS
- Check your EmailJS dashboard for sent email logs

## Alternative: Manual Setup (Current)

If you don't set up EmailJS, the form will open the customer's email client with a pre-filled email. They will need to manually send it.
