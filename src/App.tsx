import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import TopBar from './components/TopBar';
import BottomNav from './components/BottomNav';
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import TrackerScreen from './screens/TrackerScreen';
import ExploreScreen from './screens/ExploreScreen';
import CourseDetailsScreen from './screens/CourseDetailsScreen';
import MapScreen from './screens/MapScreen';

type Screen = 'home' | 'search' | 'tracker' | 'explore' | 'profile' | 'details' | 'map';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(null);

  const handleNavigate = (screen: string, id?: string) => {
    if (screen === 'details' && id) {
      setSelectedProgramId(id);
      setCurrentScreen('details');
    } else {
      setCurrentScreen(screen as Screen);
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen onNavigate={handleNavigate} />;
      case 'search':
        return <SearchScreen onNavigate={handleNavigate} />;
      case 'tracker':
        return <TrackerScreen />;
      case 'explore':
        return <ExploreScreen />;
      case 'map':
        return <MapScreen />;
      case 'details':
        return selectedProgramId ? (
          <CourseDetailsScreen 
            programId={selectedProgramId} 
            onBack={() => setCurrentScreen('search')} 
          />
        ) : null;
      case 'profile':
        return <TrackerScreen />; // Using tracker as profile placeholder
      default:
        return <HomeScreen onNavigate={handleNavigate} />;
    }
  };

  const showNav = currentScreen !== 'details';

  return (
    <div className="min-h-screen bg-background pb-32">
      {showNav && <TopBar />}
      
      <main className={`px-6 ${showNav ? 'pt-24' : ''}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </main>

      {showNav && (
        <BottomNav 
          activeTab={currentScreen === 'map' ? 'explore' : currentScreen} 
          onTabChange={(tab) => {
            if (tab === 'explore' && currentScreen === 'explore') {
              setCurrentScreen('map');
            } else {
              setCurrentScreen(tab as Screen);
            }
          }} 
        />
      )}
    </div>
  );
}
