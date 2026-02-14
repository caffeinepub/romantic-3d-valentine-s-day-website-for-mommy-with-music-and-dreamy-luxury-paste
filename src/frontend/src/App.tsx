import { useState } from 'react';
import Hero from './components/valentine/Hero';
import ValentineCanvas from './components/three/ValentineCanvas';
import NarrativeOverlay from './components/valentine/NarrativeOverlay';
import ControlsBar from './components/valentine/ControlsBar';
import TransitionLayer from './components/valentine/TransitionLayer';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';

function App() {
  const [started, setStarted] = useState(false);
  const [currentBeat, setCurrentBeat] = useState(0);
  const [showTransition, setShowTransition] = useState(false);
  
  const musicController = useBackgroundMusic('/assets/audio/romantic-theme.mp3');

  const handleStart = () => {
    setShowTransition(true);
    musicController.play();
    
    setTimeout(() => {
      setStarted(true);
      setShowTransition(false);
    }, 1500);
  };

  const handleNextBeat = () => {
    setCurrentBeat(prev => prev + 1);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-background">
      {/* 3D Canvas - always rendered but visible after start */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ${started ? 'opacity-100' : 'opacity-0'}`}>
        <ValentineCanvas started={started} currentBeat={currentBeat} />
      </div>

      {/* Hero Section */}
      {!started && (
        <Hero onStart={handleStart} />
      )}

      {/* Transition Layer */}
      {showTransition && <TransitionLayer />}

      {/* Narrative Overlay */}
      {started && (
        <NarrativeOverlay 
          currentBeat={currentBeat} 
          onNextBeat={handleNextBeat}
        />
      )}

      {/* Music Controls */}
      {started && (
        <ControlsBar musicController={musicController} />
      )}

      {/* Footer */}
      <footer className="absolute bottom-4 left-0 right-0 text-center z-50">
        <p className="text-xs text-muted-foreground/60">
          Built with <span className="text-primary">♥</span> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            caffeine.ai
          </a>
          {' '}© {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}

export default App;
