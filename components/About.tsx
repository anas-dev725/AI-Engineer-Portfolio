import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="mb-10 lg:mb-0 relative group">
             <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition duration-500"></div>
            <img 
              src="/assets/anas%20profile.jpeg" 
              alt="Muhammad Anas" 
              referrerPolicy="no-referrer"
              className="relative rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full object-cover transform transition duration-500 group-hover:scale-[1.02]"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                // Fallback to a placeholder if the specific image fails to load
                target.src = 'https://picsum.photos/600/600?grayscale'; 
              }}
            />
          </div>
          
          <div>
            <div className="inline-block px-3 py-1 bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-full text-sm font-semibold mb-4">
              Who I Am
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-6">About Me</h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed text-base sm:text-lg">
              <p>
                I’m an <strong className="text-indigo-600 dark:text-indigo-400 font-semibold">AI Automation & Voice Engineer</strong> obsessed with building systems that think, talk, and actually get things done. Over the past 1.5+ years, I’ve specialized in bridging visual workflow engines like <span className="font-semibold text-slate-800 dark:text-slate-100">n8n</span> and <span className="font-semibold text-slate-800 dark:text-slate-100">Make</span> with custom <span className="font-semibold text-slate-800 dark:text-slate-100">TypeScript microservices</span>, real-time voice telephony (<span className="font-semibold text-slate-800 dark:text-slate-100">Retell AI, Vapi</span>), and <span className="font-semibold text-slate-800 dark:text-slate-100">Supabase</span> backends.
              </p>
              <p>
                I build live production systems for businesses across <span className="font-semibold text-slate-800 dark:text-slate-100">Denmark, the Netherlands, the US (Texas & Florida), and the UAE</span>, shipping everything from 24/7 bilingual booking receptionists to real-time emergency trade dispatchers and automated real estate copilots.
              </p>
              <p>
                What I really love to do is take repetitive business operations that usually burn hours of human effort, like field dispatch triage, multi-turn sales calls, and CRM updates, and engineer them into <strong className="text-slate-900 dark:text-white font-semibold">low-latency AI pipelines that run 24/7</strong>.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-50 dark:bg-slate-800/80 p-5 rounded-xl border-l-4 border-indigo-500 shadow-sm border border-slate-200/50 dark:border-slate-700/50">
                <span className="block text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-1.5">Voice & Automation</span>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Retell AI, n8n, Make.com, ElevenLabs, Vapi
                </p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/80 p-5 rounded-xl border-l-4 border-purple-500 shadow-sm border border-slate-200/50 dark:border-slate-700/50">
                <span className="block text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-1.5">Backend & Models</span>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  TypeScript, React Native, Supabase, OpenAI, Claude
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;