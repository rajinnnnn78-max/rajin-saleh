import { Search, Menu, Star, Landmark, Globe } from 'lucide-react';

export default function MapScreen() {
  const subcontinents = ['Europe', 'North America', 'East Asia', 'South Asia', 'Oceania'];

  return (
    <div className="pb-32 -mx-6">
      {/* Top Bar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-outline-variant/10">
        <div className="flex items-center justify-between px-6 py-3 w-full">
          <div className="flex items-center gap-4">
            <button className="text-primary hover:bg-surface-container transition-colors p-2 rounded-full active:scale-95">
              <Menu size={20} />
            </button>
            <h1 className="font-manrope font-bold tracking-tight text-lg text-primary">Explore Destinations</h1>
          </div>
          <div className="w-8 h-8 rounded-full overflow-hidden border border-outline-variant/30">
            <img 
              alt="User Profile" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIVNfxMcRBspco-aKtmTpy1yxODAfJz9xh1k0C4S6Tsp11n3eQlWpy7waK_OvjF1R27egIqgmd6ly_P3m3xD8S-Mz_sIIWbwT2QJywpVnjMfJB1pu_c0_fLwRuHnssHjdNuMN-0PuJ5Vh2Ll7ChAShFQP26HbShyBGjPe0_UVEHIoIh2YSk5EvtIDdU5hW9W5IoH6_9KDsOkaeselIOfrnEalysBrxGIKaqvS7qiNloLXW7bJDMhjO41ag8XsW7H4wYMd24wFoycNV"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </header>

      <main className="pt-20 space-y-8">
        {/* Search */}
        <section className="px-6">
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search size={20} className="text-outline" />
            </div>
            <input 
              className="w-full bg-surface-container-low border-none rounded-xl py-4 pl-12 pr-4 text-primary placeholder:text-outline focus:ring-2 focus:ring-primary transition-all outline-none" 
              placeholder="Search countries, universities..." 
              type="text"
            />
          </div>
          
          {/* Subcontinent Chips */}
          <div className="flex gap-3 overflow-x-auto py-6 hide-scrollbar -mx-6 px-6">
            {subcontinents.map((s, i) => (
              <button 
                key={s}
                className={`flex-shrink-0 px-6 py-2.5 rounded-full font-medium transition-all active:scale-95 ${
                  i === 0 ? 'bg-primary text-white shadow-md' : 'bg-surface-container-highest text-secondary hover:bg-surface-variant'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </section>

        {/* Interactive Map Canvas */}
        <div className="relative px-4 h-[450px]">
          <div className="w-full h-full rounded-[2.5rem] overflow-hidden bg-primary-container relative shadow-2xl">
            <img 
              className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1NFfIhAiV4r_ArWsMgqnEb5MXCak3C87_E7lerW7ShBtkTVrKFLUGPrBgp_r7YH2oyQ65DBO0z_-t76HoFJRQUQ-R-eHQoi7xkGOjFJIawCndJ7oKlP9h01yIc-h29ZKtYWtRb78i51bUhA6EhZNVRIxKzMlaUZkIrLaxYYPu0p8yqfwFzGNXlfmeUPZVdkpyFHyY31FeVVssUxi-C_vPTDvMZVhHzcqHgl5UIhkVtHlYofLJcOu5NBhlr2rfNesipAu-MjaAAAlp"
              referrerPolicy="no-referrer"
            />
            
            {/* Markers */}
            <div className="absolute top-[25%] left-[35%] group">
              <div className="relative flex items-center justify-center">
                <div className="absolute w-8 h-8 bg-tertiary/20 rounded-full animate-ping"></div>
                <div className="w-4 h-4 bg-tertiary border-2 border-white rounded-full z-10 shadow-lg group-hover:scale-125 transition-transform cursor-pointer"></div>
              </div>
            </div>
            <div className="absolute top-[32%] left-[48%] group">
              <div className="relative flex items-center justify-center">
                <div className="absolute w-8 h-8 bg-tertiary/20 rounded-full animate-ping"></div>
                <div className="w-4 h-4 bg-tertiary border-2 border-white rounded-full z-10 shadow-lg group-hover:scale-125 transition-transform cursor-pointer"></div>
              </div>
            </div>

            {/* Contextual Floating Info */}
            <div className="absolute top-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-white">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-widest font-semibold opacity-70">Currently Viewing</span>
                <span className="font-manrope font-extrabold text-xl">Western Europe</span>
              </div>
            </div>
          </div>
        </div>

        {/* Region Card */}
        <section className="px-6 -mt-12 relative z-10">
          <div className="bg-surface-container-lowest rounded-[2rem] p-8 shadow-[0_20px_50px_rgba(0,21,42,0.1)] border border-outline-variant/10">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="font-manrope font-extrabold text-2xl text-primary leading-tight">Europe: 15+ Destinations</h2>
                <p className="text-secondary text-sm mt-1">High-ranking universities with premium research facilities.</p>
              </div>
              <Star size={32} className="text-tertiary fill-tertiary" />
            </div>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-surface-container-low p-4 rounded-2xl">
                <span className="text-[10px] font-bold text-secondary uppercase tracking-tighter">Top Pick</span>
                <p className="font-bold text-primary mt-1">Oxford, UK</p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-2xl">
                <span className="text-[10px] font-bold text-secondary uppercase tracking-tighter">Trending</span>
                <p className="font-bold text-primary mt-1">Berlin, DE</p>
              </div>
            </div>
            <button className="w-full bg-tertiary-container py-4 rounded-xl text-on-tertiary-container font-bold text-center hover:shadow-lg transition-all active:scale-95">
              See All Europe Destinations
            </button>
          </div>
        </section>

        {/* Highlights */}
        <section className="px-8 pb-12 space-y-6">
          <h3 className="font-manrope font-bold text-lg text-primary">Regional Highlights</h3>
          <div className="space-y-6">
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center flex-shrink-0">
                <Landmark size={20} className="text-on-primary-container" />
              </div>
              <div>
                <h4 className="font-bold text-primary">Academic Excellence</h4>
                <p className="text-xs text-secondary leading-relaxed">Home to 40% of the world's top 100 universities.</p>
              </div>
            </div>
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center flex-shrink-0">
                <Globe size={20} className="text-on-primary-container" />
              </div>
              <div>
                <h4 className="font-bold text-primary">Cultural Diversity</h4>
                <p className="text-xs text-secondary leading-relaxed">Immerse yourself in centuries of history and art.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
