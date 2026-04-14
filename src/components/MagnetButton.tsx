'use client';

import { useRef, useState, ReactNode } from 'react';
import { motion } from 'framer-motion';

interface MagnetButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  magnetStrength?: number;
  maxDistance?: number;
  variant?: 'primary' | 'secondary' | 'glass' | 'glow';
  disabled?: boolean;
  innerParallaxStrength?: number;
  rotationStrength?: number;
}

export default function MagnetButton({
  children,
  onClick,
  className = '',
  magnetStrength = 0.4,
  maxDistance = 150,
  variant = 'primary',
  disabled = false,
  innerParallaxStrength = 0.6,
  rotationStrength = 0.03,
}: MagnetButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [buttonPosition, setButtonPosition] = useState({ x: 0, y: 0 });
  const [innerPosition, setInnerPosition] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current || disabled) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const buttonCenterX = rect.left + rect.width / 2;
    const buttonCenterY = rect.top + rect.height / 2;

    const cursorX = e.clientX;
    const cursorY = e.clientY;

    const distanceX = cursorX - buttonCenterX;
    const distanceY = cursorY - buttonCenterY;

    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

    // Only activate magnet if cursor is within maxDistance
    if (distance < maxDistance) {
      const magnetX = distanceX * magnetStrength;
      const magnetY = distanceY * magnetStrength;

      // Inner parallax: moves less than button
      const innerMagnetX = distanceX * magnetStrength * innerParallaxStrength;
      const innerMagnetY = distanceY * magnetStrength * innerParallaxStrength;

      // Calculate rotation based on cursor position
      const calculatedRotation = (distanceX * rotationStrength) / 100;

      setButtonPosition({ x: magnetX, y: magnetY });
      setInnerPosition({ x: innerMagnetX, y: innerMagnetY });
      setRotation(calculatedRotation);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setButtonPosition({ x: 0, y: 0 });
    setInnerPosition({ x: 0, y: 0 });
    setRotation(0);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  // Style variants
  const variantStyles = {
    primary: 'bg-gradient-to-r from-primary to-primary/80 text-black',
    secondary: 'bg-white/10 border border-white/20 text-foreground hover:bg-white/20 hover:border-white/40',
    glass: 'bg-white/5 backdrop-blur-md border border-white/10 text-foreground hover:bg-white/10 hover:border-white/20',
    glow: 'bg-primary/20 border border-primary/50 text-primary hover:bg-primary/30 hover:border-primary/70 shadow-lg shadow-primary/20',
  };

  return (
    <motion.div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      animate={{
        x: buttonPosition.x,
        y: buttonPosition.y,
        rotateZ: rotation,
      }}
      transition={{
        type: 'spring',
        stiffness: 150,
        damping: 12,
        mass: 1,
      }}
      className={`relative cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {/* Button outer shell with shadow/glow */}
      <motion.button
        onClick={onClick}
        disabled={disabled}
        animate={{
          scale: isHovered && !disabled ? 1.05 : 1,
          boxShadow: isHovered && !disabled 
            ? '0 20px 40px rgba(0, 0, 0, 0.3), 0 0 40px rgba(34, 197, 94, 0.15)'
            : '0 10px 20px rgba(0, 0, 0, 0.2)',
        }}
        transition={{
          type: 'spring',
          stiffness: 200,
          damping: 15,
        }}
        className={`
          relative px-8 py-4 rounded-2xl font-semibold text-base
          transition-all duration-300 overflow-hidden
          ${variantStyles[variant]}
          ${className}
        `}
      >
        {/* Animated background shine effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl"
          animate={{
            opacity: isHovered && !disabled ? [0, 0.5, 0] : 0,
          }}
          transition={{
            duration: 0.6,
            repeat: isHovered && !disabled ? Infinity : 0,
            repeatDelay: 1,
          }}
          style={{
            background: 'radial-gradient(circle at center, rgba(255,255,255,0.3) 0%, transparent 70%)',
          }}
        />

        {/* Inner content with parallax effect */}
        <motion.div
          ref={innerRef}
          animate={{
            x: -innerPosition.x,
            y: -innerPosition.y,
          }}
          transition={{
            type: 'spring',
            stiffness: 150,
            damping: 12,
          }}
          className="relative z-10"
        >
          {children}
        </motion.div>
      </motion.button>

      {/* Optional: Magnetic aura effect around button */}
      {isHovered && !disabled && (
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            background: 'radial-gradient(circle at center, rgba(34, 197, 94, 0.1) 0%, transparent 80%)',
            filter: 'blur(8px)',
          }}
        />
      )}
    </motion.div>
  );
}
