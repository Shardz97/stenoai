# 🎯 StenoAI - Deploy to Vercel in 3 Minutes!

## 🚀 Quick Deploy (Easiest Method)

### Option 1: One-Click Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/stenoai)

### Option 2: Manual Deploy (Recommended)

#### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

#### Step 2: Navigate to Project
```bash
cd stenoai-app
```

#### Step 3: Deploy
```bash
vercel
```

That's it! Follow the prompts and your site will be live in seconds!

---

## 📦 What You Need

1. **GitHub Account** (free) - https://github.com
2. **Vercel Account** (free) - https://vercel.com

---

## 🎬 Detailed Deployment Steps

### Method A: GitHub + Vercel (Most Popular)

1. **Create GitHub Repository**
   - Go to https://github.com/new
   - Name it: `stenoai`
   - Make it public or private
   - Click "Create repository"

2. **Upload Your Files**
   - Click "uploading an existing file"
   - Drag and drop all files from the `stenoai-app` folder
   - Commit changes

3. **Deploy to Vercel**
   - Go to https://vercel.com/new
   - Click "Import Git Repository"
   - Select your `stenoai` repository
   - Click "Deploy"
   - Wait 30 seconds... Done! 🎉

4. **Get Your URL**
   - You'll get: `https://stenoai-yourusername.vercel.app`
   - You can add a custom domain later!

---

### Method B: Direct Deploy (Fastest)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   cd stenoai-app
   vercel
   ```

4. **Your site is live!**
   - Production URL will be shown
   - Example: `https://stenoai-abc123.vercel.app`

---

## 🌐 Custom Domain Setup

Want `stenoai.com` or `yourname-stenoai.com`?

1. Buy a domain from:
   - Namecheap (recommended)
   - GoDaddy
   - Google Domains

2. In Vercel Dashboard:
   - Go to your project
   - Click "Settings" → "Domains"
   - Add your custom domain
   - Follow the DNS instructions

---

## 🎨 Project Structure

```
stenoai-app/
├── app/
│   ├── page.js          # Main application
│   ├── layout.js        # Layout wrapper
│   └── globals.css      # Styles
├── package.json         # Dependencies
├── next.config.js       # Next.js config
└── README.md           # This file
```

---

## ⚡ Features

✅ **Fully Functional Recording** - Uses browser's MediaRecorder API  
✅ **Real-time Audio Capture** - Works on all modern browsers  
✅ **Simulated AI Transcription** - Demo mode with realistic outputs  
✅ **Session History** - Stores in browser localStorage  
✅ **Export to PDF/Text** - Download transcripts  
✅ **Responsive Design** - Works on mobile and desktop  
✅ **Professional UI** - Court/legal themed design  

---

## 🔧 For Production (Backend Integration)

To connect real AI models, you'll need to:

1. **Create API Routes** in `app/api/`
2. **Add Whisper Integration** for transcription
3. **Add T5/GPT Integration** for summarization
4. **Setup Database** (PostgreSQL, MongoDB, etc.)
5. **Add Authentication** (NextAuth.js)

Example API route structure:
```
app/api/
├── transcribe/route.js
├── summarize/route.js
└── history/route.js
```

---

## 💡 Tips

- **Free Tier**: Vercel's free tier is perfect for demos and small projects
- **Analytics**: Enable Vercel Analytics for visitor tracking
- **Environment Variables**: Add API keys in Vercel Dashboard → Settings → Environment Variables
- **Custom Favicon**: Add `app/favicon.ico` for your logo

---

## 🆘 Troubleshooting

**Build Failed?**
- Make sure all files are in the correct folders
- Check that `package.json` is in the root directory

**Domain Not Working?**
- DNS changes can take 24-48 hours
- Check DNS propagation at https://dnschecker.org

**Microphone Not Working?**
- Browser must be served over HTTPS (Vercel does this automatically)
- User must grant microphone permissions

---

## 📞 Support

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- GitHub Issues: Create an issue in your repository

---

## 🎉 You're Done!

Share your deployed link:
```
🌐 My StenoAI: https://stenoai-yourname.vercel.app
```

Enjoy your AI-powered stenography system! 🚀
