export function Particles({ particles }) {
  return (
    <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full font-bold"
          style={{
            left: particle.x,
            top: particle.y,
            color: particle.color,
            fontSize: particle.size,
            textShadow: '0 0 10px currentColor',
            transform: 'translate(-50%, -50%)',
            animation: `particleAnim ${particle.duration}s cubic-bezier(0.25, 1, 0.5, 1) forwards`,
            '--tx': `${particle.tx}px`,
            '--ty': `${particle.ty}px`,
          }}
        >
          {particle.char || '✨'}
        </div>
      ))}
    </div>
  );
}