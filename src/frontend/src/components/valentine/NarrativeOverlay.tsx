import { narrativeBeats } from './BeatData';
import { Heart, ArrowRight } from 'lucide-react';

interface NarrativeOverlayProps {
  currentBeat: number;
  onNextBeat: () => void;
}

export default function NarrativeOverlay({ currentBeat, onNextBeat }: NarrativeOverlayProps) {
  const beat = narrativeBeats[currentBeat];
  const isLastBeat = currentBeat === narrativeBeats.length - 1;

  if (!beat) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 px-6">
      <div className="frosted-glass rounded-3xl p-8 md:p-12 max-w-3xl w-full pointer-events-auto luxury-glow animate-fade-in">
        <div className="space-y-6">
          {/* Title */}
          <div className="text-center space-y-3">
            <Heart className="w-10 h-10 text-primary mx-auto animate-pulse-glow" fill="currentColor" />
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gradient">
              {beat.title}
            </h2>
          </div>

          {/* Content */}
          <div className="space-y-4 text-center">
            {beat.content.map((paragraph, index) => (
              <p 
                key={index} 
                className="text-lg md:text-xl text-foreground/90 leading-relaxed animate-fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Navigation */}
          {!isLastBeat && (
            <div className="flex justify-center pt-4">
              <button
                onClick={onNextBeat}
                className="group inline-flex items-center gap-2 px-8 py-3 text-lg font-semibold text-primary-foreground bg-primary rounded-full transition-all duration-300 hover:scale-105 hover:shadow-luxury"
              >
                <span>Continue</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}

          {isLastBeat && (
            <div className="text-center pt-4">
              <p className="text-2xl font-display text-primary animate-pulse-glow">
                Forever & Always ♥
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
