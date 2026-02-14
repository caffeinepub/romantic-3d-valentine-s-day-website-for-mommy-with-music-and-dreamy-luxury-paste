import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import type { MusicController } from '@/hooks/useBackgroundMusic';

interface ControlsBarProps {
  musicController: MusicController;
}

export default function ControlsBar({ musicController }: ControlsBarProps) {
  const { isPlaying, isMuted, volume, play, pause, toggleMute, setVolume } = musicController;

  return (
    <div className="absolute top-6 right-6 z-30">
      <div className="frosted-glass rounded-2xl px-4 py-3 flex items-center gap-3">
        {/* Play/Pause */}
        <button
          onClick={isPlaying ? pause : play}
          className="p-2 rounded-full hover:bg-primary/20 transition-colors"
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 text-primary" fill="currentColor" />
          ) : (
            <Play className="w-5 h-5 text-primary" fill="currentColor" />
          )}
        </button>

        {/* Mute/Unmute */}
        <button
          onClick={toggleMute}
          className="p-2 rounded-full hover:bg-primary/20 transition-colors"
          aria-label={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? (
            <VolumeX className="w-5 h-5 text-muted-foreground" />
          ) : (
            <Volume2 className="w-5 h-5 text-primary" />
          )}
        </button>

        {/* Volume Slider */}
        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="w-20 h-1 bg-muted rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-primary [&::-moz-range-thumb]:border-0"
          aria-label="Volume"
        />
      </div>
    </div>
  );
}
