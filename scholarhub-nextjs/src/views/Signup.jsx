'use client'
/* eslint-disable no-unused-vars */
import { useEffect, useState, useRef } from "react"
import {
  FiArrowLeft,
  FiCheck,
  FiPlus,
  FiBookOpen,
  FiBriefcase,
  FiLayers,
  FiEye,
  FiEyeOff,
  FiMail,
  FiLogOut,
  FiShield,
  FiRefreshCw,
  FiHome
} from "react-icons/fi"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { GoogleLogin } from "@react-oauth/google"
import {
  checkUsername,
  checkAvailability,
  sendOTP,
  verifyOTPAndSignup,
  loginUser,
  googleAuth,
  getMe,
  updateProfile
} from "../api/auth"
import { ScholarCrest } from "../components/ScholarCrest"

export const INTEREST_TOPICS = [
  'Education & Mentorship',
  'Career & Business',
  'Startup',
  'Politics & Public Policy',
  'Health & Fitness',
  'Mathematics & Data',
  'Technology',
  'Scholarship',
  'Entrepreneurship',
  'Artificial Intelligence',
  'Science & Engineering',
  'GIS & Geospatial Tech',
  'Research & Innovation',
  'Arts & Humanities',
  'Climate & Sustainability',
  'Medicine & Health',
  'Law & Governance',
  'Economics & Finance'
]

export const skillCategories = [
  'Full-Stack Web Engineering',
  'Mobile App Development',
  'UI/UX & Digital Product Design',
  'Artificial Intelligence & Machine Learning',
  'Data Science & Analytics',
  'Cybersecurity & Systems Security',
  'Cloud Computing & DevOps',
  'Product Management & Strategy',
  'Digital Marketing & Brand Growth',
  'Content Creation & Technical Writing',
  'Corporate Finance & FinTech',
  'Higher Education & Academic Research'
]

export const skillLevels = ['Foundation / Beginner', 'Builder / Intermediate', 'Advanced / Pro']

export const scholarTrackOptions = [
  { id: 'academic', title: 'Academic Scholar', icon: FiBookOpen, badge: 'High School / University', desc: 'Course notes, research citations & exam preparation' },
  { id: 'dual', title: 'Dual-Track Scholar', icon: FiLayers, badge: 'University ONLY', desc: 'University degree + Skill Guild project reviews' },
  { id: 'pro_skill', title: 'Pro Skill Scholar', icon: FiBriefcase, badge: 'Skill Guilds', desc: 'Practical projects, peer feedback & portfolio building (No School Required)' },
]

export const countryList = [
  { name: 'Nigeria', shortName: 'Nigeria', code: '+234', flag: 'ðŸ‡³ðŸ‡¬' },
  { name: 'Ghana', shortName: 'Ghana', code: '+233', flag: 'ðŸ‡¬ðŸ‡­' },
  { name: 'Kenya', shortName: 'Kenya', code: '+254', flag: 'ðŸ‡°ðŸ‡ª' },
  { name: 'South Africa', shortName: 'South Africa', code: '+27', flag: 'ðŸ‡¿ðŸ‡¦' },
  { name: 'Egypt', shortName: 'Egypt', code: '+20', flag: 'ðŸ‡ªðŸ‡¬' },
  { name: 'United Kingdom', shortName: 'United Kingdom', code: '+44', flag: 'ðŸ‡¬ðŸ‡§' },
  { name: 'United States', shortName: 'United States', code: '+1', flag: 'ðŸ‡ºðŸ‡¸' },
  { name: 'Canada', shortName: 'Canada', code: '+1', flag: 'ðŸ‡¨ðŸ‡¦' },
  { name: 'Germany', shortName: 'Germany', code: '+49', flag: 'ðŸ‡©ðŸ‡ª' },
  { name: 'India', shortName: 'India', code: '+91', flag: 'ðŸ‡®ðŸ‡³' },
]

