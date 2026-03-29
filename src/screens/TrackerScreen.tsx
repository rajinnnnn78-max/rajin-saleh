import { Check, School, Clock, FileText, Plane, Mail, ClipboardCheck } from 'lucide-react';
import { APPLICATION_JOURNEY, NOTIFICATIONS } from '../constants';

export default function TrackerScreen() {
  return (
    <div className="space-y-12 pb-10">
      {/* Profile Header */}
      <section className="relative">
        <div className="absolute -top-4 -left-2 w-32 h-32 bg-primary-container/5 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col gap-2">
          <span className="text-tertiary font-manrope font-bold uppercase tracking-widest text-xs">Student ID: #AE-88291</span>
          <h1 className="text-4xl font-manrope font-extrabold text-primary tracking-tight leading-none">Julian Thorne</h1>
          <p className="text-secondary font-medium mt-2">MSc Sustainable Architecture <br/>University of Edinburgh, 2024</p>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="space-y-6">
        <h2 className="text-lg font-manrope font-bold text-primary">Application Journey</h2>
        <div className="relative flex flex-col gap-8">
          <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-surface-container-high"></div>
          {APPLICATION_JOURNEY.map((step) => (
            <div key={step.id} className={`relative flex items-center gap-6 ${step.status === 'pending' ? 'opacity-40' : ''}`}>
              <div className={`z-10 flex items-center justify-center rounded-full shadow-lg transition-all ${
                step.status === 'active' 
                  ? 'w-10 h-10 -ml-1 bg-tertiary text-white shadow-[0_0_20px_rgba(115,92,0,0.3)]' 
                  : step.status === 'completed'
                  ? 'w-8 h-8 bg-secondary text-white'
                  : 'w-8 h-8 bg-surface-container-highest text-secondary'
              }`}>
                {step.status === 'completed' ? <Check size={14} /> : 
                 step.icon === 'school' ? <School size={20} /> : 
                 step.icon === 'pending' ? <Clock size={14} /> : <Check size={14} />}
              </div>
              <div className="flex-1">
                <p className={`text-sm font-bold ${step.status === 'active' ? 'text-tertiary text-base' : 'text-primary'}`}>
                  {step.title}
                </p>
                <p className="text-xs text-secondary">{step.date || step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Documents */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <h2 className="text-lg font-manrope font-bold text-primary">Documents</h2>
          <button className="text-tertiary text-xs font-bold uppercase tracking-wider">Upload New</button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface-container-lowest p-5 rounded-xl border-l-4 border-secondary shadow-sm flex flex-col justify-between h-32">
            <Plane size={24} className="text-secondary" />
            <div>
              <p className="text-sm font-bold text-primary">Passport</p>
              <div className="flex items-center gap-1 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                <span className="text-[10px] font-bold text-secondary uppercase">Verified</span>
              </div>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-5 rounded-xl border-l-4 border-tertiary shadow-sm flex flex-col justify-between h-32">
            <FileText size={24} className="text-tertiary" />
            <div>
              <p className="text-sm font-bold text-primary">Transcripts</p>
              <div className="flex items-center gap-1 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse"></span>
                <span className="text-[10px] font-bold text-tertiary uppercase">Pending</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Activity */}
      <section className="space-y-6">
        <h2 className="text-lg font-manrope font-bold text-primary">Recent Activity</h2>
        <div className="space-y-4">
          {NOTIFICATIONS.map((n) => (
            <div key={n.id} className="bg-white/40 backdrop-blur-sm p-4 rounded-xl flex gap-4 transition-all hover:bg-white/60">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                n.type === 'mail' ? 'bg-primary-container/10 text-primary-container' : 'bg-tertiary/10 text-tertiary'
              }`}>
                {n.type === 'mail' ? <Mail size={20} /> : <ClipboardCheck size={20} />}
              </div>
              <div>
                <p className="text-sm text-primary leading-snug">
                  <span className="font-bold">{n.title}</span> {n.content}
                </p>
                <p className="text-[11px] text-secondary mt-1">{n.time}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
