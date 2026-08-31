# VanrajPassStore - React Native Password Manager

A professional React Native Expo application with TypeScript, featuring a complete authentication flow with API integration.

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Input.tsx        # Form input with label, icon, error states
│   ├── Button.tsx       # Multi-variant button component
│   ├── Card.tsx         # Container component
│   └── index.ts         # Barrel exports
├── constants/           # Application constants
│   └── api.ts           # API endpoints, storage keys, config
├── hooks/               # Custom React hooks
│   ├── useApi.ts        # API call hooks with error handling
│   └── index.ts         # Barrel exports
├── navigation/          # Navigation configuration
│   ├── types.ts         # Navigation type definitions
│   ├── RootNavigator.tsx # Root navigator with auth state
│   ├── AuthNavigator.tsx # Auth stack (login, register, forgot password)
│   └── AppNavigator.tsx  # Main app tabs (home, profile, settings)
├── screens/             # Screen components
│   ├── LoginScreen.tsx      # Login with email/password
│   ├── RegisterScreen.tsx   # User registration
│   ├── ForgotPasswordScreen.tsx # Password reset flow
│   └── index.ts             # Barrel exports
├── services/            # API services
│   └── api.ts           # Axios instance with interceptors
├── store/               # State management (Zustand)
│   └── authStore.ts     # Authentication state & actions
├── types/               # TypeScript type definitions
│   └── auth.ts          # Auth-related types
├── utils/               # Utility functions
│   ├── helpers.ts       # Validation, formatting, helpers
│   ├── storage.ts       # Secure storage wrappers
│   └── index.ts         # Barrel exports
└── assets/              # Static assets (images, fonts)
```

## 🚀 Features

- **Authentication Flow**: Login, Register, Forgot Password screens
- **API Integration**: Axios with automatic token refresh
- **Secure Storage**: Expo SecureStore for tokens
- **State Management**: Zustand with persistence
- **Navigation**: React Navigation v6 (Stack + Tabs)
- **TypeScript**: Full type safety
- **Reusable Components**: Input, Button, Card components
- **Form Validation**: Email, password validation
- **Error Handling**: Global error handling with alerts

## 📦 Dependencies

### Core
- `expo` - Expo SDK
- `react-native` - React Native
- `typescript` - TypeScript

### Navigation
- `@react-navigation/native`
- `@react-navigation/native-stack`
- `@react-navigation/bottom-tabs`
- `react-native-screens`
- `react-native-safe-area-context`
- `react-native-gesture-handler`
- `react-native-reanimated`

### State & API
- `zustand` - State management
- `axios` - HTTP client
- `expo-secure-store` - Secure storage

### UI
- `@expo/vector-icons` - Ionicons

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on specific platforms
npm run android
npm run ios
npm run web
```

## 🔐 Authentication Flow

1. **App Launch** → `RootNavigator` checks auth state
2. **Unauthenticated** → Shows `AuthNavigator` (Login/Register/Forgot Password)
3. **Authenticated** → Shows `AppNavigator` (Home/Profile/Settings tabs)
4. **Login/Register** → Calls API, stores tokens securely, updates state
5. **Token Refresh** → Automatic via Axios interceptor on 401 responses
6. **Logout** → Clears storage, resets state, returns to auth flow

## 🔧 Configuration

### API Endpoints
Edit `src/constants/api.ts`:
```typescript
export const API_BASE_URL = __DEV__ 
  ? 'http://localhost:3000/api' 
  : 'https://api.yourdomain.com/api';
```

### Storage Keys
```typescript
export const STORAGE_KEYS = {
  AUTH_TOKEN: '@auth_token',
  REFRESH_TOKEN: '@refresh_token',
  USER_DATA: '@user_data',
};
```

## 📱 Screens

### LoginScreen
- Email/password fields with validation
- Show/hide password toggle
- Forgot password navigation
- Register navigation
- Loading states & error handling

### RegisterScreen
- Name, email, password, confirm password
- Password strength validation
- Match confirmation
- Login navigation

### ForgotPasswordScreen
- Email input for reset link
- Success state with email display
- Back to login navigation

## 🎨 Components

### Input
```tsx
<Input
  label="Email"
  icon="mail"
  placeholder="Enter email"
  keyboardType="email-address"
  error={errorMessage}
  value={email}
  onChangeText={setEmail}
/>
```

### Button
```tsx
<Button
  title="Sign In"
  onPress={handleLogin}
  variant="primary" // primary | secondary | outline | ghost | danger
  size="large"      // small | medium | large
  loading={isLoading}
  disabled={isLoading}
  fullWidth
/>
```

### Card
```tsx
<Card padding="medium" elevation={2} bordered>
  <Text>Content</Text>
</Card>
```

## 🔑 API Service

The API service (`src/services/api.ts`) includes:
- Automatic auth token attachment
- Token refresh on 401 responses
- Request/response interceptors
- Generic HTTP methods (get, post, put, patch, delete)
- Secure token storage

## 🗄️ State Management

Auth store (`src/store/authStore.ts`) provides:
- `user` - Current user object
- `token` - Access token
- `refreshToken` - Refresh token
- `isAuthenticated` - Auth status
- `isLoading` - Loading state
- `error` - Error messages
- Actions: `login`, `register`, `logout`, `initializeAuth`, `updateProfile`

## 📝 TypeScript

Strict mode enabled with path aliases:
```json
{
  "compilerOptions": {
    "strict": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

## 🧪 Testing

```bash
# Type checking
npx tsc --noEmit

# Linting (if configured)
npm run lint
```

## 📄 License

MIT License - feel free to use for your projects!

---

Built with ❤️ using React Native, Expo, and TypeScript.