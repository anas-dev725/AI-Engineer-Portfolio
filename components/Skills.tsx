import React from 'react';
import { Cpu } from 'lucide-react';

interface Skill {
  name: string;
  category: string;
  icon?: string; // URL for light mode / default logo
  darkIcon?: string; // Optional URL for dark mode monochrome logos
  roundedIcon?: boolean; // Optional subtle rounding for square app icon marks
  fallbackIcon?: React.ReactNode; // Official inline SVG mark / fallback
  color: string;
}

const skillsData: Skill[] = [
  // Automation & No-Code
  { 
    name: 'n8n', 
    category: 'Automation', 
    icon: 'https://cdn.simpleicons.org/n8n/EA4B71',
    color: 'border-pink-500' 
  },
  { 
    name: 'Make.com', 
    category: 'Automation', 
    icon: 'https://cdn.simpleicons.org/make/6D00CC',
    darkIcon: 'https://cdn.simpleicons.org/make/A855F7',
    color: 'border-purple-600' 
  },
  { 
    name: 'Zapier', 
    category: 'Automation', 
    icon: 'https://cdn.simpleicons.org/zapier/FF4A00',
    color: 'border-orange-500' 
  },
  { 
    name: 'Antigravity', 
    category: 'AI Platform', 
    icon: '/assets/logos/antigravity.svg',
    color: 'border-indigo-500' 
  },
  { 
    name: 'Playwright', 
    category: 'Automation', 
    icon: '/assets/logos/playwright.svg',
    color: 'border-green-500' 
  },
  { 
    name: 'Lovable', 
    category: 'No-Code', 
    icon: '/assets/logos/lovable.svg',
    color: 'border-rose-500' 
  },
  { 
    name: 'Bolt', 
    category: 'No-Code', 
    icon: '/assets/logos/bolt.svg',
    roundedIcon: true,
    color: 'border-yellow-400' 
  },
  
  // GenAI
  { 
    name: 'OpenAI', 
    category: 'GenAI', 
    fallbackIcon: (
      <svg role="img" viewBox="0 0 24 24" className="w-8 h-8 md:w-9 md:h-9 text-slate-900 dark:text-white fill-current" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.453l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/>
      </svg>
    ),
    color: 'border-slate-800 dark:border-white' 
  },
  { 
    name: 'Google AI', 
    category: 'GenAI', 
    icon: 'https://cdn.simpleicons.org/googlegemini/4285F4',
    color: 'border-blue-500' 
  },
  { 
    name: 'Claude', 
    category: 'GenAI', 
    icon: 'https://cdn.simpleicons.org/claude/D97757',
    color: 'border-orange-500' 
  },
  {
    name: 'Perplexity',
    category: 'GenAI',
    icon: 'https://cdn.simpleicons.org/perplexity/1FB8CD',
    color: 'border-teal-500'
  },

  // Voice AI
  { 
    name: 'Retell AI', 
    category: 'Voice AI', 
    fallbackIcon: (
      <svg role="img" viewBox="0 0 20 20" className="w-8 h-8 md:w-9 md:h-9 text-[#1A1B45] dark:text-white fill-current" xmlns="http://www.w3.org/2000/svg" aria-label="Retell AI">
        <path d="M7.127 16.262C8.13 16.262 8.943 17.099 8.943 18.131C8.943 19.163 8.13 20 7.127 20C6.124 20 5.31 19.163 5.31 18.131C5.31 17.099 6.123 16.262 7.127 16.262ZM12.319 16.262C13.323 16.262 14.137 17.098 14.137 18.131C14.137 19.163 13.323 20 12.319 20C11.316 20 10.503 19.163 10.503 18.131C10.503 17.099 11.316 16.262 12.319 16.262ZM1.817 10.804C2.821 10.804 3.634 11.641 3.634 12.673C3.634 13.705 2.821 14.542 1.817 14.542C0.814 14.542 0 13.705 0 12.673C0 11.641 0.814 10.804 1.817 10.804ZM17.625 10.804C18.628 10.804 19.442 11.641 19.442 12.673C19.442 13.705 18.628 14.542 17.625 14.542C16.622 14.542 15.809 13.705 15.809 12.673C15.809 11.641 16.622 10.804 17.625 10.804ZM1.817 5.457C2.821 5.457 3.634 6.294 3.634 7.326C3.634 8.358 2.821 9.195 1.817 9.195C0.814 9.195 0 8.358 0 7.326C0 6.294 0.814 5.457 1.817 5.457ZM17.625 5.457C18.628 5.457 19.442 6.294 19.442 7.326C19.442 8.358 18.628 9.195 17.625 9.195C16.622 9.195 15.809 8.358 15.809 7.326C15.809 6.294 16.622 5.457 17.625 5.457ZM7.127 0C8.13 0 8.943 0.837 8.943 1.869C8.943 2.901 8.13 3.738 7.127 3.738C6.123 3.738 5.31 2.901 5.31 1.869C5.31 0.837 6.123 0 7.127 0ZM12.319 0C13.323 0 14.137 0.837 14.137 1.869C14.137 2.901 13.323 3.738 12.319 3.738C11.316 3.738 10.503 2.901 10.503 1.869C10.503 0.837 11.316 0 12.319 0Z" />
      </svg>
    ),
    color: 'border-cyan-500' 
  },
  { 
    name: 'Vapi', 
    category: 'Voice AI', 
    icon: '/assets/logos/vapi.png',
    roundedIcon: true,
    color: 'border-purple-500' 
  },
  { 
    name: 'ElevenLabs', 
    category: 'Voice AI', 
    icon: 'https://cdn.simpleicons.org/elevenlabs/0F172A',
    darkIcon: 'https://cdn.simpleicons.org/elevenlabs/FFFFFF',
    color: 'border-slate-500' 
  },

  // Backend / Development
  { 
    name: 'Python', 
    category: 'Development', 
    icon: 'https://cdn.simpleicons.org/python/3776AB',
    color: 'border-blue-400' 
  },
  { 
    name: 'Sanity', 
    category: 'Development', 
    icon: 'https://cdn.simpleicons.org/sanity/F03E2F',
    color: 'border-red-400' 
  },
  { 
    name: 'Replit AI', 
    category: 'Development', 
    icon: 'https://cdn.simpleicons.org/replit/F26207', 
    color: 'border-orange-500' 
  },
  { 
    name: 'Supabase', 
    category: 'Development', 
    icon: 'https://cdn.simpleicons.org/supabase/3ECF8E',
    color: 'border-emerald-500' 
  },
  { 
    name: 'Twilio', 
    category: 'Development', 
    icon: '/assets/logos/twilio.svg',
    color: 'border-red-500' 
  },
  
  // Tools
  { 
    name: 'Cursor', 
    category: 'Tools', 
    icon: 'https://cdn.simpleicons.org/cursor/0F172A',
    darkIcon: 'https://cdn.simpleicons.org/cursor/FFFFFF',
    color: 'border-slate-800' 
  },
  { 
    name: 'HubSpot', 
    category: 'Tools', 
    icon: 'https://cdn.simpleicons.org/hubspot/FF7A59',
    color: 'border-orange-600' 
  },
  { 
    name: 'Slack', 
    category: 'Tools', 
    icon: '/assets/logos/slack.svg',
    color: 'border-fuchsia-800' 
  },
  { 
    name: 'Notion', 
    category: 'Tools', 
    icon: 'https://cdn.simpleicons.org/notion/0F172A',
    darkIcon: 'https://cdn.simpleicons.org/notion/FFFFFF',
    color: 'border-slate-800' 
  },
  { 
    name: 'Airtable', 
    category: 'Tools', 
    icon: 'https://cdn.simpleicons.org/airtable/18BFFF',
    color: 'border-blue-400' 
  }
];

