import { useState } from 'react';
import { motion } from 'motion/react';

const AVATAR_SRC = '/assets/aistudio/Marcas_do_Grupo_Botica_rio_b4cd6988.png';

export function ProfileHeader() {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center text-center"
    >
      {/* Official Avatar (~120px) with delicate multi-brand luminous ring */}
      <div className="relative mb-5">
        {/* Soft outer aura */}
        <div
          aria-hidden="true"
          className="animate-luminous-breathe absolute -inset-2 rounded-full blur-md"
          style={{
            background:
              'conic-gradient(from 135deg, #D83292, #981B32, #59354E, #00A878, #006B63, #D83292)',
          }}
        />

        {/* Crisp gradient contour */}
        <div
          className="relative rounded-full p-[2.5px] shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
          style={{
            background:
              'linear-gradient(135deg, #D83292 0%, #981B32 32%, #59354E 56%, #00A878 82%, #006B63 100%)',
          }}
        >
          <div className="h-[120px] w-[120px] overflow-hidden rounded-full bg-[#241023] ring-1 ring-white/20">
            {!imgError ? (
              <img
                src={AVATAR_SRC}
                alt="Espaço do Revendedor Grupo Boticário"
                width={120}
                height={120}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#D83292] via-[#59354E] to-[#006B63] p-3 text-center">
                <span className="text-[11px] font-light tracking-wide text-white">
                  Revendedores
                </span>
                <span className="text-xs font-bold leading-tight text-white">
                  Grupo Boticário
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Unit Identification */}
      <p className="text-[15px] font-medium tracking-[0.06em] text-white/90 sm:text-base">
        Espaço do Revendedor
      </p>

      <h1 className="mt-1 text-[23px] font-bold tracking-[0.14em] text-white drop-shadow-[0_2px_12px_rgba(216,50,146,0.28)] sm:text-[26px]">
        QUIRINÓPOLIS – GO
      </h1>

      {/* Delicate luminous architectural rule */}
      <div
        aria-hidden="true"
        className="mt-3 h-[2px] w-16 rounded-full"
        style={{
          background:
            'linear-gradient(90deg, rgba(216,50,146,0.9) 0%, rgba(255,255,255,0.85) 50%, rgba(0,168,120,0.9) 100%)',
        }}
      />

      {/* Brand Value Proposition */}
      <p className="mt-4 max-w-[360px] text-[15.5px] font-semibold leading-[1.4] text-balance text-white sm:text-[16.5px]">
        Transforme sua paixão por beleza em novas oportunidades.
      </p>

      <p className="mt-2 max-w-[390px] text-[13px] font-light leading-[1.6] text-balance text-white/80 sm:text-[13.5px]">
        Revenda as marcas que os brasileiros amam e construa novas possibilidades
        para o seu futuro.
      </p>
    </motion.header>
  );
}
