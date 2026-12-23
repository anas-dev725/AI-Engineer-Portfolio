import React, { useState } from 'react';
import {
  Cpu,
  Heart,
  Flame,
  BarChart3,
  Globe,
  Mic,
  Database,
  Sparkles,
  FileCode2,
  Users,
  Search
} from 'lucide-react';

interface LogoMatch {
  src?: string;
  darkSrc?: string;
  renderCustom?: () => React.ReactNode;
  tintBg?: string;
}

function getLogoMatch(rawName: string): LogoMatch {
  const n = rawName.toLowerCase();

  // Languages explicitly referencing workflow tools (e.g., "JavaScript (Custom n8n Code Nodes)")
  if (n.includes('javascript')) {
    return {
      src: 'https://cdn.simpleicons.org/javascript/F7DF1E',
      tintBg: 'bg-amber-50 dark:bg-amber-400/10 border-amber-200/70 dark:border-amber-400/25'
    };
  }

  // Workflow & Automation
  if (n.includes('n8n')) {
    return {
      src: 'https://cdn.simpleicons.org/n8n/EA4B71',
      tintBg: 'bg-rose-50 dark:bg-rose-500/10 border-rose-200/70 dark:border-rose-500/20'
    };
  }
  if (n.includes('make.com') || n === 'make') {
    return {
      src: 'https://cdn.simpleicons.org/make/6D00CC',
      darkSrc: 'https://cdn.simpleicons.org/make/A855F7',
      tintBg: 'bg-purple-50 dark:bg-purple-500/10 border-purple-200/70 dark:border-purple-500/20'
    };
  }
  if (n.includes('zapier')) {
    return {
      src: 'https://cdn.simpleicons.org/zapier/FF4A00',
      tintBg: 'bg-orange-50 dark:bg-orange-500/10 border-orange-200/70 dark:border-orange-500/20'
    };
  }

  // Messaging & Social / Meta
  if (n.includes('whatsapp')) {
    return {
      src: 'https://cdn.simpleicons.org/whatsapp/25D366',
      tintBg: 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200/70 dark:border-emerald-500/20'
    };
  }
  if (n.includes('meta')) {
    return {
      src: 'https://cdn.simpleicons.org/meta/0467DF',
      darkSrc: 'https://cdn.simpleicons.org/meta/3B82F6',
      tintBg: 'bg-blue-50 dark:bg-blue-500/10 border-blue-200/70 dark:border-blue-500/20'
    };
  }
  if (n.includes('slack')) {
    return {
      src: 'https://cdn.simpleicons.org/slack/E01E5A',
      tintBg: 'bg-pink-50 dark:bg-pink-500/10 border-pink-200/70 dark:border-pink-500/20'
    };
  }
  if (n.includes('hubspot')) {
    return {
      src: 'https://cdn.simpleicons.org/hubspot/FF7A59',
      tintBg: 'bg-orange-50 dark:bg-orange-500/10 border-orange-200/70 dark:border-orange-500/20'
    };
  }
  if (n.includes('buffer')) {
    return {
      src: 'https://cdn.simpleicons.org/buffer/168EEA',
      tintBg: 'bg-sky-50 dark:bg-sky-500/10 border-sky-200/70 dark:border-sky-500/20'
    };
  }
  if (n.includes('beehiiv')) {
    return {
      tintBg: 'bg-amber-50 dark:bg-amber-500/10 border-amber-200/70 dark:border-amber-500/20',
      renderCustom: () => (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-amber-500 fill-current" aria-hidden="true">
          <path d="M12 2L4.5 6.33v8.66L12 19.33l7.5-4.34V6.33L12 2zm0 2.3l5.5 3.18v6.36L12 17.02 6.5 13.84V7.48L12 4.3zm0 2.9a3.5 3.5 0 100 7 3.5 3.5 0 000-7z" />
        </svg>
      )
    };
  }
  if (n.includes('brevo') || n.includes('bravo')) {
    return {
      src: 'https://cdn.simpleicons.org/brevo/0B996E',
      tintBg: 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200/70 dark:border-emerald-500/20'
    };
  }

  // AI Models & GenAI
  if (n.includes('gemini') || n.includes('google genai')) {
    return {
      src: 'https://cdn.simpleicons.org/googlegemini/8E75B2',
      darkSrc: 'https://cdn.simpleicons.org/googlegemini/A78BFA',
      tintBg: 'bg-violet-50 dark:bg-violet-500/10 border-violet-200/70 dark:border-violet-500/20'
    };
  }
  if (n.includes('openai') || n.includes('gpt')) {
    return {
      tintBg: 'bg-slate-100 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700',
      renderCustom: () => (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-slate-900 dark:text-white fill-current" aria-hidden="true">
          <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.453l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
        </svg>
      )
    };
  }
  if (n.includes('claude') || n.includes('anthropic')) {
    return {
      src: 'https://cdn.simpleicons.org/anthropic/D97757',
      tintBg: 'bg-orange-50 dark:bg-orange-500/10 border-orange-200/70 dark:border-orange-500/20'
    };
  }

  // Voice AI & Telephony
  if (n.includes('retell')) {
    return {
      tintBg: 'bg-cyan-50 dark:bg-cyan-500/10 border-cyan-200/70 dark:border-cyan-500/20',
      renderCustom: () => (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 10v4" />
          <path d="M8 7v10" />
          <path d="M12 4v16" />
          <path d="M16 7v10" />
          <path d="M20 10v4" />
        </svg>
      )
    };
  }
  if (n.includes('vapi')) {
    return {
      tintBg: 'bg-teal-50 dark:bg-teal-500/10 border-teal-200/70 dark:border-teal-500/20',
      renderCustom: () => (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-teal-600 dark:text-teal-400 fill-current" aria-hidden="true">
          <path d="M3 5h3.6l5.4 11.4L17.4 5H21l-7.4 14.5h-3.2L3 5z" />
        </svg>
      )
    };
  }
  if (n.includes('elevenlabs')) {
    return {
      tintBg: 'bg-slate-100 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700',
      renderCustom: () => (
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-slate-900 dark:text-white fill-current" aria-hidden="true">
          <rect x="6" y="4" width="4" height="16" rx="1" />
          <rect x="14" y="4" width="4" height="16" rx="1" />
        </svg>
      )
    };
  }
  if (n.includes('deepgram')) {
    return {
      src: 'https://cdn.simpleicons.org/deepgram/13EF93',
      tintBg: 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200/70 dark:border-emerald-500/20'
    };
  }
  if (n.includes('twilio')) {
    return {
      tintBg: 'bg-red-50 dark:bg-red-500/10 border-red-200/70 dark:border-red-500/20',
      renderCustom: () => (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#F22F46] fill-current" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 17.2A7.2 7.2 0 1 1 19.2 12 7.2 7.2 0 0 1 12 19.2zm2.6-9.8a1.9 1.9 0 1 1-1.9-1.9 1.9 1.9 0 0 1 1.9 1.9zm0 5.2a1.9 1.9 0 1 1-1.9-1.9 1.9 1.9 0 0 1 1.9 1.9zm-5.2 0a1.9 1.9 0 1 1-1.9-1.9 1.9 1.9 0 0 1 1.9 1.9zm0-5.2a1.9 1.9 0 1 1-1.9-1.9 1.9 1.9 0 0 1 1.9 1.9z" />
        </svg>
      )
    };
  }

  // Databases & Vector Stores
  if (n.includes('airtable')) {
    return {
      src: 'https://cdn.simpleicons.org/airtable/18BFFF',
      tintBg: 'bg-sky-50 dark:bg-sky-500/10 border-sky-200/70 dark:border-sky-500/20'
    };
  }
  if (n.includes('supabase')) {
    return {
      src: 'https://cdn.simpleicons.org/supabase/3ECF8E',
      tintBg: 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200/70 dark:border-emerald-500/20'
    };
  }
  if (n.includes('pinecone') || n.includes('vector')) {
    return {
      tintBg: 'bg-cyan-50 dark:bg-cyan-500/10 border-cyan-200/70 dark:border-cyan-500/20',
      renderCustom: () => <Database size={17} className="text-cyan-600 dark:text-cyan-400" />
    };
  }

  // Calendars & Google Workspace
  if (n.includes('cal.com')) {
    return {
      tintBg: 'bg-slate-100 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700',
      renderCustom: () => (
        <span className="text-[11px] font-extrabold tracking-tight text-slate-900 dark:text-white font-sans">
          Cal.
        </span>
      )
    };
  }
  if (n.includes('calendly')) {
    return {
      src: 'https://cdn.simpleicons.org/calendly/006BFF',
      tintBg: 'bg-blue-50 dark:bg-blue-500/10 border-blue-200/70 dark:border-blue-500/20'
    };
  }
  if (n.includes('google calendar')) {
    return {
      src: 'https://cdn.simpleicons.org/googlecalendar/4285F4',
      tintBg: 'bg-blue-50 dark:bg-blue-500/10 border-blue-200/70 dark:border-blue-500/20'
    };
  }
  if (n.includes('gmail')) {
    return {
      src: 'https://cdn.simpleicons.org/gmail/EA4335',
      tintBg: 'bg-red-50 dark:bg-red-500/10 border-red-200/70 dark:border-red-500/20'
    };
  }
  if (n.includes('google drive')) {
    return {
      src: 'https://cdn.simpleicons.org/googledrive/4285F4',
      tintBg: 'bg-blue-50 dark:bg-blue-500/10 border-blue-200/70 dark:border-blue-500/20'
    };
  }
  if (n.includes('google sheets')) {
    return {
      src: 'https://cdn.simpleicons.org/googlesheets/34A853',
      tintBg: 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200/70 dark:border-emerald-500/20'
    };
  }
  if (n.includes('google forms')) {
    return {
      src: 'https://cdn.simpleicons.org/googleforms/7248B9',
      tintBg: 'bg-purple-50 dark:bg-purple-500/10 border-purple-200/70 dark:border-purple-500/20'
    };
  }

  // Maps & Geo
  if (n.includes('openstreetmap') || n.includes('osrm') || n.includes('nominatim')) {
    return {
      src: 'https://cdn.simpleicons.org/openstreetmap/7EBC6F',
      tintBg: 'bg-green-50 dark:bg-green-500/10 border-green-200/70 dark:border-green-500/20'
    };
  }

  // Languages & Web Frameworks
  if (n.includes('react router')) {
    return {
      src: 'https://cdn.simpleicons.org/reactrouter/CA4245',
      tintBg: 'bg-rose-50 dark:bg-rose-500/10 border-rose-200/70 dark:border-rose-500/20'
    };
  }
  if (n.includes('tanstack') || n.includes('react query')) {
    return {
      src: 'https://cdn.simpleicons.org/reactquery/FF4154',
      tintBg: 'bg-rose-50 dark:bg-rose-500/10 border-rose-200/70 dark:border-rose-500/20'
    };
  }
  if (n.includes('shadcn')) {
    return {
      src: 'https://cdn.simpleicons.org/shadcnui/0F172A',
      darkSrc: 'https://cdn.simpleicons.org/shadcnui/F8FAFC',
      tintBg: 'bg-slate-100 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700'
    };
  }
  if (n.includes('radix')) {
    return {
      src: 'https://cdn.simpleicons.org/radixui/161618',
      darkSrc: 'https://cdn.simpleicons.org/radixui/F8FAFC',
      tintBg: 'bg-slate-100 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700'
    };
  }
  if (n.includes('framer')) {
    return {
      src: 'https://cdn.simpleicons.org/framer/0055FF',
      darkSrc: 'https://cdn.simpleicons.org/framer/60A5FA',
      tintBg: 'bg-blue-50 dark:bg-blue-500/10 border-blue-200/70 dark:border-blue-500/20'
    };
  }
  if (n.includes('lucide')) {
    return {
      src: 'https://cdn.simpleicons.org/lucide/F56565',
      tintBg: 'bg-red-50 dark:bg-red-500/10 border-red-200/70 dark:border-red-500/20'
    };
  }
  if (n.includes('postgres')) {
    return {
      src: 'https://cdn.simpleicons.org/postgresql/4169E1',
      tintBg: 'bg-blue-50 dark:bg-blue-500/10 border-blue-200/70 dark:border-blue-500/20'
    };
  }
  if (n.includes('typescript')) {
    return {
      src: 'https://cdn.simpleicons.org/typescript/3178C6',
      tintBg: 'bg-blue-50 dark:bg-blue-500/10 border-blue-200/70 dark:border-blue-500/20'
    };
  }
  if (n.includes('javascript')) {
    return {
      src: 'https://cdn.simpleicons.org/javascript/F7DF1E',
      tintBg: 'bg-amber-50 dark:bg-amber-400/10 border-amber-200/70 dark:border-amber-400/25'
    };
  }
  if (n.includes('react')) {
    return {
      src: 'https://cdn.simpleicons.org/react/00B4D8',
      darkSrc: 'https://cdn.simpleicons.org/react/61DAFB',
      tintBg: 'bg-cyan-50 dark:bg-cyan-500/10 border-cyan-200/70 dark:border-cyan-500/20'
    };
  }
  if (n.includes('vite')) {
    return {
      src: 'https://cdn.simpleicons.org/vite/646CFF',
      tintBg: 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200/70 dark:border-indigo-500/20'
    };
  }
  if (n.includes('tailwind')) {
    return {
      src: 'https://cdn.simpleicons.org/tailwindcss/06B6D4',
      tintBg: 'bg-cyan-50 dark:bg-cyan-500/10 border-cyan-200/70 dark:border-cyan-500/20'
    };
  }
  if (n.includes('express')) {
    return {
      src: 'https://cdn.simpleicons.org/express/1E293B',
      darkSrc: 'https://cdn.simpleicons.org/express/F8FAFC',
      tintBg: 'bg-slate-100 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700'
    };
  }
  if (n.includes('node.js') || n.includes('nodejs')) {
    return {
      src: 'https://cdn.simpleicons.org/nodedotjs/5FA04E',
      tintBg: 'bg-green-50 dark:bg-green-500/10 border-green-200/70 dark:border-green-500/20'
    };
  }
  if (n.includes('three.js')) {
    return {
      src: 'https://cdn.simpleicons.org/threedotjs/1E293B',
      darkSrc: 'https://cdn.simpleicons.org/threedotjs/F8FAFC',
      tintBg: 'bg-slate-100 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700'
    };
  }
  if (n.includes('vercel')) {
    return {
      tintBg: 'bg-slate-100 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700',
      renderCustom: () => (
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-slate-900 dark:text-white fill-current" aria-hidden="true">
          <path d="M12 3L22 20H2L12 3z" />
        </svg>
      )
    };
  }
  if (n.includes('python')) {
    return {
      src: 'https://cdn.simpleicons.org/python/3776AB',
      tintBg: 'bg-blue-50 dark:bg-blue-500/10 border-blue-200/70 dark:border-blue-500/20'
    };
  }
  if (n.includes('scikit')) {
    return {
      src: 'https://cdn.simpleicons.org/scikitlearn/F7931E',
      tintBg: 'bg-orange-50 dark:bg-orange-500/10 border-orange-200/70 dark:border-orange-500/20'
    };
  }
  if (n.includes('playwright')) {
    return {
      src: 'https://cdn.simpleicons.org/playwright/2EAD33',
      tintBg: 'bg-green-50 dark:bg-green-500/10 border-green-200/70 dark:border-green-500/20'
    };
  }

  // Crawlers, UI Builders & Analytics
  if (n.includes('firecrawl')) {
    return {
      tintBg: 'bg-orange-50 dark:bg-orange-500/10 border-orange-200/70 dark:border-orange-500/20',
      renderCustom: () => <Flame size={17} className="text-orange-500" />
    };
  }
  if (n.includes('tavily')) {
    return {
      tintBg: 'bg-sky-50 dark:bg-sky-500/10 border-sky-200/70 dark:border-sky-500/20',
      renderCustom: () => <Search size={16} className="text-sky-600 dark:text-sky-400" />
    };
  }
  if (n.includes('lovable')) {
    return {
      tintBg: 'bg-rose-50 dark:bg-rose-500/10 border-rose-200/70 dark:border-rose-500/20',
      renderCustom: () => <Heart size={16} className="text-rose-500 fill-rose-500" />
    };
  }
  if (n.includes('recharts') || n.includes('dashboard') || n.includes('k-means') || n.includes('data science')) {
    return {
      tintBg: 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200/70 dark:border-indigo-500/20',
      renderCustom: () => <BarChart3 size={17} className="text-indigo-600 dark:text-indigo-400" />
    };
  }
  if (n.includes('voice')) {
    return {
      tintBg: 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200/70 dark:border-emerald-500/20',
      renderCustom: () => <Mic size={17} className="text-emerald-600 dark:text-emerald-400" />
    };
  }
  if (n.includes('crm')) {
    return {
      tintBg: 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200/70 dark:border-indigo-500/20',
      renderCustom: () => <Users size={17} className="text-indigo-600 dark:text-indigo-400" />
    };
  }
  if (n.includes('nlp')) {
    return {
      tintBg: 'bg-violet-50 dark:bg-violet-500/10 border-violet-200/70 dark:border-violet-500/20',
      renderCustom: () => <Sparkles size={17} className="text-violet-600 dark:text-violet-400" />
    };
  }
  if (n.includes('html')) {
    return {
      tintBg: 'bg-orange-50 dark:bg-orange-500/10 border-orange-200/70 dark:border-orange-500/20',
      renderCustom: () => <FileCode2 size={17} className="text-orange-600 dark:text-orange-400" />
    };
  }
  if (n.includes('val.town')) {
    return {
      tintBg: 'bg-blue-50 dark:bg-blue-500/10 border-blue-200/70 dark:border-blue-500/20',
      renderCustom: () => <Globe size={17} className="text-blue-600 dark:text-blue-400" />
    };
  }

  return {
    tintBg: 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800',
    renderCustom: () => <Cpu size={17} className="text-indigo-600 dark:text-indigo-400" />
  };
}

export const TechStackLogo: React.FC<{ name: string; darkMode?: boolean }> = ({ name, darkMode = true }) => {
  const [imgError, setImgError] = useState(false);
  const match = getLogoMatch(name);
  const imgSrc = darkMode && match.darkSrc ? match.darkSrc : match.src;

  return (
    <div
      className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
        match.tintBg || 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
      }`}
      aria-hidden="true"
    >
      {imgSrc && !imgError ? (
        <img
          src={imgSrc}
          alt={name}
          onError={() => setImgError(true)}
          className="w-5 h-5 object-contain"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ) : match.renderCustom ? (
        match.renderCustom()
      ) : (
        <Cpu size={17} className="text-indigo-600 dark:text-indigo-400" />
      )}
    </div>
  );
};
