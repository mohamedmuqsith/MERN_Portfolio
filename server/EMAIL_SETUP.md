# 📧 Email Setup Instructions

## ✅ Email Notifications are Now Configured!

When someone submits your contact form, you'll receive an email at: **mohamedmukshidh35@gmail.com**

## 🔐 Setup Required:

### Step 1: Create Gmail App Password

1. Go to your Google Account: https://myaccount.google.com/
2. Click on **Security** in the left sidebar
3. Enable **2-Step Verification** if not already enabled
4. Search for "App passwords" or go to: https://myaccount.google.com/apppasswords
5. Select:
   - App: **Mail**
   - Device: **Other (Custom name)** → Type "Portfolio Website"
6. Click **Generate**
7. Copy the 16-character password (looks like: `xxxx xxxx xxxx xxxx`)

### Step 2: Add Password to Environment Variables

1. Create a file named `.env` in the `g:\port\server` directory
2. Add this line (replace with your actual app password):
   ```
   EMAIL_PASSWORD=your-16-character-app-password
   ```
3. Save the file

### Step 3: Install dotenv Package (if not already installed)

```bash
cd g:\port\server
npm install dotenv
```

### Step 4: Update server.js to Load Environment Variables

Add this at the very top of `server.js`:
```javascript
require('dotenv').config();
```

### Step 5: Restart Server

Stop and restart your server for changes to take effect:
```bash
npm start
```

## 📬 What Happens When Someone Submits the Form:

1. ✅ Message saved to MongoDB database
2. ✅ Beautiful HTML email sent to your Gmail
3. ✅ Email includes:
   - Sender's name
   - Sender's email (clickable)
   - Their message
   - Professional formatting with your brand colors (cyan)

## 🎨 Email Design:

The email is beautifully designed with:
- Clean, modern layout
- Your portfolio brand colors (cyan/blue)
- Responsive HTML design
- Easy-to-read formatting
- Direct mailto link to reply easily

## 🚨 Important Notes:

- **Never commit `.env` file** to Git (it's in .gitignore)
- Use **App Password**, not your regular Gmail password
- Email sending won't stop form submission if it fails
- Check server console for "Email sent" confirmation

## 🧪 Testing:

1. Fill out contact form on your website
2. Submit the form
3. Check your email: mohamedmuqshith@gmail.com
4. You should receive a nicely formatted email!

## ❓ Troubleshooting:

If emails aren't working:
1. Check server console for errors
2. Verify app password is correct in `.env`
3. Make sure 2-Step Verification is enabled on Google Account
4. Check Gmail's "Less secure app access" settings (should be OFF, use app password instead)
