'use client'
import React, { useState } from 'react'
import {
  FaFlask,
  FaBookOpen,
  FaScaleBalanced,
  FaStethoscope,
  FaChartLine,
  FaCalculator,
  FaLandmark,
  FaPalette,
  FaCode,
  FaBrain,
  FaTrophy,
  FaVideo
} from 'react-icons/fa6'

export function getFacultyInfo(postOrAuthor) {
  if (!postOrAuthor) {
    return {
      label: 'Curriculum',
      track: 'Verified Curriculum',
      Icon: FaBookOpen,
      gradient: 'from-amber-500 via-emerald-500 to-primary',
      ringGradient: 'from-amber-500 via-emerald-500 to-primary',
      bgLight: 'bg-emerald-500/15 text-primary',
      color: '#008751'
    }
  }

  const username = String(
    postOrAuthor.username ||
    postOrAuthor.authorUsername ||
    postOrAuthor.authorData?.username ||
    postOrAuthor.author?.username ||
    postOrAuthor.author?.email ||
    ''
  ).toLowerCase()

  const authorName = String(
    postOrAuthor.name ||
    postOrAuthor.authorName ||
    postOrAuthor.authorData?.name ||
    postOrAuthor.author?.name ||
    (typeof postOrAuthor.author === 'string' ? postOrAuthor.author : '') ||
    ''
  ).toLowerCase()

  const title = String(postOrAuthor.title || '').toLowerCase()
  const category = String(postOrAuthor.category || postOrAuthor.track || '').toLowerCase()

  // 0A. Brand Challenge Hub
  if (
    username === 'brand_hub' ||
    username.includes('brand_hub') ||
    authorName.includes('brand challenge')
  ) {
    return {
      label: 'Brand Hub',
      track: 'Brand Challenges',
      Icon: FaTrophy,
      gradient: 'from-amber-500 via-orange-500 to-yellow-600',
      ringGradient: 'from-amber-400 via-orange-500 to-yellow-500',
      bgLight: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
      color: '#D97706'
    }
  }

  // 0B. Creator Hub
  if (
    username === 'creator_hub' ||
    username.includes('creator_hub') ||
    authorName.includes('creator hub')
  ) {
    return {
      label: 'Creator Hub',
      track: 'Creator Economy',
      Icon: FaVideo,
      gradient: 'from-rose-500 via-pink-600 to-fuchsia-600',
      ringGradient: 'from-rose-400 via-pink-500 to-fuchsia-500',
      bgLight: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
      color: '#E11D48'
    }
  }

  // 1. Data Science & Artificial Intelligence (MUST come before generic science!)
  if (
    username === 'data_science' ||
    username === 'data_hub' ||
    username.includes('data') ||
    authorName.includes('data science') ||
    title.includes('data science') ||
    title.includes('machine learning') ||
    title.includes('bias-variance') ||
    title.includes('neural')
  ) {
    return {
      label: 'AI & Data',
      track: 'Data Science & AI',
      Icon: FaBrain,
      gradient: 'from-violet-600 via-indigo-600 to-cyan-500',
      ringGradient: 'from-violet-500 via-indigo-500 to-cyan-400',
      bgLight: 'bg-violet-500/15 text-violet-600 dark:text-violet-400',
      color: '#7C3AED'
    }
  }

  // 2. Medicine & Clinical Sciences (MUST come before generic science!)
  if (
    username === 'medical_sciences' ||
    username.includes('med') ||
    authorName.includes('medical') ||
    title.includes('cardiovascular') ||
    title.includes('physiology') ||
    title.includes('frank-starling') ||
    title.includes('renal') ||
    category.includes('med')
  ) {
    return {
      label: 'Medicine',
      track: 'Medical Sciences',
      Icon: FaStethoscope,
      gradient: 'from-rose-500 via-red-600 to-teal-500',
      ringGradient: 'from-rose-500 via-pink-500 to-teal-400',
      bgLight: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
      color: '#E11D48'
    }
  }

  // 3. Web & Cloud Engineering
  if (
    username === 'web_engineering' ||
    username.includes('web') ||
    authorName.includes('web') ||
    title.includes('web engineering') ||
    title.includes('restful') ||
    title.includes('http') ||
    title.includes('javascript') ||
    title.includes('flexbox')
  ) {
    return {
      label: 'Web Dev',
      track: 'Web Engineering',
      Icon: FaCode,
      gradient: 'from-cyan-500 via-blue-600 to-indigo-600',
      ringGradient: 'from-cyan-400 via-blue-500 to-indigo-500',
      bgLight: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400',
      color: '#0891B2'
    }
  }

  // 4. Product Design & UI/UX
  if (
    username === 'design_studio' ||
    username.includes('design') ||
    username.includes('uiux') ||
    authorName.includes('design') ||
    title.includes('ui/ux') ||
    title.includes('fitts') ||
    title.includes('figma')
  ) {
    return {
      label: 'Design',
      track: 'Product Design & UI/UX',
      Icon: FaPalette,
      gradient: 'from-fuchsia-500 via-pink-500 to-purple-600',
      ringGradient: 'from-fuchsia-400 via-pink-500 to-purple-500',
      bgLight: 'bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-400',
      color: '#C026D3'
    }
  }

  // 5. Accounting & Finance
  if (
    username === 'accounting_guild' ||
    username.includes('accounting') ||
    authorName.includes('accounting') ||
    title.includes('accounting') ||
    title.includes('matching principle') ||
    title.includes('accrual') ||
    title.includes('ifrs')
  ) {
    return {
      label: 'Accounting',
      track: 'Accounting & Finance',
      Icon: FaCalculator,
      gradient: 'from-emerald-600 via-teal-600 to-cyan-700',
      ringGradient: 'from-emerald-500 via-teal-500 to-cyan-600',
      bgLight: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
      color: '#059669'
    }
  }

  // 6. Law & Jurisprudence
  if (
    username === 'law_faculty' ||
    username.includes('law') ||
    authorName.includes('law') ||
    title.includes('jurisprudence') ||
    title.includes('judicial review') ||
    title.includes('audi alteram') ||
    title.includes('contract') ||
    category.includes('law')
  ) {
    return {
      label: 'Law',
      track: 'Law & Jurisprudence',
      Icon: FaScaleBalanced,
      gradient: 'from-amber-600 via-indigo-700 to-blue-900',
      ringGradient: 'from-amber-500 via-indigo-600 to-blue-800',
      bgLight: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400',
      color: '#4F46E5'
    }
  }

  // 7. Political Science & Governance
  if (
    username === 'governance_studies' ||
    username.includes('governance') ||
    username.includes('polsci') ||
    authorName.includes('governance') ||
    title.includes('political') ||
    title.includes('unitary vs federal') ||
    title.includes('separation of powers')
  ) {
    return {
      label: 'Governance',
      track: 'Political Science',
      Icon: FaLandmark,
      gradient: 'from-blue-600 via-indigo-600 to-slate-700',
      ringGradient: 'from-blue-500 via-indigo-500 to-slate-600',
      bgLight: 'bg-blue-500/15 text-blue-600 dark:text-blue-400',
      color: '#2563EB'
    }
  }

  // 8. Business & Commerce
  if (
    username === 'commerce_academy' ||
    username.includes('commerce') ||
    authorName.includes('commerce') ||
    title.includes('central bank') ||
    title.includes('monetary policy') ||
    category.includes('comm')
  ) {
    return {
      label: 'Commerce',
      track: 'Secondary Commerce',
      Icon: FaChartLine,
      gradient: 'from-amber-500 via-orange-500 to-emerald-600',
      ringGradient: 'from-amber-400 via-orange-500 to-emerald-500',
      bgLight: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
      color: '#D97706'
    }
  }

  // 9. Literature & History
  if (
    username === 'literature_academy' ||
    username.includes('literature') ||
    username.includes('art') ||
    authorName.includes('literature') ||
    title.includes('soliloquy') ||
    title.includes('drama') ||
    title.includes('macbeth') ||
    title.includes('history') ||
    category.includes('art')
  ) {
    return {
      label: 'Literature',
      track: 'Literature & History',
      Icon: FaBookOpen,
      gradient: 'from-amber-500 via-orange-500 to-purple-600',
      ringGradient: 'from-amber-400 via-orange-500 to-purple-500',
      bgLight: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
      color: '#D97706'
    }
  }

  // 10. Secondary Sciences (Physics, Chemistry, Biology)
  if (
    username === 'science_academy' ||
    username.includes('science') ||
    authorName.includes('science') ||
    title.includes('physics') ||
    title.includes('chemistry') ||
    title.includes('le chatelier') ||
    title.includes('biology') ||
    category.includes('sci')
  ) {
    return {
      label: 'Sciences',
      track: 'Secondary Sciences',
      Icon: FaFlask,
      gradient: 'from-emerald-500 via-teal-600 to-primary',
      ringGradient: 'from-emerald-400 via-teal-500 to-primary',
      bgLight: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
      color: '#008751'
    }
  }

  // Fallback
  return {
    label: postOrAuthor.category?.split(' ')[0] || 'Curriculum',
    track: postOrAuthor.category || 'Curriculum',
    Icon: FaBookOpen,
    gradient: 'from-amber-500 via-emerald-500 to-primary',
    ringGradient: 'from-amber-500 via-emerald-500 to-primary',
    bgLight: 'bg-emerald-500/15 text-primary',
    color: '#008751'
  }
}

