'use client'
import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { GoogleLogin } from "@react-oauth/google"
import { FiArrowLeft, FiArrowRight, FiSmartphone, FiX } from "react-icons/fi"
import { googleAuth } from "../api/auth"
import { ScholarCrest } from "../components/ScholarCrest"

const STAGE_TABS = [
  { short: "01. Publish", full: "01. Publish" },
  { short: "02. Visibility", full: "02. Visibility" },
  { short: "03. Opportunities", full: "03. Opportunities" },
  { short: "04. Recognition", full: "04. Recognition" },
]

const INFO_DOCS = {
  about: {
    title: "About ScholarHub",
    subtitle: "The Academic Social Network: Community, Proof-of-Work & Opportunities",
  },
  help: {
    title: "ScholarHub Help Center",
    subtitle: "Guides for Account Setup, Publishing, Verification & Rewards",
  },
  terms: {
    title: "Terms of Service",
    subtitle: "ScholarHub Community Standards, Intellectual Property & Wallet Terms",
  },
  privacy: {
    title: "Privacy Policy",
    subtitle: "How ScholarHub Protects Your Academic Data & Identity",
  },
}

function Landing() {
  const router = useRouter()
  const stagesTrackRef = useRef(null)
  const [activeSlideIdx, setActiveSlideIdx] = useState(0)
  const [appModalOpen, setAppModalOpen] = useState(false)
  const [infoDocKey, setInfoDocKey] = useState(null)
  const [toastMsg, setToastMsg] = useState("")
  const [googleBtnWidth, setGoogleBtnWidth] = useState(400)
  const [googleError, setGoogleError] = useState("")

  useEffect(() => {
    const updateWidth = () => {
      setGoogleBtnWidth(Math.min(400, Math.max(260, window.innerWidth - 48)))
    }
    updateWidth()
    window.addEventListener("resize", updateWidth)
    return () => window.removeEventListener("resize", updateWidth)
  }, [])

  const showToast = (msg) => {
    setToastMsg(msg)
    setTimeout(() => setToastMsg(""), 2800)
  }

  const goToStage = (idx) => {
    const track = stagesTrackRef.current
    if (!track) return
    const slides = track.querySelectorAll(".stage-slide")
    if (!slides[idx]) return
    track.scrollTo({
      left: slides[idx].offsetLeft - track.offsetLeft,
      behavior: "smooth",
    })
    setActiveSlideIdx(idx)
  }

  const slideStage = (dir) => {
    const next = Math.max(0, Math.min(3, activeSlideIdx + dir))
    goToStage(next)
  }

  const handleStageScroll = () => {
    const track = stagesTrackRef.current
    if (!track) return
    const slides = track.querySelectorAll(".stage-slide")
    let closest = 0
    let minDiff = Infinity
    slides.forEach((slide, i) => {
      const diff = Math.abs((slide.offsetLeft - track.offsetLeft) - track.scrollLeft)
      if (diff < minDiff) {
        minDiff = diff
        closest = i
      }
    })
    if (closest !== activeSlideIdx) setActiveSlideIdx(closest)
  }

  const activeDoc = infoDocKey ? INFO_DOCS[infoDocKey] : null

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: "#FAF8F5",
        color: "#0F1E36",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* COMPACT STICKY HEADER */}
      <header
        className="sticky top-0 z-40 backdrop-blur-md border-b border-[#DDD6C8]"
        style={{ backgroundColor: "rgba(250, 248, 245, 0.96)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-2.5 sm:gap-3">
            <ScholarCrest size={38} rounded="rounded-xl" />
            <div>
              <span className="text-lg font-extrabold tracking-tight block leading-none brand-font text-[#0F1E36]">
                ScholarHub
              </span>
              <span className="text-[11px] font-semibold hidden sm:block mt-0.5 text-[#0F1E36]/60">
                Academic &amp; Research Network
              </span>
            </div>
          </a>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <Link
              href="/login"
              className="px-4 py-2 rounded-xl bg-white hover:bg-[#F2EFE9] text-[#0F1E36] border border-[#DDD6C8] text-xs sm:text-sm font-extrabold transition"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="px-4 sm:px-5 py-2 rounded-xl bg-[#0F1E36] hover:bg-[#091324] text-white border border-[#D4A853] text-xs sm:text-sm font-extrabold shadow-xs transition"
            >
              Join now
            </Link>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col justify-between">
        {/* 1. BALANCED HERO SECTION */}
        <section id="top" className="border-b border-[#DDD6C8]">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 py-12 sm:py-20 text-center space-y-6">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#F2EFE9] border border-[#DDD6C8] text-[#0F1E36] text-xs font-extrabold uppercase tracking-widest">
                The Academic Social Network
              </span>
            </div>

            <h1 className="editorial-serif text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08] text-[#0F1E36]">
              Where bright minds connect,{" "}
              <span className="italic underline decoration-[#D4A853] decoration-4 underline-offset-4">
                grow together
              </span>
              , and rise.
            </h1>

            <p className="text-sm sm:text-lg text-[#0F1E36]/80 max-w-xl mx-auto leading-relaxed">
              Join purpose-driven academic communities, showcase your research and projects, learn through 60-second reels, and find opportunities built for your work.
            </p>

            {/* Primary CTA Row + Aligned Google Sign-In */}
            <div className="max-w-md mx-auto pt-2 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                  href="/signup"
                  className="w-full py-3.5 px-5 rounded-xl bg-[#0F1E36] hover:bg-[#091324] text-white font-extrabold text-sm flex items-center justify-center gap-2 border border-[#D4A853] shadow-sm transition"
                >
                  <span>Create Account</span>
                  <FiArrowRight size={15} />
                </Link>

                <button
                  type="button"
                  onClick={() => setAppModalOpen(true)}
                  className="w-full py-3.5 px-5 rounded-xl bg-white hover:bg-[#F2EFE9] text-[#0F1E36] font-extrabold text-sm flex items-center justify-center gap-2 border border-[#DDD6C8] transition cursor-pointer"
                >
                  <FiSmartphone className="text-[#0F1E36]" size={16} />
                  <span>Get the App</span>
                </button>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-[#DDD6C8]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F1E36]/45">or</span>
                <div className="h-px flex-1 bg-[#DDD6C8]" />
              </div>

              <div id="google-login-wrapper" className="w-full flex justify-center">
                <GoogleLogin
                  onSuccess={async (credentialResponse) => {
                    try {
                      setGoogleError("")
                      const res = await googleAuth(credentialResponse.credential)
                      localStorage.setItem("token", res.data.token)
                      localStorage.setItem("user", JSON.stringify(res.data.user))
                      window.dispatchEvent(new Event("userStateChange"))
                      if (res.data?.isNewUser) {
                        router.push("/signup?step=topics")
                      } else {
                        router.replace("/feed")
                      }
                    } catch (err) {
                      setGoogleError(err.response?.data?.message || "Google sign-in failed. Please try again.")
                    }
                  }}
                  onError={() => setGoogleError("Google sign-in failed. Please try again.")}
                  width={String(googleBtnWidth)}
                  size="large"
                  text="continue_with"
                  shape="rectangular"
                  theme="outline"
                />
              </div>

              {googleError && (
                <p className="text-xs font-semibold text-[#C25934]">{googleError}</p>
              )}
            </div>
          </div>
        </section>

        {/* 2. SPACIOUS 4-STAGE SLIDE SHOWCASE */}
        <section id="journey-stages" className="py-14 sm:py-20 bg-[#FAF8F5] border-b border-[#DDD6C8]">
          <div className="max-w-6xl mx-auto px-5 sm:px-10 space-y-7 sm:space-y-10">
            {/* Clean Section Header & Controls */}
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#0F1E36]/60">
                  How It Works
                </span>
                <h2 className="editorial-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1E36]">
                  Four simple stages.
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => slideStage(-1)}
                  aria-label="Previous stage"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white hover:bg-[#F2EFE9] text-[#0F1E36] border border-[#DDD6C8] flex items-center justify-center transition cursor-pointer"
                >
                  <FiArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => slideStage(1)}
                  aria-label="Next stage"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0F1E36] hover:bg-[#091324] text-white border border-[#D4A853] flex items-center justify-center transition cursor-pointer"
                >
                  <FiArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Stage Tabs: 2x2 grid on mobile (no clipped text), horizontal row on desktop */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5">
              {STAGE_TABS.map((tab, idx) => (
                <button
                  key={tab.full}
                  type="button"
                  onClick={() => goToStage(idx)}
                  className={`px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold text-center transition cursor-pointer ${
                    activeSlideIdx === idx
                      ? "bg-[#0F1E36] text-[#D4A853]"
                      : "bg-[#F2EFE9] text-[#0F1E36]"
                  }`}
                >
                  {tab.full}
                </button>
              ))}
            </div>

            {/* Horizontal Snap Carousel: full mobile width per card (zero awkward sliver), 440px cards on desktop */}
            <div
              ref={stagesTrackRef}
              onScroll={handleStageScroll}
              className="flex gap-5 sm:gap-7 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2"
            >
              {/* STAGE 01: CREATE AND PUBLISH */}
              <article className="stage-slide snap-start shrink-0 w-full sm:w-[440px] p-6 sm:p-7 rounded-3xl bg-[#F2EFE9] border border-[#DDD6C8] flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#0F1E36] text-[#D4A853] text-xs font-extrabold">
                    01
                  </span>

                  <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#DDD6C8] bg-white">
                    <img
                      src="/images/stage-publish.jpg"
                      alt="Student actively writing and publishing an article on her device"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-extrabold text-[#0F1E36]">Create and Publish</h3>
                    <p className="text-sm text-[#0F1E36]/80 leading-relaxed">
                      Share your ideas and academic work across four distinct formats including <strong>Article</strong>, <strong>Project</strong>, <strong>Journey</strong>, and <strong>Opinion</strong>, or post 60-second Learn Reels.
                    </p>
                  </div>
                </div>

                <Link
                  href="/signup"
                  className="w-fit text-sm font-extrabold text-[#0F1E36] inline-flex items-center gap-2 hover:opacity-75 transition"
                >
                  <span>Start Creating</span>
                  <FiArrowRight size={14} />
                </Link>
              </article>

              {/* STAGE 02: GAIN VISIBILITY */}
              <article className="stage-slide snap-start shrink-0 w-full sm:w-[440px] p-6 sm:p-7 rounded-3xl bg-[#0F1E36] text-white border border-[#D4A853]/70 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#D4A853] text-[#0F1E36] text-xs font-extrabold">
                    02
                  </span>

                  <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/15 bg-[#152847]">
                    <img
                      src="/images/stage-visibility.jpg"
                      alt="Students collaborating and learning together in a community environment"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-extrabold text-white">Gain Visibility</h3>
                    <p className="text-sm text-white/80 leading-relaxed">
                      Collaborate within active academic communities where peers, mentors, and recruiters discover and champion your work.
                    </p>
                  </div>
                </div>

                <Link
                  href="/signup"
                  className="w-fit text-sm font-extrabold text-[#D4A853] inline-flex items-center gap-2 hover:opacity-80 transition"
                >
                  <span>Grow Your Reach</span>
                  <FiArrowRight size={14} />
                </Link>
              </article>

              {/* STAGE 03: FIND OPPORTUNITIES */}
              <article className="stage-slide snap-start shrink-0 w-full sm:w-[440px] p-6 sm:p-7 rounded-3xl bg-[#F2EFE9] border border-[#DDD6C8] flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#0F1E36] text-[#D4A853] text-xs font-extrabold">
                    03
                  </span>

                  <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#DDD6C8] bg-white">
                    <img
                      src="/images/stage-opportunities.jpg"
                      alt="Scholars collaborating on grants and fellowships together"
                      className="w-full h-full object-cover object-[50%_20%]"
                    />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-extrabold text-[#0F1E36]">Unlock Opportunities</h3>
                    <p className="text-sm text-[#0F1E36]/80 leading-relaxed">
                      Apply to grants, fellowships, internships, and research teams in one tap.
                    </p>
                  </div>
                </div>

                <Link
                  href="/signup"
                  className="w-fit text-sm font-extrabold text-[#0F1E36] inline-flex items-center gap-2 hover:opacity-75 transition"
                >
                  <span>Explore Opportunities</span>
                  <FiArrowRight size={14} />
                </Link>
              </article>

              {/* STAGE 04: GET RECOGNIZED AND EARN */}
              <article className="stage-slide snap-start shrink-0 w-full sm:w-[440px] p-6 sm:p-7 rounded-3xl bg-white border border-[#DDD6C8] flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#D4A853] text-[#0F1E36] text-xs font-extrabold">
                    04
                  </span>

                  <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#DDD6C8] bg-[#F2EFE9] flex items-center justify-center">
                    <svg className="w-full h-full" viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="400" height="250" fill="#F2EFE9" />
                      <rect x="44" y="42" width="194" height="166" rx="22" fill="#0F1E36" stroke="#D4A853" strokeWidth="2.5" />
                      <circle cx="141" cy="96" r="28" fill="#D4A853" />
                      <path d="M129 96L137 104L154 87" stroke="#0F1E36" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                      <rect x="86" y="140" width="110" height="10" rx="5" fill="#FAF8F5" />
                      <rect x="104" y="158" width="74" height="8" rx="4" fill="#D4A853" />
                      <text x="141" y="188" textAnchor="middle" fill="#FAF8F5" fillOpacity="0.7" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="800" letterSpacing="1.4">
                        VERIFIED SCHOLAR
                      </text>

                      <rect x="206" y="68" width="152" height="122" rx="20" fill="#FAF8F5" stroke="#0F1E36" strokeWidth="2.5" />
                      <rect x="224" y="88" width="44" height="28" rx="8" fill="#0F1E36" />
                      <text x="246" y="107" textAnchor="middle" fill="#D4A853" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="15" fontWeight="800">
                        ₦
                      </text>
                      <circle cx="326" cy="102" r="14" fill="#D4A853" />
                      <text x="326" y="106" textAnchor="middle" fill="#0F1E36" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="800">
                        ★
                      </text>
                      <text x="224" y="142" fill="#0F1E36" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="18" fontWeight="800">
                        +₦45,000
                      </text>
                      <text x="224" y="160" fill="#0F1E36" fillOpacity="0.65" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="700">
                        ScholarCoin Payout
                      </text>
                      <rect x="224" y="170" width="96" height="6" rx="3" fill="#D4A853" />
                    </svg>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-extrabold text-[#0F1E36]">Get Recognized and Earn</h3>
                    <p className="text-sm text-[#0F1E36]/80 leading-relaxed">
                      Receive peer endorsements, ScholarCoin gifts, and monthly creator rewards.
                    </p>
                  </div>
                </div>

                <Link
                  href="/signup"
                  className="w-fit text-sm font-extrabold text-[#0F1E36] inline-flex items-center gap-2 hover:opacity-75 transition"
                >
                  <span>Start Earning</span>
                  <FiArrowRight size={14} />
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* 3. CORE EXPERIENCE LIST WITH BESPOKE ANIMATED REPRESENTATIONS */}
        <section className="py-16 sm:py-20 bg-[#FAF8F5]">
          <div className="max-w-6xl mx-auto px-5 sm:px-10 space-y-10">
            <div className="max-w-xl space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#0F1E36]/60">
                Built For Growth
              </span>
              <h2 className="editorial-serif text-3xl sm:text-4xl font-bold text-[#0F1E36]">
                Everything your academic journey needs.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* 1. Proof-of-Work Feed */}
              <div className="p-6 rounded-3xl bg-[#F2EFE9] border border-[#DDD6C8] flex flex-col justify-between gap-5">
                <div className="h-32 w-full rounded-2xl bg-[#FAF8F5] border border-[#DDD6C8] flex items-center justify-center overflow-hidden">
                  <svg className="w-36 h-24" viewBox="0 0 160 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="26" y="16" width="84" height="68" rx="12" fill="#0F1E36" className="anim-float" />
                    <rect x="38" y="30" width="42" height="5" rx="2.5" fill="#D4A853" className="anim-float" />
                    <rect x="38" y="42" width="58" height="4" rx="2" fill="#FAF8F5" fillOpacity="0.6" className="anim-float" />
                    <rect x="38" y="52" width="48" height="4" rx="2" fill="#FAF8F5" fillOpacity="0.4" className="anim-float" />
                    <g className="anim-float-delay">
                      <circle cx="114" cy="34" r="16" fill="#D4A853" stroke="#FAF8F5" strokeWidth="3" />
                      <path d="M107 34L112 39L121 29" stroke="#0F1E36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  </svg>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-extrabold text-[#0F1E36]">Proof-of-Work Feed</h3>
                  <p className="text-sm text-[#0F1E36]/75 leading-relaxed">
                    Publish structured articles, research summaries, and real projects.
                  </p>
                </div>
              </div>

              {/* 2. Learn Reels */}
              <div className="p-6 rounded-3xl bg-[#F2EFE9] border border-[#DDD6C8] flex flex-col justify-between gap-5">
                <div className="h-32 w-full rounded-2xl bg-[#FAF8F5] border border-[#DDD6C8] flex items-center justify-center overflow-hidden">
                  <svg className="w-36 h-24" viewBox="0 0 160 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="52" y="10" width="56" height="80" rx="14" fill="#0F1E36" stroke="#D4A853" strokeWidth="2" />
                    <circle cx="80" cy="46" r="16" fill="#D4A853" fillOpacity="0.22" className="anim-ring" />
                    <circle cx="80" cy="46" r="12" fill="#D4A853" />
                    <path d="M77 41L86 46L77 51V41Z" fill="#0F1E36" />
                    <rect x="64" y="72" width="6" height="8" rx="3" fill="#D4A853" className="anim-bar" />
                    <rect x="74" y="68" width="6" height="12" rx="3" fill="#FAF8F5" className="anim-bar" style={{ animationDelay: "0.3s" }} />
                    <rect x="84" y="70" width="6" height="10" rx="3" fill="#D4A853" className="anim-bar" style={{ animationDelay: "0.6s" }} />
                    <rect x="94" y="73" width="6" height="7" rx="3" fill="#FAF8F5" className="anim-bar" style={{ animationDelay: "0.9s" }} />
                  </svg>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-extrabold text-[#0F1E36]">Learn Reels</h3>
                  <p className="text-sm text-[#0F1E36]/75 leading-relaxed">
                    Master complex concepts in 60 seconds from peers and lecturers.
                  </p>
                </div>
              </div>

              {/* 3. Communities */}
              <div className="p-6 rounded-3xl bg-[#F2EFE9] border border-[#DDD6C8] flex flex-col justify-between gap-5">
                <div className="h-32 w-full rounded-2xl bg-[#FAF8F5] border border-[#DDD6C8] flex items-center justify-center overflow-hidden">
                  <svg className="w-36 h-24" viewBox="0 0 160 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <line x1="80" y1="50" x2="40" y2="28" stroke="#0F1E36" strokeWidth="2" strokeDasharray="3 3" />
                    <line x1="80" y1="50" x2="122" y2="30" stroke="#0F1E36" strokeWidth="2" strokeDasharray="3 3" />
                    <line x1="80" y1="50" x2="44" y2="74" stroke="#0F1E36" strokeWidth="2" strokeDasharray="3 3" />
                    <line x1="80" y1="50" x2="120" y2="72" stroke="#0F1E36" strokeWidth="2" strokeDasharray="3 3" />
                    <circle cx="80" cy="50" r="20" fill="#D4A853" fillOpacity="0.25" className="anim-ring" />
                    <circle cx="80" cy="50" r="14" fill="#0F1E36" stroke="#D4A853" strokeWidth="2.5" />
                    <circle cx="80" cy="50" r="4" fill="#D4A853" />
                    <circle cx="40" cy="28" r="8" fill="#D4A853" className="anim-float" />
                    <circle cx="122" cy="30" r="8" fill="#0F1E36" className="anim-float-delay" />
                    <circle cx="44" cy="74" r="8" fill="#0F1E36" className="anim-float-delay" />
                    <circle cx="120" cy="72" r="8" fill="#D4A853" className="anim-float" />
                  </svg>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-extrabold text-[#0F1E36]">Communities</h3>
                  <p className="text-sm text-[#0F1E36]/75 leading-relaxed">
                    Build lasting connections in topic-based study hubs, peer reviews, and office hours.
                  </p>
                </div>
              </div>

              {/* 4. Grants & Rewards */}
              <div className="p-6 rounded-3xl bg-[#F2EFE9] border border-[#DDD6C8] flex flex-col justify-between gap-5">
                <div className="h-32 w-full rounded-2xl bg-[#FAF8F5] border border-[#DDD6C8] flex items-center justify-center overflow-hidden">
                  <svg className="w-36 h-24" viewBox="0 0 160 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g className="anim-float">
                      <path d="M62 24H98V42C98 52 90 60 80 60C70 60 62 52 62 42V24Z" fill="#D4A853" />
                      <path d="M62 28H52C52 38 56 44 62 44" stroke="#0F1E36" strokeWidth="2.5" strokeLinecap="round" />
                      <path d="M98 28H108C108 38 104 44 98 44" stroke="#0F1E36" strokeWidth="2.5" strokeLinecap="round" />
                      <rect x="76" y="60" width="8" height="12" fill="#0F1E36" />
                      <rect x="64" y="72" width="32" height="8" rx="4" fill="#0F1E36" />
                    </g>
                    <circle cx="42" cy="30" r="8" fill="#0F1E36" stroke="#D4A853" strokeWidth="2" className="anim-float-delay" />
                    <text x="42" y="33" textAnchor="middle" fill="#D4A853" fontSize="9" fontWeight="800">
                      ₦
                    </text>
                    <circle cx="118" cy="34" r="8" fill="#0F1E36" stroke="#D4A853" strokeWidth="2" className="anim-float" />
                    <text x="118" y="37" textAnchor="middle" fill="#D4A853" fontSize="9" fontWeight="800">
                      ★
                    </text>
                  </svg>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-extrabold text-[#0F1E36]">Grants &amp; Rewards</h3>
                  <p className="text-sm text-[#0F1E36]/75 leading-relaxed">
                    Access verified scholarships, internships, and withdrawable gifts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. SIMPLE CLOSING CTA */}
        <section className="py-16 bg-[#0F1E36] text-white border-t border-[#D4A853]">
          <div className="max-w-5xl mx-auto px-5 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <h2 className="editorial-serif text-2xl sm:text-3xl font-bold">
              Turn your ambition into <span className="italic text-[#D4A853]">lasting impact</span> on The Academic Social Network.
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <Link
                href="/signup"
                className="px-7 py-3.5 rounded-2xl bg-[#D4A853] hover:brightness-105 text-[#0F1E36] font-extrabold text-sm transition"
              >
                Create Account
              </Link>
              <button
                type="button"
                onClick={() => setAppModalOpen(true)}
                className="px-6 py-3.5 rounded-2xl border border-white/30 hover:bg-white/10 text-white font-extrabold text-sm transition cursor-pointer"
              >
                Get the App
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="py-7 px-5 sm:px-10 border-t border-[#DDD6C8] bg-[#FAF8F5]">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm font-medium text-[#0F1E36]/70">
          <button type="button" onClick={() => setInfoDocKey("about")} className="hover:text-[#0F1E36] hover:underline transition cursor-pointer">
            About
          </button>
          <button type="button" onClick={() => setInfoDocKey("help")} className="hover:text-[#0F1E36] hover:underline transition cursor-pointer">
            Help Center
          </button>
          <button type="button" onClick={() => setInfoDocKey("terms")} className="hover:text-[#0F1E36] hover:underline transition cursor-pointer">
            Terms of Service
          </button>
          <button type="button" onClick={() => setInfoDocKey("privacy")} className="hover:text-[#0F1E36] hover:underline transition cursor-pointer">
            Privacy Policy
          </button>
          <span className="text-[#0F1E36]/40">•</span>
          <span className="font-bold text-[#0F1E36]">© 2026 ScholarHub</span>
        </div>
      </footer>

      {/* INFO & LEGAL DOCUMENT MODAL */}
      {activeDoc && (
        <div
          onClick={() => setInfoDocKey(null)}
          className="fixed inset-0 z-50 bg-[#091324]/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF8F5] w-full max-w-2xl rounded-t-3xl sm:rounded-3xl border border-[#DDD6C8] shadow-2xl flex flex-col max-h-[88vh] overflow-hidden"
          >
            {/* Modal Header */}
            <div className="px-6 py-4 bg-white border-b border-[#DDD6C8] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#0F1E36] border border-[#D4A853] flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18 6L4 13L18 20L32 13L18 6Z" fill="#FAF8F5" />
                    <path d="M9 16.5V23.5C9 26.2 13 28.5 18 28.5C23 28.5 27 26.2 27 23.5V16.5L18 21L9 16.5Z" fill="#D4A853" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[#0F1E36]">{activeDoc.title}</h3>
                  <p className="text-xs font-semibold text-[#0F1E36]/60">{activeDoc.subtitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInfoDocKey(null)}
                aria-label="Close document"
                className="w-9 h-9 rounded-xl bg-[#F2EFE9] hover:bg-[#E6E0D4] text-[#0F1E36] flex items-center justify-center cursor-pointer transition"
              >
                <FiX size={16} />
              </button>
            </div>

            {/* Quick Switcher Tabs */}
            <div className="px-6 py-2.5 bg-[#F2EFE9] border-b border-[#DDD6C8] flex items-center gap-2 overflow-x-auto no-scrollbar">
              {[
                { key: "about", label: "About" },
                { key: "help", label: "Help Center" },
                { key: "terms", label: "Terms of Service" },
                { key: "privacy", label: "Privacy Policy" },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setInfoDocKey(t.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition shrink-0 cursor-pointer ${
                    infoDocKey === t.key
                      ? "bg-[#0F1E36] text-[#D4A853]"
                      : "bg-white text-[#0F1E36] border border-[#DDD6C8] hover:border-[#0F1E36]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Scrollable Document Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-sm text-[#0F1E36]/85 leading-relaxed">
              {infoDocKey === "about" && (
                <>
                  <div className="p-4 rounded-2xl bg-[#0F1E36] text-white border border-[#D4A853]/60 space-y-1.5">
                    <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#D4A853]">Our Mission</div>
                    <p className="text-sm font-semibold leading-relaxed text-white/95">
                      ScholarHub is the academic social network where bright minds connect, grow together, and turn everyday academic effort into enduring achievement.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-extrabold text-[#0F1E36]">1. Who ScholarHub Serves</h4>
                    <p>
                      Built for <strong>Students</strong>, <strong>Lecturers &amp; Mentors</strong>, <strong>Skill Learners</strong>, and <strong>Organisations</strong> (research labs, scholarship foundations, and hiring teams) seeking merit-based collaboration.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-extrabold text-[#0F1E36]">2. Core Platform Pillars</h4>
                    <ul className="space-y-2 pl-4 list-disc marker:text-[#D4A853]">
                      <li><strong>Academic Communities:</strong> Topic-focused study groups, peer critique rooms, and 15-minute mentorship office hours.</li>
                      <li><strong>Proof-of-Work Publications:</strong> Structured Articles, Projects, Journeys, and peer-reviewed Opinions tagged across 18+ academic and career disciplines.</li>
                      <li><strong>60-Second Learn Reels:</strong> Short visual explanations that simplify technical, scientific, and practical concepts.</li>
                      <li><strong>Opportunities &amp; Creator Appreciation:</strong> Direct access to grants, internships, and fellowships alongside ScholarCoin peer gifting.</li>
                    </ul>
                  </div>
                </>
              )}

              {infoDocKey === "help" && (
                <div className="space-y-3">
                  <div className="p-4 rounded-2xl bg-white border border-[#DDD6C8] space-y-1">
                    <div className="font-extrabold text-[#0F1E36]">How do I curate my academic feed and communities?</div>
                    <p className="text-sm text-[#0F1E36]/75">
                      During signup, select at least <strong>3 interest topics</strong> (such as Artificial Intelligence, Scholarship, Mathematics &amp; Data, or Startup) to connect with scholars and mentors in your field.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-[#DDD6C8] space-y-1">
                    <div className="font-extrabold text-[#0F1E36]">How does Identity Verification work?</div>
                    <p className="text-sm text-[#0F1E36]/75">
                      Accounts verify via email OTP security code during registration, with optional government ID verification inside Profile settings for the verified scholar badge.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-[#DDD6C8] space-y-1">
                    <div className="font-extrabold text-[#0F1E36]">How do ScholarCoins and Creator Payouts work?</div>
                    <p className="text-sm text-[#0F1E36]/75">
                      Readers send appreciation gifts (1 ScholarCoin = ₦10) on helpful articles, projects, and Learn Reels. Creators can withdraw accumulated earnings once their balance reaches <strong>₦2,000</strong>.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F2EFE9] border border-[#DDD6C8] flex items-center justify-between gap-3">
                    <div>
                      <div className="font-extrabold text-[#0F1E36]">Need direct support?</div>
                      <div className="text-xs text-[#0F1E36]/70">Reach our support desk at <strong>scholarhubng1@gmail.com</strong></div>
                    </div>
                    <Link
                      href="/login"
                      onClick={() => setInfoDocKey(null)}
                      className="px-4 py-2 rounded-xl bg-[#0F1E36] text-white text-xs font-extrabold shrink-0"
                    >
                      Sign In
                    </Link>
                  </div>
                </div>
              )}

              {infoDocKey === "terms" && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-extrabold text-[#0F1E36]">1. Acceptance &amp; Eligibility</h4>
                    <p>
                      By creating an account or accessing ScholarHub, you agree to abide by these Terms of Service. Accounts must accurately represent an individual student, educator, independent learner, or authorized organisation.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-extrabold text-[#0F1E36]">2. Academic Integrity &amp; Content Ownership</h4>
                    <p>
                      You retain full intellectual property rights over the articles, research summaries, code repositories, and Learn Reels you publish on ScholarHub. Plagiarism, fabricated research data, impersonation, or harassment will result in content removal and account suspension.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-extrabold text-[#0F1E36]">3. Opportunities, Grants &amp; Third-Party Listings</h4>
                    <p>
                      Scholarships, internships, and fellowships listed on ScholarHub are submitted by verified partner organisations. Applicants must submit truthful academic credentials and portfolio milestones.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-extrabold text-[#0F1E36]">4. ScholarCoins &amp; Creator Rewards</h4>
                    <p>
                      ScholarCoins are digital appreciation tokens used to support educators and creators on the platform. Withdrawable creator earnings are subject to identity verification and a minimum payout threshold of ₦2,000.
                    </p>
                  </div>
                </div>
              )}

              {infoDocKey === "privacy" && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-extrabold text-[#0F1E36]">1. Information We Collect</h4>
                    <p>
                      We collect account registration details (name, username, academic institution or organisation, role, and selected interest topics), your published portfolio items, and optional verification documents submitted for badge authentication.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-extrabold text-[#0F1E36]">2. How We Use Your Data</h4>
                    <ul className="space-y-1.5 pl-4 list-disc marker:text-[#D4A853]">
                      <li>Personalize your topic feed, study communities, Learn Reels, and relevant grant or internship recommendations.</li>
                      <li>Display your chosen Proof-of-Work portfolio to peers, mentors, and recruiters.</li>
                      <li>Process ScholarCoin transactions, creator rewards, and account security checks.</li>
                    </ul>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-extrabold text-[#0F1E36]">3. Identity Document Protection</h4>
                    <p>
                      Verification details are encrypted in transit and used strictly for account security and identity confirmation. We never sell personal or academic data to third-party advertisers.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-extrabold text-[#0F1E36]">4. Your Privacy Controls</h4>
                    <p>
                      You can edit your profile visibility, hide your coin balance, block unwanted accounts, or request permanent account deletion anytime.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 bg-white border-t border-[#DDD6C8] flex items-center justify-between">
              <span className="text-xs font-semibold text-[#0F1E36]/60">Effective Date: January 1, 2026</span>
              <button
                type="button"
                onClick={() => setInfoDocKey(null)}
                className="px-5 py-2 rounded-xl bg-[#0F1E36] text-white border border-[#D4A853] text-xs font-extrabold hover:bg-[#091324] transition cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GET THE APP MODAL */}
      {appModalOpen && (
        <div
          onClick={() => setAppModalOpen(false)}
          className="fixed inset-0 z-50 bg-[#091324]/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF8F5] w-full max-w-md rounded-3xl border border-[#DDD6C8] p-6 shadow-2xl space-y-5 text-center"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#0F1E36]/60">
                Mobile &amp; Web App
              </span>
              <button
                type="button"
                onClick={() => setAppModalOpen(false)}
                aria-label="Close"
                className="w-8 h-8 rounded-xl bg-[#F2EFE9] flex items-center justify-center cursor-pointer"
              >
                <FiX size={15} />
              </button>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-[#0F1E36] border-2 border-[#D4A853] mx-auto flex items-center justify-center shadow-md">
              <svg className="w-8 h-8" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L4 13L18 20L32 13L18 6Z" fill="#FAF8F5" />
                <path d="M9 16.5V23.5C9 26.2 13 28.5 18 28.5C23 28.5 27 26.2 27 23.5V16.5L18 21L9 16.5Z" fill="#D4A853" />
              </svg>
            </div>

            <div className="space-y-1.5">
              <h3 className="editorial-serif text-2xl font-bold text-[#0F1E36]">Take ScholarHub everywhere.</h3>
              <p className="text-sm text-[#0F1E36]/75 max-w-xs mx-auto leading-relaxed">
                Android and iOS store builds are coming soon. Create your account on the web today.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-left text-xs">
              <button
                type="button"
                onClick={() => {
                  setAppModalOpen(false)
                  showToast("iOS App Store release is coming soon. Continue on web below!")
                }}
                className="p-3.5 rounded-2xl bg-[#0F1E36] text-white border border-[#D4A853] flex items-center gap-3 hover:bg-[#091324] transition cursor-pointer"
              >
                <span className="text-base font-extrabold text-[#D4A853]">iOS</span>
                <div>
                  <div className="text-[11px] text-white/70">Coming soon on</div>
                  <div className="font-extrabold">App Store</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setAppModalOpen(false)
                  showToast("Google Play Store release is coming soon. Continue on web below!")
                }}
                className="p-3.5 rounded-2xl bg-[#0F1E36] text-white border border-[#D4A853] flex items-center gap-3 hover:bg-[#091324] transition cursor-pointer"
              >
                <span className="text-base font-extrabold text-[#D4A853]">▶</span>
                <div>
                  <div className="text-[11px] text-white/70">Coming soon on</div>
                  <div className="font-extrabold">Google Play</div>
                </div>
              </button>
            </div>

            <Link
              href="/signup"
              onClick={() => setAppModalOpen(false)}
              className="block w-full py-3 rounded-xl bg-white hover:bg-[#F2EFE9] border border-[#DDD6C8] text-sm font-extrabold text-[#0F1E36] transition"
            >
              Continue on Web Browser →
            </Link>
          </div>
        </div>
      )}

      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-xl bg-[#0F1E36] text-white border border-[#D4A853] text-xs font-extrabold shadow-xl">
          {toastMsg}
        </div>
      )}
    </div>
  )
}

export default Landing
