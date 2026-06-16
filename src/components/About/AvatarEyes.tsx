import { useEffect, useRef, useState, useCallback } from 'react';
import avatarImg from '../../assets/ava.webp';

interface AvatarEyesProps {
  isDark: boolean;
}

const AvatarEyes: React.FC<AvatarEyesProps> = ({ isDark }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [leftPupil, setLeftPupil]   = useState({ x: 0, y: 0 });
  const [rightPupil, setRightPupil] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile]     = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const calcPupil = useCallback((
    clientX: number,
    clientY: number,
    eyeCenterX: number,
    eyeCenterY: number,
    maxMove: number
  ) => {
    const dx    = clientX - eyeCenterX;
    const dy    = clientY - eyeCenterY;
    const angle = Math.atan2(dy, dx);
    const dist  = Math.min(Math.sqrt(dx * dx + dy * dy) * 0.04, maxMove);
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
    };
  }, []);

  const updateEyes = useCallback((clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();

    const leftEyeX  = rect.left + rect.width  * 0.27;
    const leftEyeY  = rect.top  + rect.height * 0.18;
    const rightEyeX = rect.left + rect.width  * 0.46;
    const rightEyeY = rect.top  + rect.height * 0.18;

    const maxMove = 2.5;

    setLeftPupil(calcPupil(clientX, clientY, leftEyeX,  leftEyeY,  maxMove));
    setRightPupil(calcPupil(clientX, clientY, rightEyeX, rightEyeY, maxMove));
  }, [calcPupil]);

  // Mouse — desktop
  useEffect(() => {
    if (isMobile) return;
    const handleMouseMove = (e: MouseEvent) => updateEyes(e.clientX, e.clientY);
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMobile, updateEyes]);

  // Touch — mobile
  useEffect(() => {
    if (!isMobile) return;

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const touch = e.touches[0];
      updateEyes(touch.clientX, touch.clientY);
    };

    const handleTouchEnd = () => {
      // Reset ke tengah saat jari diangkat
      setLeftPupil({ x: 0, y: 0 });
      setRightPupil({ x: 0, y: 0 });
    };

    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);
    return () => {
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isMobile, updateEyes]);

  const eyeConfig = {
    socketWidth:  '10%',
    socketHeight: '6%',
    leftEye:  { left: '36%', top: '25%' },
    rightEye: { left: '53%', top: '25%' },
    irisSize:   '60%',
    irisColor:  '#1a1a2e',
    pupilSize:  '45%',
    pupilColor: '#000000',
  };

  const EyeBall = ({ pupil }: { pupil: { x: number; y: number } }) => (
    <div style={{
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      background: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    }}>
      {/* Iris */}
      <div style={{
        width: eyeConfig.irisSize,
        height: eyeConfig.irisSize,
        borderRadius: '50%',
        background: eyeConfig.irisColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `translate(${pupil.x}px, ${pupil.y}px)`,
        transition: 'transform 0.08s ease-out',
        position: 'relative',
        flexShrink: 0,
      }}>
        {/* Pupil */}
        <div style={{
          width: eyeConfig.pupilSize,
          height: eyeConfig.pupilSize,
          borderRadius: '50%',
          background: eyeConfig.pupilColor,
          flexShrink: 0,
        }} />
        {/* Highlight */}
        <div style={{
          position: 'absolute',
          top: '12%', left: '52%',
          width: '22%', height: '22%',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.75)',
        }} />
      </div>
    </div>
  );

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '280px',
        margin: '0 auto',
        filter: `drop-shadow(0 8px 32px ${isDark ? 'rgba(34,197,94,0.15)' : 'rgba(37,99,235,0.12)'})`,
      }}
    >
      {/* Eyes layer */}
      <div style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
      }}>
        {/* LEFT EYE */}
        <div style={{
          position: 'absolute',
          left: eyeConfig.leftEye.left,
          top:  eyeConfig.leftEye.top,
          width:  eyeConfig.socketWidth,
          height: eyeConfig.socketHeight,
        }}>
          <EyeBall pupil={leftPupil} />
        </div>

        {/* RIGHT EYE */}
        <div style={{
          position: 'absolute',
          left: eyeConfig.rightEye.left,
          top:  eyeConfig.rightEye.top,
          width:  eyeConfig.socketWidth,
          height: eyeConfig.socketHeight,
        }}>
          <EyeBall pupil={rightPupil} />
        </div>
      </div>

      {/* Avatar image */}
      <img
        src={avatarImg}
        alt="Habib Alfiansyah"
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          height: 'auto',
          display: 'block',
          userSelect: 'none',
          pointerEvents: 'none',
        }}
        draggable={false}
      />
    </div>
  );
};

export default AvatarEyes;