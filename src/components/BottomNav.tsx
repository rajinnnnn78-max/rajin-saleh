import { Home, Search, BarChart2, User, Globe } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'tracker', label: 'Tracker', icon: BarChart2 },
    { id: 'explore', label: 'Explore', icon: Globe },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl rounded-t-[2rem] border-t border-outline-variant/10 shadow-[0_-10px_40px_rgba(0,21,42,0.05)]">
      <div className="flex justify-around items-center px-4 pb-8 pt-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center transition-all duration-300 ${
                isActive 
                  ? 'text-tertiary bg-tertiary/10 rounded-xl px-4 py-2 -translate-y-1' 
                  : 'text-secondary hover:text-primary'
              }`}
            >
              <Icon size={20} className={isActive ? 'fill-tertiary' : ''} />
              <span className="text-[10px] font-bold uppercase tracking-widest mt-1">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
