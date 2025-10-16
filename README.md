# Frontend - Retail Relay

A modern React-based e-commerce frontend built with Vite, TypeScript, and Tailwind CSS.

## 🎨 Features

✅ **Authentication System**
- Login page with beautiful UI
- Registration page with validation
- JWT token management
- Automatic token refresh
- Protected routes

✅ **User Experience**
- Responsive design (mobile-first)
- Shopping cart management
- Product browsing and filtering
- User profile management
- Logout functionality

✅ **UI Components**
- shadcn/ui component library
- Custom theme with gradients
- Toast notifications (Sonner)
- Loading states
- Form validation

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Configure Environment
The `.env` file is already configured with:
```env
VITE_API_URL=http://localhost:5000/api/v1
```

### 3. Start Development Server
```bash
npm run dev
```

The app will run at `http://localhost:5173`

## 📁 Project Structure

```
frontend/src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── Header.tsx       # Navigation with auth
│   ├── Hero.tsx         # Landing section
│   ├── ProductCard.tsx  # Product display
│   ├── ProductGrid.tsx  # Product listing
│   └── CartDrawer.tsx   # Shopping cart
├── contexts/
│   ├── AuthContext.tsx  # Authentication state
│   └── CartContext.tsx  # Shopping cart state
├── pages/
│   ├── Index.tsx        # Home page
│   ├── Login.tsx        # Login page ✨ NEW
│   ├── Register.tsx     # Registration page ✨ NEW
│   └── NotFound.tsx     # 404 page
├── lib/
│   ├── api.ts          # Backend API service ✨ NEW
│   └── utils.ts        # Utilities
├── App.tsx             # Main app with routes
└── main.tsx           # Entry point
```

## 🔐 Authentication Flow

### Login
1. Navigate to `/login`
2. Enter credentials
3. On success, JWT token stored in localStorage
4. Redirect to home page
5. Header shows user menu with logout option

### Register
1. Navigate to `/register`
2. Fill registration form
3. Password validation (min 6 chars)
4. Confirm password match
5. On success, auto-login and redirect

### Logout
1. Click user icon in header
2. Select "Logout" from dropdown
3. Token removed from localStorage
4. Redirect to login page

## 🔑 Demo Accounts

**Customer Account:**
```
Email: john.doe@example.com
Password: customer123
```

**Admin Account:**
```
Email: admin@shophub.com
Password: admin123
```

## 📡 API Integration

The app communicates with the backend via the API service (`lib/api.ts`):

### Available Methods

```typescript
// Authentication
api.login({ email, password })
api.register({ email, password, firstName, lastName })
api.getProfile()

// Products
api.getProducts({ page, limit, category, search })
```

### Example Usage

```typescript
import { api } from '@/lib/api';

// Login
const response = await api.login({
  email: 'user@example.com',
  password: 'password123'
});
```

## 🎨 UI Components Used

- **Card** - Login/Register forms
- **Button** - Actions and CTAs
- **Input** - Form fields
- **Label** - Form labels
- **Badge** - Cart item count
- **DropdownMenu** - User menu
- **Sheet** - Mobile navigation
- **Toast/Sonner** - Notifications

## 🔒 Protected Routes

Currently, the app shows login/logout based on authentication state. To add protected routes:

```typescript
// In App.tsx
import { ProtectedRoute } from './components/ProtectedRoute';

<Route 
  path="/profile" 
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  } 
/>
```

## 🎯 What's New

### ✨ Authentication Pages
- **Login Page** (`/login`) - Beautiful gradient design
- **Register Page** (`/register`) - Multi-step form with validation
- Demo credentials displayed for easy testing

### 🔧 New Features
- **AuthContext** - Global authentication state management
- **API Service** - Centralized backend communication
- **User Menu** - Dropdown with profile and logout options
- **Mobile Auth Menu** - Responsive authentication UI

### 🗑️ Cleaned Up
- ❌ Removed unused `App.css`
- ✅ All assets kept for product images

## 📱 Responsive Design

The authentication pages are fully responsive:
- **Mobile**: Full-screen cards, optimized touch targets
- **Tablet**: Centered cards with padding
- **Desktop**: Elegant centered layout with gradients

## 🌈 Design System

### Colors
- **Primary Gradient**: Purple (#9333EA) to Pink (#EC4899)
- **Background**: White with subtle gradients
- **Text**: Gray scale with proper contrast

### Typography
- **Headings**: Bold, center-aligned
- **Body**: Medium weight, readable sizes
- **Labels**: Proper spacing and sizing

## 🛠️ Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🔗 Backend Connection

Ensure the backend is running:

```bash
cd backend
npm run dev
```

Backend should be at: `http://localhost:5000/api/v1`

## 📝 Next Steps

1. ✅ Test login with demo credentials
2. ✅ Test registration with new user
3. ✅ Verify authentication state persists on refresh
4. ⏭️ Add profile page
5. ⏭️ Add orders page
6. ⏭️ Connect products to backend API
7. ⏭️ Add cart backend integration

## 🎊 Ready to Use!

Your frontend now has a complete authentication system integrated with the backend!

**Access the app:**
- Frontend: http://localhost:5173
- Login: http://localhost:5173/login
- Register: http://localhost:5173/register

Happy coding! 🚀
