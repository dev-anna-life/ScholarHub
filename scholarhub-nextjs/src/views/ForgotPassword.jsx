'use client'
import { useState, useEffect } from "react"
import { FiArrowLeft, FiMail, FiRefreshCw, FiArrowRight } from "react-icons/fi"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { forgotPassword } from "../api/auth"
import { ScholarCrest } from "../components/ScholarCrest"

function ForgotPassword() {
  const router = useRouter()
  const [identifier, setIdentifier] = useState('')
  const [sentEmail, setSentEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [resendTimer, setResendTimer] = useState(0)
  const [error, setError] = useState('')

  useEffect(() => {
    if (resendTimer <= 0) return
    const timer = setInterval(() => {
      setResendTimer(prev => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [resendTimer])

  const handleSubmit = async (e) => {
    if (e) e.preventDefault()
    if (!identifier.trim()) {
      setError('Please enter your email address or username.')
      return
    }
    setLoading(true)
    setError('')
    try {
      const res = await forgotPassword(identifier.trim())
      const resolvedEmail = res.data?.email || (identifier.includes('@') ? identifier.trim().toLowerCase() : '')
      setSentEmail(resolvedEmail)
      setSuccess(true)
      setResendTimer(60)
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.error || ''
      setError(msg || 'Could not send reset code. Please check your account details.')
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
            {/* Back Link */}
            <div className="flex items-center justify-between mb-2">
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 text-sm font-bold hover:opacity-80 transition"
                style={{ color: '#64748B' }}
              >
                <FiArrowLeft size={15} />
                <span>Back to Log In</span>
              </Link>
              <span
                className="px-3.5 py-1 rounded-full text-xs font-bold"
                style={{
                  backgroundColor: '#FDF4E3',
                  color: '#9A6715',
                  border: '1px solid #F3DCAA',
                }}
              >
                Account Recovery
              </span>
            </div>

            {/* Crest Header */}
            <div className="flex flex-col items-center text-center pt-4 pb-6">
              <div className="mb-3.5">
                <ScholarCrest size={64} />
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight brand-font" style={{ color: '#0F1E36' }}>
                {success ? 'Check Your Email' : 'Forgot Password'}
              </h1>
              <p className="text-sm mt-1.5 max-w-sm leading-relaxed" style={{ color: '#64748B' }}>
                {success
                  ? 'We emailed a 6-digit security code for resetting your ScholarHub password.'
                  : 'Enter your registered email address or username to receive a 6-digit password reset code.'}
              </p>
            </div>

            {success ? (
              <div className="space-y-5 mt-2">
                <div
                  className="rounded-2xl p-5 text-center space-y-2"
                  style={{ backgroundColor: '#F1EDE4', border: '1px solid #E2DCD0' }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2"
                    style={{ backgroundColor: '#E6F3F2', color: '#0B5858', border: '1px solid #B8DFDC' }}
                  >
                    <FiMail size={22} />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: '#64748B' }}>
                    Reset Code Sent To
                  </p>
                  <p className="text-base font-extrabold break-all" style={{ color: '#0F1E36' }}>
                    {sentEmail || identifier}
                  </p>
                  <p className="text-xs leading-relaxed pt-1" style={{ color: '#334155' }}>
                    This code stays valid for 15 minutes. Check your inbox or spam folder.
                  </p>
                </div>

                {error && (
                  <p className="text-sm text-center font-semibold" style={{ color: '#C25934' }}>
                    {error}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => router.push(`/reset-password${sentEmail ? `?email=${encodeURIComponent(sentEmail)}` : ''}`)}
                  className="w-full py-3.5 rounded-xl font-bold text-base transition flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                  style={{ backgroundColor: '#0F1E36', color: '#FFFFFF' }}
                >
                  <span>Enter Code &amp; Reset Password</span>
                  <FiArrowRight size={17} />
                </button>

                <div className="text-center pt-1">
                  <button
                    type="button"
                    onClick={() => handleSubmit()}
                    disabled={resendTimer > 0 || loading}
                    className="inline-flex items-center gap-2 text-sm font-bold transition"
                    style={{
                      color: resendTimer > 0 ? '#64748B' : '#0E6B6B',
                      cursor: resendTimer > 0 ? 'default' : 'pointer',
                    }}
                  >
                    <FiRefreshCw size={14} />
                    <span>{resendTimer > 0 ? `Resend code in ${resendTimer}s` : 'Resend verification code'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 mt-2">
                <div>
                  <label className="block text-sm font-bold mb-1.5" style={{ color: '#334155' }}>
                    Email Address or Username
                  </label>
                  <div className="relative">
                    <FiMail className="absolute left-3.5 top-3.5" size={17} style={{ color: '#64748B' }} />
                    <input
                      type="text"
                      required
                      placeholder="you@example.com or @username"
                      value={identifier}
                      onChange={e => setIdentifier(e.target.value)}
                      className="auth-input w-full pl-11 pr-4 py-3 rounded-xl text-[15px] font-medium transition"
                      style={inputStyle}
                    />
                  </div>
                </div>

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
                  {loading ? 'Sending Reset Code...' : 'Send Reset Code'}
                </button>

                <div className="pt-2 text-center">
                  <Link
                    href="/reset-password"
                    className="text-sm font-bold hover:underline"
                    style={{ color: '#0E6B6B' }}
                  >
                    Already have a reset code? Enter it here
                  </Link>
                </div>
              </form>
            )}
          </div>

          <div className="pt-6 text-center mt-6" style={{ borderTop: '1px solid #EAE4D8' }}>
            <p className="text-xs leading-relaxed" style={{ color: '#64748B' }}>
              Remember your password?{' '}
              <Link href="/login" className="underline font-bold" style={{ color: '#0F1E36' }}>
                Log In
              </Link>
              {' '}or{' '}
              <Link href="/signup" className="underline font-bold" style={{ color: '#0F1E36' }}>
                Create Account
              </Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}

export default ForgotPassword
