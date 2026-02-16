import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  background?: 'white' | 'beige' | 'stone';
  padding?: 'sm' | 'md' | 'lg' | 'xl';
  id?: string;
}

export function Section({
  children,
  className = '',
  background = 'white',
  padding = 'lg',
  id
}: SectionProps) {
  const bgStyles = {
    white: 'bg-white',
    beige: 'bg-stone-50',
    stone: 'bg-stone-100'
  };

  const paddingStyles = {
    sm: 'py-8',
    md: 'py-12',
    lg: 'py-16',
    xl: 'py-20'
  };

  return (
    <section id={id} className={`${bgStyles[background]} ${paddingStyles[padding]} ${className}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}
