import { ArrowUpRight, MapPin, UserPlus } from 'lucide-react';
import { motion } from 'motion/react';

function WhatsAppIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.188.109-1.922-.125-.453-.141-1.031-.344-1.766-.656-3.078-1.328-5.094-4.453-5.25-4.656-.156-.203-1.25-1.672-1.25-3.188s.797-2.266 1.078-2.578c.281-.312.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.312.516-.156.188-.328.406-.469.547-.156.156-.328.328-.141.641.188.312.828 1.359 1.781 2.203 1.219 1.094 2.25 1.438 2.563 1.594.312.156.5.125.688-.078.188-.203.797-.922 1.016-1.25.203-.312.422-.266.703-.156.281.109 1.813.859 2.125 1.016.312.156.516.234.594.359.078.125.078.734-.172 1.438z" />
    </svg>
  );
}

const RESELLER_URL = 'https://revenda.boticario.com.br/';
const WHATSAPP_URL =
  'https://wa.me/5564974003448?text=Ol%C3%A1%2C%20vim%20pelo%20instagram%20e%20quero%20falar%20no%20Espa%C3%A7o%20do%20Revendedor%20de%20Quirin%C3%B3polis.';
const LOCATION_URL =
  'https://www.google.com/maps?q=-18.4478792,-50.4573644&z=17&hl=pt-BR';

export function ActionLinks() {
  return (
    <nav aria-label="Links principais" className="mt-7 flex flex-col gap-3.5">
      {/* BOTÃO 01 — SEJA UM REVENDEDOR (Primary Hero CTA) */}
      <motion.a
        href={RESELLER_URL}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="group relative flex min-h-[78px] w-full items-center gap-3.5 overflow-hidden rounded-[20px] border border-white/30 p-4 text-left shadow-[0_14px_34px_-8px_rgba(216,50,146,0.55)] transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-white/45 hover:shadow-[0_18px_38px_-6px_rgba(216,50,146,0.68)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#241023] active:scale-[0.985] sm:p-[18px]"
        style={{
          background:
            'linear-gradient(130deg, #D83292 0%, #981B32 58%, #59354E 100%)',
        }}
      >
        {/* Discreet luminous sheen sweep */}
        <span
          aria-hidden="true"
          className="animate-cta-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        {/* Delicate top specular edge */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent"
        />

        {/* Icon container */}
        <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-white/30 bg-white/15 backdrop-blur-sm transition-transform duration-200 group-hover:scale-105">
          <UserPlus className="h-[22px] w-[22px] text-white" strokeWidth={2} />
        </span>

        {/* Text stack */}
        <span className="relative min-w-0 flex-1">
          <span className="block text-[15.5px] font-semibold leading-tight tracking-[0.01em] text-white sm:text-base">
            Seja um revendedor
          </span>
          <span className="mt-1 block text-[12.5px] font-normal leading-snug text-white/90 sm:text-[13px]">
            Comece sua jornada no universo da beleza.
          </span>
        </span>

        {/* Discreet redirect arrow */}
        <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/12 text-white/90 transition-[transform,background-color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white/20">
          <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={2} />
        </span>
      </motion.a>

      {/* BOTÃO 02 — WHATSAPP */}
      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="group relative flex min-h-[76px] w-full items-center gap-3.5 overflow-hidden rounded-[20px] border border-[#00A878]/45 p-4 text-left shadow-[0_10px_28px_-8px_rgba(0,168,120,0.34)] backdrop-blur-md transition-[transform,box-shadow,border-color,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-[#00A878]/75 hover:shadow-[0_14px_32px_-6px_rgba(0,168,120,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A878] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C1420] active:scale-[0.985] sm:p-[18px]"
        style={{
          background:
            'linear-gradient(135deg, rgba(0, 168, 120, 0.26) 0%, rgba(0, 107, 99, 0.44) 100%)',
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#00A878]/65 to-transparent"
        />

        <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-[#00A878]/45 bg-[#00A878]/25 text-white transition-transform duration-200 group-hover:scale-105">
          <WhatsAppIcon className="h-[23px] w-[23px] text-white" />
        </span>

        <span className="relative min-w-0 flex-1">
          <span className="block text-[15px] font-semibold leading-tight text-white sm:text-[15.5px]">
            Fale com nosso Espaço do Revendedor
          </span>
          <span className="mt-1 block text-[12.5px] font-normal leading-snug text-white/85 sm:text-[13px]">
            Atendimento pelo WhatsApp.
          </span>
        </span>

        <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/80 transition-[transform,background-color,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#00A878]/30 group-hover:text-white">
          <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={2} />
        </span>
      </motion.a>

      {/* BOTÃO 03 — LOCALIZAÇÃO */}
      <motion.a
        href={LOCATION_URL}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
        className="group relative flex min-h-[76px] w-full items-center gap-3.5 overflow-hidden rounded-[20px] border border-white/20 p-4 text-left shadow-[0_10px_28px_-8px_rgba(89,53,78,0.42)] backdrop-blur-md transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-[#D83292]/55 hover:shadow-[0_14px_32px_-6px_rgba(216,50,146,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D83292] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C1420] active:scale-[0.985] sm:p-[18px]"
        style={{
          background:
            'linear-gradient(135deg, rgba(89, 53, 78, 0.38) 0%, rgba(216, 50, 146, 0.14) 55%, rgba(255, 255, 255, 0.06) 100%)',
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#D83292]/55 to-transparent"
        />

        <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-[#D83292]/35 bg-gradient-to-br from-[#D83292]/25 to-[#59354E]/50 text-white transition-transform duration-200 group-hover:scale-105">
          <MapPin className="h-[22px] w-[22px] text-white" strokeWidth={2} />
        </span>

        <span className="relative min-w-0 flex-1">
          <span className="block text-[15px] font-semibold leading-tight text-white sm:text-[15.5px]">
            Conheça nosso Espaço do Revendedor
          </span>
          <span className="mt-1 block text-[12.5px] font-normal leading-snug text-white/80 sm:text-[13px]">
            Veja nossa localização e trace sua rota.
          </span>
        </span>

        <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/80 transition-[transform,background-color,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#D83292]/25 group-hover:text-white">
          <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={2} />
        </span>
      </motion.a>
    </nav>
  );
}
