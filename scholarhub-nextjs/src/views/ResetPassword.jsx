'use client'
import { useState, useEffect } from "react"
import { FiArrowLeft, FiLock, FiEye, FiEyeOff, FiMail, FiCheckCircle, FiRefreshCw } from "react-icons/fi"
import Link from "next/link"
import { useParams } from "next/navigation"
import { resetPassword, forgotPassword } from "../api/auth"
import { ScholarCrest } from "../components/ScholarCrest"

function ResetPassword() {
  const params = useParams() || {}
  const routeToken = params.token ? decodeURIComponent(String(params.token)) : ''

  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState(/^\d{6}$/.test(routeToken) ? routeToken : '')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [resendTimer, setResendTimer] = useState(0)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const [infoMsg, setInfoMsg] = useState('')

  useEffect(() => {
    if (typeof window === 'undefined') return
    const query = new URLSearchParams(window.location.search)
    const qEmail = query.get('email')
    const qCode = query.get('code') || query.get('otp')
    if (qEmail) setEmail(qEmail)
    if (qCode && /^\d{6}$/.test(qCode)) setOtp(qCode)
  }, [])

  useEffect(() => {
    if (resendTimer <= 0) return
    const timer = setInterval(() => {
      setResendTimer(prev => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [resendTimer])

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

  const passStrength = getPasswordStrength(password)

  const handleResend = async () => {
    if (resendTimer > 0) return
    if (!email.trim()) {
      setError('Enter your email address first to resend the code.')
      return
    }
    setError('')
    setInfoMsg('')
    setLoading(true)
    try {
      await forgotPassword(email.trim())
      setResendTimer(60)
      setInfoMsg(`A fresh 6-digit reset code was sent to ${email.trim()}.`)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not resend verification code.')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = async (e) => {
    e.preventDefault()
    setError('')
    setInfoMsg('')

    const cleanEmail = email.trim().toLowerCase()
    const cleanOtp = otp.replace(/\D/g, '').trim()

    if (!cleanEmail || !/\S+@\S+\.\S+/.test(cleanEmail)) {
      setError('Please enter your registered email address.')
      return
    }
    if (cleanOtp.length !== 6) {
      setError('Please enter the 6-digit verification code sent to your email.')
      return
    }
    if (!password.trim() || password.length < 8) {
      setError('New password must be at least 8 characters.')
      return
    }
    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)
    try {
      await resetPassword({
        email: cleanEmail,
        otp: cleanOtp,
        newPassword: password,
      })
      setDone(true)
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.error || ''
      setError(msg || 'Could not reset password. Please check your code and try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    backgroundColor: '#FAF8F5',
    border: '1px solid #E2DCD0',
    color: '#0F1E36',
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
        <section
          className="min-h-screen flex flex-col justify-between px-6 sm:px-8 py-8"
          style={{ backgroundColor: '#FAF8F5' }}
        >
          <div>
            {/* Top Bar */}
            <div className="flex items-center justify-between mb-2">
              <Link
                href="/forgot-password"
                className="inline-flex items-center gap-1.5 text-sm font-bold hover:opacity-80 transition"
                style={{ color: '#64748B' }}
              >
                <FiArrowLeft size={15} />
                <span>Forgot Password</span>
              </Link>
              <span
                className="px-3.5 py-1 rounded-full text-xs font-bold"
                style={{
                  backgroundColor: '#E6F3F2',
                  color: '#0B5858',
                  border: '1px solid #B8DFDC',
                }}
              >
                Reset Security
              </span>
            </div>

            {/* Crest Header */}
            <div className="flex flex-col items-center text-center pt-4 pb-6">
              <div className="mb-3.5">
                <ScholarCrest size={64} />
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight brand-font" style={{ color: '#0F1E36' }}>
                {done ? 'Password Updated' : 'Reset Your Password'}
              </h1>
              <p className="text-sm mt-1.5 max-w-sm leading-relaxed" style={{ color: '#64748B' }}>
                {done
                  ? 'Your ScholarHub password has been updated securely in PostgreSQL.'
                  : 'Enter your email, the 6-digit verification code, and your new password.'}
              </p>
            </div>

            {done ? (
              <div className="space-y-5 mt-2">
                <div
                  className="rounded-2xl p-6 text-center space-y-2"
                  style={{ backgroundColor: '#F1EDE4', border: '1px solid #E2DCD0' }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2"
                    style={{ backgroundColor: '#E6F3F2', color: '#0B5858', border: '1px solid #B8DFDC' }}
                  >
                    <FiCheckCircle size={24} />
                  </div>
                  <p className="text-base font-extrabold" style={{ color: '#0F1E36' }}>
                    Ready to Sign In
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: '#334155' }}>
                    Use your new password to log into your ScholarHub account.
                  </p>
                </div>

                <Link
                  href="/login"
                  className="w-full py-3.5 rounded-xl font-bold text-base transition flex items-center justify-center shadow-xs"
                  style={{ backgroundColor: '#0F1E36', color: '#FFFFFF' }}
                >
                  Log In with New Password
                </Link>
              </div>
            ) : (
              <form onSubmit={handleReset} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold mb-1.5" style={{ color: '#334155' }}>
                    Registered Email Address
                  </label>
                  <div className="relative">
                    <FiMail className="absolute left-3.5 top-3.5" size={17} style={{ color: '#64748B' }} />
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="auth-input w-full pl-11 pr-4 py-3 rounded-xl text-[15px] font-medium transition"
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-sm font-bold" style={{ color: '#334155' }}>
                      6-Digit Reset Code
                    </label>
                    <button
                      type="button"
                      onClick={handleResend}
                      disabled={resendTimer > 0 || loading}
                      className="inline-flex items-center gap-1 text-xs font-bold"
                      style={{ color: resendTimer > 0 ? '#64748B' : '#0E6B6B' }}
                    >
                      <FiRefreshCw size={12} />
                      <span>{resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend code'}</span>
                    </button>
                  </div>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    placeholder="000000"
                    value={otp}
                    onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    className="auth-input w-full px-4 py-3 rounded-xl text-xl font-extrabold text-center tracking-[0.4em] transition"
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-1.5" style={{ color: '#334155' }}>
                    New Password
                  </label>
                  <div className="relative">
                    <FiLock className="absolute left-3.5 top-3.5" size={17} style={{ color: '#64748B' }} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="Minimum 8 characters"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="auth-input w-full pl-11 pr-11 py-3 rounded-xl text-[15px] font-medium transition"
                      style={inputStyle}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-3.5"
                      style={{ color: '#64748B' }}
                      aria-label="Toggle new password visibility"
                    >
                      {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                    </button>
                  </div>
                  {password && (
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

                <div>
                  <label className="block text-sm font-bold mb-1.5" style={{ color: '#334155' }}>
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <FiLock className="absolute left-3.5 top-3.5" size={17} style={{ color: '#64748B' }} />
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      required
                      placeholder="Re-enter new password"
                      value={confirm}
                      onChange={e => setConfirm(e.target.value)}
                      className="auth-input w-full pl-11 pr-11 py-3 rounded-xl text-[15px] font-medium transition"
                      style={inputStyle}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3.5 top-3.5"
                      style={{ color: '#64748B' }}
                      aria-label="Toggle confirm password visibility"
                    >
                      {showConfirm ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                    </button>
                  </div>
                </div>

                {infoMsg && (
                  <p className="text-sm text-center font-semibold" style={{ color: '#0E6B6B' }}>
                    {infoMsg}
                  </p>
                )}
                {error && (
                  <p className="text-sm text-center font-semibold" style={{ color: '#C25934' }}>
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl font-bold text-base transition mt-2 shadow-xs cursor-pointer"
                  style={{ backgroundColor: '#0F1E36', color: '#FFFFFF' }}
                >
                  {loading ? 'Updating Password...' : 'Reset Password'}
                </button>
              </form>
            )}
          </div>

          <div className="pt-6 text-center mt-6" style={{ borderTop: '1px solid #EAE4D8' }}>
            <p className="text-xs leading-relaxed" style={{ color: '#64748B' }}>
              Return to{' '}
              <Link href="/login" className="underline font-bold" style={{ color: '#0F1E36' }}>
                Log In
              </Link>
              {' '}or{' '}
              <Link href="/" className="underline font-bold" style={{ color: '#0F1E36' }}>
                Home
              </Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}

export default ResetPassword