const SkillIcon: React.FC<{ skill: Skill }> = ({ skill }) => {
  const [imgError, setImgError] = React.useState(false);

  if (skill.icon && !imgError) {
    const imgClass = `w-8 h-8 md:w-10 md:h-10 object-contain ${skill.roundedIcon ? 'rounded-lg' : ''}`;

    if (skill.darkIcon) {
      return (
        <>
          <img 
            src={skill.icon} 
            alt={skill.name} 
            onError={() => setImgError(true)}
            className={`${imgClass} dark:hidden`} 
            referrerPolicy="no-referrer"
          />
          <img 
            src={skill.darkIcon} 
            alt={skill.name} 
            onError={() => setImgError(true)}
            className={`${imgClass} hidden dark:block`} 
            referrerPolicy="no-referrer"
          />
        </>
      );
    }

    return (
      <img 
        src={skill.icon} 
        alt={skill.name} 
        onError={() => setImgError(true)}
        className={imgClass} 
        referrerPolicy="no-referrer"
      />
    );
  }

  if (skill.fallbackIcon) {
    return <>{skill.fallbackIcon}</>;
  }

  return <Cpu size={28} className="text-indigo-500" />;
};

const Skills: React.FC = () => {
  // Split skills into two rows for the marquee effect
  const midPoint = Math.ceil(skillsData.length / 2);
  const firstRow = skillsData.slice(0, midPoint);
  const secondRow = skillsData.slice(midPoint);
  
  const displayRows = [firstRow, secondRow];

  return (
    <section id="skills" className="py-24 bg-white dark:bg-slate-900 overflow-hidden relative">
      <div className="absolute inset-0 bg-dot-pattern opacity-30 dark:opacity-10 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 relative z-10 text-center">
        <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
          Technical <span className="text-indigo-600 dark:text-indigo-400">Expertise</span>
        </h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
          I love working with AI and automation tools to turn ideas into real-world solutions that businesses can rely on.
        </p>
      </div>

      <div className="relative w-full overflow-hidden space-y-6 py-4">
        {/* Left Fade */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-white dark:from-slate-900 to-transparent z-20 pointer-events-none"></div>
        {/* Right Fade */}
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-white dark:from-slate-900 to-transparent z-20 pointer-events-none"></div>

        {displayRows.map((rowItems, rowIndex) => (
          <div 
            key={rowIndex} 
            className="flex w-full"
          >
            {/* 
               rowIndex % 2 === 0 ? 'animate-scroll' : 'animate-scroll-reverse'
               This alternates direction.
            */}
            <div 
              className={`flex gap-4 whitespace-nowrap ${
                 rowIndex % 2 === 0 ? 'animate-scroll' : 'animate-scroll-reverse'
              } hover:[animation-play-state:paused] will-change-transform`}
            >
              {/* Render items multiple times to create the seamless infinite loop */}
              {[...rowItems, ...rowItems, ...rowItems, ...rowItems].map((skill, idx) => (
                <div
                  key={`${skill.name}-${idx}`}
                  className={`
                    inline-flex flex-col items-center justify-center
                    w-28 h-28 md:w-36 md:h-36 
                    bg-white dark:bg-slate-800/80 
                    border-2 ${skill.color} border-opacity-20 dark:border-opacity-30
                    rounded-2xl
                    shadow-sm
                    transform transition-transform duration-300
                    hover:scale-105 hover:bg-slate-50 dark:hover:bg-slate-800
                    group cursor-pointer
                    mx-2
                  `}
                >
                  <div className="mb-3 p-2 bg-slate-50 dark:bg-slate-900 rounded-xl group-hover:shadow-inner transition-shadow flex items-center justify-center min-w-12 min-h-12">
                    <SkillIcon skill={skill} />
                  </div>
                  <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm md:text-base">{skill.name}</h3>
                  <span className="text-[10px] md:text-xs text-slate-500 dark:text-slate-400 font-medium bg-slate-100 dark:bg-slate-700/50 px-2 py-0.5 rounded-full mt-2">
                    {skill.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;