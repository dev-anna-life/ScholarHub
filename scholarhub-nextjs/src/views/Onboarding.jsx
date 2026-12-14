'use client'
/* eslint-disable no-unused-vars */
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useRouter } from "next/navigation"
import { updateSchool, getMe, requestSchool, searchSchools } from "../api/auth"
import { courses } from '../data/courses'
import { faculties, departmentsByFaculty } from '../data/faculties'
import { resolveSchoolName } from '../data/schoolAliases'
import { FiBookOpen, FiCheck, FiArrowRight, FiSearch, FiAward, FiCode, FiZap, FiGlobe } from "react-icons/fi"
import { getCountryFromState } from '../data/schools'
import { scholarTrackOptions, skillCategories, skillLevels, countryList } from './Signup'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
}

const levels = ['High School', 'University']

export default function Onboarding() {
  const router = useRouter()
  const [scholarTrack, setScholarTrack] = useState('academic') // 'academic' | 'dual' | 'pro_skill'
  const [level, setLevel] = useState('University')
  const [country, setCountry] = useState('Nigeria')
  const [course, setCourse] = useState('')
  const [track, setTrack] = useState('Science')
  const [school, setSchool] = useState('')
  const [faculty, setFaculty] = useState('')
  const [department, setDepartment] = useState('')
  const [state, setState] = useState('')
  const [skillDomain, setSkillDomain] = useState(skillCategories[0])
  const [skillLevel, setSkillLevel] = useState(skillLevels[1])

  const [schoolQuery, setSchoolQuery] = useState('')
  const [showDropdown, setShowDropdown] = useState(false)
  const [schoolSuggestions, setSchoolSuggestions] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    getMe().then(res => {
      setUserData(res.data.user)
    }).catch(() => {
      router.push('/login')
    })
  }, [router])

  useEffect(() => {
    if (!country) return
    const lvlKey = (level || 'University').toLowerCase() === 'high school' ? 'secondary' : 'university'
    searchSchools(country, lvlKey, schoolQuery, state)
      .then(res => setSchoolSuggestions(res.data?.schools || []))
      .catch(() => setSchoolSuggestions([]))
  }, [schoolQuery, country, level, state])

  const handleBlurSchool = () => {
    if (schoolQuery) {
      const resolved = resolveSchoolName(schoolQuery, country)
      setSchoolQuery(resolved)
      setSchool(resolved)
    }
  }

  const canSubmit = scholarTrack === 'pro_skill' 
    ? Boolean(skillDomain)
    : scholarTrack === 'dual'
    ? Boolean(country && state && school && department && skillDomain)
    : Boolean(level && country && state && school && (level === 'High School' ? track : department))

  const handleSubmit = async () => {
    if (!canSubmit || loading) return
    setLoading(true)
    setError('')
    try {
      const finalSchool = resolveSchoolName(school || schoolQuery, country)
      const res = await updateSchool({
        scholarTrack,
        level: scholarTrack === 'pro_skill' ? 'Pro Skill' : scholarTrack === 'dual' ? 'University' : level,
        country,
        school: finalSchool,
        course,
        track,
        state,
        faculty: faculty || 'General Faculty',
        department: department || 'General Studies',
        skillDomain,
        skillLevel,
      })
      localStorage.setItem('user', JSON.stringify(res.data.user))
      router.push('/feed')
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (!userData) {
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
          maxWidth: '480px',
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
          
          <div className="flex flex-col items-center text-center pt-2 pb-6">
            <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0F1E36] via-[#173056] to-[#0E6B6B] border border-[#D4A853]/60 shadow-md flex items-center justify-center mb-3">
              <FiBookOpen size={24} className="text-white" />
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight brand-font" style={{ color: '#0F1E36' }}>
              Welcome to ScholarHub!
            </h1>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed" style={{ color: '#64748B' }}>
              Configure your global scholar profile
            </p>
          </div>

          <div className="space-y-3.5 pt-3 border-t border-[#E2DCD0]">
            {/* TRACK SELECTOR */}
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-2" style={{ color: '#334155' }}>
                Select Your Scholar Track
              </label>
              <div className="space-y-2">
                {scholarTrackOptions.map(t => {
                  const Icon = t.icon
                  const isSelected = scholarTrack === t.id
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setScholarTrack(t.id)
                        if (t.id === 'dual') setLevel('University')
                      }}
                      className={`w-full text-left p-3 rounded-2xl border transition-all flex items-start gap-3 ${isSelected ? 'border-[#0F1E36] bg-[#F1EDE4]' : 'border-[#E2DCD0] bg-[#FAF8F5]'}`}
                    >
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${isSelected ? 'bg-[#0F1E36] text-white' : 'bg-[#F1EDE4] text-[#334155]'}`}>
                        <Icon size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-bold text-[#0F1E36] truncate">{t.title}</p>
                          <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${isSelected ? 'bg-[#0F1E36] text-white border-[#D4A853]/50' : 'bg-[#F1EDE4] text-[#64748B] border-transparent'}`}>
                            {t.badge}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#64748B] mt-0.5">{t.desc}</p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* ACADEMIC SCHOLAR FIELDS */}
            {scholarTrack === 'academic' && (
              <div className="space-y-3.5 pt-3 border-t border-[#E2DCD0]">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5" style={{ color: '#334155' }}>
                    Education Level
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {levels.map(l => (
                      <button key={l} type="button" onClick={() => setLevel(l)}
                        className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all ${level === l ? 'bg-[#0F1E36] text-white border-[#0F1E36]' : 'border-[#E2DCD0] text-[#334155] bg-[#FAF8F5]'}`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1" style={{ color: '#334155' }}>
                    Country
                  </label>
                  <select value={country} onChange={e => setCountry(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#E2DCD0] bg-[#FAF8F5] text-xs font-semibold text-[#0F1E36] transition focus:border-[#0E6B6B]">
                    {countryList.map(c => <option key={c.name} value={c.name}>{c.flag} {c.name}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1" style={{ color: '#334155' }}>
                    State / Region
                  </label>
                  <input type="text" value={state} onChange={e => setState(e.target.value)}
                    placeholder="State or region..." className="w-full px-4 py-3 rounded-xl border border-[#E2DCD0] bg-[#FAF8F5] text-[#0F1E36] transition focus:border-[#0E6B6B]" />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1" style={{ color: '#334155' }}>
                    {level === 'High School' ? 'High School Name' : 'University Name'}
                  </label>
                  <input type="text" value={schoolQuery} onChange={e => { setSchoolQuery(e.target.value); setSchool(e.target.value) }}
                    onBlur={handleBlurSchool}
                    placeholder="Type school name or acronym (e.g. ESUT, MIT)..." className="w-full px-4 py-3 rounded-xl border border-[#E2DCD0] bg-[#FAF8F5] text-[#0F1E36] transition focus:border-[#0E6B6B]" />
                </div>

                {level === 'University' && (
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1" style={{ color: '#334155' }}>
                      Department / Major
                    </label>
                    <input type="text" value={department} onChange={e => setDepartment(e.target.value)}
                      placeholder="Type your department (e.g. Computer Science)..." className="w-full px-4 py-3 rounded-xl border border-[#E2DCD0] bg-[#FAF8F5] text-[#0F1E36] transition focus:border-[#0E6B6B]" />
                  </div>
                )}
              </div>
            )}

            {/* DUAL TRACK FIELDS */}
            {scholarTrack === 'dual' && (
              <div className="space-y-3.5 pt-3 border-t border-[#E2DCD0]">
                <div className="px-4 py-3 rounded-xl border border-[#D4A853]/40 bg-[#FDF4E3] text-[#9A6715] text-xs">
                  ⚡ Dual-Track is locked to <strong>University Students</strong> to combine degree studies with Skill Guilds!
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1" style={{ color: '#334155' }}>
                    Country
                  </label>
                  <select value={country} onChange={e => setCountry(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#E2DCD0] bg-[#FAF8F5] text-xs font-semibold text-[#0F1E36] transition focus:border-[#0E6B6B]">
                    {countryList.map(c => <option key={c.name} value={c.name}>{c.flag} {c.name}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1" style={{ color: '#334155' }}>
                    State / Region
                  </label>
                  <input type="text" value={state} onChange={e => setState(e.target.value)}
                    placeholder="State or region..." className="w-full px-4 py-3 rounded-xl border border-[#E2DCD0] bg-[#FAF8F5] text-[#0F1E36] transition focus:border-[#0E6B6B]" />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1" style={{ color: '#334155' }}>
                    University Name
                  </label>
                  <input type="text" value={schoolQuery} onChange={e => { setSchoolQuery(e.target.value); setSchool(e.target.value) }}
                    onBlur={handleBlurSchool}
                    placeholder="Type university or acronym (e.g. ESUT, UNILAG, MIT)..." className="w-full px-4 py-3 rounded-xl border border-[#E2DCD0] bg-[#FAF8F5] text-[#0F1E36] transition focus:border-[#0E6B6B]" />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1" style={{ color: '#334155' }}>
                    Department / Major
                  </label>
                  <input type="text" value={department} onChange={e => setDepartment(e.target.value)}
                    placeholder="Type your department (e.g. Computer Science)..." className="w-full px-4 py-3 rounded-xl border border-[#E2DCD0] bg-[#FAF8F5] text-[#0F1E36] transition focus:border-[#0E6B6B]" />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1" style={{ color: '#334155' }}>
                    Primary Skill Guild
                  </label>
                  <select value={skillDomain} onChange={e => setSkillDomain(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#E2DCD0] bg-[#FAF8F5] text-xs font-bold text-[#0F1E36] transition focus:border-[#0E6B6B]">
                    {skillCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
              </div>
            )}

            {/* PRO SKILL SCHOLAR FIELDS */}
            {scholarTrack === 'pro_skill' && (
              <div className="space-y-3.5 pt-3 border-t border-[#E2DCD0]">
                <div className="px-4 py-3 rounded-xl border border-[#0284C7]/40 bg-[#E6F3F2] text-[#0B5858] text-xs">
                  🚀 No school or university required! Focus purely on practical skills, projects, and peer reviews.
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5" style={{ color: '#334155' }}>
                    Primary Skill Domain
                  </label>
                  <select value={skillDomain} onChange={e => setSkillDomain(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#E2DCD0] bg-[#FAF8F5] text-xs font-bold text-[#0F1E36] transition focus:border-[#0E6B6B]">
                    {skillCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5" style={{ color: '#334155' }}>
                    Skill Experience Level
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {skillLevels.map(lvl => (
                      <button key={lvl} type="button" onClick={() => setSkillLevel(lvl)}
                        className={`py-2 px-1 rounded-xl border text-[11px] font-bold text-center transition-all ${skillLevel === lvl ? 'bg-[#0F1E36] text-white border-[#0F1E36]' : 'border-[#E2DCD0] text-[#64748B] bg-[#FAF8F5]'}`}
                      >
                        {lvl.split('/')[0]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {error && (
              <p className="text-xs font-semibold text-center" style={{ color: '#C25934' }}>
                {error}
              </p>
            )}

            <button onClick={handleSubmit} disabled={!canSubmit || loading}
              className="w-full py-3.5 rounded-xl font-bold text-base transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              style={{
                backgroundColor: canSubmit && !loading ? '#0F1E36' : '#E2DCD0',
                color: canSubmit && !loading ? '#FFFFFF' : '#64748B',
              }}
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>Complete Setup <FiArrowRight size={16} /></>
              )}
            </button>
          </div>

        </section>
      </div>
    </div>
  )
}
