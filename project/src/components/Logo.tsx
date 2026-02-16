import { motion } from 'framer-motion';

interface LogoProps {
  className?: string;
  size?: number;
}

export function Logo({ className = '', size = 32 }: LogoProps) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={className}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      {/* Architectural building outline - modern skyscraper silhouette */}
      <motion.g
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Main building structure */}
        <motion.path
          d="M 40 85 L 40 35 L 50 25 L 70 25 L 80 35 L 80 85 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="miter"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 0.2 }}
        />
        
        {/* Left wing */}
        <motion.path
          d="M 40 50 L 30 50 L 30 85 L 40 85"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="miter"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />
        
        {/* Right wing */}
        <motion.path
          d="M 80 50 L 90 50 L 90 85 L 80 85"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="miter"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />

        {/* Window details - main building */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          {/* Windows rows */}
          {[40, 50, 60, 70, 80].map((y, i) => (
            <g key={i}>
              <rect x="48" y={y} width="4" height="3" fill="currentColor" opacity="0.4" />
              <rect x="56" y={y} width="4" height="3" fill="currentColor" opacity="0.4" />
              <rect x="64" y={y} width="4" height="3" fill="currentColor" opacity="0.4" />
            </g>
          ))}
        </motion.g>

        {/* Accent line at top */}
        <motion.line
          x1="50"
          y1="25"
          x2="70"
          y2="25"
          stroke="url(#modernGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        />
      </motion.g>

      {/* Vision Studio Text - modern and bold */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <motion.text
          x="60"
          y="105"
          fontSize="16"
          fontWeight="800"
          fontFamily="system-ui, -apple-system, sans-serif"
          fill="currentColor"
          textAnchor="middle"
          letterSpacing="1"
          initial={{ y: 110, opacity: 0 }}
          animate={{ y: 105, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          VISION
        </motion.text>
      </motion.g>

      {/* Elegant underline with gradient */}
      <motion.line
        x1="35"
        y1="110"
        x2="85"
        y2="110"
        stroke="url(#modernGradient)"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      />

      {/* Base/foundation line */}
      <motion.line
        x1="25"
        y1="87"
        x2="95"
        y2="87"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
      />

      {/* Decorative corner elements */}
      <motion.g
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 1.4 }}
      >
        {/* Top corners */}
        <circle cx="25" cy="20" r="1.5" fill="url(#modernGradient)" />
        <circle cx="95" cy="20" r="1.5" fill="url(#modernGradient)" />
        
        {/* Architectural compass points */}
        <motion.path
          d="M 25 20 L 23 18 M 25 20 L 27 18"
          stroke="url(#modernGradient)"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 1.6 }}
        />
        <motion.path
          d="M 95 20 L 93 18 M 95 20 L 97 18"
          stroke="url(#modernGradient)"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 1.6 }}
        />
      </motion.g>

      {/* Gradient definitions */}
      <defs>
        <linearGradient id="modernGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="50%" stopColor="#475569" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}
