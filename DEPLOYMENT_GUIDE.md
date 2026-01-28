# 🚀 DEPLOY YOUR STENOAI WEBSITE - COMPLETE GUIDE

## 🎯 Get Your Website Live in 5 Minutes!

You'll get a FREE, professional URL like: `https://stenoai.vercel.app`

---

## ⚡ FASTEST METHOD (Recommended)

### Step 1: Upload to GitHub

1. **Go to GitHub.com**
   - Create account (free) if you don't have one
   - Click the "+" button (top right) → "New repository"

2. **Create Repository**
   - Repository name: `stenoai`
   - Description: "AI-Powered Court Stenography System"
   - Choose "Public" (for free hosting)
   - Click "Create repository"

3. **Upload Files**
   - Click "uploading an existing file"
   - Drag ALL files from your `stenoai-app` folder
   - Write commit message: "Initial commit"
   - Click "Commit changes"

### Step 2: Deploy to Vercel

1. **Go to Vercel.com**
   - Click "Sign Up" (use your GitHub account - easiest)
   - Authorize Vercel to access GitHub

2. **Import Project**
   - Click "Add New..." → "Project"
   - Find your `stenoai` repository
   - Click "Import"

3. **Configure & Deploy**
   - Project Name: `stenoai` (or customize)
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: `./`
   - Click "Deploy"

4. **Wait 30-60 seconds... DONE! 🎉**

### Step 3: Get Your URL

Your site is now live at:
```
https://stenoai.vercel.app
```
(Or whatever name you chose)

---

## 🌐 Want a Custom Domain?

### Option A: Buy a Domain ($10-15/year)

**Best Domain Registrars:**
1. **Namecheap.com** (easiest, cheapest)
2. **Porkbun.com** (very cheap)
3. **Google Domains** (trusted)
4. **GoDaddy** (popular)

**Suggested Domain Names:**
- `stenoai.com`
- `yourbusiness-steno.com`
- `court-ai.com`
- `smartsteno.ai`

### Option B: Use Free Subdomain

Keep your free Vercel URL:
- `https://stenoai.vercel.app`
- `https://stenoai-pro.vercel.app`

---

## 🔗 Connect Custom Domain (If You Bought One)

1. **In Vercel Dashboard:**
   - Go to your project
   - Click "Settings" tab
   - Click "Domains" in sidebar
   - Click "Add"
   - Type your domain: `stenoai.com`
   - Click "Add"

2. **Update DNS Settings:**
   - Vercel will show you DNS records to add
   - Go to your domain registrar (Namecheap, etc.)
   - Find "DNS Settings" or "Manage DNS"
   - Add the records Vercel shows you:
     ```
     Type: A
     Name: @
     Value: 76.76.21.21
     
     Type: CNAME
     Name: www
     Value: cname.vercel-dns.com
     ```

3. **Wait 10-60 minutes for DNS to update**

4. **Your site is now at your custom domain! 🎊**
   - `https://stenoai.com`
   - `https://www.stenoai.com`

---

## 🎨 Customization After Deploy

### Change Colors:
Edit `app/globals.css` and update the `:root` variables:
```css
:root {
    --primary: #1e3a8a;  /* Change this for main color */
    --accent: #d97706;   /* Change this for accent color */
}
```

### Change Logo:
Edit `app/page.js` and find:
```jsx
<div className="logo">S·AI</div>
```

### Update Company Name:
Search and replace "StenoAI" throughout the files.

**After any changes:**
1. Commit to GitHub
2. Vercel automatically redeploys (takes 30 seconds)

---

## 📊 Add Analytics (Track Visitors)

1. **In Vercel Dashboard:**
   - Go to your project
   - Click "Analytics" tab
   - Click "Enable Analytics"
   - It's FREE for up to 100k page views/month!

2. **See your traffic:**
   - Real-time visitors
   - Page views
   - Geographic data
   - Device types

---

## 🔒 Make It More Secure (Optional)

### Add Password Protection:
1. In Vercel → Settings → Environment Variables
2. Add:
   ```
   PASSWORD_PROTECT=true
   ACCESS_PASSWORD=yourpassword123
   ```

### Add User Authentication:
Install NextAuth.js for full login system.

---

## 💰 Pricing

**What's FREE:**
- ✅ Hosting on Vercel
- ✅ Automatic HTTPS/SSL
- ✅ Unlimited bandwidth
- ✅ Analytics (100k views/month)
- ✅ Auto-deployments from GitHub

**What Costs Money:**
- ❌ Custom domain ($10-15/year if you want one)
- ❌ Pro features (only if you need 1M+ views/month)

---

## 🆘 Common Issues & Fixes

### "Build Failed"
- Make sure ALL files are uploaded to GitHub
- Check that `package.json` is in root folder
- Contact support: support@vercel.com

### "Microphone Not Working"
- Microphone only works on HTTPS (Vercel provides this)
- User must click "Allow" when browser asks for permission
- Check browser compatibility (Chrome, Firefox, Safari work best)

### "Page Not Found (404)"
- Wait 5 minutes after deployment
- Clear browser cache (Ctrl+Shift+Delete)
- Check if you typed URL correctly

### "Domain Not Working"
- DNS changes take 24-48 hours (usually faster)
- Check DNS at: https://dnschecker.org
- Make sure you added the correct records

---

## 📱 Test Your Site

Try these to make sure everything works:

✅ Open on mobile phone  
✅ Click record button (allow microphone)  
✅ Record for 10 seconds  
✅ Click "Transcribe"  
✅ Check if transcript appears  
✅ Download PDF  
✅ Check history section  

---

## 🎓 Next Steps

### For Demo/Portfolio:
You're done! Share your link:
```
🌐 Check out my StenoAI: https://stenoai.vercel.app
```

### For Real Business:
1. Connect to actual Whisper API
2. Add database (PostgreSQL)
3. Add user accounts
4. Add payment system (Stripe)
5. Get OpenAI API key for GPT

---

## 🌟 Make It Yours

**Rename Everything:**
- Change "StenoAI" to your company name
- Update tagline in header
- Add your logo
- Change color scheme
- Add contact form
- Add pricing page

---

## 📞 Need Help?

**Free Resources:**
- Vercel Docs: https://vercel.com/docs
- Next.js Tutorial: https://nextjs.org/learn
- YouTube: Search "deploy next.js to vercel"

**Community:**
- Vercel Discord: https://vercel.com/discord
- Reddit: r/nextjs, r/webdev

---

## ✨ You're Live!

**Share your website:**
```
🎉 My StenoAI is now live!
🌐 https://stenoai.vercel.app

✅ Real-time audio recording
✅ AI transcription
✅ Court-ready reports
✅ Professional design

Built with Next.js + deployed on Vercel 🚀
```

**Congratulations! You have a professional website! 🎊**

---

## 🎁 Bonus: Get More Traffic

1. **Add to LinkedIn:** Share your project
2. **Add to Twitter:** Tweet about it
3. **Add to Portfolio:** Link from your website
4. **SEO:** Add to Google Search Console
5. **Blog About It:** Write how you built it

---

Made with ❤️ by StenoAI
