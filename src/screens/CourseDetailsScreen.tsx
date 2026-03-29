import { ArrowLeft, Share2, CreditCard, Clock, MapPin, Check, School, Award, ArrowRight } from 'lucide-react';
import { PROGRAMS } from '../constants';

interface CourseDetailsScreenProps {
  programId: string;
  onBack: () => void;
}

export default function CourseDetailsScreen({ programId, onBack }: CourseDetailsScreenProps) {
  const program = PROGRAMS.find(p => p.id === programId) || PROGRAMS[0];

  return (
    <div className="bg-surface min-h-screen pb-40 -mx-6">
      {/* Top Nav */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl px-6 py-4 flex justify-between items-center border-b border-outline-variant/10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-surface-container transition-all active:scale-95">
          <ArrowLeft size={20} className="text-primary" />
        </button>
        <div className="text-primary font-manrope font-bold tracking-tight">Course Details</div>
        <button className="p-2 rounded-full hover:bg-surface-container transition-all">
          <Share2 size={20} className="text-primary" />
        </button>
      </nav>

      {/* Hero */}
      <section className="relative h-[400px] w-full overflow-hidden">
        <img 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2WOOaxzTv_nLWqshYbhy7P8G2Gh8coUBvDlB1McSFwObZAaB5R2sD1aWFFQQvgRIsiZIqadLYDSvYDxoQ7ctHKBQY71BXY4isKXCc-h2HnOrs5LYWTHfAtNAj6Frt6nSNjwSaPgfX2mi4t9F0pFAo40G9oAJJbKw2LzlfB3DRSu29nNR-kePFj-XfksLrmjgIe3Se4V3tJ4LiS4p50oLk2FOdq4lzv-fFx3wOmrl34yx9cxNcEUROBpmsMlDOTzC2y7AD78vhVEzO"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 editorial-gradient flex flex-col justify-end p-8">
          <div className="mb-2">
            <span className="bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
              {program.intake} Intake
            </span>
          </div>
          <h1 className="text-white font-manrope text-3xl font-extrabold tracking-tight mb-1 leading-tight">{program.title}</h1>
          <p className="text-secondary-fixed text-lg font-medium tracking-wide">{program.university}</p>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 -mt-6 relative z-10">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_20px_40px_rgba(0,21,42,0.05)] border-b-2 border-primary">
            <CreditCard size={24} className="text-tertiary mb-2 fill-tertiary" />
            <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-widest">Yearly Tuition</p>
            <p className="text-primary font-manrope text-xl font-extrabold">{program.tuition}</p>
          </div>
          <div className="bg-primary p-6 rounded-xl shadow-[0_20px_40px_rgba(0,21,42,0.05)] translate-y-4">
            <Clock size={24} className="text-tertiary-fixed mb-2" />
            <p className="text-on-primary-fixed-variant text-xs font-semibold uppercase tracking-widest">Duration</p>
            <p className="text-white font-manrope text-xl font-extrabold">12 Months</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="mt-16 space-y-12 px-6">
        <section>
          <h2 className="font-manrope text-2xl font-bold text-primary mb-4">Overview</h2>
          <div className="space-y-4 text-secondary leading-relaxed">
            <p>Unlock the power of big data. This prestigious programme at the {program.university} provides deep technical training in data science, machine learning, and statistical analysis within a world-class research environment.</p>
            <div className="bg-surface-container-low p-4 rounded-xl flex gap-4 items-center">
              <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center">
                <MapPin size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-sm font-bold text-primary">Manchester, United Kingdom</p>
                <p className="text-xs text-secondary">Oxford Road, M13 9PL</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="font-manrope text-2xl font-bold text-primary mb-6">Entry Requirements</h2>
          <div className="space-y-6">
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-tertiary flex items-center justify-center shadow-[0_0_15px_rgba(115,92,0,0.3)]">
                  <Check size={16} className="text-white" />
                </div>
                <div className="w-[2px] h-full bg-surface-container-highest mt-2"></div>
              </div>
              <div className="pb-2">
                <h3 className="font-bold text-primary">Language Proficiency</h3>
                <p className="text-secondary text-sm mt-1">IELTS 6.5+ (with no component below 6.0) or equivalent TOEFL scores.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-outline"></div>
                </div>
                <div className="w-[2px] h-full bg-surface-container-highest mt-2"></div>
              </div>
              <div className="pb-2">
                <h3 className="font-bold text-primary">Standardized Tests</h3>
                <p className="text-secondary text-sm mt-1">GRE is optional but recommended for applicants with non-quantitative backgrounds.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center">
                  <School size={16} className="text-outline" />
                </div>
              </div>
              <div className="pb-2">
                <h3 className="font-bold text-primary">Academic Degree</h3>
                <p className="text-secondary text-sm mt-1">A First or Upper Second class honours degree (2:1) in a quantitative subject.</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="bg-surface-container-lowest p-8 rounded-2xl border-l-4 border-tertiary relative overflow-hidden">
            <div className="absolute -right-4 -top-4 opacity-5">
              <Award size={120} />
            </div>
            <h4 className="font-manrope font-extrabold text-primary text-xl mb-2">Agency Specialization</h4>
            <p className="text-secondary text-sm leading-relaxed mb-4">Our agency has an 85% success rate for {program.university} applications. Start your journey with expert guidance.</p>
            <div className="flex -space-x-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-surface-container overflow-hidden">
                  <img src={`https://picsum.photos/seed/expert${i}/100/100`} referrerPolicy="no-referrer" />
                </div>
              ))}
              <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-[10px] text-white font-bold border-2 border-white">+12</div>
            </div>
          </div>
        </section>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-xl px-6 pb-10 pt-4 flex items-center justify-between z-50 shadow-[0_-20px_40px_rgba(0,21,42,0.05)] border-t border-outline-variant/20">
        <div className="flex flex-col">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-secondary">Next Intake</p>
          <p className="text-primary font-bold">{program.intake}</p>
        </div>
        <button className="bg-primary text-on-primary px-10 py-4 rounded-xl font-manrope font-bold text-sm flex items-center gap-3 active:scale-95 transition-all shadow-lg">
          Apply Now
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
