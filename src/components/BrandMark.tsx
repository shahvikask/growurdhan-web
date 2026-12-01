interface BrandMarkProps {
  size?: number;
  className?: string;
}

export const GROWURDHAN_LOGO_SRC = '/assets/aistudio/growurdhan-logo-512x512_9e892993.png';

export function BrandMark({ size = 32, className = '' }: BrandMarkProps) {
  return (
    <img
      src={GROWURDHAN_LOGO_SRC}
      alt="GrowUrDhan logo"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`shrink-0 rounded-lg object-cover ring-1 ring-[#E3D9C8] dark:ring-[#1C374F] ${className}`}
    />
  );
}

export function BrandWordmark() {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <BrandMark size={32} />
      <span className="text-[1.125rem] font-extrabold tracking-[-0.04em] leading-none text-[#1C1917] dark:text-[#F4F7FB]">
        Grow
        <span className="text-[#B87D0B] dark:text-[#F5C14A] underline decoration-[#B87D0B] dark:decoration-[#F5C14A] decoration-2 underline-offset-[3px]">
          Ur
        </span>
        <span className="text-[#0F766E] dark:text-[#2DD4BF]">Dhan</span>
      </span>
    </span>
  );
}
