# 🔄 Updated Supabase Setup Guide

## ⚠️ Important: Supabase Authentication Update

Supabase has updated their authentication system. The "anon key" has been replaced with a "publishable key".

---

## 🔑 Getting Your Supabase Keys

### Step 1: Go to Supabase Dashboard
1. Visit: https://app.supabase.com
2. Select your project: `ruputrvsjjdidhwjipzp`

### Step 2: Get API Keys

Go to **Settings → API** and copy these keys:

#### 1. Project URL
```
https://ruputrvsjjdidhwjipzp.supabase.co
```

#### 2. Publishable Key (formerly "anon key")
- Look for: **"API Key"** or **"Publishable Key"**
- Starts with: `eyJ...`
- This is safe to use in the browser

#### 3. Service Role Key (Server-side only)
- Look for: **"Service Role Key"** or **"Secret Key"**
- Starts with: `eyJ...`
- ⚠️ **NEVER expose this in client-side code!**

---

## 📝 Update Your .env File

Replace the content in your `.env` file:

```env
# Database
DATABASE_URL="postgresql://postgres.ruputrvsjjdidhwjipzp:Hcode@ssh18@aws-1-ap-south-1.pooler.supabase.com:6543/postgres"

# Products API
API="https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/refs/heads/main/products.json"
NEXT_PUBLIC_API="https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/refs/heads/main/products.json"

# Supabase Configuration (UPDATED)
NEXT_PUBLIC_SUPABASE_URL="https://ruputrvsjjdidhwjipzp.supabase.co"
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="eyJhbGc...YOUR_PUBLISHABLE_KEY_HERE"
SUPABASE_SERVICE_ROLE_KEY="eyJhbGc...YOUR_SERVICE_ROLE_KEY_HERE"
```

### ⚠️ Important Notes:

1. **NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY**
   - Replaces the old "anon key"
   - Safe to use in browser
   - Used for client-side authentication

2. **SUPABASE_SERVICE_ROLE_KEY**
   - Used only in server-side code (API routes)
   - Has admin privileges
   - Never expose in client code

---

## 🔧 What's Been Updated

### 1. Supabase Client (`app/lib/supabase.ts`)
```typescript
// Client-side (browser)
export const supabase = createClient(
  supabaseUrl, 
  publishableKey  // ← Changed from anonKey
);

// Server-side (API routes)
export const createServerClient = () => {
  return createClient(
    supabaseUrl, 
    serviceRoleKey  // ← For admin operations
  );
};
```

### 2. API Routes Updated
- Now use `createServerClient()` for server operations
- Properly handle authentication tokens
- Secure admin operations

---

## 🎯 Where to Find Keys in Supabase Dashboard

### New Supabase UI (2024+):

1. **Go to Settings → API**

2. **You'll see:**
   ```
   Project URL
   └─ https://xxx.supabase.co

   API Keys
   ├─ Publishable Key (anon)    ← Use this for NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
   └─ Service Role Key (secret)  ← Use this for SUPABASE_SERVICE_ROLE_KEY
   ```

### Alternative Names:
- **Publishable Key** may also be called:
  - "API Key"
  - "Public anon key"
  - "Client key"

- **Service Role Key** may also be called:
  - "Secret key"
  - "Admin key"
  - "Server key"

---

## ✅ Verification Steps

### 1. Check Environment Variables
```bash
# In your terminal
cat .env | grep SUPABASE
```

You should see:
```
NEXT_PUBLIC_SUPABASE_URL="https://..."
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="eyJ..."
SUPABASE_SERVICE_ROLE_KEY="eyJ..."
```

### 2. Restart Development Server
```bash
# Stop current server (Ctrl+C)
npm run dev
```

### 3. Test Authentication
```bash
# Visit these pages:
http://localhost:3000/signup
http://localhost:3000/login
```

---

## 🐛 Troubleshooting

### Error: "Missing Supabase environment variables"

**Solution:**
1. Check `.env` file exists in project root
2. Verify variable names match exactly:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
3. Restart dev server

### Error: "Invalid API key"

**Solution:**
1. Go to Supabase Dashboard → Settings → API
2. Copy the **Publishable Key** (not Service Role Key)
3. Update `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
4. Restart server

### Error: "Authentication failed"

**Solution:**
1. Check if Email provider is enabled:
   - Go to: Authentication → Providers
   - Enable "Email" provider
2. Verify redirect URLs:
   - Site URL: `http://localhost:3000`
   - Redirect URLs: `http://localhost:3000/auth/callback`

---

## 🔐 Security Best Practices

### ✅ DO:
- Use `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in client code
- Use `SUPABASE_SERVICE_ROLE_KEY` only in API routes
- Keep service role key in `.env` (not `.env.local`)
- Add `.env` to `.gitignore`

### ❌ DON'T:
- Never commit service role key to Git
- Never use service role key in client code
- Never expose service role key in browser

---

## 📚 Key Differences: Old vs New

| Old (Deprecated) | New (Current) |
|-----------------|---------------|
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` |
| Single key for everything | Separate keys for client/server |
| Less secure | More secure |

---

## 🚀 Quick Start Checklist

- [ ] Get Supabase URL from dashboard
- [ ] Get Publishable Key from dashboard
- [ ] Get Service Role Key from dashboard
- [ ] Update `.env` file with all three values
- [ ] Restart development server
- [ ] Test signup at `/signup`
- [ ] Test login at `/login`
- [ ] Verify email authentication works

---

## 📞 Need Help?

If you're still having issues:

1. **Check Supabase Status**: https://status.supabase.com
2. **Supabase Docs**: https://supabase.com/docs/guides/auth
3. **Verify your keys are correct** in the dashboard

---

## ✨ You're All Set!

Once you've updated your `.env` file with the correct keys, your authentication system will work perfectly with the new Supabase setup! 🎉