export function Signup({ initialMode = 'signup' }) {
  const router = useRouter()
  const [authMode, setAuthMode] = useState(initialMode) // 'signup' | 'login'
  const [step, setStep] = useState(1) // 1: form, 2: topics, 3: OTP verification, 4: verified session
  const [selectedRole, setSelectedRole] = useState('Student')
  const [showPassword, setShowPassword] = useState(false)
  const [showLoginPassword, setShowLoginPassword] = useState(false)

  const [form, setForm] = useState({
    name: '',
    username: '',
    dob: '2002-05-14',
    email: '',
    password: '',
    institution: '',
    course: '',
    level: '',
    proTitle: '',
    proOrg: '',
    orgSector: '',
    orgRep: '',
    interests: [],
  })

  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  })

  const [otpCode, setOtpCode] = useState('')
  const [otpTimer, setOtpTimer] = useState(60)
  const [isGoogleNewUser, setIsGoogleNewUser] = useState(false)
  const [authenticatedUser, setAuthenticatedUser] = useState(null)

  const [usernameStatus, setUsernameStatus] = useState({ state: '', msg: '' })
  const [emailStatus, setEmailStatus] = useState({ state: '', msg: '' })
  const [loading, setLoading] = useState(false)
  const [checkingSession, setCheckingSession] = useState(typeof window !== 'undefined' && !!localStorage.getItem('token'))
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [googleBtnWidth, setGoogleBtnWidth] = useState(400)

  const usernameTimerRef = useRef(null)

  useEffect(() => {
    const updateGoogleWidth = () => {
      const avail = Math.min(400, Math.max(260, window.innerWidth - 64))
      setGoogleBtnWidth(avail)
    }
    updateGoogleWidth()
    window.addEventListener('resize', updateGoogleWidth)
    return () => window.removeEventListener('resize', updateGoogleWidth)
  }, [])

  // Check if user already has a valid verified token with backend
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const roleParam = params.get('role')
    if (roleParam && ['Student', 'Non-Student / Pro', 'Organisation'].includes(roleParam)) {
      setSelectedRole(roleParam)
    }

    const token = localStorage.getItem('token')
    if (!token) {
      setCheckingSession(false)
      return
    }
    getMe()
      .then(res => {
        if (res.data?.user) {
          setAuthenticatedUser(res.data.user)
          localStorage.setItem('user', JSON.stringify(res.data.user))
          setStep(4)
          router.push('/feed')
        }
      })
      .catch(() => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      })
      .finally(() => setCheckingSession(false))
  }, [])

  // OTP countdown timer
  useEffect(() => {
    if (step !== 3 || otpTimer <= 0) return
    const timer = setInterval(() => {
      setOtpTimer(prev => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [step, otpTimer])

  // Live username availability check against PostgreSQL
  useEffect(() => {
    if (usernameTimerRef.current) clearTimeout(usernameTimerRef.current)
    const clean = form.username.replace('@', '').trim()
    if (!clean) {
      setUsernameStatus({ state: '', msg: '' })
      return
    }
    if (clean.length < 3) {
      setUsernameStatus({ state: 'error', msg: 'Username must be at least 3 characters.' })
      return
    }
    if (!/^[a-zA-Z0-9_]+$/.test(clean)) {
      setUsernameStatus({ state: 'error', msg: 'Use only letters, numbers, and underscores.' })
      return
    }

    setUsernameStatus({ state: 'checking', msg: 'Checking availability...' })
    usernameTimerRef.current = setTimeout(async () => {
      try {
        const { data } = await checkUsername(clean)
        if (data && data.available !== false) {
          setUsernameStatus({ state: 'available', msg: 'Username available' })
        } else {
          setUsernameStatus({ state: 'taken', msg: data?.message || 'Username is already taken.' })
        }
      } catch {
        setUsernameStatus({ state: '', msg: '' })
      }
    }, 350)

    return () => {
      if (usernameTimerRef.current) clearTimeout(usernameTimerRef.current)
    }
  }, [form.username])

  const handleEmailBlur = async () => {
    const email = form.email.trim().toLowerCase()
    if (!email) {
      setEmailStatus({ state: '', msg: '' })
      return
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailStatus({ state: 'error', msg: 'Please enter a valid email address.' })
      return
    }
    try {
      const { data } = await checkAvailability({ email })
      if (data && data.available === false) {
        setEmailStatus({ state: 'taken', msg: data?.message || 'Email is already registered.' })
      } else {
        setEmailStatus({ state: 'available', msg: 'Email available' })
      }
    } catch {
      setEmailStatus({ state: '', msg: '' })
    }
  }

  const getPasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: '', color: '#E2DCD0' }
    let score = 0
    if (pass.length >= 8) score += 1
    if (/[A-Z]/.test(pass)) score += 1
    if (/[0-9]/.test(pass)) score += 1
    if (/[^A-Za-z0-9]/.test(pass)) score += 1
    if (score <= 1) return { score: 25, label: 'Weak', color: '#C25934' }
    if (score === 2) return { score: 50, label: 'Fair', color: '#D4A853' }
    if (score === 3) return { score: 75, label: 'Strong', color: '#0284C7' }
    return { score: 100, label: 'Strong', color: '#0E6B6B' }
  }

  const passStrength = getPasswordStrength(form.password)

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const toggleInterest = (topic) => {
    setForm(prev => {
      const exists = prev.interests.includes(topic)
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter(t => t !== topic)
          : [...prev.interests, topic]
      }
    })
  }

  const handleContinueStep1 = async (e) => {
    e.preventDefault()
    setError('')
    const cleanUsername = form.username.replace('@', '').trim()
    const cleanEmail = form.email.trim().toLowerCase()

    if (!form.name.trim() || form.name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).')
      return
    }
    if (!cleanUsername || cleanUsername.length < 3 || !/^[a-zA-Z0-9_]+$/.test(cleanUsername)) {
      setError('Username must be at least 3 characters (letters, numbers, underscores only).')
      return
    }
    if (!cleanEmail || !/\S+@\S+\.\S+/.test(cleanEmail)) {
      setError('Please enter a valid email address.')
      return
    }
    if (!form.password || form.password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (selectedRole === 'Student' && !form.institution.trim()) {
      setError('Please enter your university or school name.')
      return
    }
    if (selectedRole === 'Non-Student / Pro' && !form.proTitle.trim()) {
      setError('Please enter your role or area of expertise.')
      return
    }
    if (selectedRole === 'Organisation' && !form.orgSector.trim()) {
      setError('Please enter your organisation sector.')
      return
    }

    if (usernameStatus.state === 'taken') {
      setError(usernameStatus.msg || 'That username is already taken.')
      return
    }
    if (emailStatus.state === 'taken') {
      setError(emailStatus.msg || 'That email is already registered.')
      return
    }

    // Final synchronous check with backend before continuing
    setLoading(true)
    try {
      const [uRes, eRes] = await Promise.all([
        checkUsername(cleanUsername),
        checkAvailability({ email: cleanEmail })
      ])
      if (uRes.data?.available === false) {
        setUsernameStatus({ state: 'taken', msg: uRes.data?.message || 'Username is already taken.' })
        setError(uRes.data?.message || 'Username is already taken.')
        setLoading(false)
        return
      }
      if (eRes.data?.available === false) {
        setEmailStatus({ state: 'taken', msg: eRes.data?.message || 'This email is already registered. Please log in instead.' })
        setError(eRes.data?.message || 'This email is already registered. Please log in instead.')
        setLoading(false)
        return
      }
    } catch {
      // Allow proceeding if check endpoint temporarily errors; OTP endpoint re-verifies uniqueness
    } finally {
      setLoading(false)
    }

    setStep(2)
    router.push(" /feed\)
  }

  const handleSendOTPAndContinue = async () => {
    if (form.interests.length < 3) {
      setError('Please select at least 3 interest topics.')
      return
    }

    setError('')
    setSuccessMsg('')
    setLoading(true)

    // If user authenticated via Google first and is picking topics:
    if (isGoogleNewUser) {
      try {
        const res = await updateProfile({ interests: form.interests })
        const updated = res.data?.user || authenticatedUser
        setAuthenticatedUser(updated)
        localStorage.setItem('user', JSON.stringify(updated))
        window.dispatchEvent(new Event('userStateChange'))
        setStep(4)
      router.push('/feed')
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save your topics. Please try again.')
      } finally {
        setLoading(false)
      }
      return
    }

    try {
      await sendOTP({ email: form.email.trim().toLowerCase() })
      setOtpCode('')
      setOtpTimer(60)
      setSuccessMsg(`A 6-digit verification code was sent to ${form.email.trim()}.`)
      setStep(3)
      router.push(" /feed\)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not send verification email. Please check your email address.')
    } finally {
      setLoading(false)
    }
  }

  const handleResendOTP = async () => {
    if (otpTimer > 0) return
    setError('')
    setSuccessMsg('')
    setLoading(true)
    try {
      await sendOTP({ email: form.email.trim().toLowerCase() })
      setOtpTimer(60)
      setSuccessMsg('A new 6-digit verification code has been sent.')
    } catch (err) {
      setError(err.response?.data?.message || 'Could not resend code. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyAndSignup = async (e) => {
    e.preventDefault()
    setError('')
    const cleanOtp = otpCode.replace(/\D/g, '').trim()
    if (cleanOtp.length !== 6) {
      setError('Please enter the 6-digit verification code sent to your email.')
      return
    }

    setLoading(true)
    try {
      const finalSchool = selectedRole === 'Student'
        ? form.institution.trim()
        : selectedRole === 'Organisation'
          ? form.name.trim()
          : form.proOrg.trim()

      const finalCourse = selectedRole === 'Student'
        ? form.course.trim()
        : selectedRole === 'Organisation'
          ? form.orgSector.trim()
          : form.proTitle.trim()

      const res = await verifyOTPAndSignup({
        name: form.name.trim(),
        username: form.username.replace('@', '').trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
        otp: cleanOtp,
        status: selectedRole,
        school: finalSchool,
        course: finalCourse,
        level: selectedRole === 'Student'
          ? (form.level.trim() || 'University')
          : selectedRole === 'Organisation'
            ? 'Verified Org'
            : 'Professional',
        interests: form.interests,
      })

      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      window.dispatchEvent(new Event('userStateChange'))
      setAuthenticatedUser(res.data.user)
      setStep(4)
      router.push(" /feed\)
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed. Check the 6-digit code and try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleRealLogin = async (e) => {
    e.preventDefault()
    setError('')
    if (!loginData.email.trim() || !loginData.password) {
      setError('Please enter both your email or username and your password.')
      return
    }
    setLoading(true)
    try {
      const res = await loginUser({
        email: loginData.email.trim(),
        password: loginData.password,
      })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      window.dispatchEvent(new Event('userStateChange'))
      setAuthenticatedUser(res.data.user)
      setStep(4)
      router.push(" /feed\)
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials. You must sign up before logging in.')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.dispatchEvent(new Event('userStateChange'))
    setAuthenticatedUser(null)
    setIsGoogleNewUser(false)
    setLoginData({ email: '', password: '' })
    setError('')
    setSuccessMsg('')
    setStep(1)
  }

  const roleNameLabel = selectedRole === 'Organisation' ? 'Organisation Name' : 'Full Legal Name'
  const roleDateLabel = selectedRole === 'Organisation' ? 'Founded Date' : 'Date of Birth'

  const inputStyle = {
    backgroundColor: '#FAF8F5',
    border: '1px solid #E2DCD0',
    color: '#0F1E36',
  }

  if (checkingSession) {
    return (
      <div className="auth-page min-h-screen flex items-center justify-center" style={{ backgroundColor: '#F2EFE9' }}>
        <div className="flex flex-col items-center gap-3">
          <ScholarCrest size={56} />
          <p className="text-sm font-semibold" style={{ color: '#0F1E36' }}>Checking session...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="auth-page min-h-screen" style={{ backgroundColor: '#F2EFE9', color: '#0F1E36' }}>
      <div
        className="app-shell flex flex-col justify-between overflow-x-hidden"
        style={{
          maxWidth: '500px',
          margin: '0 auto',
          minHeight: '100vh',
          backgroundColor: '#FAF8F5',
          position: 'relative',
          boxShadow: '0 8px 44px rgba(15, 30, 54, 0.09)',
          borderLeft: '1px solid #E2DCD0',
          borderRight: '1px solid #E2DCD0',
        }}
      >

        {/* STEP 1: AUTHENTICATION SCREEN */}
        {step === 1 && (
          <section
            id="authScreen"
            className="min-h-screen flex flex-col justify-between px-6 sm:px-8 py-8"
            style={{ backgroundColor: '#FAF8F5' }}
          >
            <div>
              {/* Back to Landing Link */}
              <div className="flex items-center justify-between mb-2">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-sm font-bold hover:opacity-80 transition"
                  style={{ color: '#64748B' }}
                >
                  <FiArrowLeft size={15} />
                  <span>Home</span>
                </Link>
              </div>

              {/* Bespoke Scholarly Crest Brand Header */}
              <div className="flex flex-col items-center text-center pt-1 pb-6">
                <div className="mb-3.5">
                  <ScholarCrest size={64} />
                </div>
                <h1 className="text-2xl font-extrabold tracking-tight brand-font" style={{ color: '#0F1E36' }}>
                  ScholarHub
                </h1>
                <p className="text-sm mt-1" style={{ color: '#64748B' }}>
                  Academic Discovery, Research &amp; Peer Mentorship
                </p>
              </div>

              {/* Mode Switcher */}
              <div
                className="grid grid-cols-2 p-1 rounded-xl mb-6 switcher-bg"
                style={{ backgroundColor: '#F1EDE4', border: '1px solid #E2DCD0' }}
              >
                <button
                  type="button"
                  onClick={() => { setAuthMode('signup'); setError(''); setSuccessMsg('') }}
                  className={`py-2.5 rounded-lg text-sm transition ${authMode === 'signup' ? 'switcher-tab-active' : 'switcher-tab-inactive'}`}
                  style={
                    authMode === 'signup'
                      ? { backgroundColor: '#FAF8F5', color: '#0F1E36', fontWeight: 800, boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }
                      : { color: '#64748B', fontWeight: 700, backgroundColor: 'transparent' }
                  }
                >
                  Create Account
                </button>
                <button
                  type="button"
                  onClick={() => { setAuthMode('login'); setError(''); setSuccessMsg('') }}
                  className={`py-2.5 rounded-lg text-sm transition ${authMode === 'login' ? 'switcher-tab-active' : 'switcher-tab-inactive'}`}
                  style={
                    authMode === 'login'
                      ? { backgroundColor: '#FAF8F5', color: '#0F1E36', fontWeight: 800, boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }
                      : { color: '#64748B', fontWeight: 700, backgroundColor: 'transparent' }
                  }
                >
                  Log In
                </button>
              </div>

              {/* SIGN UP FORM */}
              {authMode === 'signup' && (
                <form id="signupForm" onSubmit={handleContinueStep1} className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold mb-1.5" style={{ color: '#334155' }}>
                      Account Type
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'Student', label: 'Student' },
                        { id: 'Non-Student / Pro', label: 'Pro / Mentor' },
                        { id: 'Organisation', label: 'Organisation' },
                      ].map(r => {
                        const active = selectedRole === r.id
                        return (
                          <button
                            key={r.id}
                            type="button"
                            onClick={() => setSelectedRole(r.id)}
                            className={`role-btn py-2.5 px-2 rounded-xl text-sm transition text-center ${
                              active ? 'role-btn-active' : 'role-btn-inactive'
                            }`}
                            style={
                              active
                                ? { backgroundColor: '#0F1E36', color: '#FFFFFF', border: '1px solid #0F1E36', fontWeight: 700 }
                                : { backgroundColor: '#FAF8F5', color: '#334155', border: '1px solid #E2DCD0', fontWeight: 600 }
                            }
                          >
                            {r.label}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-1.5" style={{ color: '#334155' }}>
                      {roleNameLabel}
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder={selectedRole === 'Organisation' ? 'e.g. Lagos Research Institute' : 'e.g. Chinedu Okafor'}
                      className="auth-input w-full px-4 py-3 rounded-xl text-[15px] font-medium transition"
                      style={inputStyle}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-bold mb-1.5" style={{ color: '#334155' }}>
                        Username
                      </label>
                      <input
                        type="text"
                        name="username"
                        required
                        value={form.username}
                        onChange={handleChange}
                        placeholder="@chinedu_dev"
                        className="auth-input w-full px-4 py-3 rounded-xl text-[15px] font-medium transition"
                        style={inputStyle}
                      />
                      {usernameStatus.state === 'available' && (
                        <p className="text-xs font-semibold mt-1" style={{ color: '#0E6B6B' }}>
                          {usernameStatus.msg}
                        </p>
                      )}
                      {(usernameStatus.state === 'taken' || usernameStatus.state === 'error') && (
                        <p className="text-xs font-semibold mt-1" style={{ color: '#C25934' }}>
                          {usernameStatus.msg}
                        </p>
                      )}
                      {usernameStatus.state === 'checking' && (
                        <p className="text-xs mt-1" style={{ color: '#64748B' }}>
                          {usernameStatus.msg}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-1.5" style={{ color: '#334155' }}>
                        {roleDateLabel}
                      </label>
                      <input
                        type="date"
                        name="dob"
                        required
                        value={form.dob}
                        onChange={handleChange}
                        className="auth-input w-full px-3.5 py-3 rounded-xl text-[15px] font-medium transition"
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-1.5" style={{ color: '#334155' }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleEmailBlur}
                      placeholder="you@example.com"
                      className="auth-input w-full px-4 py-3 rounded-xl text-[15px] font-medium transition"
                      style={inputStyle}
                    />
                    {emailStatus.state === 'available' && (
                      <p className="text-xs font-semibold mt-1" style={{ color: '#0E6B6B' }}>
                        {emailStatus.msg}
                      </p>
                    )}
                    {(emailStatus.state === 'taken' || emailStatus.state === 'error') && (
                      <p className="text-xs font-semibold mt-1" style={{ color: '#C25934' }}>
                        {emailStatus.msg}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-1.5" style={{ color: '#334155' }}>
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        required
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Minimum 8 characters"
                        className="auth-input w-full px-4 py-3 pr-11 rounded-xl text-[15px] font-medium transition"
                        style={inputStyle}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-3.5"
                        style={{ color: '#64748B' }}
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                      </button>
                    </div>
                    {form.password && (
                      <div className="mt-2">
                        <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ backgroundColor: '#E2DCD0' }}>
                          <div
                            className="h-full transition-all duration-300"
                            style={{ width: `${passStrength.score}%`, backgroundColor: passStrength.color }}
                          />
                        </div>
                        <p className="text-xs font-semibold mt-1 flex justify-between" style={{ color: '#64748B' }}>
                          <span>Password strength</span>
                          <span style={{ color: passStrength.color }}>{passStrength.label}</span>
                        </p>
                      </div>
                    )}
                  </div>

                  {selectedRole === 'Student' && (
                    <div id="roleFieldsStudent" className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold mb-1.5" style={{ color: '#334155' }}>
                          Institution
                        </label>
                        <input
                          type="text"
                          name="institution"
                          required
                          value={form.institution}
                          onChange={handleChange}
                          placeholder="e.g. University of Nigeria"
                          className="auth-input w-full px-4 py-3 rounded-xl text-[15px] font-medium transition"
                          style={inputStyle}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-bold mb-1.5" style={{ color: '#334155' }}>
                            Course
                          </label>
                          <input
                            type="text"
                            name="course"
                            value={form.course}
                            onChange={handleChange}
                            placeholder="e.g. Computer Science"
                            className="auth-input w-full px-4 py-3 rounded-xl text-[15px] font-medium transition"
                            style={inputStyle}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold mb-1.5" style={{ color: '#334155' }}>
                            Level
                          </label>
                          <input
                            type="text"
                            name="level"
                            value={form.level}
                            onChange={handleChange}
                            placeholder="e.g. 300 Level"
                            className="auth-input w-full px-4 py-3 rounded-xl text-[15px] font-medium transition"
                            style={inputStyle}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedRole === 'Non-Student / Pro' && (
                    <div id="roleFieldsPro" className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold mb-1.5" style={{ color: '#334155' }}>
                          Role / Expertise
                        </label>
                        <input
                          type="text"
                          name="proTitle"
                          required
                          value={form.proTitle}
                          onChange={handleChange}
                          placeholder="e.g. Data Scientist"
                          className="auth-input w-full px-4 py-3 rounded-xl text-[15px] font-medium transition"
                          style={inputStyle}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-1.5" style={{ color: '#334155' }}>
                          Company / Practice
                        </label>
                        <input
                          type="text"
                          name="proOrg"
                          value={form.proOrg}
                          onChange={handleChange}
                          placeholder="e.g. Spatial Labs"
                          className="auth-input w-full px-4 py-3 rounded-xl text-[15px] font-medium transition"
                          style={inputStyle}
                        />
                      </div>
                    </div>
                  )}

                  {selectedRole === 'Organisation' && (
                    <div id="roleFieldsOrg" className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold mb-1.5" style={{ color: '#334155' }}>
                          Sector
                        </label>
                        <input
                          type="text"
                          name="orgSector"
                          required
                          value={form.orgSector}
                          onChange={handleChange}
                          placeholder="e.g. Research Lab, Foundation"
                          className="auth-input w-full px-4 py-3 rounded-xl text-[15px] font-medium transition"
                          style={inputStyle}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-1.5" style={{ color: '#334155' }}>
                          Representative Name
                        </label>
                        <input
                          type="text"
                          name="orgRep"
                          value={form.orgRep}
                          onChange={handleChange}
                          placeholder="Authorised Administrator"
                          className="auth-input w-full px-4 py-3 rounded-xl text-[15px] font-medium transition"
                          style={inputStyle}
                        />
                      </div>
                    </div>
                  )}

                  {error && <p className="text-sm text-center font-semibold" style={{ color: '#C25934' }}>{error}</p>}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl font-bold text-base transition mt-2 shadow-xs cursor-pointer"
                    style={{ backgroundColor: '#0F1E36', color: '#FFFFFF' }}
                  >
                    {loading ? 'Checking details...' : 'Continue'}
                  </button>

                  {/* Google OAuth Option */}
                  <div className="flex items-center gap-3 my-3">
                    <div className="flex-1 h-px" style={{ backgroundColor: '#E2DCD0' }} />
                    <span className="text-xs font-semibold" style={{ color: '#64748B' }}>or</span>
                    <div className="flex-1 h-px" style={{ backgroundColor: '#E2DCD0' }} />
                  </div>
                  <div id="google-login-wrapper" className="w-full flex justify-center">
                    <GoogleLogin
                      onSuccess={async (credentialResponse) => {
                        try {
                          setError('')
                          setLoading(true)
                          const res = await googleAuth(credentialResponse.credential)
                          localStorage.setItem('token', res.data.token)
                          localStorage.setItem('user', JSON.stringify(res.data.user))
                          window.dispatchEvent(new Event('userStateChange'))
                          setAuthenticatedUser(res.data.user)
                          if (res.data.isNewUser) {
                            setIsGoogleNewUser(true)
                            setStep(2)
                          } else {
                            setStep(4)
                          }
                        } catch (err) {
                          setError(err.response?.data?.message || 'Google sign-in failed.')
                        } finally {
                          setLoading(false)
                        }
                      }}
                      onError={() => setError('Google sign-in failed. Please use email and password.')}
                      width={String(googleBtnWidth)}
                      size="large"
                      text="continue_with"
                      shape="rectangular"
                      theme="outline"
                    />
                  </div>
                </form>
              )}

              {/* LOGIN FORM */}
              {authMode === 'login' && (
                <form id="loginForm" onSubmit={handleRealLogin} className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold mb-1.5" style={{ color: '#334155' }}>
                      Email or Username
                    </label>
                    <input
                      type="text"
                      required
                      value={loginData.email}
                      onChange={e => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="you@example.com or @username"
                      className="auth-input w-full px-4 py-3 rounded-xl text-[15px] font-medium transition"
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1.5" style={{ color: '#334155' }}>
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showLoginPassword ? 'text' : 'password'}
                        required
                        value={loginData.password}
                        onChange={e => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                        placeholder="Enter your password"
                        className="auth-input w-full px-4 py-3 pr-11 rounded-xl text-[15px] font-medium transition"
                        style={inputStyle}
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword(!showLoginPassword)}
                        className="absolute right-3.5 top-3.5"
                        style={{ color: '#64748B' }}
                        aria-label="Toggle password visibility"
                      >
                        {showLoginPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                      </button>
                    </div>
                  </div>

                  {error && <p className="text-sm text-center font-semibold" style={{ color: '#C25934' }}>{error}</p>}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl font-bold text-base transition shadow-xs cursor-pointer"
                    style={{ backgroundColor: '#0F1E36', color: '#FFFFFF' }}
                  >
                    {loading ? 'Verifying...' : 'Log In'}
                  </button>

                  <div className="flex items-center justify-between pt-1">
                    <Link href="/forgot-password" className="text-sm font-semibold hover:underline" style={{ color: '#0E6B6B' }}>
                      Forgot password?
                    </Link>
                    <button
                      type="button"
                      onClick={() => { setAuthMode('signup'); setError('') }}
                      className="text-sm font-bold hover:underline"
                      style={{ color: '#0F1E36' }}
                    >
                      Need an account? Sign up
                    </button>
                  </div>

                  <div className="flex items-center gap-3 my-3">
                    <div className="flex-1 h-px" style={{ backgroundColor: '#E2DCD0' }} />
                    <span className="text-xs font-semibold" style={{ color: '#64748B' }}>or</span>
                    <div className="flex-1 h-px" style={{ backgroundColor: '#E2DCD0' }} />
                  </div>
                  <div id="google-login-wrapper" className="w-full flex justify-center">
                    <GoogleLogin
                      onSuccess={async (credentialResponse) => {
                        try {
                          setError('')
                          setLoading(true)
                          const res = await googleAuth(credentialResponse.credential)
                          localStorage.setItem('token', res.data.token)
                          localStorage.setItem('user', JSON.stringify(res.data.user))
                          window.dispatchEvent(new Event('userStateChange'))
                          setAuthenticatedUser(res.data.user)
                          if (res.data.isNewUser) {
                            setIsGoogleNewUser(true)
                            setStep(2)
                          } else {
                            setStep(4)
                          }
                        } catch (err) {
                          setError(err.response?.data?.message || 'Google login failed.')
                        } finally {
                          setLoading(false)
                        }
                      }}
                      onError={() => setError('Google sign-in failed.')}
                      width={String(googleBtnWidth)}
                      size="large"
                      text="continue_with"
                      shape="rectangular"
                      theme="outline"
                    />
                  </div>
                </form>
              )}
            </div>

            <div className="pt-6 text-center mt-6" style={{ borderTop: '1px solid #EAE4D8' }}>
              <p className="text-xs leading-relaxed" style={{ color: '#64748B' }}>
                Verified email authentication is required for all accounts.{' '}
                <Link href="/terms" className="underline font-semibold" style={{ color: '#0F1E36' }}>Terms</Link>
                {' '}and{' '}
                <Link href="/privacy" className="underline font-semibold" style={{ color: '#0F1E36' }}>Privacy</Link>.
              </p>
            </div>
          </section>
        )}

        {/* STEP 2: MINIMUM-3-TOPIC INTEREST ONBOARDING */}
        {step === 2 && (
          <section
            id="interestScreen"
            className="min-h-[100dvh] flex flex-col justify-between px-6 sm:px-8 py-8"
            style={{ backgroundColor: '#FAF8F5' }}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <button
                  type="button"
                  onClick={() => { setStep(1); setError('') }}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition cursor-pointer"
                  style={{
                    backgroundColor: '#FAF8F5',
                    border: '1px solid #E2DCD0',
                    color: '#0F1E36',
                  }}
                >
                  <FiArrowLeft size={16} />
                </button>
                <span
                  id="topicCounterPill"
                  className="px-4 py-1.5 rounded-full text-sm font-bold"
                  style={{
                    backgroundColor: '#0F1E36',
                    color: '#FFFFFF',
                    border: '1px solid rgba(212, 168, 83, 0.5)',
                  }}
                >
                  {form.interests.length} Selected (Min 3)
                </span>
              </div>

              <h2 className="text-2xl font-extrabold tracking-tight brand-font" style={{ color: '#0F1E36' }}>
                Choose Your Interest Topics
              </h2>
              <p className="text-sm mt-2 leading-relaxed" style={{ color: '#334155' }}>
                Select <strong>at least 3 academic disciplines</strong> (or as many as you like) to curate your research feed, projects, and study communities.
              </p>

              <div id="onboardingTopicGrid" className="flex flex-wrap gap-2.5 mt-6">
                {INTEREST_TOPICS.map(topic => {
                  const selected = form.interests.includes(topic)
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => toggleInterest(topic)}
                      className="px-4 py-2.5 rounded-full text-sm font-bold transition flex items-center gap-2 cursor-pointer"
                      style={
                        selected
                          ? { backgroundColor: '#0E6B6B', color: '#FFFFFF', border: '1px solid #0E6B6B', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }
                          : { backgroundColor: '#F1EDE4', color: '#0F1E36', border: '1px solid #E2DCD0' }
                      }
                    >
                      <span>{topic}</span>
                      {selected ? (
                        <FiCheck size={13} style={{ color: '#FFFFFF' }} />
                      ) : (
                        <FiPlus size={13} style={{ opacity: 0.55 }} />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="pt-8 space-y-3">
              {error && <p className="text-sm text-center font-semibold" style={{ color: '#C25934' }}>{error}</p>}
              <button
                id="finishOnboardingBtn"
                type="button"
                onClick={handleSendOTPAndContinue}
                disabled={form.interests.length < 3 || loading}
                className="w-full py-3.5 rounded-full font-bold text-base transition"
                style={
                  form.interests.length >= 3 && !loading
                    ? { backgroundColor: '#0F1E36', color: '#FFFFFF', border: '1px solid rgba(212, 168, 83, 0.4)', cursor: 'pointer', boxShadow: '0 4px 12px rgba(15, 30, 54, 0.15)' }
                    : { backgroundColor: '#E2E8F0', color: '#94A3B8', cursor: 'not-allowed' }
                }
              >
                {loading
                  ? 'Sending Verification Code...'
                  : form.interests.length >= 3
                    ? isGoogleNewUser
                      ? `Save Topics & Complete (${form.interests.length} Selected)`
                      : `Verify Email to Finish (${form.interests.length} Selected)`
                    : `Select ${3 - form.interests.length} More Topic${3 - form.interests.length === 1 ? '' : 's'} to Continue`}
              </button>
            </div>
          </section>
        )}

        {/* STEP 3: EMAIL OTP VERIFICATION */}
        {step === 3 && (
          <section
            id="otpScreen"
            className="min-h-screen flex flex-col justify-between px-6 sm:px-8 py-8"
            style={{ backgroundColor: '#FAF8F5' }}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <button
                  type="button"
                  onClick={() => { setStep(2); setError('') }}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition cursor-pointer"
                  style={{
                    backgroundColor: '#FAF8F5',
                    border: '1px solid #E2DCD0',
                    color: '#0F1E36',
                  }}
                >
                  <FiArrowLeft size={16} />
                </button>
                <span
                  className="px-4 py-1.5 rounded-full text-sm font-bold"
                  style={{
                    backgroundColor: '#E6F3F2',
                    color: '#0B5858',
                    border: '1px solid #B8DFDC',
                  }}
                >
                  Email Verification
                </span>
              </div>

              <div className="flex flex-col items-center text-center py-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: '#F1EDE4', border: '1px solid #E2DCD0', color: '#0F1E36' }}
                >
                  <FiMail size={26} />
                </div>
                <h2 className="text-2xl font-extrabold tracking-tight brand-font" style={{ color: '#0F1E36' }}>
                  Enter Verification Code
                </h2>
                <p className="text-sm mt-2 leading-relaxed" style={{ color: '#334155' }}>
                  We sent a 6-digit code to <strong style={{ color: '#0F1E36' }}>{form.email}</strong>. Check your inbox or spam folder.
                </p>
              </div>

              <form onSubmit={handleVerifyAndSignup} className="space-y-4 mt-4">
                <div>
                  <label className="block text-sm font-bold mb-2 text-center" style={{ color: '#334155' }}>
                    6-Digit Security Code
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={otpCode}
                    onChange={e => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="000000"
                    className="auth-input w-full px-4 py-4 rounded-xl text-2xl font-extrabold text-center tracking-[0.45em] transition"
                    style={inputStyle}
                  />
                </div>

                {successMsg && (
                  <p className="text-sm text-center font-semibold" style={{ color: '#0E6B6B' }}>
                    {successMsg}
                  </p>
                )}
                {error && (
                  <p className="text-sm text-center font-semibold" style={{ color: '#C25934' }}>
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading || otpCode.length !== 6}
                  className="w-full py-3.5 rounded-xl font-bold text-base transition cursor-pointer"
                  style={
                    otpCode.length === 6 && !loading
                      ? { backgroundColor: '#0F1E36', color: '#FFFFFF' }
                      : { backgroundColor: '#E2E8F0', color: '#94A3B8', cursor: 'not-allowed' }
                  }
                >
                  {loading ? 'Verifying & Creating Account...' : 'Verify & Activate Account'}
                </button>
              </form>

              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={otpTimer > 0 || loading}
                  className="inline-flex items-center gap-2 text-sm font-bold transition"
                  style={{ color: otpTimer > 0 ? '#64748B' : '#0E6B6B', cursor: otpTimer > 0 ? 'default' : 'pointer' }}
                >
                  <FiRefreshCw size={14} />
                  <span>{otpTimer > 0 ? `Resend code in ${otpTimer}s` : 'Resend verification code'}</span>
                </button>
              </div>
            </div>

            <div className="pt-6 text-center" style={{ borderTop: '1px solid #EAE4D8' }}>
              <p className="text-xs" style={{ color: '#64748B' }}>
                Codes expire after 10 minutes for account security.
              </p>
            </div>
          </section>
        )}

        {/* STEP 4: AUTHENTICATED SCHOLAR SESSION CONFIRMED */}
        {step === 4 && authenticatedUser && (
          <section
            id="authenticatedScreen"
            className="min-h-screen flex flex-col justify-between px-6 sm:px-8 py-8"
            style={{ backgroundColor: '#FAF8F5' }}
          >
            <div>
              <div className="flex flex-col items-center text-center pt-2 pb-6">
                <div className="mb-3.5">
                  <ScholarCrest size={64} />
                </div>
                <span
                  className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold mb-3"
                  style={{
                    backgroundColor: '#E6F3F2',
                    color: '#0B5858',
                    border: '1px solid #B8DFDC',
                  }}
                >
                  <FiShield size={13} />
                  <span>Authenticated &amp; Verified Account</span>
                </span>
                <h2 className="text-2xl font-extrabold tracking-tight brand-font" style={{ color: '#0F1E36' }}>
                  {authenticatedUser.name}
                </h2>
                <p className="text-sm font-medium mt-1" style={{ color: '#64748B' }}>
                  @{authenticatedUser.username} Â· {authenticatedUser.email}
                </p>
              </div>

              <div
                className="rounded-2xl p-5 space-y-3"
                style={{ backgroundColor: '#F1EDE4', border: '1px solid #E2DCD0' }}
              >
                <div className="flex items-center justify-between text-sm">
                  <span style={{ color: '#64748B' }} className="font-semibold">Account Type</span>
                  <span style={{ color: '#0F1E36' }} className="font-bold">
                    {authenticatedUser.status || authenticatedUser.level || 'Student'}
                  </span>
                </div>
                {authenticatedUser.school && (
                  <div className="flex items-center justify-between text-sm">
                    <span style={{ color: '#64748B' }} className="font-semibold">Institution / Org</span>
                    <span style={{ color: '#0F1E36' }} className="font-bold text-right">
                      {authenticatedUser.school}
                    </span>
                  </div>
                )}
                {authenticatedUser.course && (
                  <div className="flex items-center justify-between text-sm">
                    <span style={{ color: '#64748B' }} className="font-semibold">Field / Sector</span>
                    <span style={{ color: '#0F1E36' }} className="font-bold text-right">
                      {authenticatedUser.course}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between text-sm">
                  <span style={{ color: '#64748B' }} className="font-semibold">ScholarCoins</span>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-xs font-extrabold"
                    style={{ backgroundColor: '#FDF4E3', color: '#9A6715', border: '1px solid #F3DCAA' }}
                  >
                    {authenticatedUser.coins ?? 50} Coins
                  </span>
                </div>
              </div>

              {Array.isArray(authenticatedUser.interests) && authenticatedUser.interests.length > 0 && (
                <div className="mt-5">
                  <p className="text-sm font-bold mb-2.5" style={{ color: '#334155' }}>
                    Selected Topics
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {authenticatedUser.interests.map(topic => (
                      <span
                        key={topic}
                        className="px-3 py-1.5 rounded-full text-xs font-bold"
                        style={{
                          backgroundColor: '#E6F3F2',
                          color: '#0B5858',
                          border: '1px solid #B8DFDC',
                        }}
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div
                className="mt-6 rounded-2xl p-4 text-sm leading-relaxed"
                style={{ backgroundColor: '#FAF8F5', border: '1px solid #E2DCD0', color: '#334155' }}
              >
                Your account is verified and stored in the database. The redesigned feed and workspace screens are being built next, so your session stays safely anchored here for now.
              </div>
            </div>

            <div className="space-y-3 pt-6">
              <Link
                href="/"
                className="w-full py-3.5 rounded-xl font-bold text-base transition flex items-center justify-center gap-2"
                style={{ backgroundColor: '#0F1E36', color: '#FFFFFF' }}
              >
                <FiHome size={16} />
                <span>Back to Landing Page</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full py-3 rounded-xl text-sm font-bold transition flex items-center justify-center gap-2 cursor-pointer"
                style={{
                  backgroundColor: '#FAF8F5',
                  border: '1px solid #E2DCD0',
                  color: '#C25934',
                }}
              >
                <FiLogOut size={15} />
                <span>Sign Out</span>
              </button>
            </div>
          </section>
        )}

      </div>
    </div>
  )
}

export default Signup

