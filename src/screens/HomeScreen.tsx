import { motion } from 'motion/react';
import { PROGRAMS, DESTINATIONS } from '../constants';
import ProgramCard from '../components/ProgramCard';
import { ArrowRight, Headphones, CheckSquare, Wallet } from 'lucide-react';

interface HomeScreenProps {
  onNavigate: (screen: string, id?: string) => void;
}

export default function HomeScreen({ onNavigate }: HomeScreenProps) {
  return (
    <div className="space-y-10 pb-10">
      {/* Hero Section */}
      <section className="relative">
        <div className="bg-primary-container rounded-[2rem] p-8 overflow-hidden relative min-h-[220px] flex flex-col justify-center">
          <div className="relative z-10 max-w-[65%]">
            <h1 className="font-manrope font-extrabold text-3xl text-white tracking-tight leading-tight">
              Start your journey abroad.
            </h1>
            <p className="text-secondary-fixed-dim mt-3 text-sm font-medium">
              Global expertise for the ambitious scholar.
            </p>
          </div>
          <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-tertiary/20 rounded-full blur-3xl"></div>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 w-32 h-40 opacity-90 rounded-2xl overflow-hidden transform rotate-6 shadow-2xl">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYCA3zlu_AviqAWUjTZtf8V5W1wE8rr3iUbzKZbV6lEGZzgOIqTyPQDD31Y9IUQuaMOnLotaaJDBAzv83-CjXfbES9TzfcEba26EUXvVRuKQ4vTgRviquQwxdSAJKQpb8u2epRHvhX0I4k4ZclvLKxQh85ip_e-O6eOcrKjvK4aN46MG36jtjjSBEq3ORbpEEZWSpKcXhHS0mF3AGXStq5n0vMUk_jrIAn1F6IKk1mx8lJNdXeOXv5DmjLcCKsCyxDjJR8R2EDqfQw"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="grid grid-cols-2 gap-4">
        <div className="col-span-2 bg-tertiary-container/10 p-5 rounded-xl flex items-center justify-between group cursor-pointer hover:bg-tertiary-container/20 transition-all">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-tertiary flex items-center justify-center text-white">
              <Headphones size={20} />
            </div>
            <div>
              <h3 className="font-manrope font-bold text-primary">Talk to an expert</h3>
              <p className="text-xs text-secondary">Free consultation session</p>
            </div>
          </div>
          <ArrowRight size={20} className="text-tertiary group-hover:translate-x-1 transition-transform" />
        </div>
        <div className="bg-surface-container-low p-5 rounded-xl space-y-3">
          <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center text-white">
            <CheckSquare size={18} />
          </div>
          <h3 className="font-manrope font-bold text-sm text-primary">Document Checklist</h3>
        </div>
        <div className="bg-surface-container-low p-5 rounded-xl space-y-3">
          <div className="w-10 h-10 rounded-lg bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
            <Wallet size={18} />
          </div>
          <h3 className="font-manrope font-bold text-sm text-primary">Scholarships</h3>
        </div>
      </section>

      {/* Top Destinations */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h2 className="font-manrope font-extrabold text-2xl text-primary tracking-tight">Top Destinations</h2>
          <button onClick={() => onNavigate('explore')} className="text-xs font-bold text-secondary uppercase tracking-widest">See All</button>
        </div>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar -mx-6 px-6">
          {DESTINATIONS.map((dest) => (
            <div key={dest.id} className="flex-shrink-0 w-40 space-y-2">
              <div className="h-48 rounded-2xl overflow-hidden relative group cursor-pointer">
                <img 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  src={dest.imageUrl}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <span className="absolute bottom-3 left-3 text-white font-bold">{dest.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Programs */}
      <section className="space-y-8">
        <div className="space-y-4">
          <h2 className="font-manrope font-extrabold text-xl text-primary border-l-4 border-tertiary pl-4">Featured Programs</h2>
          <div className="grid grid-cols-1 gap-4">
            {PROGRAMS.slice(0, 3).map((program) => (
              <ProgramCard 
                key={program.id} 
                program={program} 
                onViewDetails={(id) => onNavigate('details', id)} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Country */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h2 className="font-manrope font-extrabold text-xl text-primary border-l-4 border-tertiary pl-4">Browse by Country</h2>
          <button onClick={() => onNavigate('explore')} className="text-xs font-bold text-secondary uppercase tracking-widest">See All</button>
        </div>
        <div className="flex gap-6 overflow-x-auto hide-scrollbar -mx-6 px-6 py-2">
          {DESTINATIONS.map((dest) => (
            <div key={dest.id} className="flex flex-col items-center gap-2 flex-shrink-0">
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-surface-container-high shadow-sm">
                <img className="w-full h-full object-cover" src={dest.imageUrl} referrerPolicy="no-referrer" />
              </div>
              <span className="text-xs font-bold text-primary">{dest.name}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
