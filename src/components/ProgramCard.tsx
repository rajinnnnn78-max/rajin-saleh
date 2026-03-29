import React from 'react';
import { Heart, CreditCard, Calendar, Star } from 'lucide-react';
import { Program } from '../types';
import { motion } from 'motion/react';

interface ProgramCardProps {
  program: Program;
  onViewDetails?: (id: string) => void;
}

const ProgramCard: React.FC<ProgramCardProps> = ({ program, onViewDetails }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,21,42,0.03)] border border-white group"
    >
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-tertiary uppercase tracking-widest">{program.university}</p>
            <h4 className="text-xl font-bold font-manrope text-primary leading-tight group-hover:text-tertiary transition-colors">
              {program.title}
            </h4>
          </div>
          <button className="text-outline hover:text-red-500 transition-colors">
            <Heart size={20} fill={program.isElite ? 'currentColor' : 'none'} className={program.isElite ? 'text-tertiary' : ''} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 py-4 border-y border-outline-variant/10">
          <div className="flex items-center gap-3">
            <CreditCard size={18} className="text-secondary" />
            <div>
              <p className="text-[10px] text-outline uppercase font-bold tracking-tighter">Tuition</p>
              <p className="text-sm font-semibold text-primary">{program.tuition}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Calendar size={18} className="text-secondary" />
            <div>
              <p className="text-[10px] text-outline uppercase font-bold tracking-tighter">Intake</p>
              <p className="text-sm font-semibold text-primary">{program.intake}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          {program.students ? (
            <div className="flex -space-x-2">
              {program.students.map((s, i) => (
                <div 
                  key={i} 
                  className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold ${
                    i === 0 ? 'bg-secondary-container' : i === 1 ? 'bg-primary-fixed' : 'bg-surface-container-highest'
                  }`}
                >
                  {s}
                </div>
              ))}
            </div>
          ) : program.tags ? (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-secondary bg-secondary-container/30 px-3 py-1 rounded-full">
                {program.tags[0]}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Star size={14} className="text-tertiary fill-tertiary" />
              <span className="text-xs font-bold text-primary">Elite Ranking</span>
            </div>
          )}
          
          <button 
            onClick={() => onViewDetails?.(program.id)}
            className="px-6 py-2.5 bg-primary text-on-primary rounded-lg text-xs font-bold tracking-wider hover:bg-primary/90 transition-all active:scale-95"
          >
            VIEW DETAILS
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProgramCard;
