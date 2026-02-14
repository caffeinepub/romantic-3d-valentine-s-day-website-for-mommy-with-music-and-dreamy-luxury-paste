import { Heart } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

export default function Hero({ onStart }: HeroProps) {
  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/assets/generated/valentine-hero-bg.dim_1920x1080.png)',
          filter: 'brightness(0.9)'
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background/80" />

      {/* Filigree Corners */}
      <div 
        className="absolute top-0 left-0 w-64 h-64 opacity-30 pointer-events-none"
        style={{
          backgroundImage: 'url(/assets/generated/filigree-corners.dim_1024x1024.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'top left'
        }}
      />
      <div 
        className="absolute bottom-0 right-0 w-64 h-64 opacity-30 pointer-events-none transform rotate-180"
        style={{
          backgroundImage: 'url(/assets/generated/filigree-corners.dim_1024x1024.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'bottom right'
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto space-y-8">
        <div className="space-y-4 animate-fade-in">
          <div className="inline-block">
            <Heart className="w-16 h-16 text-primary mx-auto mb-4 animate-pulse-glow" fill="currentColor" />
          </div>
          
          <h1 className="font-display text-6xl md:text-8xl font-bold text-gradient leading-tight">
            Happy Valentine's Day
          </h1>
          
          <p className="font-display text-4xl md:text-5xl text-primary/90 font-semibold tracking-wide">
            My Dearest Mommy
          </p>
          
          <p className="text-xl md:text-2xl text-foreground/80 max-w-2xl mx-auto leading-relaxed mt-6">
            A journey through love, devotion, and the infinite ways you make my world beautiful
          </p>
        </div>

        <button
          onClick={onStart}
          className="group relative inline-flex items-center gap-3 px-12 py-5 text-xl font-semibold text-primary-foreground bg-primary rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-luxury mt-8 animate-fade-in"
          style={{ animationDelay: '0.3s' }}
        >
          <span className="relative z-10">Begin Our Journey</span>
          <Heart className="relative z-10 w-6 h-6 group-hover:scale-110 transition-transform" fill="currentColor" />
          <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </button>

        <p className="text-sm text-muted-foreground/60 mt-6 animate-fade-in" style={{ animationDelay: '0.5s' }}>
          Best experienced with sound 🎵
        </p>
      </div>
    </div>
  );
}
