# 🚀 Quick Setup Guide - Authentication System

## ✅ What's Been Created

### 📁 File Structure
```
✅ app/lib/supabase.ts              - Supabase client
✅ app/lib/axios.ts                 - Axios client with interceptors
✅ app/services/auth.service.ts     - Authentication service
✅ app/services/api.service.ts      - API service
✅ app/store/useAuthStore.ts        - Auth state management
✅ app/hooks/useAuth.ts             - Custom auth hook
✅ app/types/auth.ts                - TypeScript types
✅ app/(auth)/login/page.tsx        - Login page
✅ app/(auth)/signup/page.tsx       - Signup page
✅ app/(auth)/forgot-password/page.tsx - Forgot password
✅ app/(auth)/reset-password/page.tsx  - Reset password
✅ app/(auth)/auth/callback/route.ts   - OAuth callback
✅ app/api/user/route.ts            - User API endpoint
✅ app/components/ProtectedRoute.tsx - Route protection
✅ app/middleware.ts                - Middleware protection
```

---

## 🔧 Setup Steps

### Step 1: Get Supabase Credentials

1. **Go to Supabase Dashboard**
   - Visit: https://app.supabase.com
   - Select your project (or create new one)

2. **Get API Keys** (Settings → API)
   - Copy these values:
     - **Project URL** (looks like: `https://xxx.supabase.co`)
     - **Publishable Key** (formerly "anon key", starts with `eyJ...`)
     - **Service Role Key** (for server-side, starts with `eyJ...`)

### Step 2: Update Environment Variables

Update your `.env` file:

```env
# Existing variables
DATABASE_URL="postgresql://postgres.ruputrvsjjdidhwjipzp:Hcode@ssh18@aws-1-ap-south-1.pooler.supabase.com:6543/postgres"
API="https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/refs/heads/main/products.json"
NEXT_PUBLIC_API="https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/refs/heads/main/products.json"

# Add these NEW variables (UPDATED for new Supabase)
NEXT_PUBLIC_SUPABASE_URL="https://ruputrvsjjdidhwjipzp.supabase.co"
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="YOUR_PUBLISHABLE_KEY_HERE"
SUPABASE_SERVICE_ROLE_KEY="YOUR_SERVICE_ROLE_KEY_HERE"
```

**⚠️ Important:** 
- Replace `YOUR_PUBLISHABLE_KEY_HERE` with your Publishable Key (formerly anon key)
- Replace `YOUR_SERVICE_ROLE_KEY_HERE` with your Service Role Key
- The Service Role Key should NEVER be exposed in client-side code!

### Step 3: Configure Supabase

1. **Enable Email Authentication**
   - Go to: Authentication → Providers
   - Enable "Email" provider
   - Save changes

2. **Set Redirect URLs**
   - Go to: Authentication → URL Configuration
   - Add these URLs:
     - Site URL: `http://localhost:3000`
     - Redirect URLs: `http://localhost:3000/auth/callback`

3. **Optional: Configure Email Templates**
   - Go to: Authentication → Email Templates
   - Customize confirmation and reset emails

### Step 4: Restart Development Server

```bash
# Stop the current server (Ctrl+C)
# Then restart
npm run dev
```

---

## 🎯 Test Your Setup

### 1. Test Signup
```
1. Visit: http://localhost:3000/signup
2. Fill in the form
3. Click "Create Account"
4. Check your email for verification
```

### 2. Test Login
```
1. Visit: http://localhost:3000/login
2. Enter your credentials
3. Click "Sign In"
4. You should be redirected to home
```

### 3. Test Password Reset
```
1. Visit: http://localhost:3000/forgot-password
2. Enter your email
3. Check email for reset link
4. Click link and set new password
```

---

## 🎨 Available Routes

| Route | Description |
|-------|-------------|
| `/login` | User login page |
| `/signup` | User registration page |
| `/forgot-password` | Request password reset |
| `/reset-password` | Reset password with token |
| `/auth/callback` | OAuth callback handler |

---

## 💻 Usage in Your Components

### Check if User is Logged In
```tsx
'use client';
import { useAuth } from '@/app/hooks/useAuth';

export default function MyComponent() {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <div>Loading...</div>;
  
  if (!isAuthenticated) {
    return <div>Please login</div>;
  }

  return <div>Welcome, {user?.name}!</div>;
}
```

### Login Form
```tsx
'use client';
import { useAuthStore } from '@/app/store/useAuthStore';
import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const router = useRouter();
  const { login, isLoading, error } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login({ email, password });
      router.push('/');
    } catch (err) {
      console.error('Login failed');
    }
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```

### Logout Button
```tsx
'use client';
import { useAuthStore } from '@/app/store/useAuthStore';

export default function LogoutButton() {
  const { logout } = useAuthStore();

  return (
    <button onClick={logout}>
      Logout
    </button>
  );
}
```

### Protected Route
```tsx
import ProtectedRoute from '@/app/components/ProtectedRoute';

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <div>This content is protected</div>
    </ProtectedRoute>
  );
}
```

---

## 🔐 Security Features

✅ **Automatic Token Management**
- Tokens automatically added to API requests
- Auto-refresh on expiry
- Secure storage

✅ **Route Protection**
- Middleware-level protection
- Client-side guards
- Automatic redirects

✅ **Password Security**
- Minimum 8 characters required
- Password confirmation
- Secure hashing by Supabase

✅ **Session Management**
- Persistent sessions
- Automatic logout on token expiry
- Cross-tab synchronization

---

## 🎨 Design System Integration

All auth pages follow Roshni Creations design:
- ✅ Primary maroon colors
- ✅ Rose gold accents
- ✅ Serif typography for headings
- ✅ Smooth animations
- ✅ Responsive design
- ✅ Elegant forms

---

## 🐛 Troubleshooting

### Error: "Missing Supabase environment variables"
**Solution:** 
1. Check `.env` file exists
2. Verify variable names are correct
3. Restart dev server: `npm run dev`

### Error: "Invalid login credentials"
**Solution:**
1. Verify email is confirmed (check inbox)
2. Check password is correct
3. Try password reset

### OAuth not working
**Solution:**
1. Check redirect URLs in Supabase
2. Verify provider is enabled
3. Check provider credentials

---

## 📚 Next Steps

1. **Add User Profile Page**
   - Create `/profile` route
   - Display user information
   - Allow profile updates

2. **Add User Dashboard**
   - Create `/dashboard` route
   - Show user orders
   - Display favorites

3. **Integrate with Products**
   - Add "Add to Cart" (requires login)
   - Save favorites
   - Order history

4. **Add Social Login**
   - Configure Google OAuth
   - Configure GitHub OAuth
   - Test social login flow

---

## ✨ Features Included

✅ Email/Password Authentication  
✅ User Registration  
✅ Email Verification  
✅ Password Reset Flow  
✅ OAuth Ready (Google, GitHub)  
✅ Protected Routes  
✅ Automatic Token Refresh  
✅ Persistent Sessions  
✅ Error Handling  
✅ Loading States  
✅ Responsive Design  
✅ TypeScript Support  
✅ State Management (Zustand)  
✅ API Client (Axios)  
✅ Middleware Protection  

---

## 🎉 You're All Set!

Your authentication system is complete and ready to use!

**Test it now:**
1. Visit http://localhost:3000/signup
2. Create an account
3. Login and explore

For detailed documentation, see `AUTH_DOCUMENTATION.md`
