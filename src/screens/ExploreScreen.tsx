import { ArrowRight, Globe } from 'lucide-react';
import { DESTINATIONS } from '../constants';

export default function ExploreScreen() {
  const featured = DESTINATIONS[0];

  return (
    <div className="space-y-16 pb-10">
      <section>
        <span className="text-tertiary font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Academic Excellence</span>
        <h2 className="font-manrope font-extrabold text-5xl text-primary leading-none tracking-tight mb-8">
          Choose Your <br/>Destination
        </h2>
        <div className="w-24 h-1.5 bg-tertiary"></div>
      </section>

      {/* Featured Destination */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 relative">
          <div className="aspect-[16/9] rounded-xl overflow-hidden shadow-2xl relative z-10">
            <img className="w-full h-full object-cover" src={featured.imageUrl} referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
            <div className="absolute bottom-8 left-8">
              <span className="bg-tertiary text-on-tertiary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-2 inline-block">Featured Destination</span>
              <h3 className="text-white font-manrope text-4xl font-bold">{featured.name}</h3>
            </div>
          </div>
          <div className="absolute -top-6 -left-6 w-full h-full bg-surface-container-high rounded-xl -z-10"></div>
        </div>
        <div className="lg:col-span-5 space-y-6">
          <h4 className="font-manrope text-2xl font-bold text-primary italic">Why study here?</h4>
          <p className="text-secondary leading-relaxed text-lg">
            {featured.description}
          </p>
          <div className="flex gap-8 pt-4">
            <div>
              <span className="block text-3xl font-bold text-primary">{featured.universityCount}</span>
              <span className="text-xs uppercase tracking-wider text-secondary">Top Tier Universities</span>
            </div>
            <div className="w-px h-12 bg-outline-variant/30"></div>
            <div>
              <span className="block text-3xl font-bold text-primary">2yr</span>
              <span className="text-xs uppercase tracking-wider text-secondary">Post-Study Visa</span>
            </div>
          </div>
          <button className="mt-4 bg-tertiary-container hover:bg-tertiary text-on-tertiary font-bold px-8 py-4 rounded-xl transition-all active:scale-95 shadow-lg shadow-tertiary/20 flex items-center gap-3">
            Explore {featured.name} Programs
            <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* Country Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {DESTINATIONS.slice(1).map((dest) => (
          <div key={dest.id} className="group bg-surface-container-lowest rounded-xl p-4 transition-all duration-300 hover:shadow-xl cursor-pointer border border-transparent hover:border-outline-variant/10">
            <div className="aspect-[4/5] rounded-xl overflow-hidden mb-6 relative">
              <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={dest.imageUrl} referrerPolicy="no-referrer" />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter">
                {dest.universityCount} Universities
              </div>
            </div>
            <h5 className="font-manrope text-xl font-bold text-primary mb-2">{dest.name}</h5>
            <p className="text-secondary text-sm line-clamp-2 mb-4">{dest.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-tertiary group-hover:underline">View Programs</span>
              <ArrowRight size={16} className="text-tertiary group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="bg-primary rounded-3xl p-12 relative overflow-hidden">
        <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto">
          <h3 className="font-manrope text-3xl font-bold text-white mb-6">Unsure where to start?</h3>
          <p className="text-secondary-fixed-dim text-lg mb-8">Our expert advisors are here to help you navigate the complex world of international admissions.</p>
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <input 
              className="flex-grow bg-white/10 border border-white/20 text-white placeholder-white/40 rounded-xl px-6 py-4 focus:ring-2 focus:ring-tertiary outline-none transition-all" 
              placeholder="Your Email Address" 
              type="text"
            />
            <button className="bg-tertiary text-on-tertiary font-bold px-8 py-4 rounded-xl hover:bg-tertiary-container transition-colors whitespace-nowrap">
              Free Consultation
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-tertiary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      </section>
    </div>
  );
}
