import Image from 'next/image';
import GlobeImage from '@/images/globe.png';

const Hero = () => {
  const trendingTags = ['Product Designer', 'AI Engineering', 'Dev-ops Engineer'];

  const stats = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="2" y="7" width="20" height="14" rx="2" strokeWidth="1.5" />
          <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" strokeWidth="1.5" />
        </svg>
      ),
      value: '50K',
      label: 'Active Jobs',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="1.5" />
          <path d="M3 9h18M9 21V9" strokeWidth="1.5" />
        </svg>
      ),
      value: '12K',
      label: 'Companies',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" strokeWidth="1.5" />
          <path strokeLinecap="round" strokeWidth="1.5" d="m21 21-4.35-4.35" />
        </svg>
      ),
      value: '2M',
      label: 'Job Seekers',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" strokeWidth="1.5" />
        </svg>
      ),
      value: '97%',
      label: 'Satisfaction Rate',
    },
  ];

  return (
    <section className="relative bg-[#0B0C10] mb-10 text-white pt-24 pb-0 overflow-hidden flex flex-col items-center justify-center min-h-screen w-full">

      {/* Globe as full hero background */}
      <Image
        src={GlobeImage}
        alt=""
        fill
        className="object-cover object-center"
        priority
      />

      {/* Dark overlay so text stays readable */}
      <div className="absolute inset-0 bg-[#0B0C10]/60 z-[1]" />

      {/* Top Badge */}
      <div className="relative z-10 flex items-center gap-2 bg-[#1F2229] border border-gray-800 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider text-gray-400 uppercase mb-6">
        <span className="inline-flex items-center justify-center w-5 h-5 bg-orange-500 rounded-sm text-[11px]">💼</span>
        <span>50,000+ New Jobs This Month</span>
      </div>

      {/* Hero Headings */}
      <div className="relative z-10 text-center max-w-4xl px-6 mb-8">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
          Find Your Dream Job Today
        </h1>
        <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
          HireLoop connects top talent with world-class companies. Browse thousands of
          curated opportunities and land your next role — faster.
        </p>
      </div>

      {/* Dual Search Bar */}
      <div className="relative z-10 w-full max-w-4xl px-6 mb-5">
        <div className="bg-[#12141C] border border-gray-800 p-2 rounded-full flex flex-col md:flex-row items-center gap-2 shadow-2xl">

          {/* Job Title Input */}
          <div className="flex items-center gap-3 pl-4 w-full md:border-r border-gray-800 pb-2 md:pb-0 pr-4">
            <svg className="w-5 h-5 text-gray-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" strokeWidth="2" />
              <path strokeLinecap="round" strokeWidth="2" d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Job title, skill or company"
              className="bg-transparent w-full focus:outline-none text-sm placeholder-gray-500 text-white"
            />
          </div>

          {/* Location Input */}
          <div className="flex items-center gap-3 pl-4 w-full pb-2 md:pb-0">
            <svg className="w-5 h-5 text-gray-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657 13.414 20.9a2 2 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
            </svg>
            <input
              type="text"
              placeholder="Location or Remote"
              className="bg-transparent w-full focus:outline-none text-sm placeholder-gray-500 text-white"
            />
          </div>

          {/* Search Button */}
          <button className="w-full md:w-auto bg-[#4F46E5] hover:bg-indigo-700 transition-colors px-7 py-3.5 rounded-full text-white flex items-center justify-center font-medium shrink-0 text-sm">
            Search Jobs
          </button>
        </div>
      </div>

      {/* Trending Tags */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-2 text-xs text-gray-500 mb-16 px-6">
        <span>Trending Position:</span>
        {trendingTags.map((tag) => (
          <button
            key={tag}
            className="bg-[#161922] hover:bg-gray-800 border border-gray-800 text-gray-300 px-3 py-1 rounded-full transition-colors"
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Globe Overlay Text */}
      <div className="relative z-10 text-center px-6 max-w-lg mb-8">
        <h3 className="text-xl md:text-2xl font-semibold mb-1">
          Assisting over <span className="text-indigo-400">15,000 job seekers</span>
        </h3>
        <p className="text-gray-400 text-sm">find their dream positions.</p>
      </div>

      {/* Stats Cards — flush to bottom, no padding */}
     <div className="relative z-10 w-full max-w-7xl px-6 grid grid-cols-2 gap-4 md:grid-cols-4 mt-auto">
  {stats.map((stat, i) => (
    <div
      key={stat.label}
      className={`bg-linear-to-t from-[#2a2d35] to-black backdrop-blur-sm p-5 flex flex-col rounded-2xl gap-5 ${
        i < stats.length - 1 ? 'border-r border-gray-800' : ''
      } ${i < 2 ? 'border-b md:border-b-0 border-gray-800' : ''}`}
    >
      <div className="text-gray-500">{stat.icon}</div>
      <div>
        <p className="text-3xl font-bold">{stat.value}</p>
        <p className="text-xl text-gray-500 mt-0.5">{stat.label}</p>
      </div>
    </div>
  ))}
</div>

    </section>
  );
};

export default Hero;