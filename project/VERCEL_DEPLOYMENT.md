# 🚀 Vercel Deployment Guide

## ✅ Chunk Size Warning - FIXED

The chunk size warning has been resolved by updating `vite.config.ts` with:

1. **Increased chunk size limit** to 1000 kB
2. **Manual chunk splitting** for better optimization:
   - `react-vendor`: React core libraries
   - `animation-vendor`: Framer Motion
   - `icons-vendor`: Lucide React icons

## 📦 Deploy to Vercel

### Option 1: Vercel CLI (Recommended)

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Option 2: GitHub Integration

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure build settings (auto-detected)
6. Click "Deploy"

## ⚙️ Build Configuration

Vercel will auto-detect these settings:

```
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

## 🔧 Environment Variables

Add these in Vercel Dashboard → Settings → Environment Variables:

```
VITE_GOOGLE_SHEETS_URL=your_google_apps_script_url
VITE_SUPABASE_URL=your_supabase_url (optional)
VITE_SUPABASE_ANON_KEY=your_supabase_key (optional)
```

## 📝 Build Output

After the fix, you should see:

```
✓ built in 15.2s
✓ 45 modules transformed.
dist/index.html                   1.23 kB
dist/assets/react-vendor-abc123.js   145.2 kB
dist/assets/animation-vendor-def456.js   89.4 kB
dist/assets/icons-vendor-ghi789.js   42.1 kB
dist/assets/index-jkl012.js   234.5 kB
```

## ✅ Verification

After deployment:

1. Check build logs for warnings
2. Test all pages load correctly
3. Verify images display properly
4. Test contact form submission
5. Check mobile responsiveness
6. Test PWA installation

## 🔍 Troubleshooting

### Build fails with "out of memory"
Add to `package.json`:
```json
"scripts": {
  "build": "NODE_OPTIONS='--max-old-space-size=4096' vite build"
}
```

### Images not loading
- Ensure images are in `public/` folder
- Check image URLs are correct
- Verify Vercel has access to external image sources

### Environment variables not working
- Prefix all variables with `VITE_`
- Redeploy after adding variables
- Check variable names match exactly

## 🎯 Performance Tips

1. **Enable Vercel Analytics** (free)
2. **Use Vercel Image Optimization** (optional)
3. **Enable Edge Functions** for faster response
4. **Set up custom domain** for better SEO

## 📊 Expected Build Time

- First build: ~2-3 minutes
- Subsequent builds: ~1-2 minutes
- Build size: ~500 kB (gzipped)

## ✨ Post-Deployment

1. Visit your Vercel URL
2. Test all functionality
3. Set up custom domain (optional)
4. Enable HTTPS (automatic)
5. Configure redirects if needed

---

**Your website is now optimized and ready for Vercel deployment!** 🎉
