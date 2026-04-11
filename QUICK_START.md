# 🚀 Quick Start - Updated for New Supabase

## ⚡ 3-Step Setup

### Step 1: Get Your Keys from Supabase

Go to: https://app.supabase.com → Your Project → Settings → API

Copy these 3 values:

1. **Project URL**
   ```
   https://ruputrvsjjdidhwjipzp.supabase.co
   ```

2. **Publishable Key** (formerly "anon key")
   ```
   eyJhbGc... (starts with eyJ)
   ```

3. **Service Role Key** (for server-side)
   ```
   eyJhbGc... (starts with eyJ, different from publishable)
   ```

---

### Step 2: Update `.env` File

Replace your `.env` file content with:

```env
# Database
DATABASE_URL="postgresql://postgres.ruputrvsjjdidhwjipzp:Hcode@ssh18@aws-1-ap-south-1.pooler.supabase.com:6543/postgres"

# Products API
API="https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/refs/heads/main/products.json"
NEXT_PUBLIC_API="https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/refs/heads/main/products.json"

# Supabase (PASTE YOUR KEYS HERE)
NEXT_PUBLIC_SUPABASE_URL="https://ruputrvsjjdidhwjipzp.supabase.co"
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="eyJhbGc...PASTE_YOUR_PUBLISHABLE_KEY"
SUPABASE_SERVICE_ROLE_KEY="eyJhbGc...PASTE_YOUR_SERVICE_ROLE_KEY"
```

⚠️ **Replace the placeholder keys with your actual keys!**

---

### Step 3: Enable Email Auth in Supabase

1. Go to: **Authentication → Providers**
2. Enable **Email** provider
3. Set redirect URLs:
   - Site URL: `http://localhost:3000`
   - Redirect URLs: `http://localhost:3000/auth/callback`

---

## ✅ Test It!

### 1. Restart Server
```bash
npm run dev
```

### 2. Visit Pages
- Signup: http://localhost:3000/signup
- Login: http://localhost:3000/login

### 3. Create Account
1. Fill in the signup form
2. Check your email
3. Verify your account
4. Login!

---

## 🔑 Key Changes (Old vs New)

| Old | New |
|-----|-----|
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` |
| Single key | Separate client/server keys |
| Less secure | More secure |

---

## 📝 What's Updated

✅ `app/lib/supabase.ts` - Updated to use publishable key  
✅ `app/api/user/route.ts` - Uses server client  
✅ `.env` - Updated variable names  
✅ All auth pages work with new setup  

---

## 🐛 Troubleshooting

### "Missing Supabase environment variables"
- Check `.env` file exists
- Verify variable names are correct
- Restart server: `npm run dev`

### "Invalid API key"
- Make sure you copied the **Publishable Key** (not Service Role)
- Check for extra spaces in `.env`
- Keys should start with `eyJ`

### Can't find keys in Supabase?
Look for these labels in Settings → API:
- "API Key" or "Publishable Key" or "Public anon key"
- "Service Role Key" or "Secret Key"

---

## 🎉 Done!

Your authentication system is now updated and ready to use with the latest Supabase! 🚀

For detailed docs, see: `SUPABASE_SETUP_UPDATED.md`
