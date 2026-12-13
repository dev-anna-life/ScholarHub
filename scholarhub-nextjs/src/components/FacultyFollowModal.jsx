'use client'
import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiX,
  FiShield,
  FiCheck,
  FiPlus,
  FiBookOpen,
  FiActivity,
  FiZap,
  FiFeather,
  FiTrendingUp,
  FiPieChart,
  FiGlobe,
  FiLayout,
  FiCode,
  FiCpu,
  FiAward,
  FiVideo,
} from 'react-icons/fi'

export const OFFICIAL_FACULTIES = [
  {
    id: 'cmtiv14br0010lsvobrandhub',
    username: 'brand_hub',
    name: 'Brand Challenge Hub',
    track: 'Brand Challenges',
    label: 'Brand Hub',
    icon: FiAward,
    color: '#D97706',
    description: 'Official campus brand competitions, creative tasks & winner announcements',
  },
  {
    id: 'cmtiv15cr0011lsvocreatorh',
    username: 'creator_hub',
    name: 'Creator Hub',
    track: 'Creator Economy',
    label: 'Creator Hub',
    icon: FiVideo,
    color: '#E11D48',
    description: 'Student content creation campaigns, UGC briefs & creator spotlights',
  },
  {
    id: 'cmtiv114v0003lsvolm3vgkoj',
    username: 'law_hub',
    legacyUsername: 'law_faculty',
    name: 'Law Hub',
    track: 'Law & Jurisprudence',
    label: 'Law',
    icon: FiBookOpen,
    color: '#8B5CF6',
    description: 'Contract Law, Constitutional Rights, Legal System & Jurisprudence',
  },
  {
    id: 'cmtiv11pk0004lsvo7qce9lrm',
    username: 'medical_hub',
    legacyUsername: 'medical_sciences',
    name: 'Medical Science Hub',
    track: 'Medical Sciences',
    label: 'Medicine',
    icon: FiActivity,
    color: '#EF4444',
    description: 'Renal Physiology, Anatomy, Pharmacology & Clinical Medicine',
  },
  {
    id: 'cmtiv0zrm0000lsvoquuxye6h',
    username: 'science_hub',
    legacyUsername: 'science_academy',
    name: 'Science Hub',
    track: 'Secondary Sciences',
    label: 'Sciences',
    icon: FiZap,
    color: '#10B981',
    description: 'Electronegativity, Organic Chemistry, Mechanics & Genetics',
  },
  {
    id: 'cmtiv109i0001lsvolgr717yz',
    username: 'arts_hub',
    legacyUsername: 'literature_academy',
    name: 'Art & Literature Hub',
    track: 'Literature & History',
    label: 'Literature',
    icon: FiFeather,
    color: '#F59E0B',
    description: 'Dramatic Irony, Shakespearean Tragedy, African Prose & World History',
  },
  {
    id: 'cmtiv10qk0002lsvoau95i8lv',
    username: 'commerce_hub',
    legacyUsername: 'commerce_academy',
    name: 'Business & Commerce Hub',
    track: 'Secondary Commerce',
    label: 'Commerce',
    icon: FiTrendingUp,
    color: '#06B6D4',
    description: 'Principles of Insurance, Commercial Law, Economics & Marketing',
  },
  {
    id: 'cmtiv12pl0006lsvoi5f4hncg',
    username: 'accounting_hub',
    legacyUsername: 'accounting_guild',
    name: 'Accounting & Finance Hub',
    track: 'Accounting & Finance',
    label: 'Accounting',
    icon: FiPieChart,
    color: '#14B8A6',
    description: 'IFRS Standards, Double Entry, Financial Reporting & Audit',
  },
  {
    id: 'cmtiv128q0005lsvo9gsyi4c4',
    username: 'governance_hub',
    legacyUsername: 'governance_studies',
    name: 'Governance & Policy Hub',
    track: 'Political Science',
    label: 'Governance',
    icon: FiGlobe,
    color: '#6366F1',
    description: 'Separation of Powers, International Relations & Public Policy',
  },
  {
    id: 'cmtiv133e0007lsvoinr72ybg',
    username: 'design_hub',
    legacyUsername: 'design_studio',
    name: 'Product Design Hub',
    track: 'Product Design & UI/UX',
    label: 'Design',
    icon: FiLayout,
    color: '#EC4899',
    description: '60-30-10 Color Rule, Design Systems, Typography & Figma Workflows',
  },
  {
    id: 'cmtiv13hs0008lsvopqjsfxml',
    username: 'web_hub',
    legacyUsername: 'web_engineering',
    name: 'Web & Cloud Hub',
    track: 'Web Engineering',
    label: 'Web Dev',
    icon: FiCode,
    color: '#3B82F6',
    description: 'JavaScript Event Loop, React State, Cloud APIs & Web Architecture',
  },
  {
    id: 'cmtiv13yz0009lsvo8j9ddgy7',
    username: 'data_hub',
    legacyUsername: 'data_science',
    name: 'Data Science & AI Hub',
    track: 'Data Science & AI',
    label: 'AI & Data',
    icon: FiCpu,
    color: '#F97316',
    description: 'Overfitting vs Underfitting, Neural Networks, Pandas & ML Algorithms',
  },
]