export default function FacultyAvatar({
  post,
  author,
  size = 'md',
  className = '',
  showRing = false
}) {
  const [imgError, setImgError] = useState(false)
  const target = post || author || {}
  const faculty = getFacultyInfo(target)

  // Verify whether author has a real, valid image URL (not initials or broken text)
  const rawAvatar = author?.avatar || post?.authorAvatar || post?.author?.avatar
  const isValidUrl = Boolean(
    rawAvatar &&
    typeof rawAvatar === 'string' &&
    (rawAvatar.startsWith('http://') ||
     rawAvatar.startsWith('https://') ||
     rawAvatar.startsWith('/') ||
     rawAvatar.startsWith('data:image'))
  )

  const sizeStyles = {
    sm: { box: 'w-7 h-7', icon: 13 },
    md: { box: 'w-10 h-10', icon: 18 },
    lg: { box: 'w-12 h-12', icon: 22 },
    xl: { box: 'w-14 h-14 sm:w-15 sm:h-15', icon: 26 }
  }[size] || { box: 'w-10 h-10', icon: 18 }

  const IconComponent = faculty.Icon

  const content = (
    <div
      className={`${sizeStyles.box} rounded-full bg-gradient-to-br ${faculty.gradient} text-white flex items-center justify-center font-bold overflow-hidden shadow-sm flex-shrink-0 relative ${className}`}
    >
      {isValidUrl && !imgError ? (
        <img
          src={rawAvatar}
          alt=""
          className="w-full h-full object-cover"
          onError={() => setImgError(true)}
        />
      ) : (
        <IconComponent size={sizeStyles.icon} className="drop-shadow-sm text-white" />
      )}
    </div>
  )

  if (showRing) {
    return (
      <div
        className={`${sizeStyles.box} rounded-full p-[2.5px] bg-gradient-to-tr ${faculty.ringGradient} flex items-center justify-center shadow-xs`}
      >
        <div className="w-full h-full rounded-full bg-white dark:bg-zinc-900 p-0.5 flex items-center justify-center overflow-hidden">
          {content}
        </div>
      </div>
    )
  }

  return content
}
