export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
    >
      {/* Rich foundational multi-stop gradient matching Revendedores Grupo Boticário */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(155deg, #270C26 0%, #3E1232 28%, #2E1833 56%, #0D2D2C 84%, #091E1E 100%)',
        }}
      />

      {/* Top-left vibrant magenta & wine luminous aura */}
      <div
        className="animate-aurora absolute -top-[18%] -left-[22%] h-[62vh] w-[85vw] max-w-[680px] rounded-full opacity-55 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle at 45% 45%, rgba(216, 50, 146, 0.52) 0%, rgba(152, 27, 50, 0.34) 48%, transparent 75%)',
        }}
      />

      {/* Center-right sophisticated purple & magenta depth glow */}
      <div
        className="animate-aurora-reverse absolute top-[22%] -right-[24%] h-[58vh] w-[80vw] max-w-[640px] rounded-full opacity-45 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(89, 53, 78, 0.72) 0%, rgba(216, 50, 146, 0.25) 52%, transparent 78%)',
        }}
      />

      {/* Bottom emerald & petrol green aura */}
      <div
        className="animate-aurora absolute -bottom-[20%] left-[8%] h-[56vh] w-[90vw] max-w-[700px] rounded-full opacity-50 blur-[115px]"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(0, 168, 120, 0.38) 0%, rgba(0, 107, 99, 0.45) 48%, transparent 76%)',
        }}
      />

      {/* Subtle architectural radial sheen behind avatar zone */}
      <div
        className="absolute top-0 left-1/2 h-[420px] w-[520px] -translate-x-1/2 opacity-35"
        style={{
          background:
            'radial-gradient(ellipse at 50% 24%, rgba(216, 50, 146, 0.26) 0%, rgba(89, 53, 78, 0.14) 45%, transparent 72%)',
        }}
      />

      {/* Ultra-subtle fine geometric dot texture for futuristic precision */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255, 255, 255, 0.85) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />

      {/* Soft perimeter vignette for contrast stability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, transparent 45%, rgba(12, 4, 14, 0.48) 100%)',
        }}
      />
    </div>
  );
}