export const checkIsFacultyFollowed = (
  faculty,
  followedUsers,
  userFollowingIds,
  userFaculty,
  userDepartment,
  userCourse = ''
) => {
  if (!faculty) return false
  const facId = faculty.id
  const facUsername = String(faculty.username || '').toLowerCase()
  const facLegacyUsername = String(faculty.legacyUsername || '').toLowerCase()
  const facLabelLower = String(faculty.label || '').toLowerCase()
  const facTrackLower = String(faculty.track || '').toLowerCase()

  const safeFollowed = followedUsers instanceof Set ? followedUsers : new Set(Array.isArray(followedUsers) ? followedUsers : [])
  const safeFollowingIds = Array.isArray(userFollowingIds) ? userFollowingIds : []

  // Explicit unfollow override for default hubs
  if (safeFollowed.has(`unfollowed_${facUsername}`) || (facId && safeFollowed.has(`unfollowed_${facId}`))) {
    return false
  }

  // 1. Followed by user/account ID
  if (facId && (safeFollowed.has(facId) || safeFollowingIds.includes(facId))) {
    return true
  }
  // 2. Followed by username or legacyUsername
  if (facUsername && (safeFollowed.has(facUsername) || safeFollowingIds.includes(facUsername))) {
    return true
  }
  if (facLegacyUsername && (safeFollowed.has(facLegacyUsername) || safeFollowingIds.includes(facLegacyUsername))) {
    return true
  }
  // 3. Followed by label
  if (facLabelLower && (safeFollowed.has(facLabelLower) || safeFollowed.has(faculty.label))) {
    return true
  }

  // 4. Brand Challenge Hub is followed by default for all scholars
  if (facUsername === 'brand_hub' || facLabelLower === 'brand hub') {
    return true
  }

  // 5. Matches user profile registered course, faculty, or department
  const rawFaculty = typeof userFaculty === 'string' ? userFaculty : (userFaculty?.name || '')
  const rawDept = typeof userDepartment === 'string' ? userDepartment : (userDepartment?.name || '')
  const rawCourse = typeof userCourse === 'string' ? userCourse : (userCourse?.name || '')
  const combinedAcademic = `${rawCourse} ${rawFaculty} ${rawDept}`.toLowerCase().trim()

  if (combinedAcademic) {
    if (
      combinedAcademic === facLabelLower ||
      combinedAcademic.includes(facLabelLower) ||
      (facLabelLower.length > 3 && facLabelLower.includes(combinedAcademic)) ||
      combinedAcademic.includes(facTrackLower)
    ) {
      return true
    }
    if (facLabelLower === 'law' && (combinedAcademic.includes('law') || combinedAcademic.includes('juris') || combinedAcademic.includes('legal'))) return true
    if (facLabelLower === 'medicine' && (combinedAcademic.includes('medic') || combinedAcademic.includes('health') || combinedAcademic.includes('clinic') || combinedAcademic.includes('nurs') || combinedAcademic.includes('pharm') || combinedAcademic.includes('anat') || combinedAcademic.includes('physio') || combinedAcademic.includes('surg'))) return true
    if (facLabelLower === 'sciences' && ((combinedAcademic.includes('scien') || combinedAcademic.includes('physic') || combinedAcademic.includes('chemis') || combinedAcademic.includes('biolog') || combinedAcademic.includes('math') || combinedAcademic.includes('engin')) && !combinedAcademic.includes('medic') && !combinedAcademic.includes('social') && !combinedAcademic.includes('politic') && !combinedAcademic.includes('comput') && !combinedAcademic.includes('data'))) return true
    if (facLabelLower === 'literature' && (combinedAcademic.includes('art') || combinedAcademic.includes('humanit') || combinedAcademic.includes('literat') || combinedAcademic.includes('english') || combinedAcademic.includes('histor') || combinedAcademic.includes('theatr') || combinedAcademic.includes('philos'))) return true
    if (facLabelLower === 'accounting' && (combinedAcademic.includes('account') || combinedAcademic.includes('financ') || combinedAcademic.includes('bank') || combinedAcademic.includes('audit') || combinedAcademic.includes('tax'))) return true
    if (facLabelLower === 'commerce' && (combinedAcademic.includes('manage') || combinedAcademic.includes('commerc') || combinedAcademic.includes('busin') || combinedAcademic.includes('econom') || combinedAcademic.includes('market') || combinedAcademic.includes('entrepr'))) return true
    if (facLabelLower === 'governance' && (combinedAcademic.includes('politic') || combinedAcademic.includes('govern') || combinedAcademic.includes('public admin') || combinedAcademic.includes('internat') || combinedAcademic.includes('diplom') || combinedAcademic.includes('sociol'))) return true
    if (facLabelLower === 'design' && (combinedAcademic.includes('design') || combinedAcademic.includes('ui/ux') || combinedAcademic.includes('fine art') || combinedAcademic.includes('architec'))) return true
    if (facLabelLower === 'web dev' && (combinedAcademic.includes('comput') || combinedAcademic.includes('softwar') || combinedAcademic.includes('web') || combinedAcademic.includes('cyber') || combinedAcademic.includes('inform'))) return true
    if (facLabelLower === 'ai & data' && (combinedAcademic.includes('data') || combinedAcademic.includes('statist') || combinedAcademic.includes('artific') || combinedAcademic.includes('machine'))) return true
  }

  return false
}

