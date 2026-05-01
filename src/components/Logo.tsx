import logoSrc from "@/assets/digiteranga-logo.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <img
      src={logoSrc}
      alt="Digiteranga"
      className={`inline-block object-contain ${className}`}
      loading="eager"
      decoding="async"
    />
  );
}
