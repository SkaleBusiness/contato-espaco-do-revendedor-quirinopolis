import { useState } from 'react';
import { motion } from 'motion/react';

const SKALE_LOGO_SRC = '/assets/aistudio/logomarca_skale_ef9afbc7.png';
const SKALE_INSTAGRAM_URL = 'https://www.instagram.com/skale.business/';

export function SkaleSignature() {
  const [logoError, setLogoError] = useState(false);

  return (
    <motion.footer
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
      className="mt-8"
    >
      <a
        href={SKALE_INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Gestão em Marketing por Skale Marketing — visitar Instagram oficial"
        className="group relative flex w-full items-center justify-between overflow-hidden rounded-[18px] border border-white/16 bg-[#130914]/65 px-5 py-3.5 shadow-[0_10px_28px_-8px_rgba(0,0,0,0.5)] backdrop-blur-md transition-[transform,border-color,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-white/30 hover:bg-[#190B1B]/75 hover:shadow-[0_14px_34px_-8px_rgba(216,50,146,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A0B1B] active:scale-[0.985]"
      >
        {/* Top subtle metallic highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />

        {/* Left: Agency credit text */}
        <span className="flex-1 pr-3 text-left text-[11.5px] font-normal leading-[1.45] tracking-[0.01em] text-white/85 transition-colors duration-200 group-hover:text-white sm:text-xs">
          Gestão em Marketing por{' '}
          <strong className="font-semibold text-white">Skale Marketing</strong>
        </span>

        {/* Center: Thin, elegant vertical dividing line */}
        <span
          aria-hidden="true"
          className="mx-1 h-9 w-px shrink-0 bg-gradient-to-b from-transparent via-white/30 to-transparent sm:mx-2"
        />

        {/* Right: Official Skale Marketing Logo with high visual prominence */}
        <span className="flex h-12 w-[108px] shrink-0 items-center justify-center pl-2 sm:h-[52px] sm:w-[122px]">
          {!logoError ? (
            <img
              src={SKALE_LOGO_SRC}
              alt="Skale Marketing"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
          ) : (
            <span className="text-sm font-bold tracking-wider text-white">
              SKALE
            </span>
          )}
        </span>
      </a>
    </motion.footer>
  );
}
