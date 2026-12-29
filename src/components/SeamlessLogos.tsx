import React from 'react';
import { IMAGES } from '../data/feyaaProposalData';

export type LogoTone = 'on-light' | 'on-dark' | 'on-rose';

interface LockupProps {
  tone?: LogoTone;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const FeyaaLogo: React.FC<{
  variant?: 'rose' | 'ivory' | 'espresso';
  className?: string;
}> = ({ variant = 'rose', className = 'h-8 w-auto' }) => {
  const src =
    variant === 'ivory'
      ? IMAGES.feyaaLogoIvory
      : variant === 'espresso'
        ? IMAGES.feyaaLogoEspresso
        : IMAGES.feyaaLogoRose;

  return (
    <img
      src={src}
      alt="Feyáa Cafe"
      referrerPolicy="no-referrer"
      className={`object-contain select-none ${className}`}
    />
  );
};

export const RexMediaLogo: React.FC<{
  variant?: 'ivory' | 'espresso' | 'teal';
  className?: string;
}> = ({ variant = 'ivory', className = 'h-6 w-auto' }) => {
  const src =
    variant === 'espresso'
      ? IMAGES.rexLogoEspresso
      : variant === 'teal'
        ? IMAGES.rexLogoTeal
        : IMAGES.rexLogoIvory;

  return (
    <img
      src={src}
      alt="Rex Media"
      referrerPolicy="no-referrer"
      className={`object-contain select-none ${className}`}
    />
  );
};

export const CoBrandLockup: React.FC<LockupProps> = ({
  tone = 'on-light',
  size = 'md',
  className = '',
}) => {
  const feyaaVariant = tone === 'on-dark' ? 'ivory' : tone === 'on-rose' ? 'espresso' : 'rose';
  const rexVariant = tone === 'on-dark' ? 'ivory' : tone === 'on-rose' ? 'espresso' : 'teal';
  const dividerColor =
    tone === 'on-dark' ? 'bg-[#FBF8F6]/25' : 'bg-[#1C1514]/15';

  const feyaaSize =
    size === 'sm' ? 'h-7' : size === 'lg' ? 'h-12 sm:h-14' : 'h-9';
  const rexSize =
    size === 'sm' ? 'h-5' : size === 'lg' ? 'h-7 sm:h-8' : 'h-6';
  const dividerH =
    size === 'sm' ? 'h-5' : size === 'lg' ? 'h-9' : 'h-6';

  return (
    <div className={`inline-flex items-center gap-3.5 shrink-0 ${className}`}>
      <FeyaaLogo variant={feyaaVariant} className={`${feyaaSize} w-auto`} />
      <span aria-hidden="true" className={`w-px ${dividerH} ${dividerColor}`} />
      <RexMediaLogo variant={rexVariant} className={`${rexSize} w-auto`} />
    </div>
  );
};
