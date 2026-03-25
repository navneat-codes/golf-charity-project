import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './index.css'

// Intro (optional, kept at /intro)
import IntroScreen from './pages/IntroScreen'

// Public Pages
import HomePage from './pages/public/HomePage'
import HowItWorksPage from './pages/public/HowItWorksPage'
import CharitiesPage from './pages/public/CharitiesPage'
import PricingPage from './pages/public/PricingPage'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'

// Dashboard Pages
import DashboardOverview from './pages/dashboard/DashboardOverview'
import ScoresPage from './pages/dashboard/ScoresPage'
import CharityPage from './pages/dashboard/CharityPage'
import WinningsPage from './pages/dashboard/WinningsPage'
import ProfilePage from './pages/dashboard/ProfilePage'

// Admin Pages
import AdminOverview from './pages/admin/AdminOverview'
import AdminUsers from './pages/admin/AdminUsers'
import AdminDraws from './pages/admin/AdminDraws'
import AdminCharities from './pages/admin/AdminCharities'
import AdminPayouts from './pages/admin/AdminPayouts'

// Layouts
import PublicLayout from './layouts/PublicLayout'
import DashboardLayout from './layouts/DashboardLayout'
import AdminLayout from './layouts/AdminLayout'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Root → homepage */}
        <Route path="/" element={<Navigate to="/home" replace />} />

        {/* Optional cinematic intro (easter egg) */}
        <Route path="/intro" element={<IntroScreen />} />

        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/charities" element={<CharitiesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
        </Route>

        {/* Auth Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Subscriber Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardOverview />} />
          <Route path="scores" element={<ScoresPage />} />
          <Route path="charity" element={<CharityPage />} />
          <Route path="winnings" element={<WinningsPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminOverview />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="draws" element={<AdminDraws />} />
          <Route path="charities" element={<AdminCharities />} />
          <Route path="payouts" element={<AdminPayouts />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

