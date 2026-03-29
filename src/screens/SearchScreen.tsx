import { useState } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import { PROGRAMS, DESTINATIONS } from '../constants';
import ProgramCard from '../components/ProgramCard';

interface SearchScreenProps {
  onNavigate: (screen: string, id?: string) => void;
}

export default function SearchScreen({ onNavigate }: SearchScreenProps) {
  const [activeDegree, setActiveDegree] = useState('Bachelor');
  
  const degrees = ['Bachelor', 'Master', 'Doctorate'];
  const fields = ['Business', 'Engineering', 'Arts', 'Medicine'];

  return (
    <div className="space-y-10 pb-10">
      <section className="space-y-6">
        <h2 className="text-4xl font-extrabold font-manrope tracking-tight text-primary">Find Your Future</h2>
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-outline">
            <SearchIcon size={20} />
          </div>
          <input 
            className="w-full bg-surface-container-lowest border-none py-4 pl-12 pr-4 rounded-xl shadow-[0_20px_40px_rgba(0,21,42,0.05)] focus:ring-2 focus:ring-primary/10 transition-all font-medium placeholder:text-outline/50 outline-none" 
            placeholder="Search programs or universities..." 
            type="text"
          />
        </div>
      </section>

      <section className="space-y-6">
        {/* Degree Type */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
          {degrees.map((d) => (
            <button
              key={d}
              onClick={() => setActiveDegree(d)}
              className={`whitespace-nowrap px-5 py-2 rounded-full font-semibold text-sm transition-all ${
                activeDegree === d 
                  ? 'bg-primary text-on-primary shadow-lg shadow-primary/10' 
                  : 'bg-surface-container-high text-secondary hover:bg-surface-container-highest'
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        {/* Country Grid */}
        <div className="flex justify-between items-baseline mb-4 px-1">
          <h4 className="text-[10px] font-bold text-secondary tracking-[0.2em] uppercase">Popular Destinations</h4>
          <button onClick={() => onNavigate('explore')} className="text-[10px] font-bold text-tertiary uppercase tracking-wider hover:underline transition-all">See All Countries</button>
        </div>
        <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
          {DESTINATIONS.map((dest) => (
            <div key={dest.id} className="relative flex-shrink-0 w-32 h-24 rounded-xl overflow-hidden group cursor-pointer border-2 border-transparent hover:border-tertiary transition-all shadow-md">
              <img className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={dest.imageUrl} referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-primary/30 group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                <span className="text-white font-bold tracking-widest text-[10px] uppercase shadow-sm">{dest.name}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Fields of Study */}
        <div className="flex flex-wrap gap-2">
          {fields.map((f) => (
            <span key={f} className="px-4 py-1.5 rounded-lg bg-surface-container-low border border-outline-variant/30 text-xs font-bold text-secondary tracking-wide uppercase">
              {f}
            </span>
          ))}
        </div>
      </section>

      <section className="space-y-10">
        <div className="flex justify-between items-baseline">
          <h3 className="text-xs font-bold text-secondary tracking-[0.2em] uppercase">Recommended for you</h3>
          <span className="text-xs text-outline font-medium">124 Results</span>
        </div>
        
        <div className="space-y-6">
          {PROGRAMS.map((program) => (
            <ProgramCard 
              key={program.id} 
              program={program} 
              onViewDetails={(id) => onNavigate('details', id)} 
            />
          ))}
        </div>

        {/* Editorial Card */}
        <div className="relative bg-primary text-white rounded-3xl p-8 overflow-hidden">
          <div className="relative z-10 w-2/3">
            <h5 className="text-2xl font-bold font-manrope mb-4">Premium Admissions Consulting</h5>
            <p className="text-sm text-secondary-fixed-dim leading-relaxed mb-6">Expert guidance for Ivy League applications. 94% success rate in 2023.</p>
            <button className="bg-tertiary-fixed text-on-tertiary-fixed px-6 py-3 rounded-xl font-bold text-sm tracking-wide">LEARN MORE</button>
          </div>
          <img 
            className="absolute top-0 -right-10 w-1/2 h-full object-cover opacity-40 mix-blend-overlay" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjjE3GQpKzx07FCSyILBgz-9hoNmeJnSza5i28s59_z-aeE-Jzair-3o6ylzHnmEFT0gNTUC9hZZ3M_2zkf3U0YaI7uXKROfkFWQ4q34NODY2U1lieNpZNeMdDv6gEo7A04kr-vzIXlKoWqkbV-hNrT46w7Lm9z4FijHAGtf7_Fi_ez-xwwtk2jMUzgJ1Qzevh_WNuB3FV3YrhQOmkIa4UBfY-zNmn7b2eKDhn2LW-I3J4RQmzFzbt2msZUg9pf2qVfvZpcoPHKrmN"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>
    </div>
  );
}
