export default function TransitionLayer() {
  return (
    <div className="absolute inset-0 z-40 bg-gradient-to-b from-background via-primary/20 to-background animate-fade-in pointer-events-none">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-2xl font-display text-primary animate-pulse-glow">
            Preparing something special...
          </p>
        </div>
      </div>
    </div>
  );
}