export default function FacultyFollowModal({
  isOpen,
  onClose,
  followedUsers = new Set(),
  userFollowingIds = [],
  userFaculty = '',
  userDepartment = '',
  userCourse = '',
  onToggleFaculty,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 15 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[88vh] flex flex-col bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-zinc-800 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-start justify-between p-4 sm:p-5 border-b border-gray-100 dark:border-zinc-800/80 bg-gray-50/70 dark:bg-zinc-900/90">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <h3 className="text-base sm:text-lg font-bold text-dark dark:text-white">
                    Explore Hubs
                  </h3>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Follow Academic Hubs, Brand Challenge Hub, and Creator Hub to customize your Study Stories.
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full text-gray-400 hover:text-dark dark:hover:text-white hover:bg-gray-100 dark:hover:bg-zinc-800 transition cursor-pointer"
              >
                <FiX size={18} />
              </button>
            </div>

            {/* List of Faculties */}
            <div className="overflow-y-auto p-3 sm:p-4 space-y-2.5 flex-1 [scrollbar-width:thin]">
              {OFFICIAL_FACULTIES.map((fac) => {
                const active = checkIsFacultyFollowed(
                  fac,
                  followedUsers,
                  userFollowingIds,
                  userFaculty,
                  userDepartment,
                  userCourse
                )
                const IconComponent = fac.icon || FiBookOpen

                return (
                  <div
                    key={fac.username}
                    className={`flex items-center gap-3 p-3 rounded-2xl border transition-all duration-200 ${
                      active
                        ? 'border-emerald-500/40 bg-emerald-50/20 dark:bg-emerald-950/20'
                        : 'border-gray-100 dark:border-zinc-800/80 bg-white dark:bg-zinc-900 hover:border-gray-200 dark:hover:border-zinc-700'
                    }`}
                  >
                    {/* Faculty Icon */}
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${fac.color}15`, color: fac.color }}
                    >
                      <IconComponent size={20} />
                    </div>

                    {/* Info Column */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-xs sm:text-sm font-bold text-dark dark:text-white truncate">
                          {fac.name}
                        </h4>
                        <span
                          className="inline-flex items-center gap-0.5 text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 flex-shrink-0"
                          title="Official ScholarHub Curriculum"
                        >
                          <FiShield size={9} />
                          Official
                        </span>
                      </div>
                      <p className="text-[11px] font-medium text-gray-400 dark:text-gray-500 truncate">
                        @{fac.username} • {fac.label}
                      </p>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-1 leading-relaxed">
                        {fac.description}
                      </p>
                    </div>

                    {/* Follow / Following Toggle Button */}
                    <button
                      onClick={() => onToggleFaculty && onToggleFaculty(fac)}
                      className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 flex-shrink-0 cursor-pointer shadow-2xs ${
                        active
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 hover:bg-emerald-100/60 dark:hover:bg-emerald-900/40'
                          : 'bg-primary hover:bg-primary/90 text-white border border-primary'
                      }`}
                    >
                      {active ? (
                        <>
                          <FiCheck size={14} />
                          <span>Following</span>
                        </>
                      ) : (
                        <>
                          <FiPlus size={14} />
                          <span>Follow</span>
                        </>
                      )}
                    </button>
                  </div>
                )
              })}
            </div>

            {/* Footer */}
            <div className="p-3 sm:p-4 border-t border-gray-100 dark:border-zinc-800 bg-gray-50/70 dark:bg-zinc-900/90 flex justify-end">
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-primary hover:bg-primary/90 text-white text-xs font-bold transition cursor-pointer shadow-sm"
              >
                Done
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
